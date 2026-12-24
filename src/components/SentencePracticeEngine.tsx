import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  DailySentenceExercise,
  DifficultyLevel,
  EvaluationResult,
  ExplanationStyle,
  LanguageMode,
} from '../types';
import { evaluateWithAI } from '../utils/aiTutorEngine';
import { pickText } from '../utils/i18n';
import {
  getSpeechLang,
  isSpeechRecognitionSupported,
  speakText,
  SpeechRecognitionHandle,
  startListening,
} from '../utils/speech';

interface SentencePracticeEngineProps {
  mode: LanguageMode;
  exercises: DailySentenceExercise[];
  explanationStyle: ExplanationStyle;
  currentDay: number;
  apiKey?: string;
  completedIds: string[];
  accentColorClass?: string;
  onResult: (exercise: DailySentenceExercise, result: EvaluationResult) => void;
  initialExerciseId?: string | null;
}

export const SentencePracticeEngine: React.FC<SentencePracticeEngineProps> = ({
  mode,
  exercises,
  explanationStyle,
  currentDay,
  apiKey,
  completedIds,
  accentColorClass = 'bg-indigo-600 hover:bg-indigo-700',
  onResult,
  initialExerciseId,
}) => {
  const [levelFilter, setLevelFilter] = useState<'all' | DifficultyLevel>('all');
  const filtered =
    levelFilter === 'all'
      ? exercises
      : exercises.filter((e) => e.level === levelFilter);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [recHandle, setRecHandle] = useState<SpeechRecognitionHandle | null>(null);

  useEffect(() => {
    if (initialExerciseId) {
      const idx = filtered.findIndex((e) => e.id === initialExerciseId);
      if (idx >= 0) {
        setCurrentIdx(idx);
        setResult(null);
        setUserInput('');
      }
    }
  }, [initialExerciseId]);

  useEffect(() => {
    if (currentIdx >= filtered.length) {
      setCurrentIdx(0);
    }
  }, [levelFilter, filtered.length, currentIdx]);

  const exercise = filtered[currentIdx] || exercises[0];
  if (!exercise) return null;

  const isCompleted = completedIds.includes(exercise.id);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!userInput.trim()) return;
    setEvaluating(true);
    const evalRes = await evaluateWithAI(exercise, userInput, apiKey);
    setResult(evalRes);
    setEvaluating(false);
    onResult(exercise, evalRes);
  };

  const handleTrySampleMistake = () => {
    if (exercise.commonMistakeExample) {
      setUserInput(exercise.commonMistakeExample.wrong);
      setResult(null);
    }
  };

  const handleToggleMic = () => {
    setMicError(null);
    if (isListening && recHandle) {
      recHandle.stop();
      setIsListening(false);
      return;
    }
    const handle = startListening(
      getSpeechLang(mode),
      (transcript) => setUserInput(transcript),
      (err) => {
        setMicError(err);
        setIsListening(false);
      },
      () => setIsListening(false)
    );
    if (handle) {
      setRecHandle(handle);
      setIsListening(true);
    }
  };

  const handleNext = () => {
    setResult(null);
    setUserInput('');
    setShowHint(false);
    setMicError(null);
    setCurrentIdx((prev) => (prev + 1) % filtered.length);
  };

  const handleRetry = () => {
    setResult(null);
    setUserInput('');
  };

  const speechLang = getSpeechLang(mode);

  const placeholderText =
    mode === 'hindi'
      ? pickText(
          explanationStyle,
          'Hindi lo type cheyyandi (e.g. Mera naam Ram hai... leda मेरा नाम राम है...)',
          'హిందీలో టైప్ చేయండి (e.g. Mera naam Ram hai... లేదా मेरा नाम राम है...)'
        )
      : mode === 'tamil'
      ? pickText(
          explanationStyle,
          'Tamil lo type cheyyandi (e.g. Vanakkam, neengal eppadi irukkeenga?)',
          'తమిళంలో టైప్ చేయండి (e.g. Vanakkam, neengal eppadi irukkeenga?)'
        )
      : 'Type your English sentence here...';

  return (
    <div className="space-y-5">
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-zinc-200/80 rounded-2xl px-4 py-3 shadow-sm">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Level:
          </span>
          {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => {
                setLevelFilter(lvl);
                setCurrentIdx(0);
                setResult(null);
                setUserInput('');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                levelFilter === lvl
                  ? 'bg-zinc-900 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {lvl === 'all' ? 'All Levels' : lvl}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 font-semibold border border-amber-200">
            Day {exercise.day} (Your Day {currentDay})
          </span>
          <span>
            {currentIdx + 1} / {filtered.length}
          </span>
        </div>
      </div>

      {/* Main Prompt Card */}
      <div className="bg-white border border-zinc-200/90 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  exercise.level === 'beginner'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : exercise.level === 'intermediate'
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'bg-purple-50 text-purple-700 border border-purple-200'
                }`}
              >
                {exercise.level}
              </span>
              <span className="text-xs font-medium text-zinc-500">
                {exercise.grammarRuleTitle}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-500 pt-1">
              {pickText(
                explanationStyle,
                'Ee Telugu sentence ni translate cheyyandi:',
                'ఈ తెలుగు వాక్యాన్ని అనువదించండి (Translate this Telugu sentence):'
              )}
            </p>
          </div>

          {exercise.commonMistakeExample && (
            <button
              type="button"
              onClick={handleTrySampleMistake}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition shrink-0"
              title="See how the AI teacher explains a common mistake"
            >
              Test Common Mistake
            </button>
          )}
        </div>

        <div className="p-5 rounded-xl bg-gradient-to-br from-amber-50/70 via-orange-50/40 to-white border border-amber-200/70">
          <p className="font-telugu text-xl sm:text-2xl font-bold text-zinc-900 leading-relaxed">
            {pickText(
              explanationStyle,
              exercise.tenglishPrompt,
              exercise.teluguPrompt
            )}
          </p>
        </div>

        {/* Hint toggle */}
        {(exercise.tenglishHint || exercise.teluguHint) && (
          <div>
            <button
              type="button"
              onClick={() => setShowHint((s) => !s)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint
                ? pickText(explanationStyle, 'Hint Hide Cheyyi', 'సూచన దాచు (Hide Hint)')
                : pickText(explanationStyle, 'Hint Choodu (Show Hint)', 'తెలుగు సూచన చూడు (Show Telugu Hint)')}
            </button>
            {showHint && (
              <p className="mt-2 text-sm font-telugu text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
                {pickText(
                  explanationStyle,
                  exercise.tenglishHint,
                  exercise.teluguHint || ''
                )}
              </p>
            )}
          </div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <textarea
              rows={2}
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder={placeholderText}
              className="w-full rounded-xl border border-zinc-300 bg-zinc-50/60 px-4 py-3 pr-14 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {isSpeechRecognitionSupported() && (
              <button
                type="button"
                onClick={handleToggleMic}
                className={`absolute right-3 top-3 p-2 rounded-lg transition ${
                  isListening
                    ? 'bg-rose-600 text-white mic-pulse'
                    : 'bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                }`}
                title={isListening ? 'Stop listening' : 'Speak your answer'}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            )}
          </div>

          {micError && (
            <p className="text-xs text-rose-600 font-medium">{micError}</p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="submit"
                disabled={evaluating || !userInput.trim()}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm transition disabled:opacity-50 ${accentColorClass}`}
              >
                {evaluating
                  ? 'AI Checking...'
                  : pickText(
                      explanationStyle,
                      'Check Answer',
                      'సమాధానం చెక్ చేయి (Check Answer)'
                    )}
                <ArrowRight className="w-4 h-4" />
              </button>
              {result && (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-zinc-700 bg-zinc-100 hover:bg-zinc-200 transition"
                >
                  <RotateCcw className="w-4 h-4" /> Try Again
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="text-sm font-semibold text-zinc-600 hover:text-zinc-900 px-3 py-2 rounded-lg hover:bg-zinc-100 transition"
            >
              Next Sentence →
            </button>
          </div>
        </form>
      </div>

      {/* AI Teacher Feedback Card */}
      {result && (
        <div
          className={`rounded-2xl border p-6 space-y-5 shadow-sm transition-all ${
            result.isCorrect
              ? 'bg-emerald-50/60 border-emerald-200'
              : 'bg-rose-50/50 border-rose-200'
          }`}
        >
          {/* Verdict Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {result.isCorrect ? (
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              ) : (
                <div className="p-2.5 rounded-xl bg-rose-100 text-rose-700">
                  <AlertCircle className="w-6 h-6" />
                </div>
              )}
              <div>
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${
                    result.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {result.isCorrect ? 'Correct' : 'Incorrect'} • Score {result.score}%
                </span>
                <h4 className="font-telugu text-lg font-bold text-zinc-900">
                  {pickText(
                    explanationStyle,
                    result.verdictTitleTenglish,
                    result.verdictTitleTelugu
                  )}
                </h4>
              </div>
            </div>
          </div>

          {/* Correct Sentence */}
          <div className="bg-white rounded-xl border border-zinc-200 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {pickText(
                  explanationStyle,
                  'Correct Sentence',
                  'సరైన వాక్యం (Correct Sentence)'
                )}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakText(result.correctAnswer, speechLang, 0.95)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-700"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Listen
                </button>
                <button
                  type="button"
                  onClick={() => speakText(result.correctAnswer, speechLang, 0.72)}
                  className="px-2 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-600"
                >
                  0.75x
                </button>
              </div>
            </div>
            <p className="text-lg font-bold text-zinc-900">{result.correctAnswer}</p>
            {(exercise.targetPronunciationTenglish ||
              exercise.targetPronunciationTelugu) && (
              <p className="text-sm font-telugu text-indigo-700 bg-indigo-50/70 px-3 py-1.5 rounded-lg inline-block">
                {pickText(explanationStyle, 'Pronunciation:', 'తెలుగులో ఉచ్చారణ:')}{' '}
                <span className="font-semibold">
                  {pickText(
                    explanationStyle,
                    exercise.targetPronunciationTenglish,
                    exercise.targetPronunciationTelugu || ''
                  )}
                </span>
              </p>
            )}
          </div>

          {/* Tenglish / Telugu Explanation */}
          <div className="bg-white rounded-xl border border-amber-200/80 p-4 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              {pickText(
                explanationStyle,
                'AI Teacher Explanation (Tenglish)',
                'AI గురువు వివరణ (తెలుగులో)'
              )}
            </span>
            <p className="font-telugu text-sm sm:text-base text-zinc-800 leading-relaxed whitespace-pre-line">
              {pickText(
                explanationStyle,
                result.explanationTenglish,
                result.explanationTelugu
              )}
            </p>
            {result.detectedIssues.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {result.detectedIssues.map((issue, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200"
                  >
                    {issue}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Advanced / More Natural Version */}
          <div className="bg-gradient-to-r from-indigo-50 to-violet-50 rounded-xl border border-indigo-200 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <Sparkles className="w-3.5 h-3.5" />{' '}
                {pickText(
                  explanationStyle,
                  'More Natural / Advanced Version',
                  'మరింత సహజమైన / Advanced Version'
                )}
              </span>
              <button
                type="button"
                onClick={() => speakText(result.advancedVersion, speechLang, 0.95)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-indigo-100 text-xs font-semibold text-indigo-700 border border-indigo-200"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen
              </button>
            </div>
            <p className="text-base font-bold text-indigo-950">{result.advancedVersion}</p>
            {(exercise.advancedPronunciationTenglish ||
              exercise.advancedPronunciationTelugu) && (
              <p className="text-xs font-telugu text-indigo-700">
                {pickText(explanationStyle, 'Pronunciation:', 'ఉచ్చారణ:')}{' '}
                {pickText(
                  explanationStyle,
                  exercise.advancedPronunciationTenglish,
                  exercise.advancedPronunciationTelugu || ''
                )}
              </p>
            )}
          </div>

          {!result.isCorrect && (
            <p className="text-xs font-medium text-rose-700">
              {pickText(
                explanationStyle,
                'Ee mistake mee "Next-Day Mistake Review" lo save ayyindi — malli practice chesi perfect avvandi!',
                'ఈ తప్పు మీ "Next-Day Mistake Review" లో సేవ్ చేయబడింది — మళ్ళీ ప్రాక్టీస్ చేసి పక్కా చేసుకోండి!'
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
