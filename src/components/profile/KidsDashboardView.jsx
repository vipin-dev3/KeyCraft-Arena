import React, { useMemo } from 'react';
import {
  Star,
  Award,
  BookOpen,
  Heart,
  Trophy,
  Clock,
  Target,
  Lock,
  Smile,
  Cat,
  Dog,
  Sun,
  Flame,
  Gamepad2,
  Bird,
  Fish,
  Zap,
  Crown,
  Compass,
  Palette,
  Type,
  Volume2,
  Hash,
  Grid,
  Calculator,
  Layers
} from 'lucide-react';
import {
  getStoredStats,
  getUnlockedStickers,
  getUnlockedBadges
} from '../../utils/storage';
import { kidsStickersCatalog } from '../../data/typingContent';
import { ALL_AVATARS } from '../../utils/userAuth';

const ICON_MAP = {
  Cat,
  Dog,
  Bird,
  Fish,
  Sun,
  Star,
  Zap,
  Flame,
  Gamepad2,
  Trophy,
  Award,
  Heart,
  Smile,
};

export default function KidsDashboardView({
  activeUser,
  onOpenStickerAlbum = null,
  onOpenBadges: _onOpenBadges = null,
}) {
  const userId = activeUser?.id;

  const rawStats = useMemo(() => {
    return getStoredStats(userId);
  }, [userId]);

  const unlockedStickers = useMemo(() => {
    return getUnlockedStickers(userId);
  }, [userId]);

  const unlockedBadges = useMemo(() => {
    return getUnlockedBadges(userId);
  }, [userId]);

  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === activeUser?.avatar);
  const AvatarIcon = ICON_MAP[activeAvatarObj?.icon] || Cat;

  const wordsMastered = rawStats.kidsWordsSolved || 0;
  const totalSeconds = rawStats.totalTimeSeconds || 0;
  const timeMinutes = totalSeconds > 0 ? Math.max(1, Math.round(totalSeconds / 60)) : 0;
  const starsEarned = (wordsMastered * 3) + (unlockedBadges.length * 5) + (unlockedStickers.length * 2);

  const accList = (rawStats.accuracyHistory || []).filter((a) => a > 0);
  const averageAccuracy = accList.length > 0
    ? Math.round(accList.reduce((a, b) => a + b, 0) / accList.length)
    : 0;

  // Level classification based on words
  const explorerRank =
    wordsMastered >= 30
      ? { title: 'Cosmic Word Master', Icon: Crown, color: 'text-amber-500' }
      : wordsMastered >= 15
      ? { title: 'Island Trailblazer', Icon: Compass, color: 'text-emerald-500' }
      : wordsMastered >= 5
      ? { title: 'Curious Word Speller', Icon: Star, color: 'text-blue-500' }
      : wordsMastered >= 1
      ? { title: 'Junior Word Scout', Icon: Award, color: 'text-amber-600' }
      : { title: 'New Explorer', Icon: BookOpen, color: 'text-emerald-600' };
  const RankIcon = explorerRank.Icon;

  return (
    <div className="space-y-6 select-none font-kids text-slate-800 dark:text-slate-100">
      {/* 1. Playful Hero Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-300 dark:from-amber-950 dark:via-orange-950 dark:to-yellow-950 border-2 border-amber-300 dark:border-amber-700 shadow-md text-slate-900 dark:text-amber-100 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <div className="w-16 h-16 rounded-3xl bg-white dark:bg-slate-900 border-2 border-amber-400 flex items-center justify-center text-amber-600 shadow-md">
            <AvatarIcon className="w-9 h-9" />
          </div>

          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl font-black tracking-tight">
                {activeUser?.username || 'Guest Explorer'}
              </h2>
              {activeUser?.isGuest && (
                <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-amber-400 text-amber-950 shadow-2xs">
                  Guest
                </span>
              )}
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
              <span className="text-sm font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <RankIcon className="w-4 h-4 shrink-0" />
                <span>{explorerRank.title}</span>
              </span>
              <span className="text-amber-700 dark:text-amber-400">•</span>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                Kids Discovery Section
              </span>
            </div>
          </div>
        </div>

        {/* Big Star Badge */}
        <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-amber-300 dark:border-amber-700 shadow-sm">
          <Star className="w-7 h-7 text-amber-500 fill-amber-400 animate-spin-slow" />
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Total Stars
            </div>
            <div className="text-2xl font-black text-amber-600 dark:text-amber-300 font-mono">
              {starsEarned}
            </div>
          </div>
        </div>
      </div>

      {/* 2. 4 Big Playful Milestone Metric Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Stars */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-850 border border-amber-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center">
            <Star className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase">Learning Stars</div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{starsEarned}</div>
            <div className="text-[10px] text-amber-600 font-bold">+3 per word</div>
          </div>
        </div>

        {/* Words Mastered */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-850 border border-amber-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-orange-100 dark:bg-orange-950 text-orange-600 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase">Words Mastered</div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">{wordsMastered}</div>
            <div className="text-[10px] text-orange-600 font-bold">Vocabulary built</div>
          </div>
        </div>

        {/* Super Accuracy */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-850 border border-amber-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase">Super Accuracy</div>
            <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              {averageAccuracy > 0 ? `${averageAccuracy}%` : 'N/A'}
            </div>
            <div className="text-[10px] text-emerald-600 font-bold">Sharp fingers!</div>
          </div>
        </div>

        {/* Play Time */}
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-850 border border-amber-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-slate-400 uppercase">Play Time</div>
            <div className="text-xl font-black text-slate-900 dark:text-white font-mono">{timeMinutes} mins</div>
            <div className="text-[10px] text-sky-600 font-bold">Active practice</div>
          </div>
        </div>
      </div>

      {/* 3. Collectible Sticker Showcase */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-amber-500" />
              <span>Collectible Stickers Showcase</span>
            </h3>
            <p className="text-xs text-slate-500">
              Unlocked {unlockedStickers.length} of {kidsStickersCatalog.length} collectible animal & space stickers
            </p>
          </div>

          {onOpenStickerAlbum && (
            <button
              type="button"
              onClick={onOpenStickerAlbum}
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] sm:min-h-[34px] rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs shadow-xs transition-all active:scale-95"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Open Sticker Canvas Album</span>
            </button>
          )}
        </div>

        {/* Sticker Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
          {kidsStickersCatalog.slice(0, 16).map((stk) => {
            const isUnlocked = unlockedStickers.includes(stk.id);
            const StickerIcon = ICON_MAP[stk.iconName] || Star;

            return (
              <div
                key={stk.id}
                className={`p-2.5 rounded-2xl border text-center flex flex-col items-center justify-center transition-all ${
                  isUnlocked
                    ? `${stk.bgColor} ${stk.borderColor} shadow-xs scale-[1.02]`
                    : 'bg-slate-50 dark:bg-slate-800/60 border-dashed border-slate-200 dark:border-slate-700 opacity-60'
                }`}
                title={isUnlocked ? `${stk.name} - "${stk.quote}"` : `Locked: ${stk.wordHint}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isUnlocked ? stk.color : 'text-slate-400'}`}>
                  {isUnlocked ? <StickerIcon className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>
                <span className="text-[10px] font-black truncate w-full mt-1 text-slate-700 dark:text-slate-200">
                  {isUnlocked ? stk.name.split(' ')[0] : '???'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Mini-Games Exploration Progress */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
        <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Gamepad2 className="w-5 h-5 text-blue-500" />
          <span>Kids Discovery Mini-Games Included</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          {[
            { title: 'A to Z Alphabets', desc: 'Voice phonics & animal letters', Icon: Type, color: 'text-rose-500' },
            { title: 'Spelling Bee', desc: 'Listen & type word challenges', Icon: Volume2, color: 'text-purple-500' },
            { title: 'Number Counting', desc: 'Interactive tap-to-count items', Icon: Hash, color: 'text-blue-500' },
            { title: 'Times Tables (1-12)', desc: 'Visual array dot grids', Icon: Grid, color: 'text-indigo-500' },
            { title: 'Picture Math', desc: 'Visual addition & subtraction', Icon: Calculator, color: 'text-emerald-500' },
            { title: 'Word Builder', desc: 'Island levels & sticker canvas', Icon: Layers, color: 'text-amber-500' },
          ].map((game, i) => {
            const GameIcon = game.Icon;
            return (
              <div
                key={i}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                  <GameIcon className={`w-4 h-4 ${game.color}`} />
                </div>
                <div>
                  <div className="font-extrabold text-slate-800 dark:text-slate-200">{game.title}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{game.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Cheerful Encouragement Footer */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex items-center gap-3">
        <Trophy className="w-6 h-6 text-amber-500 shrink-0" />
        <p className="text-xs text-amber-900 dark:text-amber-200 font-bold">
          Awesome work! Every letter you type builds your spelling skills and unlocks new stickers for your album!
        </p>
      </div>
    </div>
  );
}
