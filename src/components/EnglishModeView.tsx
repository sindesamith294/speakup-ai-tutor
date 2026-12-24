import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Layers,
  MessageSquare,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  ENGLISH_CONVERSATIONS,
  ENGLISH_DAILY_EXERCISES,
  ENGLISH_GRAMMAR_TOPICS,
  ENGLISH_VOCAB,
} from '../data/englishData';
import {
  DailySentenceExercise,
  EvaluationResult,
  ExplanationStyle,
  GrammarTopic,
  UserProgressState,
} from '../types';
import { pickText } from '../utils/i18n';
import { speakText } from '../utils/speech';
import { SentencePracticeEngine } from './SentencePracticeEngine';

interface EnglishModeViewProps {
  state: UserProgressState;
  onSentenceResult: (exercise: DailySentenceExercise, res: EvaluationResult) => void;
  onMasterGrammar: (topicId: string) => void;
  onLearnVocab: (vocabId: string) => void;
  initialExerciseId?: string | null;
}

type EnglishTab = 'daily' | 'grammar' | 'have-family' | 'vocab-conv';

const GrammarCard: React.FC<{
  topic: GrammarTopic;
  explanationStyle: ExplanationStyle;
  isMastered: boolean;
  onMaster: (topicId: string) => void;
}> = ({ topic, explanationStyle, isMastered, onMaster }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const handleSelectOption = (qIdx: number, optIdx: number) => {
    const updated = { ...selectedAnswers, [qIdx]: optIdx };
    setSelectedAnswers(updated);
    const allCorrect = topic.quiz.every((q, idx) => updated[idx] === q.correctIndex);
    if (allCorrect) {
      onMaster(topic.id);
    }
  };

  return (
    <div className="bg-white border border-zinc-200/90 rounded-2xl p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              {topic.level}
            </span>
            {isMastered && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                <CheckCircle2 className="w-4 h-4" /> Mastered
              </span>
            )}
          </div>
          <h3 className="text-lg font-bold text-zinc-900 mt-1">{topic.title}</h3>
          <p className="font-telugu text-sm font-semibold text-indigo-700">
            {pickText(explanationStyle, topic.tenglishTitle, topic.teluguTitle)}
          </p>
        </div>

        <code className="font-mono text-xs bg-zinc-900 text-amber-300 px-3 py-1.5 rounded-lg">
          {topic.formula}
        </code>
      </div>

      <p className="font-telugu text-sm text-zinc-700 leading-relaxed bg-zinc-50 border border-zinc-200/70 rounded-xl p-4">
        {pickText(
          explanationStyle,
          topic.tenglishExplanation,
          topic.teluguExplanation
        )}
      </p>

      {/* Examples */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {topic.examples.map((ex, i) => (
          <div
            key={i}
            className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-3.5 flex items-start justify-between gap-3"
          >
            <div>
              <p className="text-sm font-bold text-zinc-900">{ex.english}</p>
              <p className="font-telugu text-xs text-zinc-600 mt-0.5">
                {pickText(explanationStyle, ex.tenglish, ex.telugu)}
              </p>
            </div>
            <button
              onClick={() => speakText(ex.english, 'en-US', 0.95)}
              className="p-1.5 rounded-lg bg-white hover:bg-indigo-100 text-indigo-700 border border-indigo-200 shrink-0"
              title="Listen"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Mini Quiz */}
      <div className="space-y-3 pt-2 border-t border-zinc-100">
        <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
          Quick Check Quiz
        </p>
        {topic.quiz.map((q, qIdx) => {
          const chosen = selectedAnswers[qIdx];
          const answered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <div key={qIdx} className="rounded-xl bg-zinc-50 border border-zinc-200 p-4 space-y-2.5">
              <p className="font-telugu text-sm font-semibold text-zinc-800">
                {pickText(explanationStyle, q.questionTenglish, q.questionTelugu)}
              </p>
              <p className="text-sm font-mono font-semibold text-indigo-900">
                {q.sentenceWithBlank}
              </p>
              <div className="flex flex-wrap gap-2">
                {q.options.map((opt, oIdx) => {
                  const isSelected = chosen === oIdx;
                  const isRightOpt = oIdx === q.correctIndex;
                  let btnClass =
                    'bg-white border-zinc-300 text-zinc-800 hover:bg-zinc-100';
                  if (answered) {
                    if (isRightOpt) {
                      btnClass =
                        'bg-emerald-100 border-emerald-400 text-emerald-900 font-bold';
                    } else if (isSelected) {
                      btnClass = 'bg-rose-100 border-rose-400 text-rose-900';
                    }
                  }
                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleSelectOption(qIdx, oIdx)}
                      className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <p
                  className={`text-xs font-telugu p-2.5 rounded-lg ${
                    isCorrect
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {isCorrect
                    ? pickText(explanationStyle, '✓ Correct! ', '✓ సరైన సమాధానం! ')
                    : pickText(explanationStyle, '✗ Incorrect! ', '✗ తప్పు! ')}
                  {pickText(
                    explanationStyle,
                    q.explanationTenglish,
                    q.explanationTelugu
                  )}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const EnglishModeView: React.FC<EnglishModeViewProps> = ({
  state,
  onSentenceResult,
  onMasterGrammar,
  onLearnVocab,
  initialExerciseId,
}) => {
  const [tab, setTab] = useState<EnglishTab>('daily');
  const englishStats = state.modes.english;
  const style = state.explanationStyle;

  const tenseAndQuestionTopics = ENGLISH_GRAMMAR_TOPICS.filter(
    (t) => t.category !== 'have-family'
  );
  const haveFamilyTopics = ENGLISH_GRAMMAR_TOPICS.filter(
    (t) => t.category === 'have-family'
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Mode 1 • Beginner to Advanced
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-900">
            {pickText(
              style,
              'English Mastery (Tenglish Explanation)',
              'English Mastery (తెలుగు ద్వారా ఇంగ్లీష్)'
            )}
          </h1>
          <p className="text-sm text-zinc-500 font-telugu">
            {pickText(
              style,
              'Daily sentences, Tenses, Have/Has/Had Been & conversation practice',
              'రోజువారీ వాక్యాలు, Tenses, Have/Has/Had Been & సంభాషణల సాధన'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'daily', label: 'Daily Sentences', icon: Sparkles },
            { id: 'grammar', label: 'Tenses & Questions', icon: GraduationCap },
            { id: 'have-family', label: 'Have / Has / Had Been', icon: Layers },
            { id: 'vocab-conv', label: 'Vocab & Conversations', icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id as EnglishTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  tab === item.id
                    ? 'bg-indigo-600 text-white shadow-sm'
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

      {tab === 'daily' && (
        <SentencePracticeEngine
          mode="english"
          exercises={ENGLISH_DAILY_EXERCISES}
          explanationStyle={style}
          currentDay={state.currentDay}
          apiKey={state.geminiApiKey}
          completedIds={englishStats.completedIds}
          onResult={onSentenceResult}
          initialExerciseId={initialExerciseId}
        />
      )}

      {tab === 'grammar' && (
        <div className="space-y-5">
          {tenseAndQuestionTopics.map((topic) => (
            <GrammarCard
              key={topic.id}
              topic={topic}
              explanationStyle={style}
              isMastered={englishStats.grammarMasteredIds.includes(topic.id)}
              onMaster={onMasterGrammar}
            />
          ))}
        </div>
      )}

      {tab === 'have-family' && (
        <div className="space-y-5">
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-6 space-y-3">
            <h2 className="text-lg font-bold">
              Have / Has / Had / Have Been / Has Been / Had Been — Quick Cheat Sheet
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              <div className="bg-white/10 rounded-xl p-3 space-y-1">
                <p className="font-bold text-amber-300">Have / Has + V3</p>
                <p>
                  {pickText(
                    style,
                    'Ippude / ippativaraku complete ayina pani',
                    'ఇప్పుడే / ఇప్పటివరకు పూర్తయిన పని'
                  )}
                </p>
                <p className="text-zinc-300">I have eaten. / She has finished.</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 space-y-1">
                <p className="font-bold text-amber-300">Had + V3</p>
                <p>
                  {pickText(
                    style,
                    'Past lo rendu panullo mundu jarigina pani',
                    'గతంలో రెండు పనుల్లో ముందు జరిగిన పని'
                  )}
                </p>
                <p className="text-zinc-300">The bus had left before I arrived.</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 space-y-1">
                <p className="font-bold text-amber-300">Have/Has/Had Been + V-ing</p>
                <p>
                  {pickText(
                    style,
                    'Oka time nundi continue avuthunna pani (since / for)',
                    'ఒక సమయం నుండి కొనసాగుతున్న పని (since / for)'
                  )}
                </p>
                <p className="text-zinc-300">I have been waiting for 2 hours.</p>
              </div>
            </div>
          </div>

          {haveFamilyTopics.map((topic) => (
            <GrammarCard
              key={topic.id}
              topic={topic}
              explanationStyle={style}
              isMastered={englishStats.grammarMasteredIds.includes(topic.id)}
              onMaster={onMasterGrammar}
            />
          ))}
        </div>
      )}

      {tab === 'vocab-conv' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vocabulary */}
          <div className="space-y-3">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" /> Essential Vocabulary
            </h2>
            {ENGLISH_VOCAB.map((v) => {
              const learned = englishStats.vocabLearnedIds.includes(v.id);
              return (
                <div
                  key={v.id}
                  className="bg-white border border-zinc-200 rounded-2xl p-4 shadow-sm space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-extrabold text-zinc-900">
                          {v.word}
                        </span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600 font-medium">
                          {v.partOfSpeech}
                        </span>
                      </div>
                      <p className="font-telugu text-sm font-semibold text-indigo-700">
                        {pickText(style, v.pronunciationTenglish, v.pronunciationTelugu)} •{' '}
                        {pickText(style, v.tenglishMeaning, v.teluguMeaning)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => speakText(v.word, 'en-US', 0.9)}
                        className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onLearnVocab(v.id)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                          learned
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                        }`}
                      >
                        {learned ? '✓ Learned' : 'Mark Learned'}
                      </button>
                    </div>
                  </div>
                  <div className="text-xs bg-zinc-50 rounded-xl p-3 border border-zinc-100">
                    <p className="font-semibold text-zinc-800">{v.exampleSentence}</p>
                    <p className="font-telugu text-zinc-600 mt-0.5">
                      {pickText(style, v.exampleTenglish, v.exampleTelugu)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Conversations */}
          <div className="space-y-4">
            <h2 className="text-base font-bold text-zinc-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" /> Daily Conversation Practice
            </h2>
            {ENGLISH_CONVERSATIONS.map((conv) => (
              <div
                key={conv.id}
                className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-3"
              >
                <div>
                  <h3 className="text-base font-bold text-zinc-900">{conv.title}</h3>
                  <p className="font-telugu text-xs font-semibold text-indigo-700">
                    {pickText(style, conv.tenglishTitle, conv.teluguTitle)}
                  </p>
                  <p className="font-telugu text-xs text-zinc-500 mt-1">
                    {pickText(style, conv.situationTenglish, conv.situationTelugu)}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {conv.lines.map((line, i) => (
                    <div
                      key={i}
                      className={`p-3.5 rounded-xl border ${
                        line.speaker === 'You'
                          ? 'bg-indigo-50/70 border-indigo-200'
                          : 'bg-zinc-50 border-zinc-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase text-zinc-500">
                          {line.speaker}
                        </span>
                        <button
                          onClick={() => speakText(line.text, 'en-US', 0.95)}
                          className="p-1 rounded-md hover:bg-white text-indigo-700"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-zinc-900 mt-0.5">
                        {line.text}
                      </p>
                      <p className="font-telugu text-xs text-zinc-600 mt-1">
                        {pickText(
                          style,
                          line.tenglishTranslation,
                          line.teluguTranslation
                        )}
                      </p>
                      {line.note && (
                        <p className="text-[11px] text-amber-700 font-medium mt-1">
                          Tip: {line.note}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
