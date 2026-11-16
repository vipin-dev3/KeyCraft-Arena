import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  BarChart2,
  User,
  ShieldCheck,
  TrendingUp,
  Activity,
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
  GitBranch
} from 'lucide-react';
import StatisticsReport from '../profile/StatisticsReport';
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

export default function StatisticsDashboardModal({
  isOpen,
  onClose,
  activeUser,
  onOpenDrill = () => {},
}) {
  if (!isOpen) return null;

  const activeAvatarObj = ALL_AVATARS.find((a) => a.id === activeUser?.avatar) || ALL_AVATARS[0];
  const AvatarIcon = AVATAR_ICON_MAP[activeAvatarObj?.icon] || User;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shadow-xs">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    Typing Statistics Dashboard
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                    Live Telemetry
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Real-time analytics, accuracy streaks, top speeds, and lifetime performance logs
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
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                title="Close Dashboard"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body: Statistics Report */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <StatisticsReport
              activeUser={activeUser}
              onOpenDrill={(keys) => {
                onClose();
                onOpenDrill(keys);
              }}
            />
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>All sessions securely tracked locally with zero server latency</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow-xs active:scale-95 transition-all"
            >
              Back to Typing
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
