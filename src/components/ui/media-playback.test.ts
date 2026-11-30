import { afterEach, describe, expect, it, vi } from "vitest";
import { registerAudioTrack } from "@/components/sections/music-audio";
import { activateMediaSource, registerMediaSource } from "./media-playback";

const cleanups: (() => void)[] = [];

afterEach(() => {
  cleanups.splice(0).forEach((cleanup) => cleanup());
});

describe("shared media playback", () => {
  it("pauses audio and other videos when a video starts or resumes", () => {
    const audio = { pause: vi.fn() };
    const video = { pause: vi.fn() };
    const otherVideo = { pause: vi.fn() };
    cleanups.push(registerAudioTrack(new Set<typeof audio>(), audio));
    cleanups.push(registerMediaSource(video), registerMediaSource(otherVideo));

    activateMediaSource(video);
    activateMediaSource(video);

    expect(audio.pause).toHaveBeenCalledTimes(2);
    expect(otherVideo.pause).toHaveBeenCalledTimes(2);
    expect(video.pause).not.toHaveBeenCalled();
  });

  it("pauses videos and other audio when an audio track starts", () => {
    const audio = { pause: vi.fn() };
    const otherAudio = { pause: vi.fn() };
    const video = { pause: vi.fn() };
    cleanups.push(registerAudioTrack(new Set<typeof audio>(), audio));
    cleanups.push(registerAudioTrack(new Set<typeof otherAudio>(), otherAudio));
    cleanups.push(registerMediaSource(video));

    activateMediaSource(audio);

    expect(otherAudio.pause).toHaveBeenCalledOnce();
    expect(video.pause).toHaveBeenCalledOnce();
    expect(audio.pause).not.toHaveBeenCalled();
  });

  it("removes unmounted audio from both registries", () => {
    const audio = { pause: vi.fn() };
    const video = { pause: vi.fn() };
    const audioTracks = new Set<typeof audio>();
    const cleanup = registerAudioTrack(audioTracks, audio);
    cleanup();

    activateMediaSource(video);

    expect(audioTracks.size).toBe(0);
    expect(audio.pause).toHaveBeenCalledOnce();
  });

  it("pauses and unregisters a video, and allows it to register again", () => {
    const video = { pause: vi.fn() };
    const cleanup = registerMediaSource(video);
    cleanup();
    activateMediaSource({ pause: vi.fn() });
    expect(video.pause).toHaveBeenCalledOnce();

    cleanups.push(registerMediaSource(video));
    activateMediaSource({ pause: vi.fn() });
    expect(video.pause).toHaveBeenCalledTimes(2);
  });
});
