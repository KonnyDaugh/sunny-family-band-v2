export type YouTubePlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
};

export type YouTubeAPI = {
  Player: new (
    iframe: HTMLIFrameElement,
    options: {
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
};

type YouTubeWindow = Window & {
  YT?: YouTubeAPI;
  onYouTubeIframeAPIReady?: () => void;
};

export function connectYouTubePlayer(
  api: YouTubeAPI,
  iframe: HTMLIFrameElement,
  onReady: (player: YouTubePlayer) => void,
  onPlaying: () => void,
): () => void {
  let disposed = false;
  const player = new api.Player(iframe, {
    events: {
      onReady: ({ target }) => {
        if (!disposed) onReady(target);
      },
      onStateChange: ({ data }) => {
        if (!disposed && data === 1) onPlaying();
      },
    },
  });

  return () => {
    disposed = true;
    player.destroy();
  };
}

let pendingAPI: Promise<YouTubeAPI> | undefined;

export function loadYouTubeAPI(): Promise<YouTubeAPI> {
  const youtubeWindow = window as YouTubeWindow;
  if (youtubeWindow.YT?.Player) return Promise.resolve(youtubeWindow.YT);
  if (pendingAPI) return pendingAPI;

  pendingAPI = new Promise<YouTubeAPI>((resolve, reject) => {
    const script = document.createElement("script");
    const previousReady = youtubeWindow.onYouTubeIframeAPIReady;

    function cleanup() {
      window.clearTimeout(timeout);
      script.onerror = null;
      if (youtubeWindow.onYouTubeIframeAPIReady === ready) {
        youtubeWindow.onYouTubeIframeAPIReady = previousReady;
      }
    }

    function fail() {
      cleanup();
      script.remove();
      reject(new Error("YouTube IFrame API could not be loaded."));
    }

    function ready() {
      cleanup();
      if (youtubeWindow.YT?.Player) resolve(youtubeWindow.YT);
      else reject(new Error("YouTube IFrame API is unavailable."));
      previousReady?.();
    }

    const timeout = window.setTimeout(fail, 15000);
    youtubeWindow.onYouTubeIframeAPIReady = ready;
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = fail;
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    pendingAPI = undefined;
    throw error;
  });

  return pendingAPI;
}
