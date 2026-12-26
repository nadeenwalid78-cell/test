import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { ALL_QUESTIONS, getSectionMeta } from '../data';
import { AnswersMap, Question } from '../types/quiz';

interface MistakesViewProps {
  answers: AnswersMap;
  onJumpToQuestion: (question: Question) => void;
  onClearQuestion: (questionId: string) => void;
  onBackHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function MistakesView({
  answers,
  onJumpToQuestion,
  onClearQuestion,
  onBackHome,
}: MistakesViewProps) {
  const mistakes = ALL_QUESTIONS.filter(
    (q) => answers[q.id] && !answers[q.id].isCorrect,
  );

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 fade-slide-in">
      <div className="space-y-2 pb-5 border-b border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowRight className="w-3.5 h-3.5" />
          <span>العودة لجميع الأقسام</span>
        </button>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">مراجعة الأخطاء</h1>
          <span className="text-sm text-slate-500 dark:text-slate-400 tabular-nums">
            {mistakes.length} سؤال للمراجعة
          </span>
        </div>
      </div>

      {mistakes.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <p className="text-base font-bold text-slate-900 dark:text-white">لا توجد أخطاء مسجلة حالياً</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            أي سؤال يتم الإجابة عليه بشكل خاطئ في أي قسم سيظهر هنا تلقائياً مع شرحه.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="mt-2 px-5 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
          >
            العودة للأقسام
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {mistakes.map((q) => {
            const rec = answers[q.id];
            const meta = getSectionMeta(q.section);
            return (
              <article
                key={q.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span dir="ltr" className="font-semibold text-slate-900 dark:text-white">
                      {meta.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onClearQuestion(q.id)}
                      className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      إزالة من الأخطاء
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToQuestion(q)}
                      className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
                    >
                      <span>إعادة الحل</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div dir="ltr" className="text-left space-y-3">
                  <h2 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-50 leading-relaxed">
                    {q.prompt}
                  </h2>
                  {q.code && (
                    <pre className="rounded-lg bg-slate-900 dark:bg-slate-950 text-slate-100 p-3 text-xs font-mono overflow-x-auto thin-scroll border border-slate-800">
                      <code>{q.code}</code>
                    </pre>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                  <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 flex items-start gap-2 text-rose-900 dark:text-rose-200">
                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] font-semibold text-rose-700 dark:text-rose-400">
                        إجابتك السابقة
                      </div>
                      <div dir="ltr" className="font-mono text-left mt-0.5">
                        {OPTION_LETTERS[rec.selectedIndex]}) {q.options[rec.selectedIndex]}
                      </div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 flex items-start gap-2 text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        الإجابة الصحيحة
                      </div>
                      <div dir="ltr" className="font-mono text-left mt-0.5">
                        {OPTION_LETTERS[q.correctIndex]}) {q.options[q.correctIndex]}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed pt-1 border-t border-slate-100 dark:border-slate-800">
                  <strong className="text-slate-900 dark:text-white">الشرح: </strong>
                  {q.explanation}
                </p>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
