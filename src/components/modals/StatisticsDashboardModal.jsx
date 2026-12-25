import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BarChart2,
  User,
  ShieldCheck,
  Layers,
  Cat,
  Dog,
  Crown,
  Bird,
  Fish,
  Bug,
  Sun,
  Heart,
  Zap,
  Flame,
  Gamepad2,
  Music,
  Headphones,
  Trophy,
  Gauge,
  Compass,
  Code,
  Terminal,
  Cpu,
  Binary,
  Database,
  GitBranch,
  BookOpen,
  Sparkles
} from 'lucide-react';
import StatisticsReport from '../profile/StatisticsReport';
import KidsDashboardView from '../profile/KidsDashboardView';
import { ALL_AVATARS } from '../../utils/userAuth';

const AVATAR_ICON_MAP = {
  Cat,
  Dog,
  Crown,
  Bird,
  Fish,
  Bug,
  Sun,
  Heart,
  Zap,
  Flame,
  Gamepad2,
  Music,
  Headphones,
  Trophy,
  Gauge,
  Compass,
  Code,
  Terminal,
  Cpu,
  Binary,
  Database,
  Layers,
  ShieldCheck,
  GitBranch,
};

export default function StatisticsDashboardModal(props) {
  if (!props.isOpen) return null;
  return <StatisticsDashboardModalContent key={props.currentMode} {...props} />;
}

function StatisticsDashboardModalContent({
  onClose,
  activeUser,
  currentMode = 'medium',
  onOpenDrill = () => {},
  onOpenStickerAlbum = null,
}) {
  const [activeSectionTab, setActiveSectionTab] = useState(
    currentMode === 'kids' ? 'kids' : currentMode === 'hard' ? 'hard' : 'medium'
  );

  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === activeUser?.avatar) || ALL_AVATARS[0];
  const AvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || User;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-900/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[92dvh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex flex-col gap-3 px-4 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold shadow-xs ${
                  activeSectionTab === 'kids'
                    ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                    : activeSectionTab === 'hard'
                    ? 'bg-slate-800 text-sky-400'
                    : 'bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400'
                }`}>
                  {activeSectionTab === 'kids' ? (
                    <Sparkles className="w-5 h-5" />
                  ) : activeSectionTab === 'hard' ? (
                    <Terminal className="w-5 h-5" />
                  ) : (
                    <BarChart2 className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
                      {activeSectionTab === 'kids'
                        ? 'Kids Discovery Dashboard'
                        : activeSectionTab === 'hard'
                        ? 'Pro Developer Telemetry'
                        : 'Intermediate Typing Dashboard'}
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 whitespace-nowrap shrink-0">
                      Isolated Telemetry
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {activeSectionTab === 'kids'
                      ? 'Stars earned, words mastered, collectible stickers & phonics milestones'
                      : 'Real-time analytics, accuracy streaks, top speeds, and lifetime performance logs'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {activeUser && (
                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-2xs">
                    <div className="w-4 h-4 text-blue-500">
                      <AvatarIcon className="w-4 h-4" />
                    </div>
                    <span>{activeUser.username}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 uppercase">
                      {activeUser.role}
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                  title="Close Dashboard"
                  aria-label="Close Dashboard"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Section Switcher Tabs within Dashboard */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800 overflow-x-auto scroll-touch scrollbar-none pb-1 sm:pb-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline shrink-0">
                Section View:
              </span>
              {[
                { id: 'kids', label: 'Kids Discovery', icon: BookOpen, activeColor: 'bg-amber-500 text-slate-950' },
                { id: 'medium', label: 'Intermediate', icon: Zap, activeColor: 'bg-blue-600 text-white' },
                { id: 'hard', label: 'Pro Arena', icon: Terminal, activeColor: 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950' },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeSectionTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSectionTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-[32px] rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all active:scale-95 ${
                      isActive
                        ? `${tab.activeColor} shadow-xs`
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {activeSectionTab === 'kids' ? (
              <KidsDashboardView
                activeUser={activeUser}
                onOpenStickerAlbum={() => {
                  onClose();
                  if (onOpenStickerAlbum) onOpenStickerAlbum();
                }}
              />
            ) : (
              <StatisticsReport
                key={activeSectionTab}
                activeUser={activeUser}
                initialModeFilter={activeSectionTab === 'hard' ? 'hard' : 'medium'}
                onOpenDrill={(keys) => {
                  onClose();
                  onOpenDrill(keys);
                }}
              />
            )}
          </div>

          {/* Footer */}
          <div className="px-4 sm:px-6 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>All sessions securely tracked locally with zero server latency</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow-xs active:scale-95 transition-all"
            >
              Back to Typing
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
