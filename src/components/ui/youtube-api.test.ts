import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { YouTubeAPI } from "./youtube-api";

it("coordinates every PLAYING event, and ignores events after player destruction", async () => {
  const { connectYouTubePlayer } = await import("./youtube-api");
  const player = { playVideo: vi.fn(), pauseVideo: vi.fn(), destroy: vi.fn() };
  let events: ConstructorParameters<YouTubeAPI["Player"]>[1]["events"] | undefined;
  const api: YouTubeAPI = {
    Player: class {
      playVideo = player.playVideo;
      pauseVideo = player.pauseVideo;
      destroy = player.destroy;

      constructor(_iframe: HTMLIFrameElement, options: ConstructorParameters<YouTubeAPI["Player"]>[1]) {
        events = options.events;
      }
    },
  };
  const onReady = vi.fn();
  const onPlaying = vi.fn();
  const disconnect = connectYouTubePlayer(api, {} as HTMLIFrameElement, onReady, onPlaying);

  events?.onReady({ target: player });
  for (const state of [-1, 5, 1, 2, 3, 1, 0]) events?.onStateChange({ data: state });
  expect(onReady).toHaveBeenCalledWith(player);
  expect(onPlaying).toHaveBeenCalledTimes(2);

  disconnect();
  events?.onStateChange({ data: 1 });
  events?.onReady({ target: player });
  expect(player.destroy).toHaveBeenCalledOnce();
  expect(onPlaying).toHaveBeenCalledTimes(2);
  expect(onReady).toHaveBeenCalledOnce();
});

describe("YouTube API loader", () => {
  const script = { src: "", async: false, onerror: null as (() => void) | null, remove: vi.fn() };
  const appendChild = vi.fn();
  let youtubeWindow: {
    YT?: { Player: ReturnType<typeof vi.fn> };
    onYouTubeIframeAPIReady?: () => void;
    setTimeout: typeof setTimeout;
    clearTimeout: typeof clearTimeout;
  };

  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();
    vi.useFakeTimers();
    youtubeWindow = { setTimeout, clearTimeout };
    vi.stubGlobal("window", youtubeWindow);
    vi.stubGlobal("document", {
      createElement: vi.fn(() => script),
      head: { appendChild },
    });
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("does not request the API before activation", async () => {
    await import("./youtube-api");
    expect(appendChild).not.toHaveBeenCalled();
  });

  it("shares one request and restores the previous ready callback", async () => {
    const previousReady = vi.fn();
    youtubeWindow.onYouTubeIframeAPIReady = previousReady;
    const { loadYouTubeAPI } = await import("./youtube-api");
    const first = loadYouTubeAPI();
    const second = loadYouTubeAPI();
    expect(first).toBe(second);
    expect(appendChild).toHaveBeenCalledOnce();
    expect(script.src).toBe("https://www.youtube.com/iframe_api");

    youtubeWindow.YT = { Player: vi.fn() };
    youtubeWindow.onYouTubeIframeAPIReady?.();

    await expect(first).resolves.toBe(youtubeWindow.YT);
    expect(youtubeWindow.onYouTubeIframeAPIReady).toBe(previousReady);
    expect(previousReady).toHaveBeenCalledOnce();
    expect(script.onerror).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("reuses an already available API without inserting a script", async () => {
    youtubeWindow.YT = { Player: vi.fn() };
    const { loadYouTubeAPI } = await import("./youtube-api");
    await expect(loadYouTubeAPI()).resolves.toBe(youtubeWindow.YT);
    expect(appendChild).not.toHaveBeenCalled();
  });

  it("cleans up a failed request and permits a retry", async () => {
    const { loadYouTubeAPI } = await import("./youtube-api");
    const request = loadYouTubeAPI();
    const rejected = expect(request).rejects.toThrow("could not be loaded");
    script.onerror?.();
    await rejected;

    expect(script.remove).toHaveBeenCalledOnce();
    expect(script.onerror).toBeNull();
    expect(youtubeWindow.onYouTubeIframeAPIReady).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);

    const retry = loadYouTubeAPI();
    youtubeWindow.YT = { Player: vi.fn() };
    youtubeWindow.onYouTubeIframeAPIReady?.();
    await expect(retry).resolves.toBe(youtubeWindow.YT);
    expect(appendChild).toHaveBeenCalledTimes(2);
  });

  it("cleans up when the API never becomes ready", async () => {
    const { loadYouTubeAPI } = await import("./youtube-api");
    const rejected = expect(loadYouTubeAPI()).rejects.toThrow("could not be loaded");
    await vi.advanceTimersByTimeAsync(15000);
    await rejected;

    expect(script.remove).toHaveBeenCalledOnce();
    expect(script.onerror).toBeNull();
    expect(youtubeWindow.onYouTubeIframeAPIReady).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);
  });
});
