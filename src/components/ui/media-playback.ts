type MediaSource = { pause: () => void };

const sources = new Set<MediaSource>();

export function registerMediaSource(source: MediaSource): () => void {
  sources.add(source);

  return () => {
    source.pause();
    sources.delete(source);
  };
}

export function activateMediaSource(activeSource: MediaSource): void {
  for (const source of sources) {
    if (source !== activeSource) source.pause();
  }
}
