import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Compass,
  MessageSquare,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  TAMIL_CONVERSATIONS,
  TAMIL_DAILY_EXERCISES,
  TAMIL_DAILY_VOCAB,
  TAMIL_TELUGU_BRIDGE_RULES,
} from '../data/tamilData';
import {
  DailySentenceExercise,
  EvaluationResult,
  UserProgressState,
} from '../types';
import { pickText } from '../utils/i18n';
import { speakText } from '../utils/speech';
import { SentencePracticeEngine } from './SentencePracticeEngine';

interface TamilModeViewProps {
  state: UserProgressState;
  onSentenceResult: (exercise: DailySentenceExercise, res: EvaluationResult) => void;
  onLearnVocab: (vocabId: string) => void;
  onCompleteBridgeRule: (ruleId: string) => void;
  initialExerciseId?: string | null;
}

type TamilTab = 'basics' | 'vocab' | 'practice' | 'conversations';

export const TamilModeView: React.FC<TamilModeViewProps> = ({
  state,
  onSentenceResult,
  onLearnVocab,
  onCompleteBridgeRule,
  initialExerciseId,
}) => {
  const [tab, setTab] = useState<TamilTab>(initialExerciseId ? 'practice' : 'basics');
  const tamilStats = state.modes.tamil;
  const style = state.explanationStyle;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
            Mode 4 • Tenglish to Tamil
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-900">
            {pickText(
              style,
              'Tamil Learning Through Tenglish',
              'Tamil Learning Through Telugu (తెలుగు → తమిళం)'
            )}
          </h1>
          <p className="text-sm text-zinc-500 font-telugu">
            {pickText(
              style,
              'Telugu–Tamil similar basics, easy pronunciation & daily conversations',
              'తెలుగు-తమిళ భాషా పోలికలతో ప్రాథమిక పాఠాలు, తెలుగు లిపిలో ఉచ్చారణ & సంభాషణలు'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'basics', label: 'Telugu–Tamil Basics', icon: Compass },
            { id: 'vocab', label: 'Daily Vocabulary', icon: BookOpen },
            { id: 'practice', label: 'Tenglish → Tamil Practice', icon: Sparkles },
            { id: 'conversations', label: 'Natural Conversations', icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as TamilTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  tab === item.id
                    ? 'bg-teal-600 text-white shadow-sm'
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

      {tab === 'basics' && (
        <div className="space-y-4">
          {TAMIL_TELUGU_BRIDGE_RULES.map((rule) => {
            const mastered = tamilStats.grammarMasteredIds.includes(rule.id);
            return (
              <div
                key={rule.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-telugu text-base font-bold text-zinc-900">
                    {pickText(style, rule.titleTenglish, rule.titleTelugu)}
                  </h3>
                  <button
                    onClick={() => onCompleteBridgeRule(rule.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 ${
                      mastered
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-zinc-100 hover:bg-teal-100 text-zinc-700'
                    }`}
                  >
                    {mastered ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                      </span>
                    ) : (
                      'Mark Learned'
                    )}
                  </button>
                </div>

                <p className="font-telugu text-sm text-zinc-700 leading-relaxed">
                  {pickText(style, rule.explanationTenglish, rule.explanationTelugu)}
                </p>

                <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-telugu text-xs text-zinc-600">
                      {pickText(style, 'Tenglish:', 'తెలుగు:')}{' '}
                      {pickText(style, rule.tenglishExample, rule.teluguExample)}
                    </p>
                    <p className="font-tamil text-lg font-bold text-zinc-900">
                      {rule.tamilScript}
                    </p>
                    <p className="font-telugu text-xs font-bold text-teal-800">
                      {pickText(style, 'Pronunciation:', 'తెలుగులో ఉచ్చారణ:')}{' '}
                      {pickText(style, rule.tamilPronTenglish, rule.tamilPronTelugu)}
                    </p>
                  </div>
                  <button
                    onClick={() => speakText(rule.tamilScript, 'ta-IN', 0.9)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-teal-200 text-teal-700 text-xs font-semibold hover:bg-teal-100 self-start"
                  >
                    <Volume2 className="w-4 h-4" /> Listen Tamil
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'vocab' && (
        <div className="bg-white border border-zinc-200/90 rounded-2xl overflow-hidden shadow-sm">
          <div className="px-5 py-4 border-b border-zinc-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-zinc-900">
                {pickText(
                  style,
                  'Daily Tamil Vocabulary (with Meaning & Pronunciation)',
                  'Daily Tamil Vocabulary (తెలుగు అర్థం & ఉచ్చారణతో)'
                )}
              </h2>
              <p className="text-xs text-zinc-500 font-telugu">
                {pickText(
                  style,
                  'Tamil script, pronunciation & real-life examples nerchukondi.',
                  'తమిళ లిపి, తెలుగులో ఉచ్చారణ మరియు నిజజీవిత ఉదాహరణలతో నేర్చుకోండి.'
                )}
              </p>
            </div>
            <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              {tamilStats.vocabLearnedIds.length} / {TAMIL_DAILY_VOCAB.length} Learned
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-teal-50/70 text-xs font-bold uppercase tracking-wider text-teal-900 border-b border-teal-100">
                  <th className="py-3 px-4">Tamil</th>
                  <th className="py-3 px-4">Pronunciation</th>
                  <th className="py-3 px-4">
                    {pickText(style, 'Tenglish Meaning', 'Telugu Meaning')}
                  </th>
                  <th className="py-3 px-4">Example Sentence</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-sm">
                {TAMIL_DAILY_VOCAB.map((v) => {
                  const learned = tamilStats.vocabLearnedIds.includes(v.id);
                  return (
                    <tr key={v.id} className="hover:bg-zinc-50/80 transition">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-tamil text-lg font-bold text-zinc-900">
                            {v.word}
                          </span>
                          <button
                            onClick={() => speakText(v.word, 'ta-IN', 0.9)}
                            className="p-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-700"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-[11px] text-zinc-400">
                          {v.transliteration}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-telugu font-bold text-teal-800">
                        {pickText(style, v.pronunciationTenglish, v.pronunciationTelugu)}
                      </td>
                      <td className="py-3.5 px-4 font-telugu font-semibold text-zinc-800">
                        {pickText(style, v.tenglishMeaning, v.teluguMeaning)}
                      </td>
                      <td className="py-3.5 px-4 max-w-xs">
                        <p className="font-tamil text-xs font-semibold text-zinc-800">
                          {v.exampleSentence}
                        </p>
                        <p className="font-telugu text-xs text-zinc-500">
                          {pickText(style, v.exampleTenglish, v.exampleTelugu)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onLearnVocab(v.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                            learned
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-zinc-100 hover:bg-teal-100 text-zinc-700'
                          }`}
                        >
                          {learned ? '✓ Learned' : 'Mark Learned'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'practice' && (
        <SentencePracticeEngine
          mode="tamil"
          exercises={TAMIL_DAILY_EXERCISES}
          explanationStyle={style}
          currentDay={state.currentDay}
          apiKey={state.geminiApiKey}
          completedIds={tamilStats.completedIds}
          accentColorClass="bg-teal-600 hover:bg-teal-700"
          onResult={onSentenceResult}
          initialExerciseId={initialExerciseId}
        />
      )}

      {tab === 'conversations' && (
        <div className="space-y-4">
          {TAMIL_CONVERSATIONS.map((conv) => (
            <div
              key={conv.id}
              className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-4"
            >
              <div>
                <h3 className="text-base font-bold text-zinc-900">{conv.title}</h3>
                <p className="font-telugu text-xs font-semibold text-teal-700">
                  {pickText(style, conv.tenglishTitle, conv.teluguTitle)} —{' '}
                  {pickText(style, conv.situationTenglish, conv.situationTelugu)}
                </p>
              </div>
              <div className="space-y-3">
                {conv.lines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-4 border ${
                      line.speaker === 'You'
                        ? 'bg-teal-50/60 border-teal-200'
                        : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-500">
                        {line.speaker}
                      </span>
                      <button
                        onClick={() => speakText(line.text, 'ta-IN', 0.9)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-teal-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Listen
                      </button>
                    </div>
                    <p className="font-tamil text-lg font-bold text-zinc-900 mt-1">
                      {line.text}
                    </p>
                    {(line.pronunciationTenglish || line.pronunciationTelugu) && (
                      <p className="font-telugu text-xs font-bold text-teal-800 mt-0.5">
                        {pickText(style, 'Pronunciation:', 'తెలుగులో:')}{' '}
                        {pickText(
                          style,
                          line.pronunciationTenglish,
                          line.pronunciationTelugu || ''
                        )}
                      </p>
                    )}
                    <p className="font-telugu text-xs text-zinc-600 mt-0.5">
                      {pickText(style, 'Meaning:', 'అర్థం:')}{' '}
                      {pickText(
                        style,
                        line.tenglishTranslation,
                        line.teluguTranslation
                      )}
                    </p>
                    {line.note && (
                      <p className="font-telugu text-[11px] text-amber-700 mt-1">
                        {line.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
