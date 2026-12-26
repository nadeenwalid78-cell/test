import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MistakesView } from './components/MistakesView';
import { QuizView } from './components/QuizView';
import { ALL_QUESTIONS } from './data';
import {
  ActiveView,
  AnswersMap,
  BookmarksMap,
  ExamSubId,
  Question,
  SectionId,
} from './types/quiz';

const STORAGE_ANSWERS_KEY = 'nadeen_walid_web_quiz_answers_v1';
const STORAGE_BOOKMARKS_KEY = 'nadeen_walid_web_quiz_bookmarks_v1';
const STORAGE_THEME_KEY = 'nadeen_walid_web_quiz_theme_v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [activeSection, setActiveSection] = useState<SectionId>('html');
  const [activeExamSub, setActiveExamSub] = useState<ExamSubId>('exam2023');
  const [jumpQuestionId, setJumpQuestionId] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [answers, setAnswers] = useState<AnswersMap>(() =>
    loadJson<AnswersMap>(STORAGE_ANSWERS_KEY, {}),
  );
  const [bookmarks, setBookmarks] = useState<BookmarksMap>(() =>
    loadJson<BookmarksMap>(STORAGE_BOOKMARKS_KEY, {}),
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const mistakeCount = ALL_QUESTIONS.filter(
    (q) => answers[q.id] && !answers[q.id].isCorrect,
  ).length;

  const handleAnswer = useCallback((question: Question, selectedIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: {
        selectedIndex,
        isCorrect: selectedIndex === question.correctIndex,
        answeredAt: Date.now(),
      },
    }));
  }, []);

  const handleClearQuestion = useCallback((questionId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const handleResetSection = useCallback((questionIds: string[]) => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const id of questionIds) {
        delete next[id];
      }
      return next;
    });
  }, []);

  const handleToggleBookmark = useCallback((questionId: string) => {
    setBookmarks((prev) => {
      const next = { ...prev };
      if (next[questionId]) {
        delete next[questionId];
      } else {
        next[questionId] = true;
      }
      return next;
    });
  }, []);

  const handleSelectSection = useCallback((sectionId: SectionId) => {
    setActiveSection(sectionId);
    setJumpQuestionId(null);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpFromMistakes = useCallback((question: Question) => {
    setActiveSection(question.section);
    if (question.examSub) {
      setActiveExamSub(question.examSub);
    }
    setJumpQuestionId(question.id);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmResetAll = () => {
    setAnswers({});
    setBookmarks({});
    setShowResetConfirm(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 flex flex-col transition-colors duration-150">
      {/* Persistent Fixed Header with Nadeen Walid across EVERY view */}
      <Header
        activeView={activeView}
        mistakeCount={mistakeCount}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={(view) => {
          setJumpQuestionId(null);
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenExams={() => {
          setActiveSection('exams');
          setActiveExamSub('exam2023');
          setJumpQuestionId(null);
          setActiveView('quiz');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onRequestReset={() => setShowResetConfirm(true)}
      />

      {/* Mobile secondary compact nav strip */}
      <div className="sm:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex items-center justify-around text-xs font-medium text-slate-600 dark:text-slate-300 transition-colors">
        <button
          type="button"
          onClick={() => {
            setJumpQuestionId(null);
            setActiveView('home');
          }}
          className={activeView === 'home' ? 'text-blue-700 dark:text-blue-400 font-bold' : ''}
        >
          الأقسام
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveSection('exams');
            setActiveExamSub('exam2023');
            setJumpQuestionId(null);
            setActiveView('quiz');
          }}
          className={
            activeView === 'quiz' && activeSection === 'exams'
              ? 'text-blue-700 dark:text-blue-400 font-bold'
              : ''
          }
        >
          الامتحانات السابقة
        </button>
        <button
          type="button"
          onClick={() => {
            setJumpQuestionId(null);
            setActiveView('mistakes');
          }}
          className={`tabular-nums ${activeView === 'mistakes' ? 'text-blue-700 dark:text-blue-400 font-bold' : ''}`}
        >
          {mistakeCount > 0 ? `أخطائي (${mistakeCount})` : 'أخطائي'}
        </button>
      </div>

      {/* Main Content Views */}
      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            answers={answers}
            mistakeCount={mistakeCount}
            onSelectSection={handleSelectSection}
            onOpenMistakes={() => {
              setActiveView('mistakes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'quiz' && (
          <QuizView
            sectionId={activeSection}
            examSubId={activeExamSub}
            initialQuestionId={jumpQuestionId}
            answers={answers}
            bookmarks={bookmarks}
            onChangeSection={(id) => {
              setJumpQuestionId(null);
              setActiveSection(id);
            }}
            onChangeExamSub={(sub) => {
              setJumpQuestionId(null);
              setActiveExamSub(sub);
            }}
            onAnswer={handleAnswer}
            onClearQuestion={handleClearQuestion}
            onToggleBookmark={handleToggleBookmark}
            onResetSection={handleResetSection}
            onBackHome={() => {
              setJumpQuestionId(null);
              setActiveView('home');
            }}
          />
        )}

        {activeView === 'mistakes' && (
          <MistakesView
            answers={answers}
            onJumpToQuestion={handleJumpFromMistakes}
            onClearQuestion={handleClearQuestion}
            onBackHome={() => setActiveView('home')}
          />
        )}
      </div>

      {/* Clean inline confirmation dialog for reset */}
      {showResetConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 dark:bg-black/70 backdrop-blur-[2px] p-4"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6 max-w-sm w-full space-y-4 shadow-xl fade-slide-in">
            <h2 id="reset-dialog-title" className="text-lg font-bold text-slate-900 dark:text-white">
              تصفير جميع الإجابات؟
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              سيتم حذف جميع الإجابات المسجلة والعلامات المحفوظة في كل الأقسام لتبدئي من
              جديد.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                إلغاء
              </button>
              <button
                type="button"
                onClick={handleConfirmResetAll}
                className="px-4 py-2 text-sm font-medium text-white bg-rose-700 hover:bg-rose-800 rounded-lg transition-colors"
              >
                نعم، تصفير الكل
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
