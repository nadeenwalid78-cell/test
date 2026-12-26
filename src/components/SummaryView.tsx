import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { AnswersMap, Question } from '../types/quiz';

interface SummaryViewProps {
  title: string;
  questions: Question[];
  answers: AnswersMap;
  onRetryWrong: () => void;
  onResetSection: () => void;
  onContinue: () => void;
}

export function SummaryView({
  title,
  questions,
  answers,
  onRetryWrong,
  onResetSection,
  onContinue,
}: SummaryViewProps) {
  const total = questions.length;
  const answered = questions.filter((q) => Boolean(answers[q.id])).length;
  const correct = questions.filter((q) => answers[q.id]?.isCorrect).length;
  const wrong = answered - correct;
  const unanswered = total - answered;
  const scorePct = answered > 0 ? Math.round((correct / total) * 100) : 0;

  return (
    <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-10 space-y-8 fade-slide-in">
      <div className="space-y-2 text-center max-w-lg mx-auto">
        <p className="text-xs font-medium text-blue-700 dark:text-blue-400" dir="ltr">
          {title}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">ملخص الأداء</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {unanswered > 0
            ? `أجبتِ عن ${answered} من أصل ${total} سؤالاً حتى الآن.`
            : 'أكملتِ جميع أسئلة هذا القسم بنجاح.'}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-center">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">النسبة النهائية</div>
          <div className="font-display text-2xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
            {scorePct}%
          </div>
        </div>
        <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-4 text-center">
          <div className="text-xs text-emerald-700 dark:text-emerald-400 mb-1 inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>صحيحة</span>
          </div>
          <div className="font-display text-2xl font-bold text-emerald-800 dark:text-emerald-300 tabular-nums">
            {correct}
          </div>
        </div>
        <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-4 text-center">
          <div className="text-xs text-rose-700 dark:text-rose-400 mb-1 inline-flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" />
            <span>خاطئة</span>
          </div>
          <div className="font-display text-2xl font-bold text-rose-800 dark:text-rose-300 tabular-nums">
            {wrong}
          </div>
        </div>
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 text-center">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">متبقي</div>
          <div className="font-display text-2xl font-bold text-slate-800 dark:text-slate-200 tabular-nums">
            {unanswered}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto space-y-2">
        <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
            style={{ width: `${(correct / total) * 100}%` }}
          />
          <div
            className="h-full bg-rose-500 transition-all duration-300"
            style={{ width: `${(wrong / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onContinue}
          className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
        >
          العودة إلى الأسئلة
        </button>
        {wrong > 0 && (
          <button
            type="button"
            onClick={onRetryWrong}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-rose-800 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-950/80 border border-rose-200 dark:border-rose-800 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>مراجعة الأخطاء ({wrong})</span>
          </button>
        )}
        <button
          type="button"
          onClick={onResetSection}
          className="px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
        >
          إعادة حل القسم من البداية
        </button>
      </div>
    </section>
  );
}
