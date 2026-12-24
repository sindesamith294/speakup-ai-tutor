import {
  DailyActivityLog,
  LanguageMode,
  MistakeItem,
  ModeStats,
  UserProgressState,
} from '../types';
import { ENGLISH_DAILY_EXERCISES, ENGLISH_GRAMMAR_TOPICS, ENGLISH_VOCAB } from '../data/englishData';
import { AMERICAN_DAILY_EXERCISES, AMERICAN_RULES } from '../data/americanData';
import { HINDI_DAILY_EXERCISES, HINDI_DAILY_VOCAB, HINDI_GENDER_LESSONS } from '../data/hindiData';
import { TAMIL_DAILY_EXERCISES, TAMIL_DAILY_VOCAB, TAMIL_TELUGU_BRIDGE_RULES } from '../data/tamilData';

const STORAGE_KEY = 'speakup_telugu_tutor_v1';

function getTodayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function buildInitialWeek(): DailyActivityLog[] {
  const days: DailyActivityLog[] = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      label: dayNames[d.getDay()],
      completedLessons: 0,
      correctAnswers: 0,
      incorrectAnswers: 0,
      speakingMinutes: 0,
    });
  }
  return days;
}

const emptyModeStats = (): ModeStats => ({
  completedIds: [],
  correctCount: 0,
  incorrectCount: 0,
  vocabLearnedIds: [],
  grammarMasteredIds: [],
  speakingSeconds: 0,
});

export function getInitialProgressState(): UserProgressState {
  return {
    currentDay: 1,
    streakDays: 0,
    lastActiveDate: '',
    explanationStyle: 'tenglish',
    preferredLevel: 'beginner',
    geminiApiKey: '',
    modes: {
      english: emptyModeStats(),
      american: emptyModeStats(),
      hindi: emptyModeStats(),
      tamil: emptyModeStats(),
    },
    mistakesQueue: [],
    weeklyActivity: buildInitialWeek(),
    speakingSessions: [],
  };
}

export function loadProgressState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialProgressState();
    const parsed = JSON.parse(raw) as UserProgressState;
    return {
      ...getInitialProgressState(),
      ...parsed,
      modes: {
        english: { ...emptyModeStats(), ...parsed.modes?.english },
        american: { ...emptyModeStats(), ...parsed.modes?.american },
        hindi: { ...emptyModeStats(), ...parsed.modes?.hindi },
        tamil: { ...emptyModeStats(), ...parsed.modes?.tamil },
      },
    };
  } catch {
    return getInitialProgressState();
  }
}

export function saveProgressState(state: UserProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function getModeTotalUnits(mode: LanguageMode): number {
  switch (mode) {
    case 'english':
      return (
        ENGLISH_DAILY_EXERCISES.length +
        ENGLISH_GRAMMAR_TOPICS.length +
        ENGLISH_VOCAB.length
      );
    case 'american':
      return AMERICAN_DAILY_EXERCISES.length + AMERICAN_RULES.length;
    case 'hindi':
      return (
        HINDI_DAILY_EXERCISES.length +
        HINDI_DAILY_VOCAB.length +
        HINDI_GENDER_LESSONS.length
      );
    case 'tamil':
      return (
        TAMIL_DAILY_EXERCISES.length +
        TAMIL_DAILY_VOCAB.length +
        TAMIL_TELUGU_BRIDGE_RULES.length
      );
  }
}

export function calculateModeProgressPercent(
  state: UserProgressState,
  mode: LanguageMode
): number {
  const m = state.modes[mode];
  const uniqueCompleted = new Set([
    ...m.completedIds,
    ...m.vocabLearnedIds,
    ...m.grammarMasteredIds,
  ]).size;
  const total = getModeTotalUnits(mode);
  if (total === 0) return 0;
  return Math.min(100, Math.round((uniqueCompleted / total) * 100));
}

export function updateTodayActivity(
  state: UserProgressState,
  delta: Partial<Omit<DailyActivityLog, 'date' | 'label'>>
): UserProgressState {
  const today = getTodayISO();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let weekly = [...state.weeklyActivity];
  let idx = weekly.findIndex((d) => d.date === today);

  if (idx === -1) {
    weekly = [
      ...weekly.slice(1),
      {
        date: today,
        label: dayNames[new Date().getDay()],
        completedLessons: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        speakingMinutes: 0,
      },
    ];
    idx = weekly.length - 1;
  }

  const current = weekly[idx];
  weekly[idx] = {
    ...current,
    completedLessons: current.completedLessons + (delta.completedLessons || 0),
    correctAnswers: current.correctAnswers + (delta.correctAnswers || 0),
    incorrectAnswers: current.incorrectAnswers + (delta.incorrectAnswers || 0),
    speakingMinutes: Number(
      (current.speakingMinutes + (delta.speakingMinutes || 0)).toFixed(1)
    ),
  };

  let streakDays = state.streakDays;
  if (state.lastActiveDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yISO = yesterday.toISOString().slice(0, 10);
    streakDays = state.lastActiveDate === yISO ? streakDays + 1 : Math.max(1, streakDays);
  }

  return {
    ...state,
    streakDays,
    lastActiveDate: today,
    weeklyActivity: weekly,
  };
}

export function addOrUpdateMistake(
  queue: MistakeItem[],
  item: Omit<MistakeItem, 'id' | 'reviewCount' | 'resolved'>
): MistakeItem[] {
  const existingIdx = queue.findIndex((m) => m.exerciseId === item.exerciseId);
  if (existingIdx >= 0) {
    const updated = [...queue];
    updated[existingIdx] = {
      ...updated[existingIdx],
      userWrongAnswer: item.userWrongAnswer,
      addedOnDay: item.addedOnDay,
      resolved: false,
    };
    return updated;
  }
  return [
    {
      ...item,
      id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      reviewCount: 0,
      resolved: false,
    },
    ...queue,
  ];
}
