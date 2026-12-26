import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ListChecks,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { QUESTIONS_BY_SECTION, SECTIONS, examSubSections, getSectionMeta } from '../data';
import { AnswersMap, BookmarksMap, ExamSubId, Question, SectionId } from '../types/quiz';
import { QuestionVisuals } from './QuestionVisuals';
import { SummaryView } from './SummaryView';

type FilterMode = 'all' | 'unanswered' | 'wrong' | 'tf' | 'mcq';

interface QuizViewProps {
  sectionId: SectionId;
  examSubId: ExamSubId;
  initialQuestionId?: string | null;
  answers: AnswersMap;
  bookmarks: BookmarksMap;
  onChangeSection: (sectionId: SectionId) => void;
  onChangeExamSub: (subId: ExamSubId) => void;
  onAnswer: (question: Question, selectedIndex: number) => void;
  onClearQuestion: (questionId: string) => void;
  onToggleBookmark: (questionId: string) => void;
  onResetSection: (questionIds: string[]) => void;
  onBackHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

function deterministicShuffle(list: Question[], seed: number): Question[] {
  const arr = [...list];
  let s = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuizView({
  sectionId,
  examSubId,
  initialQuestionId,
  answers,
  bookmarks,
  onChangeSection,
  onChangeExamSub,
  onAnswer,
  onClearQuestion,
  onToggleBookmark,
  onResetSection,
  onBackHome,
}: QuizViewProps) {
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const sectionMeta = getSectionMeta(sectionId);

  const baseQuestions = useMemo(() => {
    const raw = QUESTIONS_BY_SECTION[sectionId];
    if (sectionId === 'exams') {
      return raw.filter((q) => q.examSub === examSubId);
    }
    return raw;
  }, [sectionId, examSubId]);

  const filteredQuestions = useMemo(() => {
    let list = baseQuestions;
    if (filterMode === 'unanswered') {
      list = list.filter((q) => !answers[q.id]);
    } else if (filterMode === 'wrong') {
      list = list.filter((q) => answers[q.id] && !answers[q.id].isCorrect);
    } else if (filterMode === 'tf') {
      list = list.filter((q) => q.type === 'tf');
    } else if (filterMode === 'mcq') {
      list = list.filter((q) => q.type === 'mcq');
    }
    if (shuffleSeed > 0) {
      return deterministicShuffle(list, shuffleSeed);
    }
    return list;
  }, [baseQuestions, filterMode, answers, shuffleSeed]);

  useEffect(() => {
    if (initialQuestionId) {
      setFilterMode('all');
      const idx = baseQuestions.findIndex((q) => q.id === initialQuestionId);
      if (idx >= 0) {
        setCurrentIndex(idx);
        setShowSummary(false);
      }
    }
  }, [initialQuestionId, baseQuestions]);

  useEffect(() => {
    if (!initialQuestionId) {
      setCurrentIndex(0);
    }
    setShowSummary(false);
    setMobileNavOpen(false);
  }, [sectionId, examSubId, filterMode, initialQuestionId]);

  const safeIndex =
    filteredQuestions.length > 0
      ? Math.min(currentIndex, filteredQuestions.length - 1)
      : 0;
  const activeQuestion = filteredQuestions[safeIndex];
  const activeRecord = activeQuestion ? answers[activeQuestion.id] : undefined;

  const sectionAnswered = baseQuestions.filter((q) => Boolean(answers[q.id])).length;
  const sectionCorrect = baseQuestions.filter((q) => answers[q.id]?.isCorrect).length;
  const sectionWrong = sectionAnswered - sectionCorrect;

  useEffect(() => {
    if (showSummary || !activeQuestion) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!activeRecord && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const optIdx = Number(e.key) - 1;
        if (optIdx < activeQuestion.options.length) {
          e.preventDefault();
          onAnswer(activeQuestion, optIdx);
        }
      } else if (e.key === 'ArrowLeft') {
        if (safeIndex < filteredQuestions.length - 1) {
          e.preventDefault();
          setCurrentIndex((i) => Math.min(i + 1, filteredQuestions.length - 1));
        }
      } else if (e.key === 'ArrowRight') {
        if (safeIndex > 0) {
          e.preventDefault();
          setCurrentIndex((i) => Math.max(i - 1, 0));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showSummary,
    activeQuestion,
    activeRecord,
    safeIndex,
    filteredQuestions.length,
    onAnswer,
  ]);

  const handleResetActiveSection = () => {
    onResetSection(baseQuestions.map((q) => q.id));
    setFilterMode('all');
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const handleRetryWrong = () => {
    setFilterMode('wrong');
    setCurrentIndex(0);
    setShowSummary(false);
  };

  const handleSwitchSection = (id: SectionId) => {
    setFilterMode('all');
    setShuffleSeed(0);
    onChangeSection(id);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Persistent 6-section horizontal tab strip */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 overflow-x-auto thin-scroll">
          <div className="flex items-center gap-1 py-2.5 min-w-max" role="tablist" aria-label="أقسام الاختبار">
            {SECTIONS.map((s) => {
              const isActive = s.id === sectionId;
              const qs = QUESTIONS_BY_SECTION[s.id];
              const done = qs.filter((q) => Boolean(answers[q.id])).length;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSwitchSection(s.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-blue-700 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span dir="ltr">
                    {s.shortLabel === 'الامتحانات السابقة' ? 'Previous Exams' : s.label}
                  </span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isActive ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {done}/{qs.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 flex-1">
        {/* Section header & back link */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors mb-1"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>العودة لجميع الأقسام</span>
            </button>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 dir="ltr" className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {sectionMeta.label}
              </h1>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {sectionId === 'exams'
                  ? examSubSections.find((e) => e.id === examSubId)?.subtitle
                  : sectionMeta.arabicTitle}
              </span>
            </div>
          </div>

          {/* Unboxed section live summary */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 tabular-nums">
            <span>
              المجاب: <strong className="text-slate-900 dark:text-white">{sectionAnswered}</strong> / {baseQuestions.length}
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
            <span>
              صح: <strong className="text-emerald-700 dark:text-emerald-400">{sectionCorrect}</strong>
            </span>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
            <span>
              خطأ: <strong className="text-rose-700 dark:text-rose-400">{sectionWrong}</strong>
            </span>
            <button
              type="button"
              onClick={() => setShowSummary((v) => !v)}
              className="text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold whitespace-nowrap shrink-0"
            >
              {showSummary ? 'العودة للأسئلة' : 'عرض النتيجة'}
            </button>
          </div>
        </div>

        {/* Sub-exam selector for Previous Exams tab */}
        {sectionId === 'exams' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {examSubSections.map((sub) => {
              const isActive = sub.id === examSubId;
              const subQs = QUESTIONS_BY_SECTION.exams.filter((q) => q.examSub === sub.id);
              const subDone = subQs.filter((q) => Boolean(answers[q.id])).length;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => onChangeExamSub(sub.id)}
                  className={`text-right p-4 rounded-xl border transition-colors ${
                    isActive
                      ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-600 dark:border-blue-500'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    dir="ltr"
                    className="font-display text-sm font-bold text-slate-900 dark:text-white text-right"
                  >
                    {sub.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">{sub.subtitle}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 tabular-nums">
                    {subDone} / {subQs.length} مجاب · {sub.meta}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Workspace Toolbar: Filters & Utilities */}
        {!showSummary && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800/80 rounded-lg overflow-x-auto thin-scroll max-w-full">
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'unanswered', label: 'لم يُجب' },
                  { id: 'wrong', label: `الأخطاء (${sectionWrong})` },
                  { id: 'tf', label: 'صح / خطأ' },
                  { id: 'mcq', label: 'اختياري' },
                ] as { id: FilterMode; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    filterMode === tab.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShuffleSeed((prev) => (prev > 0 ? 0 : Date.now() % 10000));
                  setCurrentIndex(0);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  shuffleSeed > 0
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{shuffleSeed > 0 ? 'مرتّب عشوائياً' : 'خلط الأسئلة'}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileNavOpen((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 whitespace-nowrap shrink-0"
              >
                <ListChecks className="w-3.5 h-3.5" />
                <span>خريطة الأسئلة</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Stage or Summary */}
        {showSummary ? (
          <SummaryView
            title={
              sectionId === 'exams'
                ? examSubSections.find((e) => e.id === examSubId)?.title || sectionMeta.label
                : sectionMeta.label
            }
            questions={baseQuestions}
            answers={answers}
            onRetryWrong={handleRetryWrong}
            onResetSection={handleResetActiveSection}
            onContinue={() => setShowSummary(false)}
          />
        ) : filteredQuestions.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              لا توجد أسئلة مطابقة لهذا الفلتر حالياً.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              يمكنك عرض جميع الأسئلة أو إعادة حل القسم بالكامل.
            </p>
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className="mt-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              عرض جميع الأسئلة
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_272px] gap-6 items-start">
            {/* Active Question Card */}
            <article
              key={activeQuestion.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 space-y-6 fade-slide-in transition-colors"
            >
              {/* Question metadata row — clean unboxed text */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    سؤال {safeIndex + 1} من {filteredQuestions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeQuestion.type === 'tf' ? 'صح / خطأ' : 'اختيار من متعدد'}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {activeRecord && (
                    <button
                      type="button"
                      onClick={() => onClearQuestion(activeQuestion.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap"
                      title="إعادة محاولة هذا السؤال"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>إعادة</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(activeQuestion.id)}
                    aria-label={bookmarks[activeQuestion.id] ? 'إزالة العلامة' : 'حفظ السؤال للمراجعة'}
                    className={`p-1.5 rounded-md transition-colors ${
                      bookmarks[activeQuestion.id]
                        ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50'
                        : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={bookmarks[activeQuestion.id] ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
              </div>

              {/* Progress thin bar */}
              <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden -mt-4">
                <div
                  className="h-full bg-blue-700 dark:bg-blue-500 transition-all duration-200"
                  style={{
                    width: `${((safeIndex + 1) / filteredQuestions.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question Prompt (LTR for crisp English syntax) */}
              <div dir="ltr" className="text-left space-y-4">
                <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-50 leading-relaxed whitespace-pre-line">
                  {activeQuestion.prompt}
                </h2>

                {activeQuestion.code && (
                  <pre className="rounded-lg bg-slate-900 dark:bg-slate-950 text-slate-100 p-4 text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto thin-scroll border border-slate-800">
                    <code>{activeQuestion.code}</code>
                  </pre>
                )}

                {activeQuestion.visual && <QuestionVisuals visual={activeQuestion.visual} />}
              </div>

              {/* Options List (LTR so code options read naturally) */}
              <div dir="ltr" className="space-y-2.5 text-left">
                {activeQuestion.options.map((opt, optIdx) => {
                  const isAnswered = Boolean(activeRecord);
                  const isSelected = activeRecord?.selectedIndex === optIdx;
                  const isCorrectOption = activeQuestion.correctIndex === optIdx;

                  let styleClasses =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                  let letterClasses =
                    'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';

                  if (isAnswered) {
                    if (isCorrectOption) {
                      styleClasses =
                        'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-600 dark:border-emerald-500 text-emerald-950 dark:text-emerald-100';
                      letterClasses = 'bg-emerald-600 text-white';
                    } else if (isSelected && !isCorrectOption) {
                      styleClasses =
                        'bg-rose-50 dark:bg-rose-950/45 border-rose-600 dark:border-rose-500 text-rose-950 dark:text-rose-100';
                      letterClasses = 'bg-rose-600 text-white';
                    } else {
                      styleClasses =
                        'bg-slate-50/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 opacity-75';
                      letterClasses =
                        'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => onAnswer(activeQuestion, optIdx)}
                      className={`w-full min-h-[50px] px-4 py-3 rounded-lg border text-left flex items-center gap-3.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${styleClasses} ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-md text-xs font-mono font-semibold flex items-center justify-center shrink-0 ${letterClasses}`}
                      >
                        {OPTION_LETTERS[optIdx] || optIdx + 1}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium flex-1 break-words leading-snug">
                        {opt}
                      </span>
                      {isAnswered && isCorrectOption && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-label="إجابة صحيحة" />
                      )}
                      {isAnswered && isSelected && !isCorrectOption && (
                        <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" aria-label="إجابة خاطئة" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Message Underneath */}
              {activeRecord && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 sm:p-5 space-y-2 fade-slide-in ${
                    activeRecord.isCorrect
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100'
                      : 'bg-rose-50/80 dark:bg-rose-950/35 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
                      {activeRecord.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                          <span>إجابة صحيحة! أحسنتِ</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0" />
                          <span>إجابة خاطئة</span>
                        </>
                      )}
                    </div>
                  </div>

                  {!activeRecord.isCorrect && (
                    <div className="text-sm text-slate-800 dark:text-slate-200">
                      <span>الإجابة الصحيحة: </span>
                      <strong dir="ltr" className="font-mono text-emerald-800 dark:text-emerald-300 inline-block">
                        {OPTION_LETTERS[activeQuestion.correctIndex]}) {activeQuestion.options[activeQuestion.correctIndex]}
                      </strong>
                    </div>
                  )}

                  <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 pt-1">
                    <strong className="font-semibold text-slate-900 dark:text-white">الشرح: </strong>
                    {activeQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Navigation Footer inside card */}
              <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>السابق</span>
                </button>

                <span className="hidden sm:inline text-xs text-slate-400 dark:text-slate-500">
                  اختصار لوحة المفاتيح: 1–{activeQuestion.options.length} للإجابة · الأسهم للتنقل
                </span>

                {safeIndex < filteredQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg bg-blue-700 hover:bg-blue-800 text-white transition-colors whitespace-nowrap"
                  >
                    <span>التالي</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowSummary(true)}
                    className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
                  >
                    <span>عرض النتيجة</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>

            {/* Question Navigator Palette */}
            <aside
              className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 lg:sticky lg:top-24 transition-colors ${
                mobileNavOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">خريطة الأسئلة</h3>
                <button
                  type="button"
                  onClick={handleResetActiveSection}
                  className="text-xs text-slate-500 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 transition-colors"
                >
                  إعادة القسم
                </button>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-1.5 max-h-[380px] overflow-y-auto thin-scroll p-0.5">
                {filteredQuestions.map((q, idx) => {
                  const rec = answers[q.id];
                  const isCurrent = idx === safeIndex;
                  const isBookmarked = Boolean(bookmarks[q.id]);

                  let cls =
                    'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500';
                  if (rec?.isCorrect) {
                    cls =
                      'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
                  } else if (rec && !rec.isCorrect) {
                    cls =
                      'bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(idx);
                        setMobileNavOpen(false);
                      }}
                      className={`relative h-9 rounded-md border text-xs font-mono font-semibold tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${cls} ${
                        isCurrent ? 'ring-2 ring-blue-700 dark:ring-blue-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                      }`}
                    >
                      {idx + 1}
                      {isBookmarked && (
                        <span
                          aria-hidden="true"
                          className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-amber-500"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-100 dark:bg-emerald-950 border border-emerald-400 dark:border-emerald-600" />
                  صحيحة
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-100 dark:bg-rose-950 border border-rose-400 dark:border-rose-600" />
                  خاطئة
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600" />
                  لم يُجب
                </span>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
