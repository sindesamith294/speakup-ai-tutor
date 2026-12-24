import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Mic,
  Presentation,
  Sparkles,
  UserCheck,
  Volume2,
} from 'lucide-react';
import { ADVANCED_ENGLISH_TOPICS } from '../data/advancedEnglishData';
import { AdvancedEnglishTopic, UserProgressState } from '../types';
import { pickText } from '../utils/i18n';
import { speakText } from '../utils/speech';

interface AdvancedEnglishViewProps {
  state: UserProgressState;
  onCompleteTopic: (topicId: string) => void;
}

type AdvCategory =
  | 'all'
  | 'professional'
  | 'interview'
  | 'corporate'
  | 'vocabulary'
  | 'presentation';

export const AdvancedEnglishView: React.FC<AdvancedEnglishViewProps> = ({
  state,
  onCompleteTopic,
}) => {
  const [category, setCategory] = useState<AdvCategory>('all');
  const [userDrafts, setUserDrafts] = useState<Record<string, string>>({});
  const [evaluations, setEvaluations] = useState<
    Record<string, { score: number; feedback: string }>
  >({});

  const style = state.explanationStyle;

  const visibleTopics =
    category === 'all'
      ? ADVANCED_ENGLISH_TOPICS
      : ADVANCED_ENGLISH_TOPICS.filter((t) => t.category === category);

  const handleEvaluate = (topic: AdvancedEnglishTopic) => {
    const draft = (userDrafts[topic.id] || '').trim();
    if (!draft) return;

    const lower = draft.toLowerCase();
    const hits = topic.keywords.filter((k) => lower.includes(k)).length;
    const wordCount = draft.split(/\s+/).length;
    const score = Math.min(
      98,
      Math.max(45, Math.round((hits / topic.keywords.length) * 65 + Math.min(35, wordCount * 2)))
    );

    const feedback =
      score >= 75
        ? pickText(
            style,
            `Chala baagundi! Mee answer professional ga undi (${score}%). Sample Ideal Answer tho compare chesi inka polish cheskondi.`,
            `చాలా బాగుంది! మీ వాక్య నిర్మాణం ప్రొఫెషనల్‌గా ఉంది (${score}%). క్రింద ఉన్న Sample Ideal Answer తో పోల్చి మరిన్ని పదాలు నేర్చుకోండి.`
          )
        : pickText(
            style,
            `Good try (${score}%)! Ee key words (${topic.keywords.join(', ')}) include chesi inka impactful ga rayandi.`,
            `మంచి ప్రయత్నం (${score}%)! ఈ కీవర్డ్స్ (${topic.keywords.join(', ')}) ఉపయోగించి మీ వాక్యాన్ని మరింత ప్రభావవంతంగా మార్చండి.`
          );

    setEvaluations((prev) => ({ ...prev, [topic.id]: { score, feedback } }));
    if (score >= 70) {
      onCompleteTopic(topic.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-br from-violet-950 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-7 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-violet-300">
              <Award className="w-4 h-4" /> Advanced English Mastery
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              Corporate, Interviews & Public Speaking
            </h1>
            <p className="font-telugu text-sm text-zinc-300">
              {pickText(
                style,
                'Basic English nundi C1/C2 professional level ki edagandi — Tenglish coaching tho!',
                'సాధారణ ఇంగ్లీష్ నుండి C1/C2 ప్రొఫెషనల్ స్థాయికి ఎదగండి — తెలుగు కోచింగ్‌తో!'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Tracks', icon: Sparkles },
            { id: 'professional', label: 'Professional Comm.', icon: Briefcase },
            { id: 'interview', label: 'Interview Prep', icon: UserCheck },
            { id: 'corporate', label: 'Corporate Updates', icon: Briefcase },
            { id: 'vocabulary', label: 'Advanced Vocab', icon: Award },
            { id: 'presentation', label: 'Presentations & Speaking', icon: Presentation },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCategory(item.id as AdvCategory)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                  category === item.id
                    ? 'bg-white text-indigo-950 shadow-sm'
                    : 'bg-white/10 text-zinc-200 hover:bg-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Cards */}
      <div className="space-y-5">
        {visibleTopics.map((topic) => {
          const mastered = state.modes.english.completedIds.includes(topic.id);
          const evalRes = evaluations[topic.id];
          return (
            <div
              key={topic.id}
              className="bg-white border border-zinc-200/90 rounded-2xl p-6 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                    {topic.category}
                  </span>
                  <h2 className="text-lg font-bold text-zinc-900 mt-1.5">
                    {topic.title}
                  </h2>
                  <p className="font-telugu text-sm font-semibold text-violet-700">
                    {pickText(style, topic.tenglishTitle, topic.teluguTitle)}
                  </p>
                </div>

                <button
                  onClick={() => onCompleteTopic(topic.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    mastered
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-zinc-100 hover:bg-violet-100 text-zinc-700'
                  }`}
                >
                  {mastered ? (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                    </span>
                  ) : (
                    'Mark Complete'
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-4 space-y-1.5">
                  <span className="text-xs font-bold uppercase text-zinc-500">
                    Basic / Casual Version
                  </span>
                  <p className="text-sm text-zinc-700">{topic.basicSentence}</p>
                </div>
                <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-violet-700">
                      Executive / Advanced Version
                    </span>
                    <button
                      onClick={() => speakText(topic.advancedSentence, 'en-US', 0.95)}
                      className="p-1 rounded bg-white text-violet-700 hover:bg-violet-100"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-violet-950">
                    {topic.advancedSentence}
                  </p>
                </div>
              </div>

              <p className="font-telugu text-sm text-zinc-700 leading-relaxed bg-amber-50/50 border border-amber-200/70 rounded-xl p-4">
                {pickText(style, topic.tenglishExplanation, topic.teluguExplanation)}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {topic.keyPhrases.map((kp, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <p className="text-xs font-bold text-zinc-900">{kp.phrase}</p>
                      <button
                        onClick={() => speakText(kp.phrase, 'en-US', 0.95)}
                        className="text-violet-600 hover:text-violet-800 shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-telugu text-xs text-zinc-600">
                      {pickText(style, kp.meaningTenglish, kp.meaningTelugu)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-3">
                <p className="font-telugu text-sm font-bold text-indigo-950">
                  {pickText(style, 'Try cheyyandi:', 'ప్రయత్నించండి:')}{' '}
                  {pickText(
                    style,
                    topic.practicePromptTenglish,
                    topic.practicePromptTelugu
                  )}
                </p>
                <textarea
                  rows={2}
                  value={userDrafts[topic.id] || ''}
                  onChange={(e) =>
                    setUserDrafts((prev) => ({
                      ...prev,
                      [topic.id]: e.target.value,
                    }))
                  }
                  placeholder="Write your professional response here..."
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleEvaluate(topic)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold"
                  >
                    <Mic className="w-3.5 h-3.5" /> Evaluate My Response
                  </button>
                </div>

                {evalRes && (
                  <div className="rounded-xl bg-white border border-violet-200 p-4 space-y-2">
                    <p className="font-telugu text-sm font-semibold text-violet-900">
                      {evalRes.feedback}
                    </p>
                    <div className="pt-2 border-t border-zinc-100">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-700">
                          Sample Ideal Response
                        </span>
                        <button
                          onClick={() =>
                            speakText(topic.sampleIdealAnswer, 'en-US', 0.95)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Listen
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-zinc-800 mt-1">
                        {topic.sampleIdealAnswer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
