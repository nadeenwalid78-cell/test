export type SectionId = 'html' | 'css' | 'javascript' | 'jquery' | 'php' | 'exams';

export type QuestionType = 'mcq' | 'tf';

export type ExamSubId = 'exam2023' | 'prevMCQ';

export type VisualId =
  | 'exam2023_fig1'
  | 'exam2023_fig2'
  | 'dom_trees'
  | 'dom_code'
  | 'box_borders'
  | 'ul_output'
  | 'img_border_5px'
  | 'img_border_10px'
  | 'reg_table'
  | 'display_btn_ui'
  | 'alert_btn_ui'
  | 'key_presses_ui'
  | 'my_d_css_ui'
  | 'revise_alert_ui'
  | 'form_welcome_ui'
  | 'select_dropdown_ui'
  | 'checkbox_ui';

export interface Question {
  id: string;
  section: SectionId;
  examSub?: ExamSubId;
  type: QuestionType;
  prompt: string;
  code?: string;
  codeLang?: string;
  visual?: VisualId;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface SectionMeta {
  id: SectionId;
  label: string;
  shortLabel: string;
  arabicTitle: string;
  description: string;
  codeHint: string;
  accentClass: string;
  badgeColor: string;
}

export interface ExamSubMeta {
  id: ExamSubId;
  title: string;
  subtitle: string;
  meta: string;
}

export interface AnswerRecord {
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: number;
}

export type AnswersMap = Record<string, AnswerRecord>;
export type BookmarksMap = Record<string, boolean>;

export type ActiveView = 'home' | 'quiz' | 'mistakes';
