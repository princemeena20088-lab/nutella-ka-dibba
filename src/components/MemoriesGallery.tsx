import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Pencil, Trash2, Upload, X } from 'lucide-react';
import { MemorySlot, ScrapbookContent } from '../types/scrapbook';
import { fileToDataUrl } from '../utils/storage';
import { GlowingHeartSvg } from './Illustrations';

interface MemoriesGalleryProps {
  content: ScrapbookContent;
  memories: MemorySlot[];
  onUpdateSlot: (slot: MemorySlot) => void;
  onSoundTap: () => void;
}

const ROTATIONS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', '-rotate-1'];

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({
  content,
  memories,
  onUpdateSlot,
  onSoundTap,
}) => {
  const [activeLightbox, setActiveLightbox] = useState<MemorySlot | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draftCaption, setDraftCaption] = useState('');
  const [draftDate, setDraftDate] = useState('');
  const fileInputsRef = useRef<Record<number, HTMLInputElement | null>>({});

  const cappedMemories = memories.slice(0, 5);

  const handleFileChange = async (slot: MemorySlot, files: FileList | null) => {
    if (!files || !files[0]) return;
    const file = files[0];
    if (!file.type.startsWith('image/')) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      const updated = { ...slot, imageDataUrl: dataUrl };
      onUpdateSlot(updated);
      if (activeLightbox && activeLightbox.id === slot.id) {
        setActiveLightbox(updated);
      }
      onSoundTap();
    } catch {
      // Ignore read errors
    }
  };

  const handleRemovePhoto = (slot: MemorySlot) => {
    const updated = { ...slot, imageDataUrl: null };
    onUpdateSlot(updated);
    if (activeLightbox?.id === slot.id) {
      setActiveLightbox(null);
    }
    onSoundTap();
  };

  const startEditing = (slot: MemorySlot) => {
    setEditingId(slot.id);
    setDraftCaption(slot.caption);
    setDraftDate(slot.dateLabel);
  };

  const saveEdit = (slot: MemorySlot) => {
    const updated = {
      ...slot,
      caption: draftCaption.trim() || slot.caption,
      dateLabel: draftDate.trim() || slot.dateLabel,
    };
    onUpdateSlot(updated);
    if (activeLightbox?.id === slot.id) {
      setActiveLightbox(updated);
    }
    setEditingId(null);
    onSoundTap();
  };

  const uploadedCount = cappedMemories.filter((m) => Boolean(m.imageDataUrl)).length;

  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="mb-10 text-center">
        <p className="text-xs tracking-[0.22em] text-pink-300/80 uppercase">
          Polaroid Scrapbook · {uploadedCount} of 5 Photos Added
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-pink-50">
          {content.memoriesHeading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-pink-100/75">
          {content.memoriesSubtext}
        </p>
      </div>

      {/* Strictly max 5 Polaroid slots */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
        {cappedMemories.map((slot, index) => {
          const isEditing = editingId === slot.id;
          const tilt = ROTATIONS[index % ROTATIONS.length];

          return (
            <motion.div
              key={slot.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className={`group relative w-full max-w-[330px] rounded-2xl bg-[#fdf2f8] p-3.5 pb-5 text-[#22101a] shadow-[0_18px_40px_-14px_rgba(244,114,182,0.28)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1.5 ${tilt}`}
            >
              {/* Washi tape top accent */}
              <div
                aria-hidden="true"
                className="mx-auto -mt-6 mb-3 h-5 w-20 rounded-sm bg-pink-300/75 shadow-sm backdrop-blur-sm rotate-1"
              />

              <input
                ref={(el) => {
                  fileInputsRef.current[slot.id] = el;
                }}
                type="file"
                accept="image/*"
                className="hidden"
                aria-label={`Upload photo for memory slot ${slot.id}`}
                onChange={(e) => {
                  handleFileChange(slot, e.target.files);
                  e.target.value = '';
                }}
              />

              {/* Photo Area or Clean Empty Upload Placeholder */}
              {slot.imageDataUrl ? (
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#180d14]">
                  <img
                    src={slot.imageDataUrl}
                    alt={slot.caption}
                    referrerPolicy="no-referrer"
                    onClick={() => setActiveLightbox(slot)}
                    className="h-full w-full cursor-pointer object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute right-2 top-2 flex gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => fileInputsRef.current[slot.id]?.click()}
                      title="Replace photo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-pink-100 hover:bg-black/90 transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(slot)}
                      title="Remove photo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-rose-200 hover:bg-rose-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputsRef.current[slot.id]?.click()}
                  className="flex aspect-[4/4.2] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-pink-300 bg-[#fff7fb] px-5 text-center transition-colors hover:border-pink-400 hover:bg-pink-50"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-500">
                    <Camera className="w-5 h-5" />
                  </div>
                  <GlowingHeartSvg className="w-6 h-6 mb-2 opacity-80" />
                  <span className="text-sm font-semibold text-[#4a1c34]">
                    Add Our Photo #{slot.id}
                  </span>
                  <span className="mt-1 text-xs text-[#7a3f5d]">
                    Click to upload your favourite picture
                  </span>
                </button>
              )}

              {/* Polaroid Caption Footer */}
              <div className="mt-3.5 px-1">
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={draftCaption}
                      onChange={(e) => setDraftCaption(e.target.value)}
                      placeholder="Write a cute caption..."
                      className="w-full rounded-lg border border-pink-300 bg-white px-2.5 py-1.5 text-xs text-[#22101a] focus:outline-none focus:ring-2 focus:ring-pink-400"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={draftDate}
                        onChange={(e) => setDraftDate(e.target.value)}
                        placeholder="Date or label"
                        className="w-full rounded-lg border border-pink-300 bg-white px-2.5 py-1 text-[11px] text-[#5c2c44] focus:outline-none focus:ring-2 focus:ring-pink-400"
                      />
                      <button
                        type="button"
                        onClick={() => saveEdit(slot)}
                        className="rounded-lg bg-pink-500 px-3 py-1 text-xs font-medium text-white hover:bg-pink-600 whitespace-nowrap"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-medium text-[#2c1220]">
                        {slot.caption}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#7c4360]">
                        {slot.dateLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startEditing(slot)}
                      aria-label={`Edit caption for memory ${slot.id}`}
                      className="rounded-full p-1.5 text-[#7c4360] hover:bg-pink-100 hover:text-[#2c1220] transition-colors shrink-0"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {activeLightbox && activeLightbox.imageDataUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-[#fdf2f8] p-4 pb-6 text-[#22101a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveLightbox(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={activeLightbox.imageDataUrl}
              alt={activeLightbox.caption}
              referrerPolicy="no-referrer"
              className="max-h-[70vh] w-full rounded-xl object-contain bg-[#120b10]"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <p className="font-display text-lg font-semibold text-[#22101a]">
                  {activeLightbox.caption}
                </p>
                <p className="font-mono text-xs text-[#7c4360]">{activeLightbox.dateLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => fileInputsRef.current[activeLightbox.id]?.click()}
                className="inline-flex items-center gap-1.5 rounded-full bg-pink-500 px-4 py-2 text-xs font-medium text-white hover:bg-pink-600 transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Change Photo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
