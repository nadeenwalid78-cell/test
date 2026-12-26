import { ArrowLeft, BookOpen, CheckCircle2, RotateCcw } from 'lucide-react';
import { QUESTIONS_BY_SECTION, SECTIONS, examSubSections } from '../data';
import { AnswersMap, SectionId } from '../types/quiz';

interface HomeViewProps {
  answers: AnswersMap;
  mistakeCount: number;
  onSelectSection: (sectionId: SectionId) => void;
  onOpenMistakes: () => void;
}

export function HomeView({
  answers,
  mistakeCount,
  onSelectSection,
  onOpenMistakes,
}: HomeViewProps) {
  const totalQuestions = SECTIONS.reduce(
    (sum, s) => sum + QUESTIONS_BY_SECTION[s.id].length,
    0,
  );
  const totalAnswered = Object.keys(answers).length;
  const totalCorrect = Object.values(answers).filter((a) => a.isCorrect).length;
  const accuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 fade-slide-in">
      {/* Intro & Live Overall Progress */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-400 tracking-wide">
            اختبار إلكتروني · تطوير الويب (Web Development)
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
            style={{ textWrap: 'balance' }}
          >
            اسئله لماده الويب
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            ياريت تدعولي يا شباب 😂
          </p>
        </div>

        {/* Clean Unboxed KPI Figures */}
        <div className="grid grid-cols-3 gap-6 sm:gap-10 shrink-0">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">تمت الإجابة</div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
              {totalAnswered}
              <span className="text-sm font-medium text-slate-400 dark:text-slate-500">
                {' '}
                / {totalQuestions}
              </span>
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">إجابات صحيحة</div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {totalCorrect}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">نسبة الدقة</div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-blue-700 dark:text-blue-400 tabular-nums">
              {totalAnswered > 0 ? `${accuracy}%` : '—'}
            </div>
          </div>
        </div>
      </section>

      {/* Six Sections Grid */}
      <section aria-label="أقسام الاختبار" className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">اختر القسم لبدء الحل</h2>
          {mistakeCount > 0 && (
            <button
              type="button"
              onClick={onOpenMistakes}
              className="inline-flex items-center gap-2 text-sm font-medium text-rose-700 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="tabular-nums">مراجعة الأخطاء ({mistakeCount})</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTIONS.map((section, idx) => {
            const sectionQs = QUESTIONS_BY_SECTION[section.id];
            const answered = sectionQs.filter((q) => Boolean(answers[q.id])).length;
            const correct = sectionQs.filter((q) => answers[q.id]?.isCorrect).length;
            const pct =
              sectionQs.length > 0 ? Math.round((answered / sectionQs.length) * 100) : 0;
            const isComplete = answered === sectionQs.length && sectionQs.length > 0;

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className="group text-right bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl p-6 flex flex-col justify-between gap-6 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="space-y-4 w-full">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span>0{idx + 1}</span>
                        <span aria-hidden="true">·</span>
                        <span>{sectionQs.length} سؤال</span>
                        {section.id === 'exams' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{examSubSections.length} نماذج</span>
                          </>
                        )}
                      </div>
                      <h3
                        dir="ltr"
                        className="font-display text-xl font-bold text-slate-900 dark:text-white text-right group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors"
                      >
                        {section.label}
                      </h3>
                    </div>

                    <span
                      dir="ltr"
                      className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded shrink-0"
                    >
                      {section.codeHint}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {section.arabicTitle}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </div>

                <div className="w-full space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      {isComplete ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            مكتمل
                          </span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                          <span>
                            {answered} / {sectionQs.length} مجاب
                          </span>
                        </>
                      )}
                    </span>
                    <span className="font-medium text-slate-700 dark:text-slate-200">
                      {answered > 0 ? `${correct} صح` : `${pct}%`}
                    </span>
                  </div>

                  {/* Subtle progress track */}
                  <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isComplete
                          ? 'bg-emerald-600 dark:bg-emerald-500'
                          : 'bg-blue-700 dark:bg-blue-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1 text-sm font-semibold text-blue-700 dark:text-blue-400">
                    <span>
                      {answered > 0 && !isComplete
                        ? 'متابعة الاختبار'
                        : isComplete
                          ? 'مراجعة القسم'
                          : 'ابدأ القسم'}
                    </span>
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Quiet study note */}
      <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-end gap-4 text-xs text-slate-500 dark:text-slate-400">
        <span>يتم حفظ تقدمك تلقائياً على هذا الجهاز</span>
      </footer>
    </main>
  );
}
