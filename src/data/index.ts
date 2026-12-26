import { Question, SectionId, SectionMeta } from '../types/quiz';
import { htmlQuestions } from './htmlQuestions';
import { cssQuestions } from './cssQuestions';
import { jsQuestions } from './jsQuestions';
import { jqueryQuestions } from './jqueryQuestions';
import { phpQuestions } from './phpQuestions';
import { previousExamQuestions, examSubSections } from './previousExams';

export { examSubSections };

export const SECTIONS: SectionMeta[] = [
  {
    id: 'html',
    label: 'HTML',
    shortLabel: 'HTML',
    arabicTitle: 'هيكلة صفحات الويب',
    description: 'الوسوم الأساسية، القوائم، الجداول، النماذج، الصور، والروابط التشعبية.',
    codeHint: '<form>',
    accentClass: 'text-orange-700',
    badgeColor: 'bg-orange-50 text-orange-800',
  },
  {
    id: 'css',
    label: 'CSS',
    shortLabel: 'CSS',
    arabicTitle: 'التنسيق والمظهر',
    description: 'المحددات، الألوان والخطوط، طرق الربط، Pseudo-classes، و@keyframes.',
    codeHint: '{style}',
    accentClass: 'text-sky-700',
    badgeColor: 'bg-sky-50 text-sky-800',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    shortLabel: 'JavaScript',
    arabicTitle: 'البرمجة والتفاعل',
    description: 'var/let/const، النطاق، الرفع Hoisting، الدوال السهمية، DOM، وCallback.',
    codeHint: '() =>',
    accentClass: 'text-amber-700',
    badgeColor: 'bg-amber-50 text-amber-800',
  },
  {
    id: 'jquery',
    label: 'jQuery',
    shortLabel: 'jQuery',
    arabicTitle: 'مكتبة التفاعل السريع',
    description: 'المحددات بـ $، دوال الأحداث، .css()، .val()، .html()، .attr()، و.toggleClass().',
    codeHint: '$("#id")',
    accentClass: 'text-blue-700',
    badgeColor: 'bg-blue-50 text-blue-800',
  },
  {
    id: 'php',
    label: 'PHP',
    shortLabel: 'PHP',
    arabicTitle: 'برمجة الخادم',
    description: 'المتغيرات، المقارنات == و ===، المصفوفات، الدوال النصية، الحلقات، وMySQLi.',
    codeHint: '<?php',
    accentClass: 'text-indigo-700',
    badgeColor: 'bg-indigo-50 text-indigo-800',
  },
  {
    id: 'exams',
    label: 'Previous Exams',
    shortLabel: 'الامتحانات السابقة',
    arabicTitle: 'نماذج الامتحانات السابقة',
    description: 'امتحان نوفمبر 2023 بنموذج الإجابة مع بنك أسئلة اختيار من متعدد للامتحانات السابقة.',
    codeHint: '2023',
    accentClass: 'text-emerald-700',
    badgeColor: 'bg-emerald-50 text-emerald-800',
  },
];

export const QUESTIONS_BY_SECTION: Record<SectionId, Question[]> = {
  html: htmlQuestions,
  css: cssQuestions,
  javascript: jsQuestions,
  jquery: jqueryQuestions,
  php: phpQuestions,
  exams: previousExamQuestions,
};

export const ALL_QUESTIONS: Question[] = [
  ...htmlQuestions,
  ...cssQuestions,
  ...jsQuestions,
  ...jqueryQuestions,
  ...phpQuestions,
  ...previousExamQuestions,
];

export function getSectionMeta(id: SectionId): SectionMeta {
  return SECTIONS.find((s) => s.id === id) || SECTIONS[0];
}
