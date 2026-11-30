import { describe, expect, it, vi } from "vitest";
import {
  pauseAllAudioTracks,
  pauseOtherAudioTracks,
  registerAudioTrack,
} from "@/components/sections/music-audio";

function createAudioTrack() {
  return { pause: vi.fn() };
}

describe("music audio playback", () => {
  it("registers a track and pauses and unregisters it on cleanup", () => {
    const track = createAudioTrack();
    const audioTracks = new Set<ReturnType<typeof createAudioTrack>>();

    const cleanup = registerAudioTrack(audioTracks, track);

    expect(audioTracks.has(track)).toBe(true);
    expect(track.pause).not.toHaveBeenCalled();

    cleanup();

    expect(track.pause).toHaveBeenCalledOnce();
    expect(audioTracks.size).toBe(0);
  });

  it("does not retain removed tracks across repeated filter changes", () => {
    const retainedTrack = createAudioTrack();
    const audioTracks = new Set([retainedTrack]);

    for (let index = 0; index < 10; index += 1) {
      const removedTrack = createAudioTrack();
      const cleanup = registerAudioTrack(audioTracks, removedTrack);

      expect(audioTracks.size).toBe(2);
      cleanup();
      expect(removedTrack.pause).toHaveBeenCalledOnce();
      expect(audioTracks.size).toBe(1);
    }

    expect(audioTracks.has(retainedTrack)).toBe(true);
    expect(retainedTrack.pause).not.toHaveBeenCalled();
  });

  it("supports setup, cleanup and setup again for the same track", () => {
    const track = createAudioTrack();
    const audioTracks = new Set<ReturnType<typeof createAudioTrack>>();

    const firstCleanup = registerAudioTrack(audioTracks, track);
    firstCleanup();
    const secondCleanup = registerAudioTrack(audioTracks, track);

    expect(audioTracks.has(track)).toBe(true);

    secondCleanup();

    expect(track.pause).toHaveBeenCalledTimes(2);
    expect(audioTracks.size).toBe(0);
  });

  it("only pauses mounted tracks when another track starts playing", () => {
    const removedTrack = createAudioTrack();
    const previousTrack = createAudioTrack();
    const activeTrack = createAudioTrack();
    const audioTracks = new Set([previousTrack, activeTrack]);
    const cleanup = registerAudioTrack(audioTracks, removedTrack);
    cleanup();
    removedTrack.pause.mockClear();

    pauseOtherAudioTracks(audioTracks, activeTrack);

    expect(removedTrack.pause).not.toHaveBeenCalled();
    expect(previousTrack.pause).toHaveBeenCalledOnce();
    expect(activeTrack.pause).not.toHaveBeenCalled();
  });

  it("pauses other tracks while leaving the newly playing track alone", () => {
    const firstTrack = createAudioTrack();
    const secondTrack = createAudioTrack();

    pauseOtherAudioTracks([firstTrack, secondTrack], secondTrack);

    expect(firstTrack.pause).toHaveBeenCalledOnce();
    expect(secondTrack.pause).not.toHaveBeenCalled();
  });

  it("pauses every track when playback is stopped", () => {
    const firstTrack = createAudioTrack();
    const secondTrack = createAudioTrack();

    pauseAllAudioTracks([firstTrack, secondTrack]);

    expect(firstTrack.pause).toHaveBeenCalledOnce();
    expect(secondTrack.pause).toHaveBeenCalledOnce();
  });
});
