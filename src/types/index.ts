export type LanguageMode = 'english' | 'american' | 'hindi' | 'tamil';
export type AppSection =
  | 'dashboard'
  | 'english'
  | 'american'
  | 'hindi'
  | 'tamil'
  | 'voice'
  | 'advanced';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';
export type ExplanationStyle = 'telugu' | 'tenglish';

export interface DailySentenceExercise {
  id: string;
  day: number;
  mode: LanguageMode;
  level: DifficultyLevel;
  teluguPrompt: string;
  tenglishPrompt: string;
  teluguHint?: string;
  tenglishHint?: string;
  expectedAnswers: string[];
  transliterationAccepted?: string[];
  targetPronunciationTelugu?: string;
  targetPronunciationTenglish?: string;
  advancedVersion: string;
  advancedPronunciationTelugu?: string;
  advancedPronunciationTenglish?: string;
  grammarRuleTitle: string;
  teluguExplanation: string;
  tenglishExplanation: string;
  commonMistakeExample?: {
    wrong: string;
    whyWrongTelugu: string;
    whyWrongTenglish: string;
  };
  keywordsRequired: string[];
}

export interface MistakeItem {
  id: string;
  exerciseId: string;
  mode: LanguageMode;
  teluguPrompt: string;
  tenglishPrompt: string;
  userWrongAnswer: string;
  correctAnswer: string;
  teluguExplanation: string;
  tenglishExplanation: string;
  addedOnDay: number;
  reviewCount: number;
  resolved: boolean;
}

export interface EvaluationResult {
  isCorrect: boolean;
  score: number;
  userAnswer: string;
  correctAnswer: string;
  advancedVersion: string;
  verdictTitleTelugu: string;
  verdictTitleTenglish: string;
  explanationTelugu: string;
  explanationTenglish: string;
  detectedIssues: string[];
  highlightedDiff?: {
    word: string;
    status: 'ok' | 'missing' | 'extra' | 'wrong';
  }[];
}

export interface GrammarTopic {
  id: string;
  category: 'tenses' | 'have-family' | 'questions' | 'sentence-formation';
  title: string;
  teluguTitle: string;
  tenglishTitle: string;
  level: DifficultyLevel;
  formula: string;
  teluguExplanation: string;
  tenglishExplanation: string;
  examples: {
    english: string;
    telugu: string;
    tenglish: string;
    highlight: string;
  }[];
  quiz: {
    questionTelugu: string;
    questionTenglish: string;
    sentenceWithBlank: string;
    options: string[];
    correctIndex: number;
    explanationTelugu: string;
    explanationTenglish: string;
  }[];
}

export interface VocabItem {
  id: string;
  mode: LanguageMode;
  word: string;
  pronunciationTelugu: string;
  pronunciationTenglish: string;
  transliteration: string;
  teluguMeaning: string;
  tenglishMeaning: string;
  partOfSpeech: string;
  exampleSentence: string;
  exampleTelugu: string;
  exampleTenglish: string;
  level: DifficultyLevel;
  genderNote?: string;
  genderNoteTenglish?: string;
}

export interface ConversationDialogue {
  id: string;
  mode: LanguageMode;
  title: string;
  teluguTitle: string;
  tenglishTitle: string;
  situationTelugu: string;
  situationTenglish: string;
  level: DifficultyLevel;
  lines: {
    speaker: string;
    text: string;
    pronunciationTelugu?: string;
    pronunciationTenglish?: string;
    transliteration?: string;
    teluguTranslation: string;
    tenglishTranslation: string;
    note?: string;
  }[];
}

export interface AmericanRule {
  id: string;
  category: 'pronunciation' | 'slang' | 'patterns' | 'uk-vs-us';
  title: string;
  americanForm: string;
  britishOrFormalForm?: string;
  pronunciationTelugu: string;
  pronunciationTenglish: string;
  teluguMeaning: string;
  tenglishMeaning: string;
  teluguExplanation: string;
  tenglishExplanation: string;
  exampleUs: string;
  exampleTelugu: string;
  exampleTenglish: string;
}

export interface AdvancedEnglishTopic {
  id: string;
  category:
    | 'professional'
    | 'interview'
    | 'corporate'
    | 'vocabulary'
    | 'presentation';
  title: string;
  teluguTitle: string;
  tenglishTitle: string;
  basicSentence: string;
  advancedSentence: string;
  teluguExplanation: string;
  tenglishExplanation: string;
  keyPhrases: {
    phrase: string;
    meaningTelugu: string;
    meaningTenglish: string;
  }[];
  practicePromptTelugu: string;
  practicePromptTenglish: string;
  sampleIdealAnswer: string;
  keywords: string[];
}

export interface DailyActivityLog {
  date: string;
  label: string;
  completedLessons: number;
  correctAnswers: number;
  incorrectAnswers: number;
  speakingMinutes: number;
}

export interface ModeStats {
  completedIds: string[];
  correctCount: number;
  incorrectCount: number;
  vocabLearnedIds: string[];
  grammarMasteredIds: string[];
  speakingSeconds: number;
}

export interface UserProgressState {
  currentDay: number;
  streakDays: number;
  lastActiveDate: string;
  explanationStyle: ExplanationStyle;
  preferredLevel: DifficultyLevel;
  geminiApiKey: string;
  modes: Record<LanguageMode, ModeStats>;
  mistakesQueue: MistakeItem[];
  weeklyActivity: DailyActivityLog[];
  speakingSessions: {
    id: string;
    mode: LanguageMode;
    prompt: string;
    spokenText: string;
    accuracy: number;
    wpm: number;
    timestamp: string;
  }[];
}
