import React, { useRef, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { LanguageMode, UserProgressState } from '../types';
import {
  evaluateSpokenSentence,
  VoiceEvaluationResult,
} from '../utils/aiTutorEngine';
import { pickText } from '../utils/i18n';
import {
  getSpeechLang,
  isSpeechRecognitionSupported,
  speakText,
  SpeechRecognitionHandle,
  startListening,
} from '../utils/speech';

interface VoicePartnerViewProps {
  state: UserProgressState;
  onRecordSession: (
    mode: LanguageMode,
    prompt: string,
    spokenText: string,
    accuracy: number,
    wpm: number,
    durationSeconds: number
  ) => void;
}

const VOICE_PROMPTS: Record<
  LanguageMode,
  { text: string; telugu: string; tenglish: string; pronTelugu?: string; pronTenglish?: string }[]
> = {
  english: [
    {
      text: 'I usually wake up at 7 AM every morning.',
      telugu: 'నేను సాధారణంగా ప్రతిరోజూ ఉదయం 7 గంటలకు లేస్తాను.',
      tenglish: 'Nenu usual ga prathiroju udayam 7 gantalaku lesthanu.',
    },
    {
      text: 'I have been working on this project for two hours.',
      telugu: 'నేను గత రెండు గంటలుగా ఈ ప్రాజెక్ట్ మీద పని చేస్తున్నాను.',
      tenglish: 'Nenu gatha 2 hours ga ee project meeda pani chesthunnanu.',
    },
    {
      text: 'Could you please reschedule our meeting to tomorrow?',
      telugu: 'దయచేసి మన మీటింగ్‌ను రేపటికి వాయిదా వేయగలరా?',
      tenglish: 'Dayachesi mana meeting ni repatiki reschedule cheyagalara?',
    },
  ],
  american: [
    {
      text: "I'm gonna grab a bottle of water before we wrap up.",
      telugu: 'మనం ముగించే ముందు నేను ఒక నీళ్ల బాటిల్ తీసుకుంటాను.',
      tenglish: 'Manam finish chese mundu nenu oka water bottle teesukuntanu.',
      pronTelugu: 'ఐమ్ గనా గ్రాబ్ ఎ బాడల్ ఆఫ్ వాడర్ బిఫోర్ వి రాప్ అప్.',
      pronTenglish: 'Aim ganaa grab a bodal of wa-dar before wi wrap up.',
    },
    {
      text: "No worries! Let's touch base after the meeting.",
      telugu: 'పర్వాలేదు! మీటింగ్ తర్వాత మాట్లాడుకుందాం.',
      tenglish: 'Parvaledu! Meeting tarvata maatladukundam.',
      pronTelugu: 'నో వరీస్! లెట్స్ టచ్ బేస్ ఆఫ్టర్ ద మీడింగ్.',
      pronTenglish: 'No wa-rees! Lets touch base aaf-tar da mee-ding.',
    },
  ],
  hindi: [
    {
      text: 'मेरा नाम राम है और मैं हिंदी सीख रहा हूँ।',
      telugu: 'నా పేరు రామ్ మరియు నేను హిందీ నేర్చుకుంటున్నాను.',
      tenglish: 'Naa peru Ram mariyu nenu Hindi nerchukuntunnanu.',
      pronTelugu: 'మేరా నామ్ రామ్ హై ఔర్ మైం హిందీ సీఖ్ రహా హూం.',
      pronTenglish: 'Mera naam Ram hai aur main Hindi seekh raha hoon.',
    },
    {
      text: 'कृपया थोड़ा धीरे बोलिए, मैं समझने की कोशिश कर रहा हूँ।',
      telugu: 'దయచేసి కొంచెం నెమ్మదిగా మాట్లాడండి, నేను అర్థం చేసుకోవడానికి ప్రయత్నిస్తున్నాను.',
      tenglish: 'Dayachesi konchem nemmadiga maatladandi, nenu ardham chesukovadaniki try chesthunnanu.',
      pronTelugu: 'కృపయా థోడా ధీరే బోలియే, మైం సమఝ్నే కీ కోశిష్ కర్ రహా హూం.',
      pronTenglish: 'Kripya thoda dheere boliye, main samajhne ki koshish kar raha hoon.',
    },
  ],
  tamil: [
    {
      text: 'வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?',
      telugu: 'నమస్కారం! మీరు ఎలా ఉన్నారు?',
      tenglish: 'Namaskaram! Meeru ela unnaru?',
      pronTelugu: 'వణక్కమ్! నీంగళ్ ఎప్పడి ఇరుక్కిరీర్గళ్?',
      pronTenglish: 'Vanakkam! Neengal eppadi irukkirirgal?',
    },
    {
      text: 'தயவுசெய்து மெதுவாகப் பேசுங்கள்.',
      telugu: 'దయచేసి నెమ్మదిగా మాట్లాడండి.',
      tenglish: 'Dayachesi nemmadiga maatladandi.',
      pronTelugu: 'దయవుసెయ్దు మెదువాగప్ పేసుంగళ్.',
      pronTenglish: 'Dhayavuseidhu medhuvaaga pesungal.',
    },
  ],
};

export const VoicePartnerView: React.FC<VoicePartnerViewProps> = ({
  state,
  onRecordSession,
}) => {
  const [mode, setMode] = useState<LanguageMode>('english');
  const [promptIdx, setPromptIdx] = useState(0);
  const [customTarget, setCustomTarget] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [evalResult, setEvalResult] = useState<VoiceEvaluationResult | null>(null);
  const [attemptHistory, setAttemptHistory] = useState<
    { attempt: number; accuracy: number; wpm: number; text: string }[]
  >([]);

  const style = state.explanationStyle;
  const recRef = useRef<SpeechRecognitionHandle | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const prompts = VOICE_PROMPTS[mode];
  const currentPrompt = prompts[promptIdx % prompts.length];
  const targetSentence = customTarget.trim() || currentPrompt.text;
  const speechLang = getSpeechLang(mode);

  const handleStartStopMic = () => {
    setErrorMsg(null);
    if (isRecording && recRef.current) {
      recRef.current.stop();
      setIsRecording(false);
      return;
    }

    setSpokenText('');
    setEvalResult(null);
    startTimeRef.current = Date.now();

    const handle = startListening(
      speechLang,
      (transcript) => setSpokenText(transcript),
      (err) => {
        setErrorMsg(err);
        setIsRecording(false);
      },
      () => setIsRecording(false)
    );

    if (handle) {
      recRef.current = handle;
      setIsRecording(true);
    }
  };

  const handleAnalyze = () => {
    if (!spokenText.trim()) return;
    const elapsedSec = Math.max(2, (Date.now() - startTimeRef.current) / 1000);
    const result = evaluateSpokenSentence(
      targetSentence,
      spokenText,
      elapsedSec,
      mode
    );
    setEvalResult(result);
    setAttemptHistory((prev) => [
      {
        attempt: prev.length + 1,
        accuracy: result.accuracy,
        wpm: result.wpm,
        text: spokenText,
      },
      ...prev,
    ]);
    onRecordSession(
      mode,
      targetSentence,
      spokenText,
      result.accuracy,
      result.wpm,
      Math.round(elapsedSec)
    );
  };

  const handleRepeat = () => {
    setSpokenText('');
    setEvalResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-zinc-200/90 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-violet-600">
            AI Voice Speaking Partner
          </span>
          <h1 className="text-2xl font-extrabold text-zinc-900">
            Speak, Listen & Perfect Your Pronunciation
          </h1>
          <p className="text-sm text-zinc-500 font-telugu">
            {pickText(
              style,
              'Mic dwara maatladandi — grammar, pronunciation & fluency ni AI ventane check chesthundi.',
              'మైక్రోఫోన్ ద్వారా మాట్లాడండి — వ్యాకరణం, ఉచ్చారణ & ఫ్లూయెన్సీని AI వెంటనే చెక్ చేస్తుంది.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['english', 'american', 'hindi', 'tamil'] as LanguageMode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setPromptIdx(0);
                setCustomTarget('');
                setSpokenText('');
                setEvalResult(null);
                setAttemptHistory([]);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold capitalize transition ${
                mode === m
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
              }`}
            >
              {m === 'american' ? 'American US' : m}
            </button>
          ))}
        </div>
      </div>

      {/* Prompt + Audio Player Card */}
      <div className="bg-white border border-zinc-200/90 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Step 1: Listen & Read Aloud ({speechLang})
          </span>
          <div className="flex items-center gap-2">
            {prompts.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setPromptIdx(idx);
                  setCustomTarget('');
                  handleRepeat();
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  promptIdx === idx && !customTarget
                    ? 'bg-violet-100 text-violet-800'
                    : 'bg-zinc-100 text-zinc-600'
                }`}
              >
                Sentence {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-violet-50 via-indigo-50/50 to-white border border-violet-200 p-5 space-y-3">
          <p className="text-xl sm:text-2xl font-bold text-zinc-900">
            {targetSentence}
          </p>
          {!customTarget && (currentPrompt.pronTenglish || currentPrompt.pronTelugu) && (
            <p className="font-telugu text-sm font-bold text-violet-700">
              {pickText(style, 'Pronunciation:', 'తెలుగులో ఉచ్చారణ:')}{' '}
              {pickText(
                style,
                currentPrompt.pronTenglish,
                currentPrompt.pronTelugu || ''
              )}
            </p>
          )}
          {!customTarget && (
            <p className="font-telugu text-sm text-zinc-600">
              {pickText(style, 'Meaning:', 'అర్థం:')}{' '}
              {pickText(style, currentPrompt.tenglish, currentPrompt.telugu)}
            </p>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => speakText(targetSentence, speechLang, 0.95)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold"
            >
              <Volume2 className="w-4 h-4" /> Listen Correct Pronunciation
            </button>
            <button
              onClick={() => speakText(targetSentence, speechLang, 0.7)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-violet-200 hover:bg-violet-100 text-violet-800 text-xs font-semibold"
            >
              Slow 0.7x
            </button>
          </div>
        </div>

        {/* Custom Sentence Override */}
        <div>
          <label className="text-xs font-semibold text-zinc-500">
            Or practice your own custom sentence:
          </label>
          <input
            type="text"
            value={customTarget}
            onChange={(e) => setCustomTarget(e.target.value)}
            placeholder="Type any custom sentence to practice speaking..."
            className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
          />
        </div>

        {/* Step 2: Mic Recording */}
        <div className="pt-2 border-t border-zinc-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Step 2: Tap Mic & Speak Clearly
              </p>
              <p className="text-xs text-zinc-500 font-telugu mt-0.5">
                {isSpeechRecognitionSupported()
                  ? pickText(
                      style,
                      'Mic button click chesi pai sentence ni palakandi (leda kinda type chesi check cheyyandi).',
                      'మైక్ బటన్ నొక్కి పై వాక్యాన్ని పలకండి (లేదా క్రింద టైప్ చేసి చెక్ చేయండి).'
                    )
                  : pickText(
                      style,
                      'Mee browser lo Live Mic support ledu — Chrome use cheyyandi leda kinda type chesi check cheyyandi.',
                      'మీ బ్రౌజర్‌లో Live Mic సపోర్ట్ లేదు — Chrome వాడండి లేదా క్రింద టైప్ చేసి చెక్ చేయండి.'
                    )}
              </p>
            </div>

            <button
              onClick={handleStartStopMic}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white transition shadow-sm ${
                isRecording
                  ? 'bg-rose-600 hover:bg-rose-700 mic-pulse'
                  : 'bg-zinc-900 hover:bg-zinc-800'
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="w-4 h-4" /> Stop Recording
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" /> Start Speaking
                </>
              )}
            </button>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
              {errorMsg}
            </p>
          )}

          <textarea
            rows={2}
            value={spokenText}
            onChange={(e) => setSpokenText(e.target.value)}
            placeholder="Your recognized speech will appear here (you can also edit/type to test)..."
            className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-3 text-base focus:bg-white focus:border-violet-500 focus:outline-none"
          />

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleAnalyze}
              disabled={!spokenText.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold disabled:opacity-50"
            >
              <Activity className="w-4 h-4" /> Check Pronunciation & Fluency
            </button>
            <button
              onClick={handleRepeat}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-sm font-semibold"
            >
              <RotateCcw className="w-4 h-4" /> Repeat Sentence
            </button>
          </div>
        </div>
      </div>

      {/* Evaluation Results */}
      {evalResult && (
        <div className="bg-white border border-violet-200 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-violet-50 border border-violet-200 p-4">
              <p className="text-xs font-semibold text-violet-700">
                Pronunciation Match
              </p>
              <p className="text-3xl font-extrabold text-violet-950">
                {evalResult.accuracy}%
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-xs font-semibold text-emerald-700">
                Fluency Score
              </p>
              <p className="text-3xl font-extrabold text-emerald-950">
                {evalResult.fluencyScore}%
              </p>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
              <p className="text-xs font-semibold text-amber-700">
                Speaking Speed
              </p>
              <p className="text-3xl font-extrabold text-amber-950">
                {evalResult.wpm} WPM
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Word-by-Word Pronunciation Check
            </p>
            <div className="flex flex-wrap gap-2">
              {evalResult.matchedWords.map((mw, i) => (
                <span
                  key={i}
                  className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${
                    mw.matched
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-rose-50 border-rose-200 text-rose-800'
                  }`}
                >
                  {mw.word} {mw.matched ? '✓' : '✗'}
                </span>
              ))}
            </div>
          </div>

          {evalResult.grammarIssues.length > 0 && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800 space-y-1">
              <p className="font-bold">Grammar Issues Detected:</p>
              {evalResult.grammarIssues.map((g, i) => (
                <p key={i}>• {g}</p>
              ))}
            </div>
          )}

          <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-4 space-y-1">
            <p className="text-xs font-bold uppercase text-violet-700 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> AI Voice Coach Feedback
            </p>
            <p className="font-telugu text-sm text-zinc-800 leading-relaxed">
              {pickText(
                style,
                evalResult.feedbackTenglish,
                evalResult.feedbackTelugu
              )}
            </p>
          </div>
        </div>
      )}

      {attemptHistory.length > 0 && (
        <div className="bg-white border border-zinc-200 rounded-2xl p-5 shadow-sm space-y-3">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Repeat Practice Progress
          </h3>
          <div className="space-y-2">
            {attemptHistory.map((item) => (
              <div
                key={item.attempt}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-zinc-50 border border-zinc-200 px-4 py-2.5 text-xs"
              >
                <span className="font-bold text-zinc-700">
                  Attempt #{item.attempt}
                </span>
                <span className="text-zinc-600 truncate max-w-md">
                  "{item.text}"
                </span>
                <span className="font-bold text-violet-700">
                  {item.accuracy}% match • {item.wpm} WPM
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
