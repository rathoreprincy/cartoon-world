import { useEffect, useRef, useState } from 'react';
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  ExternalLink,
  ListVideo,
} from 'lucide-react';
import type { CartoonShow, CartoonVideo } from '../data/cartoons';
import { soundEngine } from '../utils/soundEngine';

interface VideoPlayerModalProps {
  show: CartoonShow;
  activeVideo: CartoonVideo;
  onSelectVideo: (video: CartoonVideo) => void;
  onClose: () => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  loadVideoById: (id: string) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        config: {
          videoId: string;
          playerVars?: Record<string, number | string>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function VideoPlayerModal({
  show,
  activeVideo,
  onSelectVideo,
  onClose,
}: VideoPlayerModalProps) {
  const playerWrapperRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playClick();
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  // Helper to send commands via YouTube IFrame postMessage API (works even without external API script)
  const postYouTubeCommand = (func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      'https://www.youtube.com'
    );
  };

  // Listen to YouTube embed errors/state messages when available
  useEffect(() => {
    setIsPlaying(true);
    setEmbedError(false);

    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://www.youtube.com' && event.origin !== 'https://www.youtube-nocookie.com') {
        return;
      }
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        if (data?.event === 'infoDelivery' && typeof data.info?.playerState === 'number') {
          if (data.info.playerState === 1) setIsPlaying(true);
          if (data.info.playerState === 2 || data.info.playerState === 0) setIsPlaying(false);
        }
        if (data?.event === 'onError') {
          setEmbedError(true);
        }
      } catch {
        // Ignore unrelated postMessage events
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
      if (ytPlayerRef.current) {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
    };
  }, [activeVideo.youtubeId]);

  const handleTogglePlay = () => {
    soundEngine.playClick();
    if (isPlaying) {
      postYouTubeCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      postYouTubeCommand('playVideo');
      setIsPlaying(true);
    }
  };

  const handleToggleMute = () => {
    soundEngine.playClick();
    if (isMuted) {
      postYouTubeCommand('unMute');
      postYouTubeCommand('setVolume', [volume || 70]);
      setIsMuted(false);
      if (volume === 0) setVolume(70);
    } else {
      postYouTubeCommand('mute');
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (nextVol === 0) {
      setIsMuted(true);
      postYouTubeCommand('mute');
    } else {
      setIsMuted(false);
      postYouTubeCommand('unMute');
      postYouTubeCommand('setVolume', [nextVol]);
    }
  };

  const handleFullscreen = () => {
    soundEngine.playClick();
    const el = playerWrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  const watchOnYouTubeUrl = `https://www.youtube.com/watch?v=${activeVideo.youtubeId}`;
  // Start playback only after the user intentionally clicked a Watch button to open this modal.
  const embedSrc = `https://www.youtube.com/embed/${activeVideo.youtubeId}?enablejsapi=1&rel=0&modestbranding=1&autoplay=1`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Watching ${activeVideo.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#091124]/78 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEngine.playClick();
          onClose();
        }
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[2rem] bg-white dark:bg-[#141F3E] border border-[#CFE2F7] dark:border-[#2C3F70] shadow-2xl animate-modal-pop">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#E5EFFA] dark:border-[#24345C]">
          <div className="min-w-0">
            <p className="text-xs font-extrabold text-[#0284C7] dark:text-[#7DD3FC]">
              {show.name} · {activeVideo.channelName}
            </p>
            <h3 className="font-display font-bold text-lg sm:text-xl text-[#182542] dark:text-[#F8FAFF] truncate">
              {activeVideo.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Close video player"
            className="w-10 h-10 rounded-full bg-[#F0F6FF] dark:bg-[#1F2F5A] text-[#182542] dark:text-[#F8FAFF] hover:bg-[#FFE3EC] hover:text-[#BE185D] transition-colors flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Area + Controls */}
        <div className="p-4 sm:p-6">
          <div
            ref={playerWrapperRef}
            className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#0D152B]"
          >
            {embedError ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                <p className="font-display font-bold text-2xl">
                  This video prefers YouTube directly!
                </p>
                <p className="mt-2 text-sm text-[#CBD5F5] max-w-md">
                  Some official channels restrict embedded playback by region. Open it directly on YouTube to watch safely.
                </p>
                <a
                  href={watchOnYouTubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#FF5D8F] text-white font-display font-semibold toon-btn-press"
                >
                  <ExternalLink className="w-4 h-4" />
                  Watch on YouTube
                </a>
              </div>
            ) : (
              <iframe
                ref={iframeRef}
                key={activeVideo.youtubeId}
                src={embedSrc}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
          </div>

          {/* Custom Accessible Control Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F2F7FF] dark:bg-[#0E1730] border border-[#DCE9FA] dark:border-[#24345C] px-4 py-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-current" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    Play
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white dark:bg-[#1B2A52] text-[#182542] dark:text-[#F8FAFF] border border-[#D4E6FA] dark:border-[#2D4175] cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-[#E11D48]" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#0284C7] dark:text-[#7DD3FC]" />
                )}
              </button>

              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(Number(e.target.value))}
                  aria-label="Video volume"
                  className="w-24 sm:w-28 accent-[#0EA5E9] cursor-pointer"
                />
                <span className="text-xs font-bold text-[#526892] dark:text-[#A9BBE6] w-8 tabular-nums">
                  {isMuted ? '0%' : `${volume}%`}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleFullscreen}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#1B2A52] text-[#182542] dark:text-[#F8FAFF] border border-[#D4E6FA] dark:border-[#2D4175] text-sm font-bold hover:bg-[#E6F2FF] dark:hover:bg-[#253A6E] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
                Fullscreen
              </button>

              <a
                href={watchOnYouTubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF5D8F] hover:bg-[#E11D48] text-white text-sm font-bold transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" />
                Watch on YouTube
              </a>
            </div>
          </div>

          {/* Description + Episode Playlist */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7">
              <h4 className="font-display font-bold text-lg text-[#182542] dark:text-[#F8FAFF]">
                About This Video
              </h4>
              <p className="mt-2 text-sm sm:text-[15px] font-semibold text-[#475D87] dark:text-[#C5D3F5] leading-relaxed">
                {activeVideo.description}
              </p>
              <p className="mt-3 text-xs font-bold text-[#647B9F] dark:text-[#96ACE0]">
                Video unavailable in your region? Click <span className="underline">Watch on YouTube</span> above or visit the official{' '}
                <a
                  href={show.officialChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0284C7] dark:text-[#7DD3FC] hover:underline"
                >
                  {show.officialChannelLabel}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <ListVideo className="w-4 h-4 text-[#0284C7] dark:text-[#7DD3FC]" />
                <h4 className="font-display font-bold text-base text-[#182542] dark:text-[#F8FAFF]">
                  More {show.name} Videos
                </h4>
              </div>
              <div className="space-y-2">
                {show.videos.map((vid) => {
                  const isActive = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        onSelectVideo(vid);
                      }}
                      className={`w-full text-left px-4 py-3 rounded-2xl border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#E5F4FF] dark:bg-[#1E3563] border-[#38BDF8] text-[#182542] dark:text-white'
                          : 'bg-[#F8FBFF] dark:bg-[#101A36] border-[#E1ECFA] dark:border-[#24345C] text-[#3C517A] dark:text-[#C5D3F5] hover:bg-[#EDF5FF] dark:hover:bg-[#19284F]'
                      }`}
                    >
                      <p className="font-display font-semibold text-sm leading-snug line-clamp-1">
                        {vid.title}
                      </p>
                      <p className="mt-0.5 text-xs font-bold opacity-75">
                        {vid.duration} · {isActive ? 'Playing' : 'Tap to play'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
