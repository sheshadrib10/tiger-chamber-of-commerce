/**
 * YouTube IFrame Player Controller for the Industry Soundtrack:
 * https://www.youtube.com/watch?v=YsSy4MoTH0Q
 * Loops strictly from 65th second to 165th second.
 */

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          height?: string | number;
          width?: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
}

const START_SEC = 65;
const END_SEC = 165;

class YouTubeSoundtrackController {
  private player: YTPlayer | null = null;
  private isReady = false;
  private pendingPlay = false;
  private isPlaying = false;
  private loopWatcher: number | null = null;

  public init(containerId: string) {
    if (typeof window === 'undefined') return;

    const createPlayer = () => {
      if (this.player || !window.YT?.Player) return;
      this.player = new window.YT.Player(containerId, {
        height: '1',
        width: '1',
        videoId: 'YsSy4MoTH0Q',
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          start: START_SEC,
          end: END_SEC,
          modestbranding: 1,
          playsinline: 1,
        },
        events: {
          onReady: (event) => {
            this.isReady = true;
            event.target.setVolume(85);
            if (this.pendingPlay) {
              event.target.seekTo(START_SEC, true);
              event.target.unMute();
              event.target.playVideo();
              this.isPlaying = true;
              this.pendingPlay = false;
              this.startLoopWatcher();
            }
          },
          onStateChange: (event) => {
            if (window.YT?.PlayerState && event.data === window.YT.PlayerState.ENDED && this.isPlaying) {
              event.target.seekTo(START_SEC, true);
              event.target.playVideo();
            }
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = () => {
        createPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(tag);
      }
    }
  }

  private startLoopWatcher() {
    this.stopLoopWatcher();
    this.loopWatcher = window.setInterval(() => {
      if (!this.isPlaying || !this.isReady || !this.player) return;
      try {
        const t = this.player.getCurrentTime();
        if (t >= END_SEC || t < START_SEC - 1) {
          this.player.seekTo(START_SEC, true);
          this.player.playVideo();
        }
      } catch {
        // Ignore transient player state errors
      }
    }, 400);
  }

  private stopLoopWatcher() {
    if (this.loopWatcher !== null) {
      clearInterval(this.loopWatcher);
      this.loopWatcher = null;
    }
  }

  public startFrom65() {
    this.isPlaying = true;
    if (this.isReady && this.player) {
      this.player.seekTo(START_SEC, true);
      this.player.unMute();
      this.player.playVideo();
      this.startLoopWatcher();
    } else {
      this.pendingPlay = true;
    }
  }

  public stop() {
    this.isPlaying = false;
    this.pendingPlay = false;
    this.stopLoopWatcher();
    if (this.isReady && this.player) {
      this.player.pauseVideo();
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.startFrom65();
      return true;
    }
  }
}

export const youtubeAudio = new YouTubeSoundtrackController();
