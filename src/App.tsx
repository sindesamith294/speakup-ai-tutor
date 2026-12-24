import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Download,
  Flame,
  Globe,
  KeyRound,
  Languages,
  LayoutDashboard,
  Menu,
  Mic,
  Settings,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { AdvancedEnglishView } from './components/AdvancedEnglishView';
import { AmericanModeView } from './components/AmericanModeView';
import { DashboardView } from './components/DashboardView';
import { EnglishModeView } from './components/EnglishModeView';
import { HindiModeView } from './components/HindiModeView';
import { TamilModeView } from './components/TamilModeView';
import { VoicePartnerView } from './components/VoicePartnerView';
import {
  AppSection,
  DailySentenceExercise,
  EvaluationResult,
  LanguageMode,
  UserProgressState,
} from './types';
import { pickText } from './utils/i18n';
import {
  addOrUpdateMistake,
  calculateModeProgressPercent,
  getInitialProgressState,
  loadProgressState,
  saveProgressState,
  updateTodayActivity,
} from './utils/storage';

export function App() {
  const [state, setState] = useState<UserProgressState>(() => loadProgressState());
  const [section, setSection] = useState<AppSection>('dashboard');
  const [focusedExerciseId, setFocusedExerciseId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [apiKeyDraft, setApiKeyDraft] = useState(state.geminiApiKey);
  const [installPrompt, setInstallPrompt] = useState<{
    prompt: () => Promise<void>;
  } | null>(null);
  const [mobileTipOpen, setMobileTipOpen] = useState(false);

  const style = state.explanationStyle;

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    saveProgressState(state);
  }, [state]);

  const handleNavigate = (target: AppSection, exerciseId?: string) => {
    setSection(target);
    setFocusedExerciseId(exerciseId || null);
    setMobileMenuOpen(false);
  };

  const handleSentenceResult = (
    exercise: DailySentenceExercise,
    res: EvaluationResult
  ) => {
    setState((prev) => {
      const modeStats = prev.modes[exercise.mode];
      const completedSet = new Set(modeStats.completedIds);
      if (res.isCorrect) {
        completedSet.add(exercise.id);
      }

      let updatedMistakes = prev.mistakesQueue;
      if (res.isCorrect) {
        updatedMistakes = updatedMistakes.map((m) =>
          m.exerciseId === exercise.id
            ? { ...m, resolved: true, reviewCount: m.reviewCount + 1 }
            : m
        );
      } else {
        updatedMistakes = addOrUpdateMistake(updatedMistakes, {
          exerciseId: exercise.id,
          mode: exercise.mode,
          teluguPrompt: exercise.teluguPrompt,
          tenglishPrompt: exercise.tenglishPrompt,
          userWrongAnswer: res.userAnswer,
          correctAnswer: res.correctAnswer,
          teluguExplanation: res.explanationTelugu,
          tenglishExplanation: res.explanationTenglish,
          addedOnDay: prev.currentDay,
        });
      }

      const nextState: UserProgressState = {
        ...prev,
        modes: {
          ...prev.modes,
          [exercise.mode]: {
            ...modeStats,
            completedIds: Array.from(completedSet),
            correctCount: modeStats.correctCount + (res.isCorrect ? 1 : 0),
            incorrectCount: modeStats.incorrectCount + (res.isCorrect ? 0 : 1),
          },
        },
        mistakesQueue: updatedMistakes,
      };

      return updateTodayActivity(nextState, {
        completedLessons: res.isCorrect ? 1 : 0,
        correctAnswers: res.isCorrect ? 1 : 0,
        incorrectAnswers: res.isCorrect ? 0 : 1,
      });
    });
  };

  const handleLearnVocab = (mode: LanguageMode, vocabId: string) => {
    setState((prev) => {
      const m = prev.modes[mode];
      if (m.vocabLearnedIds.includes(vocabId)) return prev;
      const next: UserProgressState = {
        ...prev,
        modes: {
          ...prev.modes,
          [mode]: {
            ...m,
            vocabLearnedIds: [...m.vocabLearnedIds, vocabId],
          },
        },
      };
      return updateTodayActivity(next, { completedLessons: 1 });
    });
  };

  const handleMasterGrammar = (mode: LanguageMode, topicId: string) => {
    setState((prev) => {
      const m = prev.modes[mode];
      if (m.grammarMasteredIds.includes(topicId)) return prev;
      const next: UserProgressState = {
        ...prev,
        modes: {
          ...prev.modes,
          [mode]: {
            ...m,
            grammarMasteredIds: [...m.grammarMasteredIds, topicId],
          },
        },
      };
      return updateTodayActivity(next, { completedLessons: 1, correctAnswers: 1 });
    });
  };

  const handleCompleteModeUnit = (mode: LanguageMode, unitId: string) => {
    setState((prev) => {
      const m = prev.modes[mode];
      if (m.completedIds.includes(unitId)) return prev;
      const next: UserProgressState = {
        ...prev,
        modes: {
          ...prev.modes,
          [mode]: {
            ...m,
            completedIds: [...m.completedIds, unitId],
            correctCount: m.correctCount + 1,
          },
        },
      };
      return updateTodayActivity(next, { completedLessons: 1, correctAnswers: 1 });
    });
  };

  const handleRecordVoiceSession = (
    mode: LanguageMode,
    prompt: string,
    spokenText: string,
    accuracy: number,
    wpm: number,
    durationSeconds: number
  ) => {
    setState((prev) => {
      const m = prev.modes[mode];
      const next: UserProgressState = {
        ...prev,
        modes: {
          ...prev.modes,
          [mode]: {
            ...m,
            speakingSeconds: m.speakingSeconds + durationSeconds,
          },
        },
        speakingSessions: [
          {
            id: `vs-${Date.now()}`,
            mode,
            prompt,
            spokenText,
            accuracy,
            wpm,
            timestamp: new Date().toISOString(),
          },
          ...prev.speakingSessions.slice(0, 19),
        ],
      };
      return updateTodayActivity(next, {
        speakingMinutes: durationSeconds / 60,
        completedLessons: accuracy >= 75 ? 1 : 0,
      });
    });
  };

  const navItems: {
    id: AppSection;
    label: string;
    sublabel?: string;
    icon: React.ElementType;
  }[] = [
    {
      id: 'dashboard',
      label: 'Daily Dashboard',
      sublabel: 'Progress & Mistakes',
      icon: LayoutDashboard,
    },
    {
      id: 'english',
      label: '1. English',
      sublabel: `${calculateModeProgressPercent(state, 'english')}% • Beginner–Adv`,
      icon: BookOpen,
    },
    {
      id: 'american',
      label: '2. American English',
      sublabel: `${calculateModeProgressPercent(state, 'american')}% • Accent & Slang`,
      icon: Globe,
    },
    {
      id: 'hindi',
      label: '3. Hindi',
      sublabel: `${calculateModeProgressPercent(state, 'hindi')}% • ${pickText(
        style,
        'Tenglish → Hindi',
        'తెలుగు → హిందీ'
      )}`,
      icon: Languages,
    },
    {
      id: 'tamil',
      label: '4. Tamil',
      sublabel: `${calculateModeProgressPercent(state, 'tamil')}% • ${pickText(
        style,
        'Tenglish → Tamil',
        'తెలుగు → తమిళం'
      )}`,
      icon: Languages,
    },
    {
      id: 'voice',
      label: 'AI Voice Partner',
      sublabel: 'Mic & Pronunciation',
      icon: Mic,
    },
    {
      id: 'advanced',
      label: 'Advanced English',
      sublabel: 'Interviews & Corporate',
      icon: Award,
    },
  ];

  const pendingMistakesCount = state.mistakesQueue.filter((m) => !m.resolved).length;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-zinc-900 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-zinc-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center font-extrabold shadow-sm">
            S
          </div>
          <div>
            <p className="text-sm font-extrabold leading-tight">SpeakUp</p>
            <p className="text-[11px] text-zinc-500 font-telugu">
              {pickText(style, 'Mee Personal AI Tutor', 'మీ తెలుగు AI ట్యూటర్')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {installPrompt ? (
            <button
              onClick={async () => {
                await installPrompt.prompt();
                setInstallPrompt(null);
              }}
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white"
            >
              <Download className="w-3.5 h-3.5" /> Install
            </button>
          ) : (
            <button
              onClick={() => setMobileTipOpen(true)}
              className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200"
              title="Install as Mobile App"
            >
              <Smartphone className="w-3.5 h-3.5" /> App
            </button>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <Flame className="w-3.5 h-3.5" /> {state.streakDays}d
          </span>
          <button
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="p-2 rounded-xl border border-zinc-200 bg-zinc-50"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-zinc-200/90 flex flex-col justify-between p-4 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        <div className="space-y-5 overflow-y-auto">
          {/* Brand */}
          <div className="flex items-center justify-between px-2 pt-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center text-lg font-extrabold shadow-sm">
                S
              </div>
              <div>
                <h1 className="text-base font-extrabold tracking-tight text-zinc-900">
                  SpeakUp
                </h1>
                <p className="font-telugu text-[11px] font-semibold text-indigo-700">
                  {pickText(style, 'Personal Tenglish AI Tutor', 'తెలుగు వ్యక్తిగత AI గురువు')}
                </p>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-zinc-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${
                    active
                      ? 'bg-zinc-900 text-white shadow-sm'
                      : 'text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-amber-300' : 'text-zinc-500'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">{item.label}</p>
                    {item.sublabel && (
                      <p
                        className={`text-[11px] truncate ${
                          active ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {item.sublabel}
                      </p>
                    )}
                  </div>
                  {item.id === 'dashboard' && pendingMistakesCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                      {pendingMistakesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Controls: Explanation Style + AI Settings */}
        <div className="space-y-3 pt-4 border-t border-zinc-100">
          <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Language Mode
            </p>
            <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-lg border border-amber-200">
              <button
                onClick={() =>
                  setState((p) => ({ ...p, explanationStyle: 'tenglish' }))
                }
                className={`py-1 rounded-md text-xs font-bold transition ${
                  state.explanationStyle === 'tenglish'
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-600'
                }`}
              >
                Tenglish
              </button>
              <button
                onClick={() =>
                  setState((p) => ({ ...p, explanationStyle: 'telugu' }))
                }
                className={`py-1 rounded-md text-xs font-bold font-telugu transition ${
                  state.explanationStyle === 'telugu'
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-600'
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              setApiKeyDraft(state.geminiApiKey);
              setSettingsOpen(true);
            }}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold text-zinc-700 transition"
          >
            <span className="inline-flex items-center gap-2">
              <Settings className="w-4 h-4" /> AI Tutor Settings
            </span>
            <span
              className={`w-2 h-2 rounded-full ${
                state.geminiApiKey ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 pb-24 sm:p-6 sm:pb-24 lg:p-8 lg:pb-8 max-w-6xl mx-auto w-full">
        {section === 'dashboard' && (
          <DashboardView
            state={state}
            onNavigate={handleNavigate}
            onAdvanceDay={() =>
              setState((p) => ({ ...p, currentDay: p.currentDay + 1 }))
            }
            onResetProgress={() => {
              setState(getInitialProgressState());
            }}
          />
        )}

        {section === 'english' && (
          <EnglishModeView
            state={state}
            onSentenceResult={handleSentenceResult}
            onMasterGrammar={(topicId) => handleMasterGrammar('english', topicId)}
            onLearnVocab={(vocabId) => handleLearnVocab('english', vocabId)}
            initialExerciseId={focusedExerciseId}
          />
        )}

        {section === 'american' && (
          <AmericanModeView
            state={state}
            onSentenceResult={handleSentenceResult}
            onCompleteRule={(ruleId) => handleCompleteModeUnit('american', ruleId)}
            initialExerciseId={focusedExerciseId}
          />
        )}

        {section === 'hindi' && (
          <HindiModeView
            state={state}
            onSentenceResult={handleSentenceResult}
            onLearnVocab={(vocabId) => handleLearnVocab('hindi', vocabId)}
            onCompleteGenderLesson={(lessonId) =>
              handleMasterGrammar('hindi', lessonId)
            }
            initialExerciseId={focusedExerciseId}
          />
        )}

        {section === 'tamil' && (
          <TamilModeView
            state={state}
            onSentenceResult={handleSentenceResult}
            onLearnVocab={(vocabId) => handleLearnVocab('tamil', vocabId)}
            onCompleteBridgeRule={(ruleId) => handleMasterGrammar('tamil', ruleId)}
            initialExerciseId={focusedExerciseId}
          />
        )}

        {section === 'voice' && (
          <VoicePartnerView
            state={state}
            onRecordSession={handleRecordVoiceSession}
          />
        )}

        {section === 'advanced' && (
          <AdvancedEnglishView
            state={state}
            onCompleteTopic={(topicId) =>
              handleCompleteModeUnit('english', topicId)
            }
          />
        )}
      </main>

      {/* Mobile Bottom App Bar */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur border-t border-zinc-200 px-1 py-1.5 flex items-center justify-around shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
      >
        {[
          { id: 'dashboard' as AppSection, label: 'Home', icon: LayoutDashboard },
          { id: 'english' as AppSection, label: 'English', icon: BookOpen },
          { id: 'american' as AppSection, label: 'US', icon: Globe },
          { id: 'hindi' as AppSection, label: 'Hindi', icon: Languages },
          { id: 'tamil' as AppSection, label: 'Tamil', icon: Languages },
          { id: 'voice' as AppSection, label: 'Voice', icon: Mic },
        ].map((item) => {
          const Icon = item.icon;
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition ${
                active ? 'text-indigo-600 bg-indigo-50' : 'text-zinc-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile App Install Instructions Modal */}
      {mobileTipOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 border border-zinc-200">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-indigo-600" /> Install SpeakUp on Mobile
              </h3>
              <button
                onClick={() => setMobileTipOpen(false)}
                className="p-1 rounded-lg hover:bg-zinc-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs text-zinc-700 leading-relaxed">
              <p className="font-semibold text-zinc-900">
                Android (Chrome):
              </p>
              <p>
                Browser top-right 3 dots (⋮) click chesi <strong>&ldquo;Add to Home screen&rdquo;</strong> / <strong>&ldquo;Install app&rdquo;</strong> tap cheyyandi.
              </p>
              <p className="font-semibold text-zinc-900 pt-1">
                iPhone (Safari):
              </p>
              <p>
                Bottom Share button tap chesi <strong>&ldquo;Add to Home Screen&rdquo;</strong> select cheyyandi.
              </p>
            </div>
            <button
              onClick={() => setMobileTipOpen(false)}
              className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {/* Optional Gemini API Settings Modal */}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 border border-zinc-200">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-zinc-900 flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-indigo-600" /> Smart AI Teacher Settings
              </h3>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1 rounded-lg hover:bg-zinc-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-600 font-telugu leading-relaxed">
              {pickText(
                style,
                'SpeakUp lo built-in Tenglish AI grammar engine offline lo kuda work avuthundi. Extra ga meeru kavali ante Gemini API Key enter chesi live AI feedback activate cheyyavachu (optional).',
                'SpeakUp లో బిల్ట్-ఇన్ తెలుగు AI గ్రామర్ ఇంజిన్ ఆఫ్‌లైన్‌లో కూడా పనిచేస్తుంది. అదనంగా మీరు కోరుకుంటే Gemini API Key ఇచ్చి లైవ్ AI మూల్యాంకనాన్ని యాక్టివేట్ చేయవచ్చు (optional).'
              )}
            </p>
            <div>
              <label className="text-xs font-semibold text-zinc-700">
                Gemini API Key (Optional)
              </label>
              <input
                type="password"
                value={apiKeyDraft}
                onChange={(e) => setApiKeyDraft(e.target.value)}
                placeholder="AIza..."
                className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSettingsOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setState((p) => ({ ...p, geminiApiKey: apiKeyDraft.trim() }));
                  setSettingsOpen(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
