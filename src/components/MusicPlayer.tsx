import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DEFAULT_UPLOADED_SONG } from '../data/defaultContent';
import { ScrapbookContent, StoredSong } from '../types/scrapbook';
import { fileToDataUrl } from '../utils/storage';

interface MusicPlayerProps {
  content: ScrapbookContent;
  song: StoredSong | null;
  onSaveSong: (song: StoredSong | null) => void;
  onUpdateSongMeta: (title: string, subtitle: string) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  content,
  song,
  onSaveSong,
  onUpdateSongMeta,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [expanded, setExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
  }, [song?.dataUrl]);

  const togglePlay = async () => {
    if (!audioRef.current || !song) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        setAudioError(null);
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setAudioError('Could not play this audio file. Please try uploading an MP3, WAV, or M4A.');
        setIsPlaying(false);
      }
    }
  };

  const handleUpload = async (files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    if (!file.type.startsWith('audio/')) {
      setAudioError('Please select a valid audio file (MP3, WAV, M4A, or OGG).');
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      onSaveSong({ dataUrl, fileName: file.name });
      onUpdateSongMeta(cleanName || 'Our Song', 'Uploaded just for us');
      setAudioError(null);
    } catch {
      setAudioError('Unable to read that audio file.');
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
  };

  const handleRestoreUploadedSong = () => {
    onSaveSong(DEFAULT_UPLOADED_SONG);
    onUpdateSongMeta(
      'Inaam (Dil Ye Kurban Mera)',
      'Jasleen Royal ft. Badshah — Our Special Song'
    );
    setAudioError(null);
  };

  return (
    <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:right-5 z-30 flex flex-col items-end pointer-events-none">
      {/* Single persistent <audio> element kept mounted across all page switches */}
      {song && (
        <audio
          ref={audioRef}
          src={song.dataUrl}
          preload="metadata"
          onTimeUpdate={() => {
            if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
          }}
          onLoadedMetadata={() => {
            if (audioRef.current) setDuration(audioRef.current.duration);
          }}
          onError={() => {
            setIsPlaying(false);
            setAudioError('This audio format could not be loaded.');
          }}
          onEnded={() => setIsPlaying(false)}
        />
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        aria-label="Upload our song audio file"
        onChange={(e) => {
          handleUpload(e.target.files);
          e.target.value = '';
        }}
      />

      {/* Expanded Full Music Player Drawer */}
      {expanded && (
        <div className="pointer-events-auto mb-2.5 w-full sm:w-[375px] relative overflow-hidden rounded-3xl border border-pink-300/30 bg-[#140b12]/95 p-5 text-pink-50 shadow-[0_24px_70px_-15px_rgba(244,114,182,0.42)] backdrop-blur-xl">
          {/* Floating music notes while playing */}
          {isPlaying && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <span className="absolute bottom-14 left-[15%] text-base text-pink-300/80 animate-note-rise">
                ♪
              </span>
              <span
                className="absolute bottom-16 right-[18%] text-lg text-pink-200/80 animate-note-rise"
                style={{ animationDelay: '0.9s' }}
              >
                ♫
              </span>
              <span
                className="absolute bottom-14 left-[50%] text-base text-pink-300/75 animate-note-rise"
                style={{ animationDelay: '1.6s' }}
              >
                ♪
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium tracking-[0.2em] text-pink-300/85 uppercase">
              {content.songSectionTitle}
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Minimize music player"
              className="rounded-full p-1.5 text-pink-200/80 hover:bg-pink-400/15 hover:text-pink-100"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {!song ? (
            <div className="mt-4 rounded-2xl border border-dashed border-pink-300/25 bg-[#0e070d] p-5 text-center">
              <Music className="mx-auto w-6 h-6 text-pink-300 mb-2" />
              <p className="text-xs text-pink-100/75 mb-3">
                No audio file loaded. Upload your song or restore the attached track.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-pink-300 px-4 py-2 text-xs font-semibold text-[#1a0a14]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Song</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestoreUploadedSong}
                  className="inline-flex items-center gap-1.5 rounded-full border border-pink-300/30 px-4 py-2 text-xs text-pink-100 hover:bg-pink-400/15"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Use Attached Song</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Cute Rotating Music Disc + Track Info */}
              <div className="mt-4 flex items-center gap-4">
                <div
                  className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-pink-300/40 bg-gradient-to-br from-[#2b1425] via-[#0e070c] to-[#261120] shadow-[0_0_20px_rgba(244,114,182,0.3)] animate-disc-spin`}
                  style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
                >
                  <div className="h-11 w-11 rounded-full border border-pink-200/20 flex items-center justify-center">
                    <div className="h-5 w-5 rounded-full bg-pink-300 flex items-center justify-center text-[10px] text-[#1a0a14] font-bold">
                      ♡
                    </div>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-base font-semibold text-pink-50">
                    {content.customSongTitle}
                  </h3>
                  <p className="truncate text-xs text-pink-200/75">
                    {content.customSongSubtitle}
                  </p>
                </div>
              </div>

              {audioError && (
                <p className="mt-3 rounded-xl border border-rose-300/30 bg-rose-500/15 px-3 py-2 text-xs text-rose-100">
                  {audioError}
                </p>
              )}

              {/* Progress Bar */}
              <div className="mt-5">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Song progress"
                  className="w-full accent-pink-300 cursor-pointer"
                />
                <div className="mt-1 flex items-center justify-between font-mono tabular-nums text-[11px] text-pink-200/75">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls: Play/Pause, Volume, Change Song */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause song' : 'Play song'}
                  className="pink-glow-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 to-pink-400 text-[#1a0a14] transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? 'Unmute song' : 'Mute song'}
                    className="p-1.5 text-pink-200 hover:text-pink-100"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      setVolume(Number(e.target.value));
                      setIsMuted(false);
                    }}
                    aria-label="Volume"
                    className="w-20 accent-pink-300 cursor-pointer"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload a different audio file"
                  className="inline-flex items-center gap-1 rounded-full border border-pink-300/25 px-3 py-1.5 text-[11px] text-pink-100 hover:bg-pink-400/15 transition-colors"
                >
                  <Upload className="w-3 h-3" />
                  <span>Replace</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Compact Persistent Floating Bar (always accessible across pages) */}
      <div className="pointer-events-auto flex w-full sm:w-auto sm:min-w-[310px] max-w-[375px] items-center justify-between gap-3 rounded-full border border-pink-300/30 bg-[#140b12]/92 px-3 py-2 text-pink-50 shadow-[0_12px_36px_-10px_rgba(244,114,182,0.4)] backdrop-blur-md">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* Mini rotating music disc */}
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-pink-300/45 bg-gradient-to-br from-[#2b1425] to-[#0e070c] animate-disc-spin"
            style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
          >
            <div className="h-3 w-3 rounded-full bg-pink-300" />
          </div>

          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="min-w-0 text-left"
          >
            <p className="truncate text-xs font-semibold text-pink-50">
              {song ? content.customSongTitle : 'Our Song'}
            </p>
            <p className="truncate font-mono tabular-nums text-[10px] text-pink-200/75">
              {song
                ? `${formatTime(currentTime)} / ${formatTime(duration)}`
                : 'Tap to upload song'}
            </p>
          </button>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {song && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-300 text-[#1a0a14] hover:bg-pink-200 transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? 'Collapse music player' : 'Expand music player'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-pink-300/20 text-pink-200 hover:bg-pink-400/15"
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
