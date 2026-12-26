import { Moon, Sun } from 'lucide-react';
import { ActiveView } from '../types/quiz';

interface HeaderProps {
  activeView: ActiveView;
  mistakeCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (view: ActiveView) => void;
  onOpenExams: () => void;
  onRequestReset: () => void;
}

export function Header({
  activeView,
  mistakeCount,
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenExams,
  onRequestReset,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Fixed single-line name across all pages */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          dir="ltr"
          className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 rounded"
        >
          <span
            aria-hidden="true"
            className="w-2.5 h-2.5 rounded-full bg-sky-400 dark:bg-sky-300 shrink-0 soft-blue-glow"
          />
          <span>Nadeen Walid</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm ${
              activeView === 'home'
                ? 'text-blue-700 dark:text-blue-400 border-blue-700 dark:border-blue-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            الأقسام
          </button>
          <button
            type="button"
            onClick={onOpenExams}
            className="py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 border-transparent hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          >
            الامتحانات السابقة
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mistakes')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm tabular-nums ${
              activeView === 'mistakes'
                ? 'text-blue-700 dark:text-blue-400 border-blue-700 dark:border-blue-400 font-semibold'
                : 'border-transparent hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {mistakeCount > 0 ? `أخطائي (${mistakeCount})` : 'أخطائي'}
          </button>
        </nav>

        {/* Zone 3: Theme toggle & reset action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'}
            title={isDark ? 'الوضع الفاتح' : 'الوضع الداكن'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
          <button
            type="button"
            onClick={onRequestReset}
            className="px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            تصفير التقدم
          </button>
        </div>
      </div>
    </header>
  );
}
