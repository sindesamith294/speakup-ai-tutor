import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  Users,
  Volume2,
} from 'lucide-react';
import {
  HINDI_CONVERSATIONS,
  HINDI_DAILY_EXERCISES,
  HINDI_DAILY_VOCAB,
  HINDI_GENDER_LESSONS,
} from '../data/hindiData';
import {
  DailySentenceExercise,
  EvaluationResult,
  UserProgressState,
} from '../types';
import { pickText } from '../utils/i18n';
import { speakText } from '../utils/speech';
import { SentencePracticeEngine } from './SentencePracticeEngine';

interface HindiModeViewProps {
  state: UserProgressState;
  onSentenceResult: (exercise: DailySentenceExercise, res: EvaluationResult) => void;
  onLearnVocab: (vocabId: string) => void;
  onCompleteGenderLesson: (lessonId: string) => void;
  initialExerciseId?: string | null;
}

type HindiTab = 'vocab' | 'practice' | 'gender' | 'conversations';

export const HindiModeView: React.FC<HindiModeViewProps> = ({
  state,
  onSentenceResult,
  onLearnVocab,
  onCompleteGenderLesson,
  initialExerciseId,
}) => {
  const [tab, setTab] = useState<HindiTab>(initialExerciseId ? 'practice' : 'vocab');
  const [genderView, setGenderView] = useState<'masculine' | 'feminine'>('masculine');
  const hindiStats = state.modes.hindi;
  const style = state.explanationStyle;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Mode 3 • Tenglish to Hindi
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-900">
            {pickText(
              style,
              'Hindi Learning Through Tenglish',
              'Hindi Learning Through Telugu (తెలుగు → హిందీ)'
            )}
          </h1>
          <p className="text-sm text-zinc-500 font-telugu">
            {pickText(
              style,
              'Daily Hindi words, easy pronunciation, masculine/feminine rules & speaking practice',
              'రోజువారీ హిందీ పదాలు, తెలుగు లిపిలో ఉచ్చారణ, పుల్లింగ/స్త్రీలింగ నియమాలు & మాట్లాడే సాధన'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'vocab', label: 'Daily Vocabulary', icon: BookOpen },
            { id: 'practice', label: 'Tenglish → Hindi Practice', icon: Sparkles },
            { id: 'gender', label: 'Masculine & Feminine', icon: Users },
            { id: 'conversations', label: 'Daily Conversations', icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as HindiTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  tab === item.id
                    ? 'bg-amber-600 text-white shadow-sm'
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

      {tab === 'vocab' && (
        <div className="space-y-4">
          <div className="bg-white border border-zinc-200/90 rounded-2xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-zinc-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-zinc-900">
                  {pickText(
                    style,
                    'Hindi Daily Vocabulary (with Meaning & Pronunciation)',
                    'Hindi Daily Vocabulary (తెలుగు అర్థం & ఉచ్చారణతో)'
                  )}
                </h2>
                <p className="text-xs text-zinc-500 font-telugu">
                  {pickText(
                    style,
                    'Prathi Hindi word pronunciation vinandi & easy meaning choodandi.',
                    'ప్రతి హిందీ పదాన్ని వినండి మరియు తెలుగు లిపిలో ఎలా పలకాలో చూడండి.'
                  )}
                </p>
              </div>
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                {hindiStats.vocabLearnedIds.length} / {HINDI_DAILY_VOCAB.length} Learned
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-amber-50/70 text-xs font-bold uppercase tracking-wider text-amber-900 border-b border-amber-100">
                    <th className="py-3 px-4">Hindi</th>
                    <th className="py-3 px-4">Pronunciation</th>
                    <th className="py-3 px-4">
                      {pickText(style, 'Tenglish Meaning', 'Telugu Meaning')}
                    </th>
                    <th className="py-3 px-4">Example & Gender Note</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-sm">
                  {HINDI_DAILY_VOCAB.map((v) => {
                    const learned = hindiStats.vocabLearnedIds.includes(v.id);
                    return (
                      <tr key={v.id} className="hover:bg-zinc-50/80 transition">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-hindi text-lg font-bold text-zinc-900">
                              {v.word}
                            </span>
                            <button
                              onClick={() => speakText(v.word, 'hi-IN', 0.9)}
                              className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700"
                              title="Listen Hindi pronunciation"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[11px] text-zinc-400">
                            {v.transliteration}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-telugu font-bold text-amber-800">
                          {pickText(style, v.pronunciationTenglish, v.pronunciationTelugu)}
                        </td>
                        <td className="py-3.5 px-4 font-telugu font-semibold text-zinc-800">
                          {pickText(style, v.tenglishMeaning, v.teluguMeaning)}
                        </td>
                        <td className="py-3.5 px-4 max-w-xs">
                          <p className="font-hindi text-xs font-semibold text-zinc-800">
                            {v.exampleSentence}
                          </p>
                          <p className="font-telugu text-xs text-zinc-500">
                            {pickText(style, v.exampleTenglish, v.exampleTelugu)}
                          </p>
                          {(v.genderNoteTenglish || v.genderNote) && (
                            <p className="font-telugu text-[11px] text-amber-700 mt-0.5 font-medium">
                              {pickText(style, v.genderNoteTenglish, v.genderNote || '')}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => onLearnVocab(v.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                              learned
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-zinc-100 hover:bg-amber-100 text-zinc-700'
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
        </div>
      )}

      {tab === 'practice' && (
        <SentencePracticeEngine
          mode="hindi"
          exercises={HINDI_DAILY_EXERCISES}
          explanationStyle={style}
          currentDay={state.currentDay}
          apiKey={state.geminiApiKey}
          completedIds={hindiStats.completedIds}
          accentColorClass="bg-amber-600 hover:bg-amber-700"
          onResult={onSentenceResult}
          initialExerciseId={initialExerciseId}
        />
      )}

      {tab === 'gender' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-telugu text-sm text-amber-950 font-semibold">
              {pickText(
                style,
                'Hindi lo Masculine (Abbayi) & Feminine (Ammayi) forms compare chesi choodandi:',
                'హిందీలో పుల్లింగం (Masculine) మరియు స్త్రీలింగం (Feminine) తేడాలను పోల్చి చూడండి:'
              )}
            </p>
            <div className="inline-flex rounded-xl bg-white p-1 border border-amber-200">
              <button
                onClick={() => setGenderView('masculine')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  genderView === 'masculine'
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-600'
                }`}
              >
                {pickText(style, 'Masculine (Abbayi)', 'పుల్లింగం (Masculine)')}
              </button>
              <button
                onClick={() => setGenderView('feminine')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  genderView === 'feminine'
                    ? 'bg-pink-600 text-white'
                    : 'text-zinc-600'
                }`}
              >
                {pickText(style, 'Feminine (Ammayi)', 'స్త్రీలింగం (Feminine)')}
              </button>
            </div>
          </div>

          {HINDI_GENDER_LESSONS.map((lesson) => {
            const activeSide = lesson[genderView];
            const mastered = hindiStats.grammarMasteredIds.includes(lesson.id);
            return (
              <div
                key={lesson.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="font-telugu text-sm font-bold text-zinc-900">
                    {pickText(style, lesson.ruleTenglish, lesson.ruleTelugu)}
                  </p>
                  <button
                    onClick={() => onCompleteGenderLesson(lesson.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 ${
                      mastered
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-zinc-100 hover:bg-amber-100 text-zinc-700'
                    }`}
                  >
                    {mastered ? (
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Understood
                      </span>
                    ) : (
                      'Got It ✓'
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div
                    className={`rounded-xl p-4 border transition ${
                      genderView === 'masculine'
                        ? 'bg-blue-50/70 border-blue-300 ring-2 ring-blue-500/20'
                        : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-700">
                        {pickText(style, 'Masculine (Male)', 'పుల్లింగం (Masculine)')}
                      </span>
                      <button
                        onClick={() => speakText(lesson.masculine.hindi, 'hi-IN', 0.9)}
                        className="p-1 rounded bg-white text-blue-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-hindi text-lg font-bold text-zinc-900 mt-1">
                      {lesson.masculine.hindi}
                    </p>
                    <p className="font-telugu text-xs font-semibold text-blue-800 mt-1">
                      {pickText(
                        style,
                        lesson.masculine.pronTenglish,
                        lesson.masculine.pronTelugu
                      )}
                    </p>
                    <p className="font-telugu text-xs text-zinc-600">
                      {pickText(
                        style,
                        lesson.masculine.meaningTenglish,
                        lesson.masculine.meaningTelugu
                      )}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-4 border transition ${
                      genderView === 'feminine'
                        ? 'bg-pink-50/70 border-pink-300 ring-2 ring-pink-500/20'
                        : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-pink-700">
                        {pickText(style, 'Feminine (Female)', 'స్త్రీలింగం (Feminine)')}
                      </span>
                      <button
                        onClick={() => speakText(lesson.feminine.hindi, 'hi-IN', 0.9)}
                        className="p-1 rounded bg-white text-pink-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-hindi text-lg font-bold text-zinc-900 mt-1">
                      {lesson.feminine.hindi}
                    </p>
                    <p className="font-telugu text-xs font-semibold text-pink-800 mt-1">
                      {pickText(
                        style,
                        lesson.feminine.pronTenglish,
                        lesson.feminine.pronTelugu
                      )}
                    </p>
                    <p className="font-telugu text-xs text-zinc-600">
                      {pickText(
                        style,
                        lesson.feminine.meaningTenglish,
                        lesson.feminine.meaningTelugu
                      )}
                    </p>
                  </div>
                </div>

                <p className="text-xs font-telugu text-amber-800 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200">
                  Tip: {pickText(style, lesson.tipTenglish, lesson.tipTelugu)} (Selected preview:{' '}
                  {pickText(style, activeSide.pronTenglish, activeSide.pronTelugu)})
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'conversations' && (
        <div className="space-y-4">
          {HINDI_CONVERSATIONS.map((conv) => (
            <div
              key={conv.id}
              className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-4"
            >
              <div>
                <h3 className="text-base font-bold text-zinc-900">{conv.title}</h3>
                <p className="font-telugu text-xs font-semibold text-amber-700">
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
                        ? 'bg-amber-50/60 border-amber-200'
                        : 'bg-zinc-50 border-zinc-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-zinc-500">
                        {line.speaker}
                      </span>
                      <button
                        onClick={() => speakText(line.text, 'hi-IN', 0.9)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-zinc-200 text-xs font-semibold text-amber-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Listen
                      </button>
                    </div>
                    <p className="font-hindi text-lg font-bold text-zinc-900 mt-1">
                      {line.text}
                    </p>
                    {(line.pronunciationTenglish || line.pronunciationTelugu) && (
                      <p className="font-telugu text-xs font-bold text-amber-800 mt-0.5">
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
