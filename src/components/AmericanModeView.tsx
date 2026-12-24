import React, { useState } from 'react';
import {
  CheckCircle2,
  Ear,
  Flame,
  Globe,
  MessageCircle,
  Scale,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  AMERICAN_CONVERSATIONS,
  AMERICAN_DAILY_EXERCISES,
  AMERICAN_RULES,
} from '../data/americanData';
import {
  DailySentenceExercise,
  EvaluationResult,
  UserProgressState,
} from '../types';
import { pickText } from '../utils/i18n';
import { speakText } from '../utils/speech';
import { SentencePracticeEngine } from './SentencePracticeEngine';

interface AmericanModeViewProps {
  state: UserProgressState;
  onSentenceResult: (exercise: DailySentenceExercise, res: EvaluationResult) => void;
  onCompleteRule: (ruleId: string) => void;
  initialExerciseId?: string | null;
}

type AmericanTab = 'accent' | 'slang' | 'uk-vs-us' | 'listening-practice';

export const AmericanModeView: React.FC<AmericanModeViewProps> = ({
  state,
  onSentenceResult,
  onCompleteRule,
  initialExerciseId,
}) => {
  const [tab, setTab] = useState<AmericanTab>('accent');
  const [dictationIdx, setDictationIdx] = useState(0);
  const [dictationInput, setDictationInput] = useState('');
  const [dictationChecked, setDictationChecked] = useState<boolean | null>(null);

  const style = state.explanationStyle;
  const usStats = state.modes.american;
  const accentRules = AMERICAN_RULES.filter((r) => r.category === 'pronunciation');
  const slangAndPatternRules = AMERICAN_RULES.filter(
    (r) => r.category === 'slang' || r.category === 'patterns'
  );
  const ukVsUsRules = AMERICAN_RULES.filter((r) => r.category === 'uk-vs-us');

  const listeningDrills = [
    {
      sentence: "I'm gonna grab a cup of water before we wrap up.",
      telugu: 'మనం ముగించే ముందు నేను ఒక గ్లాసు నీళ్ళు తీసుకుంటాను.',
      tenglish: 'Manam finish chese mundu nenu oka glass water teesukuntanu.',
      hint: 'Listen for "gonna", Flap-T "wa-der", and "wrap up".',
    },
    {
      sentence: "No worries! Let's touch base on Friday.",
      telugu: 'పర్వాలేదు! శుక్రవారం ఒకసారి మాట్లాడుకుందాం.',
      tenglish: 'Parvaledu! Friday okasari maatladukundam.',
      hint: 'Listen for "No worries" and "touch base".',
    },
    {
      sentence: 'Take the elevator up to the third floor apartment.',
      telugu: 'మూడవ అంతస్తులోని అపార్ట్‌మెంట్‌కు ఎలివేటర్‌లో వెళ్ళండి.',
      tenglish: '3rd floor lo unna apartment ki elevator lo vellandi.',
      hint: 'Notice "elevator" and "apartment" instead of lift/flat.',
    },
  ];

  const activeDrill = listeningDrills[dictationIdx];

  const checkDictation = () => {
    const clean = (s: string) =>
      s
        .toLowerCase()
        .replace(/[.,!?;:'"()-]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    setDictationChecked(clean(dictationInput) === clean(activeDrill.sentence));
  };

  const renderRuleCards = (rules: typeof AMERICAN_RULES) => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {rules.map((rule) => {
        const mastered = usStats.completedIds.includes(rule.id);
        return (
          <div
            key={rule.id}
            className="bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm space-y-3.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  {rule.category}
                </span>
                <h3 className="text-base font-bold text-zinc-900 mt-1.5">
                  {rule.title}
                </h3>
              </div>

              <button
                onClick={() => onCompleteRule(rule.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition shrink-0 ${
                  mastered
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                {mastered ? (
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Practiced
                  </span>
                ) : (
                  'Mark Practiced'
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-800">American (US)</span>
                  <button
                    onClick={() => speakText(rule.exampleUs, 'en-US', 0.95)}
                    className="p-1 rounded bg-white text-blue-700 hover:bg-blue-100"
                    title="Hear US Accent"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-sm font-bold text-zinc-900 mt-1">
                  {rule.americanForm}
                </p>
                <p className="font-telugu text-blue-700 font-semibold mt-0.5">
                  {pickText(style, rule.pronunciationTenglish, rule.pronunciationTelugu)}
                </p>
              </div>

              {rule.britishOrFormalForm && (
                <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-600">
                      British / Formal
                    </span>
                    <button
                      onClick={() =>
                        speakText(rule.britishOrFormalForm || '', 'en-GB', 0.95)
                      }
                      className="p-1 rounded bg-white text-zinc-700 hover:bg-zinc-200"
                      title="Hear UK / Formal Accent"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-zinc-700 mt-1">
                    {rule.britishOrFormalForm}
                  </p>
                </div>
              )}
            </div>

            <p className="font-telugu text-sm text-zinc-700 leading-relaxed">
              {pickText(style, rule.tenglishExplanation, rule.teluguExplanation)}
            </p>

            <div className="rounded-xl bg-zinc-50 border border-zinc-200/70 p-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-zinc-900">"{rule.exampleUs}"</p>
                <p className="font-telugu text-xs text-zinc-600 mt-0.5">
                  {pickText(style, rule.exampleTenglish, rule.exampleTelugu)}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => speakText(rule.exampleUs, 'en-US', 0.95)}
                  className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                >
                  US 1x
                </button>
                <button
                  onClick={() => speakText(rule.exampleUs, 'en-US', 0.72)}
                  className="px-2 py-1.5 rounded-lg bg-zinc-200 text-zinc-700 text-xs font-semibold hover:bg-zinc-300"
                >
                  0.75x
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Mode 2 • Dedicated Accent & Fluency Lab
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-900">
            American English Mastery
          </h1>
          <p className="text-sm text-zinc-500 font-telugu">
            {pickText(
              style,
              'American accent, natural speaking patterns, slang & UK vs US differences',
              'అమెరికన్ ఉచ్చారణ, సహజమైన స్పీకింగ్ ప్యాటర్న్స్, స్లాంగ్ & UK vs US తేడాలు'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'accent', label: 'Pronunciation & Accent', icon: Globe },
            { id: 'slang', label: 'Patterns & Slang', icon: Flame },
            { id: 'uk-vs-us', label: 'British vs American', icon: Scale },
            { id: 'listening-practice', label: 'Listening & Practice', icon: Ear },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as AmericanTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  tab === item.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'accent' && renderRuleCards(accentRules)}
      {tab === 'slang' && renderRuleCards(slangAndPatternRules)}
      {tab === 'uk-vs-us' && renderRuleCards(ukVsUsRules)}

      {tab === 'listening-practice' && (
        <div className="space-y-6">
          {/* Interactive Listening & Dictation */}
          <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
                  <Ear className="w-5 h-5 text-blue-600" />
                  American Listening & Dictation Challenge
                </h2>
                <p className="font-telugu text-xs text-zinc-500">
                  {pickText(
                    style,
                    'Audio vini meeru vinna American sentence ni type cheyyandi (leda slow 0.75x tho vinandi).',
                    'ఆడియో విని మీరు విన్న అమెరికన్ వాక్యాన్ని టైప్ చేయండి (లేదా నెమ్మదిగా 0.75x తో వినండి).'
                  )}
                </p>
              </div>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
                Clip {dictationIdx + 1} / {listeningDrills.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => speakText(activeDrill.sentence, 'en-US', 0.98)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
              >
                <Volume2 className="w-4 h-4" /> Play Natural US Audio
              </button>
              <button
                onClick={() => speakText(activeDrill.sentence, 'en-US', 0.72)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 text-sm font-semibold"
              >
                Slow 0.75x
              </button>
            </div>

            <p className="text-xs text-amber-700 font-medium">
              Hint: {activeDrill.hint}
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={dictationInput}
                onChange={(e) => setDictationInput(e.target.value)}
                placeholder="Type what you heard in American English..."
                className="flex-1 rounded-xl border border-zinc-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
              />
              <button
                onClick={checkDictation}
                className="px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-sm font-semibold hover:bg-zinc-800"
              >
                Verify
              </button>
              <button
                onClick={() => {
                  setDictationIdx((p) => (p + 1) % listeningDrills.length);
                  setDictationInput('');
                  setDictationChecked(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-zinc-100 text-zinc-700 text-sm font-semibold hover:bg-zinc-200"
              >
                Next →
              </button>
            </div>

            {dictationChecked !== null && (
              <div
                className={`rounded-xl p-4 text-sm border ${
                  dictationChecked
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <p className="font-bold">
                  {dictationChecked
                    ? pickText(style, '✓ Spot on! Correct ga identify chesaru!', '✓ సరిగ్గా గుర్తించారు! (Spot on!)')
                    : pickText(style, '✗ Konchem miss ayyindi — correct sentence choodandi:', '✗ పూర్తిగా మ్యాచ్ కాలేదు — అసలు వాక్యం చూడండి:')}
                </p>
                <p className="font-bold mt-1">{activeDrill.sentence}</p>
                <p className="font-telugu text-xs mt-0.5">
                  {pickText(style, activeDrill.tenglish, activeDrill.telugu)}
                </p>
              </div>
            )}
          </div>

          {/* Everyday US Conversations */}
          {AMERICAN_CONVERSATIONS.map((conv) => (
            <div
              key={conv.id}
              className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-3"
            >
              <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-blue-600" />
                {conv.title} —{' '}
                <span className="font-telugu text-blue-700 text-sm">
                  {pickText(style, conv.tenglishTitle, conv.teluguTitle)}
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {conv.lines.map((line, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-700">
                        {line.speaker}
                      </span>
                      <button
                        onClick={() => speakText(line.text, 'en-US', 0.95)}
                        className="p-1 rounded hover:bg-white text-blue-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-sm font-bold text-zinc-900">{line.text}</p>
                    {(line.pronunciationTenglish || line.pronunciationTelugu) && (
                      <p className="font-telugu text-xs text-blue-700">
                        {pickText(
                          style,
                          line.pronunciationTenglish,
                          line.pronunciationTelugu || ''
                        )}
                      </p>
                    )}
                    <p className="font-telugu text-xs text-zinc-600">
                      {pickText(style, line.tenglishTranslation, line.teluguTranslation)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Sentence Transformation Practice */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600" /> American Style Sentence Practice
            </h2>
            <SentencePracticeEngine
              mode="american"
              exercises={AMERICAN_DAILY_EXERCISES}
              explanationStyle={style}
              currentDay={state.currentDay}
              apiKey={state.geminiApiKey}
              completedIds={usStats.completedIds}
              accentColorClass="bg-blue-600 hover:bg-blue-700"
              onResult={onSentenceResult}
              initialExerciseId={initialExerciseId}
            />
          </div>
        </div>
      )}
    </div>
  );
};
