import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Award,
  Printer,
  FileSpreadsheet,
  Calendar,
  Trophy,
  ShieldCheck
} from 'lucide-react';
import { getStoredStats } from '../../utils/storage';
import { userAuth } from '../../utils/userAuth';

export default function CertificateModal(props) {
  if (!props.isOpen) return null;
  return <CertificateModalContent key={props.activeMode} {...props} />;
}

function CertificateModalContent({
  onClose,
  latestStats = null,
  activeMode = 'kids',
}) {
  const activeUser = userAuth.getActiveUser();
  const [recipientName, setRecipientName] = useState(activeUser?.username || 'KeyCraft Champion');
  const [achievementTitle, setAchievementTitle] = useState(
    activeMode === 'kids'
      ? 'Kids Discovery Master Typist'
      : activeMode === 'medium'
      ? 'Intermediate Sprint Velocity Champion'
      : 'Pro Code & Precision Champion'
  );
  const [todayDate] = useState(() => new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }));

  const stats = latestStats || getStoredStats();

  // Handle printing
  const handlePrint = () => {
    window.print();
  };

  // Handle CSV telemetry export
  const handleExportCSV = () => {
    const stored = getStoredStats();
    const rows = [
      ['Metric', 'Value'],
      ['Student / User', recipientName],
      ['Date', todayDate],
      ['Top Net WPM', stored.topNetWpm],
      ['Top Raw WPM', stored.topRawWpm],
      ['Total Sessions Completed', stored.completedSessions],
      ['Kids Puzzles Solved', stored.kidsWordsSolved],
      ['Max Combo Streak', `${stored.maxCombo}x`],
      ['Total Words Typed', stored.totalWordsTyped],
      ['Code Snippets Cleared', stored.codeSnippetsCleared],
      ['Sudden Death Runs Survived', stored.suddenDeathCleared],
      [],
      ['Problematic Keys Heatmap', 'Error Count'],
      ...Object.entries(stored.problematicKeys || {}).map(([k, count]) => [k === ' ' ? 'Space' : k.toUpperCase(), count])
    ];

    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `keycraft_telemetry_${recipientName.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-slate-900/60 backdrop-blur-sm select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[92dvh] overflow-hidden pb-[env(safe-area-inset-bottom)]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                  Milestone Certificate & Telemetry Export
                </h3>
                <p className="text-xs text-slate-500">
                  Print official achievement certificates or export class telemetry records
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Certificate Modal"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Certificate Customizer Inputs */}
          <div className="px-4 sm:px-6 py-3 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="font-bold text-slate-500 shrink-0">Awarded To:</span>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="flex-1 min-h-[42px] sm:min-h-[34px] px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-base sm:text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="font-bold text-slate-500 shrink-0">Award Title:</span>
              <input
                type="text"
                value={achievementTitle}
                onChange={(e) => setAchievementTitle(e.target.value)}
                className="flex-1 min-h-[42px] sm:min-h-[34px] px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white text-base sm:text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleExportCSV}
                className="flex-1 sm:flex-initial min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 active:scale-95 transition-all"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Export CSV</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 sm:flex-initial min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm active:scale-95 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Certificate</span>
              </button>
            </div>
          </div>

          {/* Printable Certificate Canvas */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
            <div
              id="printable-certificate"
              className="w-full max-w-2xl bg-gradient-to-br from-amber-50 via-white to-amber-50/60 p-8 sm:p-10 rounded-3xl border-8 border-double border-amber-300 shadow-xl text-center relative overflow-hidden"
            >
              {/* Corner Ornaments */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-400" />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-400" />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-400" />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-400" />

              {/* Header Title */}
              <div className="flex flex-col items-center mb-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center shadow-md mb-2">
                  <Trophy className="w-8 h-8" />
                </div>
                <h4 className="text-xs uppercase font-extrabold tracking-widest text-amber-700">
                  KeyCraft Arena • Official Achievement
                </h4>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                  Certificate of Excellence
                </h2>
              </div>

              <p className="text-xs text-slate-500 font-medium">This certificate is proudly awarded to</p>

              {/* Recipient Name */}
              <div className="my-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-700 font-kids tracking-wide border-b-2 border-amber-200 pb-2 inline-block px-8">
                  {recipientName}
                </h1>
              </div>

              {/* Achievement description */}
              <p className="text-sm font-semibold text-slate-700 max-w-lg mx-auto leading-relaxed">
                For demonstrating exceptional keyboard ergonomics, muscle memory, and mastery in the <strong className="text-slate-900">{achievementTitle}</strong> trial.
              </p>

              {/* Vital Run Scores */}
              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto my-6 p-4 rounded-2xl bg-white/80 border border-amber-200/80 shadow-sm">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Top Net Speed</span>
                  <span className="text-2xl font-black text-blue-600 font-mono">
                    {stats.topNetWpm || stats.netWpm || 45} <span className="text-xs">WPM</span>
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Accuracy</span>
                  <span className="text-2xl font-black text-emerald-600 font-mono">
                    {stats.accuracy || 100}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Consistency</span>
                  <span className="text-2xl font-black text-purple-600 font-mono">
                    {stats.consistency || 95}%
                  </span>
                </div>
              </div>

              {/* Signature & Date Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-amber-200 text-xs text-slate-600 px-4">
                <div className="text-left">
                  <div className="flex items-center gap-1 text-[11px] font-bold text-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    <span>{todayDate}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block">Issue Date</span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 rounded-full border border-amber-300 text-amber-900 font-bold text-[10px]">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                  <span>Verified KeyCraft Record</span>
                </div>

                <div className="text-right">
                  <span className="font-kids font-bold text-slate-800 block text-sm">Antigravity Arena</span>
                  <span className="text-[10px] text-slate-400 block">Lead Game Architect</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
