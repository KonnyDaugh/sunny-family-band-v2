import { registerMediaSource } from "@/components/ui/media-playback";

type AudioTrack = Pick<HTMLAudioElement, "pause">;

export function registerAudioTrack<T extends AudioTrack>(
  audioTracks: Set<T>,
  audio: T,
): () => void {
  audioTracks.add(audio);
  const unregister = registerMediaSource(audio);

  return () => {
    unregister();
    audioTracks.delete(audio);
  };
}

export function pauseOtherAudioTracks(
  audioTracks: Iterable<AudioTrack>,
  activeTrack: AudioTrack,
): void {
  for (const track of audioTracks) {
    if (track !== activeTrack) {
      track.pause();
    }
  }
}

export function pauseAllAudioTracks(audioTracks: Iterable<AudioTrack>): void {
  for (const track of audioTracks) {
    track.pause();
  }
}
