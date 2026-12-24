import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Globe2,
  Languages,
  Mic,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AppSection, LanguageMode, UserProgressState } from '../types';
import { pickText } from '../utils/i18n';
import { calculateModeProgressPercent } from '../utils/storage';

interface DashboardViewProps {
  state: UserProgressState;
  onNavigate: (section: AppSection, exerciseId?: string) => void;
  onAdvanceDay: () => void;
  onResetProgress: () => void;
}

const MODE_CARDS: {
  mode: LanguageMode;
  section: AppSection;
  title: string;
  subtitleTenglish: string;
  subtitleTelugu: string;
  badge: string;
  color: string;
  barColor: string;
  bgTint: string;
}[] = [
  {
    mode: 'english',
    section: 'english',
    title: 'English',
    subtitleTenglish: 'Beginner → Advanced Grammar, Tenses & Daily Sentences',
    subtitleTelugu: 'Beginner → Advanced గ్రామర్, Tenses & రోజువారీ వాక్యాలు',
    badge: 'Mode 1',
    color: 'text-indigo-700',
    barColor: 'bg-indigo-600',
    bgTint: 'bg-indigo-50 border-indigo-200',
  },
  {
    mode: 'american',
    section: 'american',
    title: 'American English',
    subtitleTenglish: 'US Accent, Natural Expressions, Slang & UK vs US',
    subtitleTelugu: 'US ఉచ్చారణ, సహజమైన ఎక్స్‌ప్రెషన్స్, స్లాంగ్ & UK vs US',
    badge: 'Mode 2',
    color: 'text-blue-700',
    barColor: 'bg-blue-600',
    bgTint: 'bg-blue-50 border-blue-200',
  },
  {
    mode: 'hindi',
    section: 'hindi',
    title: 'Hindi (Tenglish → Hindi)',
    subtitleTenglish: 'Daily Words, Easy Pronunciation & Gender Rules',
    subtitleTelugu: 'రోజువారీ పదాలు, తెలుగు ఉచ్చారణ & పుల్లింగ/స్త్రీలింగ నియమాలు',
    badge: 'Mode 3',
    color: 'text-amber-700',
    barColor: 'bg-amber-600',
    bgTint: 'bg-amber-50 border-amber-200',
  },
  {
    mode: 'tamil',
    section: 'tamil',
    title: 'Tamil (Tenglish → Tamil)',
    subtitleTenglish: 'Telugu Bridge Basics, Pronunciation & Conversations',
    subtitleTelugu: 'తెలుగు పోలికలతో ప్రాథమిక పాఠాలు, ఉచ్చారణ & సంభాషణలు',
    badge: 'Mode 4',
    color: 'text-teal-700',
    barColor: 'bg-teal-600',
    bgTint: 'bg-teal-50 border-teal-200',
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  onNavigate,
  onAdvanceDay,
  onResetProgress,
}) => {
  const style = state.explanationStyle;
  const allModes: LanguageMode[] = ['english', 'american', 'hindi', 'tamil'];
  const totalCompleted = allModes.reduce(
    (sum, m) => sum + state.modes[m].completedIds.length,
    0
  );
  const totalCorrect = allModes.reduce(
    (sum, m) => sum + state.modes[m].correctCount,
    0
  );
  const totalIncorrect = allModes.reduce(
    (sum, m) => sum + state.modes[m].incorrectCount,
    0
  );
  const totalVocab = allModes.reduce(
    (sum, m) => sum + state.modes[m].vocabLearnedIds.length,
    0
  );
  const totalSpeakingMin = Math.round(
    allModes.reduce((sum, m) => sum + state.modes[m].speakingSeconds, 0) / 60
  );
  const grammarAccuracy =
    totalCorrect + totalIncorrect > 0
      ? Math.round((totalCorrect / (totalCorrect + totalIncorrect)) * 100)
      : 0;

  const pendingMistakes = state.mistakesQueue.filter((m) => !m.resolved);
  const maxWeeklyLessons = Math.max(
    5,
    ...state.weeklyActivity.map((d) => d.completedLessons)
  );

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-lg">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              Day {state.currentDay} • Personal Telugu AI Language System
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {pickText(
                style,
                'Namaskaram! Ee roju mee language practice start cheddama?',
                'నమస్కారం! ఈరోజు మీ భాషా సాధనకు సిద్ధమా?'
              )}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 font-telugu leading-relaxed">
              {pickText(
                style,
                'SpeakUp mee mistakes ni easy Tenglish lo explain chesi, correct & advanced sentences nerpisthundi. English, American English, Hindi & Tamil step-by-step nerchukundam!',
                'SpeakUp మీ తప్పులను తెలుగులో వివరించి, సరైన మరియు అడ్వాన్స్‌డ్ వాక్యాలను నేర్పుతుంది. English, American English, Hindi మరియు Tamil ఒక్కో మెట్టు పైకి వెళ్దాం.'
              )}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                onClick={() => onNavigate('english')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold transition shadow-sm"
              >
                Start Day {state.currentDay} Practice <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('voice')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold border border-white/15 transition"
              >
                <Mic className="w-4 h-4" /> AI Voice Speaking Partner
              </button>
            </div>
          </div>

          {/* Streak & Day Switcher */}
          <div className="flex sm:flex-row lg:flex-col gap-3 shrink-0">
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-zinc-300 font-medium">Daily Streak</p>
                <p className="text-2xl font-extrabold">{state.streakDays} Days</p>
              </div>
            </div>

            <button
              onClick={onAdvanceDay}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-200 text-xs font-semibold transition"
              title="Simulate moving to the next day to review yesterday's mistakes"
            >
              <Calendar className="w-4 h-4" /> Simulate Next Day (Day {state.currentDay + 1})
            </button>
          </div>
        </div>
      </div>

      {/* 4 Separate Mode Daily Progress Dashboard */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-900">
              Daily Progress Dashboard (4 Learning Modes)
            </h2>
            <p className="text-xs text-zinc-500">
              Calculated live from your completed exercises, vocabulary & grammar drills
            </p>
          </div>
          <button
            onClick={onResetProgress}
            className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 hover:text-rose-600 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Stats
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {MODE_CARDS.map((card) => {
            const pct = calculateModeProgressPercent(state, card.mode);
            const stats = state.modes[card.mode];
            return (
              <button
                key={card.mode}
                onClick={() => onNavigate(card.section)}
                className="text-left bg-white border border-zinc-200/90 hover:border-zinc-300 rounded-2xl p-5 shadow-sm hover:shadow transition group flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${card.bgTint} ${card.color}`}
                    >
                      {card.badge}
                    </span>
                    <span className="text-2xl font-extrabold text-zinc-900">
                      {pct}%
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 group-hover:text-indigo-700 transition">
                    {card.title}
                  </h3>
                  <p className="text-xs text-zinc-500 font-telugu leading-snug">
                    {pickText(style, card.subtitleTenglish, card.subtitleTelugu)}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-full h-2.5 rounded-full bg-zinc-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${card.barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 font-medium">
                    <span>Daily progress</span>
                    <span>
                      {stats.correctCount}✓ / {stats.incorrectCount}✗
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Next-Day Mistakes Review Queue */}
      <section className="bg-white border border-zinc-200/90 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-900">
                {pickText(
                  style,
                  'Smart Mistake Revision Queue (Previous Mistakes Re-Practice)',
                  'Smart Mistake Revision Queue (తప్పుల పునశ్చరణ)'
                )}
              </h2>
              <p className="text-xs text-zinc-500 font-telugu">
                {pickText(
                  style,
                  'Mundu tappu chesina sentences ni AI malli practice cheyisthundi — correct chepthe master avuthayi.',
                  'గతంలో తప్పు చేసిన వాక్యాలను AI మళ్ళీ ప్రాక్టీస్ చేయిస్తుంది — ఒక్కసారి సరిగ్గా చెబితే మాస్టర్ అవుతుంది.'
                )}
              </p>
            </div>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-zinc-100 text-zinc-700">
            {pendingMistakes.length} Pending Review
          </span>
        </div>

        {pendingMistakes.length === 0 ? (
          <div className="rounded-xl bg-zinc-50 border border-dashed border-zinc-200 p-4 text-center text-sm text-zinc-500 font-telugu">
            {pickText(
              style,
              'Prasthuthaniki pending mistakes levu! Emaina sentence wrong type chesthe ikkada revision kosam save avuthundi.',
              'ప్రస్తుతానికి పెండింగ్ తప్పులు లేవు! మీరు ఏదైనా వాక్యం తప్పు రాస్తే అది ఇక్కడ రివిజన్ కోసం సేవ్ అవుతుంది.'
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pendingMistakes.slice(0, 4).map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase text-rose-700">
                    <span>
                      {m.mode} • Added Day {m.addedOnDay}
                    </span>
                    <span>
                      {m.addedOnDay < state.currentDay ? 'Due Today!' : 'Practice Again'}
                    </span>
                  </div>
                  <p className="font-telugu text-sm font-bold text-zinc-900">
                    {pickText(style, m.tenglishPrompt, m.teluguPrompt)}
                  </p>
                  <p className="text-xs text-rose-700 line-through">
                    Your answer: {m.userWrongAnswer}
                  </p>
                  <p className="text-xs text-emerald-700 font-semibold">
                    Correct: {m.correctAnswer}
                  </p>
                </div>
                <button
                  onClick={() => onNavigate(m.mode, m.exerciseId)}
                  className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition"
                >
                  Re-Practice Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Metrics & Weekly Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-zinc-200/90 rounded-2xl p-4 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-indigo-600 text-xs font-semibold">
              <CheckCircle2 className="w-4 h-4" /> Completed Lessons
            </div>
            <p className="text-2xl font-extrabold text-zinc-900">{totalCompleted}</p>
            <p className="text-[11px] text-zinc-500">Across all 4 modes</p>
          </div>

          <div className="bg-white border border-zinc-200/90 rounded-2xl p-4 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-emerald-600 text-xs font-semibold">
              <TrendingUp className="w-4 h-4" /> Grammar Accuracy
            </div>
            <p className="text-2xl font-extrabold text-zinc-900">{grammarAccuracy}%</p>
            <p className="text-[11px] text-zinc-500">
              {totalCorrect} correct • {totalIncorrect} wrong
            </p>
          </div>

          <div className="bg-white border border-zinc-200/90 rounded-2xl p-4 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-amber-600 text-xs font-semibold">
              <BookOpen className="w-4 h-4" /> New Vocab Learned
            </div>
            <p className="text-2xl font-extrabold text-zinc-900">{totalVocab}</p>
            <p className="text-[11px] text-zinc-500">Words & expressions</p>
          </div>

          <div className="bg-white border border-zinc-200/90 rounded-2xl p-4 shadow-sm space-y-1">
            <div className="flex items-center gap-2 text-violet-600 text-xs font-semibold">
              <Clock className="w-4 h-4" /> Speaking Practice
            </div>
            <p className="text-2xl font-extrabold text-zinc-900">
              {totalSpeakingMin} min
            </p>
            <p className="text-[11px] text-zinc-500">
              {state.speakingSessions.length} voice sessions
            </p>
          </div>

          <button
            onClick={() => onNavigate('advanced')}
            className="col-span-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-2xl p-4 shadow-sm hover:opacity-95 transition text-left flex items-center justify-between"
          >
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-100">
                <Award className="w-4 h-4" /> Career & Corporate Track
              </div>
              <p className="text-base font-bold">
                Advanced English Mastery (Interviews & Presentations)
              </p>
            </div>
            <ArrowRight className="w-5 h-5 shrink-0" />
          </button>
        </div>

        {/* 7-Day Weekly Report */}
        <div className="bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
              <Languages className="w-4 h-4 text-indigo-600" /> Weekly Activity Report
            </h3>
            <p className="text-xs text-zinc-500">Last 7 days lessons completed</p>
          </div>

          <div className="flex items-end justify-between gap-2 h-32 pt-4">
            {state.weeklyActivity.map((day) => {
              const heightPct = Math.round(
                (day.completedLessons / maxWeeklyLessons) * 100
              );
              return (
                <div
                  key={day.date}
                  className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                >
                  <span className="text-[10px] font-bold text-zinc-500">
                    {day.completedLessons}
                  </span>
                  <div className="w-full max-w-[26px] h-20 bg-zinc-100 rounded-lg flex items-end overflow-hidden">
                    <div
                      className="w-full bg-indigo-500 rounded-lg transition-all duration-500"
                      style={{ height: `${Math.max(4, heightPct)}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-zinc-600">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-100">
            <span className="inline-flex items-center gap-1">
              <Globe2 className="w-3.5 h-3.5" /> 4 Modes Active
            </span>
            <span>Goal: 5 lessons/day</span>
          </div>
        </div>
      </div>
    </div>
  );
};
