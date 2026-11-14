import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Palette,
  Sparkles,
  Award,
  Lock,
  CheckCircle2,
  Trash2,
  Plus,
  Cat,
  Dog,
  Bird,
  Fish,
  Feather,
  Crown,
  Bug,
  Heart,
  Train,
  Car,
  Ship,
  BookOpen,
  Music,
  Sun,
  Moon,
  Star,
  Trees,
  Flower2,
  Leaf,
  CloudSun,
  CloudRain,
  RotateCcw,
  Move
} from 'lucide-react';
import { kidsStickersCatalog } from '../../data/typingContent';
import { getUnlockedStickers, getPlacedStickers, savePlacedStickers } from '../../utils/storage';
import soundEngine from '../../utils/soundEngine';

const STICKER_ICON_MAP = {
  Cat,
  Dog,
  Bird,
  Fish,
  Feather,
  Crown,
  Bug,
  Heart,
  Train,
  Car,
  Ship,
  BookOpen,
  Music,
  Sun,
  Moon,
  Star,
  Trees,
  Flower2,
  Leaf,
  CloudSun,
  CloudRain,
};

export default function StickerAlbumModal({
  isOpen,
  onClose,
  newlyUnlockedSticker = null,
}) {
  const [activeTab, setActiveTab] = useState('album'); // 'album' | 'board'
  const [selectedCategory, setSelectedCategory] = useState('All'); // 'All' | 'Animals' | 'Toys' | 'Nature'
  const [unlockedStickers, setUnlockedStickers] = useState(getUnlockedStickers());
  const [placedStickers, setPlacedStickers] = useState(getPlacedStickers());
  const [activeDragId, setActiveDragId] = useState(null);

  const canvasRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setUnlockedStickers(getUnlockedStickers());
      setPlacedStickers(getPlacedStickers());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filter stickers by category
  const filteredStickers = kidsStickersCatalog.filter((s) => {
    if (selectedCategory === 'All') return true;
    return s.category === selectedCategory;
  });

  // Add sticker to creative scene
  const handlePlaceOnBoard = (stickerId) => {
    const newPlaced = {
      id: `placed-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      stickerId,
      x: 20 + Math.random() * 50,
      y: 20 + Math.random() * 50,
      scale: 1,
    };
    const updated = [...placedStickers, newPlaced];
    setPlacedStickers(updated);
    savePlacedStickers(updated);
    soundEngine.playSuccessFanfare();
    setActiveTab('board');
  };

  // Remove sticker from board
  const handleRemovePlaced = (id, e) => {
    e.stopPropagation();
    const updated = placedStickers.filter(p => p.id !== id);
    setPlacedStickers(updated);
    savePlacedStickers(updated);
    soundEngine.playKeyClick('backspace');
  };

  // Clear all placed stickers
  const handleClearBoard = () => {
    if (window.confirm("Do you want to clear your sticker scene?")) {
      setPlacedStickers([]);
      savePlacedStickers([]);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-sm font-kids select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 15 }}
          className="w-full max-w-4xl max-h-[92vh] bg-gradient-to-b from-amber-50 via-white to-sky-50 rounded-3xl border-2 border-amber-200 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-amber-200/80 bg-white/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-400/20 border border-amber-300 flex items-center justify-center text-amber-700 shadow-sm">
                <Palette className="w-6 h-6 animate-bounce-short" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900 tracking-tight flex items-center gap-2">
                  <span>Kids Sticker Album & Canvas</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 font-bold">
                    {unlockedStickers.length} / {kidsStickersCatalog.length} Collected
                  </span>
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Collect animal friends, toys, and nature badges by typing words!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playKeyClick('normal');
                onClose();
              }}
              className="p-2.5 rounded-2xl bg-amber-100/70 hover:bg-amber-200 text-slate-700 transition-all active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Newly Unlocked Sticker Notification Banner (if triggered) */}
          {newlyUnlockedSticker && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 px-6 py-2.5 flex items-center justify-between text-slate-900 font-bold text-xs sm:text-sm shadow-inner"
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>New Sticker Added to Your Album: <strong>{newlyUnlockedSticker.name}</strong>!</span>
              </div>
              <button
                type="button"
                onClick={() => handlePlaceOnBoard(newlyUnlockedSticker.id)}
                className="px-3 py-1 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-extrabold text-xs shadow-sm"
              >
                Stick to Scene
              </button>
            </motion.div>
          )}

          {/* Sub-Navigation Tabs */}
          <div className="flex items-center justify-between px-6 pt-3 border-b border-amber-100 bg-amber-50/50">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('album')}
                className={`py-2 px-4 rounded-t-2xl font-bold text-xs sm:text-sm transition-all border-t-2 border-x-2 ${
                  activeTab === 'album'
                    ? 'bg-white border-amber-300 text-amber-800 shadow-sm'
                    : 'bg-transparent border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Sticker Collection ({unlockedStickers.length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('board')}
                className={`py-2 px-4 rounded-t-2xl font-bold text-xs sm:text-sm transition-all border-t-2 border-x-2 ${
                  activeTab === 'board'
                    ? 'bg-white border-amber-300 text-sky-800 shadow-sm'
                    : 'bg-transparent border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                Interactive Picture Canvas ({placedStickers.length})
              </button>
            </div>

            {activeTab === 'album' && (
              <div className="flex items-center gap-1.5 pb-2">
                {['All', 'Animals', 'Toys', 'Nature'].map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      selectedCategory === cat
                        ? 'bg-amber-400 text-slate-900 shadow-sm'
                        : 'bg-white text-slate-600 hover:bg-amber-100 border border-amber-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            {activeTab === 'board' && (
              <div className="flex items-center gap-2 pb-2">
                <button
                  type="button"
                  onClick={handleClearBoard}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-white text-rose-600 hover:bg-rose-50 border border-rose-200 shadow-sm"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Canvas</span>
                </button>
              </div>
            )}
          </div>

          {/* Main Body Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'album' ? (
              /* --- STICKER GRID ALBUM --- */
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {filteredStickers.map((sticker) => {
                  const isUnlocked = unlockedStickers.includes(sticker.id);
                  const Icon = STICKER_ICON_MAP[sticker.iconName] || Star;

                  return (
                    <motion.div
                      key={sticker.id}
                      whileHover={isUnlocked ? { scale: 1.03, y: -2 } : {}}
                      className={`relative p-4 rounded-3xl border-2 flex flex-col items-center text-center transition-all ${
                        isUnlocked
                          ? `${sticker.bgColor} ${sticker.borderColor} shadow-md`
                          : 'bg-slate-100/80 border-slate-200 opacity-60'
                      }`}
                    >
                      {/* Icon / Badge */}
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 shadow-inner ${
                        isUnlocked ? 'bg-white/90 shadow-sm' : 'bg-slate-200 text-slate-400'
                      }`}>
                        {isUnlocked ? (
                          <Icon className={`w-9 h-9 ${sticker.color} animate-bounce-short`} />
                        ) : (
                          <Lock className="w-6 h-6 text-slate-400" />
                        )}
                      </div>

                      {/* Title & Category */}
                      <h4 className="font-extrabold text-sm text-slate-800">
                        {sticker.name}
                      </h4>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        {sticker.category}
                      </span>

                      {/* Description or Unlock Hint */}
                      <p className="text-[11px] text-slate-600 line-clamp-2 leading-tight">
                        {isUnlocked ? `"${sticker.quote}"` : sticker.wordHint}
                      </p>

                      {/* Place on scene action */}
                      {isUnlocked && (
                        <button
                          type="button"
                          onClick={() => handlePlaceOnBoard(sticker.id)}
                          className="mt-3 w-full py-1.5 rounded-xl font-bold text-[11px] bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/80 shadow-sm flex items-center justify-center gap-1 active:scale-95 transition-all"
                        >
                          <Plus className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Stick to Scene</span>
                        </button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              /* --- INTERACTIVE PICTURE CANVAS / STORYBOARD --- */
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between text-xs text-slate-500 px-1">
                  <span>Drag and arrange your stickers to create your story!</span>
                  <span>{placedStickers.length} stickers on canvas</span>
                </div>

                {/* Scenic Canvas Background */}
                <div
                  ref={canvasRef}
                  className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border-2 border-amber-200 shadow-inner bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100"
                >
                  {/* Sun in sky */}
                  <div className="absolute top-6 right-8 w-20 h-20 rounded-full bg-amber-300/60 blur-xl pointer-events-none" />
                  <div className="absolute top-8 right-10 w-16 h-16 rounded-full bg-amber-400 border-4 border-amber-300 shadow-md pointer-events-none flex items-center justify-center text-white">
                    <Sun className="w-10 h-10 animate-spin" style={{ animationDuration: '24s' }} />
                  </div>

                  {/* Soft Fluffy Clouds */}
                  <div className="absolute top-12 left-10 opacity-70 pointer-events-none">
                    <CloudSun className="w-16 h-16 text-white" />
                  </div>
                  <div className="absolute top-20 left-1/3 opacity-50 pointer-events-none">
                    <CloudSun className="w-12 h-12 text-white" />
                  </div>

                  {/* Rolling Green Hills at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-emerald-400 to-emerald-300 rounded-t-[100px] border-t-4 border-emerald-500/40 pointer-events-none" />

                  {/* Placed Stickers */}
                  {placedStickers.length === 0 ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-slate-600">
                      <Palette className="w-10 h-10 text-amber-500 mb-2" />
                      <p className="font-bold text-sm">Your canvas is ready!</p>
                      <p className="text-xs text-slate-500">Go to the collection tab and click "Stick to Scene" to add stickers.</p>
                    </div>
                  ) : (
                    placedStickers.map((item) => {
                      const stickerData = kidsStickersCatalog.find(s => s.id === item.stickerId) || kidsStickersCatalog[0];
                      const Icon = STICKER_ICON_MAP[stickerData.iconName] || Star;

                      return (
                        <motion.div
                          key={item.id}
                          drag
                          dragConstraints={canvasRef}
                          dragMomentum={false}
                          whileHover={{ scale: 1.12, cursor: 'grab' }}
                          whileDrag={{ scale: 1.25, cursor: 'grabbing', zIndex: 40 }}
                          className={`absolute p-2.5 rounded-2xl border-2 shadow-lg group cursor-move select-none ${stickerData.bgColor} ${stickerData.borderColor}`}
                          style={{
                            left: `${item.x}%`,
                            top: `${item.y}%`,
                          }}
                        >
                          <Icon className={`w-10 h-10 ${stickerData.color}`} />
                          
                          {/* Close button on hover */}
                          <button
                            type="button"
                            onClick={(e) => handleRemovePlaced(item.id, e)}
                            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:scale-110"
                            title="Remove from board"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </motion.div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
