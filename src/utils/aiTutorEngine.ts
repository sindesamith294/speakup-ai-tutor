import {
  DailySentenceExercise,
  EvaluationResult,
  LanguageMode,
} from '../types';

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[।.,!?;:'"()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTranslit(input: string): string {
  return normalizeText(input)
    .replace(/aa/g, 'a')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/dh/g, 'd')
    .replace(/th/g, 't')
    .replace(/sh/g, 's')
    .replace(/bh/g, 'b')
    .replace(/kh/g, 'k')
    .replace(/gh/g, 'g')
    .replace(/hu\b/g, 'hoon')
    .replace(/huum\b/g, 'hoon');
}

function levenshtein(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, () =>
    Array(b.length + 1).fill(0)
  );
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function wordSimilarityScore(userRaw: string, expectedList: string[], translitList?: string[]): number {
  const normUser = normalizeText(userRaw);
  if (!normUser) return 0;

  let best = 0;
  for (const exp of expectedList) {
    const normExp = normalizeText(exp);
    if (normUser === normExp) return 100;
    const maxLen = Math.max(normUser.length, normExp.length);
    if (maxLen > 0) {
      const sim = Math.round(((maxLen - levenshtein(normUser, normExp)) / maxLen) * 100);
      best = Math.max(best, sim);
    }
  }

  if (translitList) {
    const normUserT = normalizeTranslit(userRaw);
    for (const tr of translitList) {
      const normTr = normalizeTranslit(tr);
      if (normUserT === normTr) return 100;
      const maxLen = Math.max(normUserT.length, normTr.length);
      if (maxLen > 0) {
        const sim = Math.round(((maxLen - levenshtein(normUserT, normTr)) / maxLen) * 100);
        best = Math.max(best, sim);
      }
    }
  }

  return best;
}

function detectEnglishGrammarIssues(userText: string): {
  issues: string[];
  teNotes: string[];
  tenNotes: string[];
} {
  const lower = userText.toLowerCase();
  const issues: string[] = [];
  const teNotes: string[] = [];
  const tenNotes: string[] = [];

  if (/\b(i am|he is|she is|they are|we are|you are)\s+(wake|go|come|eat|drink|sleep|walk|work|study|learn|watch|play)\b/i.test(lower)) {
    issues.push('Incorrect "be + base verb" structure (e.g., "am wake up")');
    teNotes.push(
      'మీ వాక్యంలో "am/is/are + సాధారణ క్రియ (V1)" వాడారు — Simple Present లో "am/is/are" అవసరం లేదు.'
    );
    tenNotes.push(
      'Mee sentence lo "am/is/are + base verb" vaadaru — Simple Present lo "am/is/are" pettakudadu.'
    );
  }

  if (/\b\d{1,2}\s*(am|pm|o\'?clock)\b/i.test(lower) && !/\bat\s+\d{1,2}\s*(am|pm|o\'?clock)\b/i.test(lower)) {
    issues.push('Missing preposition "at" before time');
    teNotes.push('సమయానికి ముందు తప్పనిసరిగా "at" (ఉదా: at 7 AM) వాడాలి.');
    tenNotes.push('Time mundu "at" (e.g., at 7 AM) miss ayyindi.');
  }

  if (/\b(he|she|it)\s+(go|wake|walk|come|eat|work|study|play|speak)\b/i.test(lower)) {
    issues.push('Missing third-person singular "-s / -es"');
    teNotes.push('"He / She / It" వచ్చినప్పుడు Simple Present లో verb కు "-s" లేదా "-es" చేర్చాలి (goes, walks).');
    tenNotes.push('"He / She / It" vachinappudu verb ki "-s" leda "-es" add cheyyali (goes, walks).');
  }

  if (/\bdid\s+(you|i|he|she|we|they)\s+(ate|went|saw|watched|came|bought|slept|took|did)\b/i.test(lower)) {
    issues.push('Past verb used after "did"');
    teNotes.push('"Did" వాడినప్పుడు తిరిగి Past verb (V2) వాడకూడదు; Base form (V1: eat, go, watch) మాత్రమే వాడాలి.');
    tenNotes.push('"Did" vachinappudu malli V2 (ate/went) vaadakudadu; base verb V1 (eat/go) maathrame vaadali.');
  }

  if (/\bin\s+(bus|train|flight|auto)\b/i.test(lower)) {
    issues.push('Use "by bus/train" for mode of transport');
    teNotes.push('ప్రయాణ సాధనాన్ని చెప్పేటప్పుడు "in bus" బదులు "by bus" అని వాడాలి.');
    tenNotes.push('Transport mode cheppadaniki "in bus" badulu "by bus" vaadali.');
  }

  if (/\byesterday\s+night\b/i.test(lower)) {
    issues.push('Use "last night" instead of "yesterday night"');
    teNotes.push('సహజమైన ఇంగ్లీష్‌లో "yesterday night" అనకుండా "last night" అంటారు.');
    tenNotes.push('"yesterday night" kaadu, natural English lo "last night" anali.');
  }

  if (/\bsince\s+\d+\s+(hours?|days?|weeks?|months?|years?)\b/i.test(lower) || /\bsince\s+(two|three|four|five)\s+(hours?|days?|years?)\b/i.test(lower)) {
    issues.push('Use "for" with durations instead of "since"');
    teNotes.push('2 గంటలు, 3 రోజులు వంటి కాలావధి (Duration) కోసం "since" బదులు "for" వాడాలి.');
    tenNotes.push('Duration (two hours, 5 years) mundu "since" kaadu "for" vaadali.');
  }

  if (/\bi\s+am\s+\w+ing\b.*\b(for|since)\b/i.test(lower)) {
    issues.push('Use "have been + V-ing" instead of "am + V-ing" with since/for');
    teNotes.push('గతంలో మొదలై ఇప్పటికీ జరుగుతున్న పని (for/since ఉన్నప్పుడు) కోసం "am + ing" బదులు "have been + ing" వాడాలి.');
    tenNotes.push('"for/since" tho ongoing work cheppadaniki "am + ing" badulu "have been + ing" vaadali.');
  }

  if (/\blift\b|\bqueue\b|\bground floor\b/i.test(lower)) {
    issues.push('British vocabulary detected in American mode');
    teNotes.push('అమెరికన్ ఇంగ్లీష్‌లో Lift → Elevator, Queue → Line, Ground floor → First floor అని వాడాలి.');
    tenNotes.push('American English lo Lift badulu Elevator, Queue badulu Line, Ground floor badulu First floor vaadali.');
  }

  return { issues, teNotes, tenNotes };
}

function detectHindiIssues(userText: string): {
  issues: string[];
  teNotes: string[];
  tenNotes: string[];
} {
  const lower = userText.toLowerCase();
  const issues: string[] = [];
  const teNotes: string[] = [];
  const tenNotes: string[] = [];

  if (/मेरी नाम|meri naam|meri nam/i.test(lower)) {
    issues.push('"नाम" is masculine — use "मेरा नाम", not "मेरी नाम"');
    teNotes.push('"नाम (నామ్)" పుల్లింగ పదం కాబట్టి "मेरा नाम (మేరా నామ్)" అనాలి, "मेरी" వాడకూడదు.');
    tenNotes.push('"Naam" masculine word kabatti "Mera naam" anali, "Meri naam" kaadu.');
  }
  if (/(मैं|main|mai)\s+.*\s+(है|hai)\s*[।.]?$/i.test(lower) && !/(मुझे|mujhe)/i.test(lower)) {
    issues.push('Use "हूँ (hoon)" with "मैं", not "है (hai)"');
    teNotes.push('"मैं (నేను)" తో వాక్యం ఎప్పుడూ "हूँ (హూం)" తో ముగియాలి, "है (హై)" తో కాదు.');
    tenNotes.push('"Main" tho sentence end lo "hoon" raavali, "hai" tappu.');
  }
  if (/मैं\s+.*जाना है|main\s+.*jana hai/i.test(lower)) {
    issues.push('Use "मुझे ... जाना है" instead of "मैं ... जाना है"');
    teNotes.push('"నేను వెళ్లాలి" అనే అర్థానికి "मैं जाना है" కాకుండా "मुझे जाना है" వాడాలి.');
    tenNotes.push('"Nenu vellali" ki "Main jana hai" kaadu "Mujhe jana hai" vaadali.');
  }
  if (/बोलो/i.test(lower) || /\bbolo\b/i.test(lower)) {
    issues.push('Use polite "बोलिए (boliye)" instead of casual "बोलो (bolo)"');
    teNotes.push('గౌరవంగా మాట్లాడటానికి "बोलो (బోలో)" బదులు "बोलिए (బోలియే)" వాడాలి.');
    tenNotes.push('Respectful ga "bolo" badulu "boliye" vaadali.');
  }

  return { issues, teNotes, tenNotes };
}

function detectTamilIssues(userText: string): {
  issues: string[];
  teNotes: string[];
  tenNotes: string[];
} {
  const lower = userText.toLowerCase();
  const issues: string[] = [];
  const teNotes: string[] = [];
  const tenNotes: string[] = [];

  if (/நீ\s+.*இருக்கிறீர்கள்|\bnee\s+.*irukkirirgal/i.test(lower)) {
    issues.push('Mismatch between "நீ" (casual) and respectful verb');
    teNotes.push('"நீ (నీ)" తో కాకుండా "நீங்கள் (నీంగళ్)" వాడితేనే "இருக்கிறீர்கள்" సరిపోతుంది.');
    tenNotes.push('"Nee" (nuvvu) tho respectful verb match avvadu; "Neengal" vaadali.');
  }
  if (/நான்\s+தெரியும்|\bnaan\s+.*theriyum\b/i.test(lower)) {
    issues.push('Use "எனக்கு ... தெரியும்" instead of "நான் ... தெரியும்"');
    teNotes.push('"నాకు తెలుసు" అనడానికి "நான் (నేను)" కాదు "எனக்கு (నాకు)" అని వాడాలి.');
    tenNotes.push('"Naaku telusu" ki "Naan" kaadu "Enakku theriyum" anali.');
  }

  return { issues, teNotes, tenNotes };
}

export function evaluateExerciseLocally(
  exercise: DailySentenceExercise,
  userRaw: string
): EvaluationResult {
  const trimmed = userRaw.trim();
  const similarity = wordSimilarityScore(
    trimmed,
    exercise.expectedAnswers,
    exercise.transliterationAccepted
  );

  const normCombined = normalizeTranslit(trimmed) + ' ' + normalizeText(trimmed);
  const keywordHits = exercise.keywordsRequired.filter((kw) =>
    normCombined.includes(kw.toLowerCase())
  ).length;
  const keywordRatio =
    exercise.keywordsRequired.length > 0
      ? keywordHits / exercise.keywordsRequired.length
      : 1;

  let detected = { issues: [] as string[], teNotes: [] as string[], tenNotes: [] as string[] };
  if (exercise.mode === 'english' || exercise.mode === 'american') {
    detected = detectEnglishGrammarIssues(trimmed);
  } else if (exercise.mode === 'hindi') {
    detected = detectHindiIssues(trimmed);
  } else if (exercise.mode === 'tamil') {
    detected = detectTamilIssues(trimmed);
  }

  const isExactOrVeryClose =
    (similarity >= 86 || (similarity >= 72 && keywordRatio >= 0.85)) &&
    detected.issues.length === 0;

  const primaryCorrect = exercise.expectedAnswers[0];

  // Build word-by-word comparison against primary expected answer
  const expectedWords = primaryCorrect.split(/\s+/);
  const userNormWords = normalizeText(trimmed).split(' ').filter(Boolean);
  const highlightedDiff = expectedWords.map((w) => {
    const cleanW = normalizeText(w);
    const present = userNormWords.some(
      (uw) => uw === cleanW || normalizeTranslit(uw) === normalizeTranslit(cleanW)
    );
    return {
      word: w,
      status: (present ? 'ok' : 'missing') as 'ok' | 'missing',
    };
  });

  if (isExactOrVeryClose) {
    return {
      isCorrect: true,
      score: Math.max(88, similarity),
      userAnswer: trimmed,
      correctAnswer: primaryCorrect,
      advancedVersion: exercise.advancedVersion,
      verdictTitleTelugu: 'అద్భుతం! మీరు సరైన సమాధానం చెప్పారు.',
      verdictTitleTenglish: 'Super! Mee answer correct ga undi.',
      explanationTelugu: `మీ వాక్యం వ్యాకరణపరంగా సరైనది (${exercise.grammarRuleTitle}). మరింత సహజంగా మరియు అడ్వాన్స్‌డ్‌గా మాట్లాడాలంటే క్రింద ఉన్న Advanced Version ను ప్రయత్నించండి.`,
      explanationTenglish: `Mee sentence grammar correct (${exercise.grammarRuleTitle}). Inka natural & advanced ga cheppadaniki kinda unna Advanced Version try cheyyandi.`,
      detectedIssues: [],
      highlightedDiff,
    };
  }

  const combinedTe =
    detected.teNotes.length > 0
      ? `${detected.teNotes.join(' ')} \n\nనియమం (${exercise.grammarRuleTitle}): ${exercise.teluguExplanation}`
      : `${exercise.teluguExplanation}`;

  const combinedTen =
    detected.tenNotes.length > 0
      ? `${detected.tenNotes.join(' ')} \n\nRule (${exercise.grammarRuleTitle}): ${exercise.tenglishExplanation}`
      : `${exercise.tenglishExplanation}`;

  return {
    isCorrect: false,
    score: Math.min(75, Math.max(15, similarity - detected.issues.length * 12)),
    userAnswer: trimmed,
    correctAnswer: primaryCorrect,
    advancedVersion: exercise.advancedVersion,
    verdictTitleTelugu: 'తప్పు జరిగింది — పర్వాలేదు, నేర్చుకుందాం!',
    verdictTitleTenglish: 'Incorrect — Parvaledu, enduku wrong ayindo chooddam!',
    explanationTelugu: combinedTe,
    explanationTenglish: combinedTen,
    detectedIssues:
      detected.issues.length > 0
        ? detected.issues
        : [`Check word order & grammar for: ${exercise.grammarRuleTitle}`],
    highlightedDiff,
  };
}

export async function evaluateWithAI(
  exercise: DailySentenceExercise,
  userRaw: string,
  apiKey?: string
): Promise<EvaluationResult> {
  const localResult = evaluateExerciseLocally(exercise, userRaw);
  if (!apiKey || apiKey.trim().length < 10) {
    return localResult;
  }

  try {
    const prompt = `You are SpeakUp, a warm personal AI language teacher for a Telugu speaker learning ${exercise.mode}.
Telugu prompt: "${exercise.teluguPrompt}"
Reference correct answer: "${exercise.expectedAnswers[0]}"
Student typed: "${userRaw}"
Never just say wrong without explaining!
Respond ONLY with strict JSON:
{
  "isCorrect": boolean,
  "score": number (0-100),
  "correctAnswer": string,
  "advancedVersion": string,
  "explanationTelugu": string (clear explanation in Telugu script of any grammar/tense/word mistakes),
  "explanationTenglish": string (friendly Tenglish explanation of why it was wrong or why it's great),
  "detectedIssues": string[]
}`;

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey.trim()
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json' },
        }),
      }
    );

    if (!resp.ok) return localResult;
    const data = await resp.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return localResult;
    const parsed = JSON.parse(rawText);

    return {
      isCorrect: Boolean(parsed.isCorrect),
      score: typeof parsed.score === 'number' ? parsed.score : localResult.score,
      userAnswer: userRaw,
      correctAnswer: parsed.correctAnswer || localResult.correctAnswer,
      advancedVersion: parsed.advancedVersion || localResult.advancedVersion,
      verdictTitleTelugu: parsed.isCorrect
        ? 'అద్భుతం! మీరు సరైన సమాధానం చెప్పారు.'
        : 'కొంచెం మార్పు అవసరం — తప్పు ఎక్కడో చూద్దాం!',
      verdictTitleTenglish: parsed.isCorrect
        ? 'Super! Mee answer correct ga undi.'
        : 'Konchem correction avasaram — enduku wrong ayindo chooddam!',
      explanationTelugu: parsed.explanationTelugu || localResult.explanationTelugu,
      explanationTenglish:
        parsed.explanationTenglish || localResult.explanationTenglish,
      detectedIssues: Array.isArray(parsed.detectedIssues)
        ? parsed.detectedIssues
        : localResult.detectedIssues,
      highlightedDiff: localResult.highlightedDiff,
    };
  } catch {
    return localResult;
  }
}

export interface VoiceEvaluationResult {
  accuracy: number;
  fluencyScore: number;
  wpm: number;
  matchedWords: { word: string; matched: boolean }[];
  grammarIssues: string[];
  feedbackTelugu: string;
  feedbackTenglish: string;
}

export function evaluateSpokenSentence(
  targetSentence: string,
  spokenSentence: string,
  durationSeconds: number,
  mode: LanguageMode
): VoiceEvaluationResult {
  const targetWords = targetSentence.split(/\s+/).filter(Boolean);
  const spokenNorm = normalizeText(spokenSentence);
  const spokenWords = spokenNorm.split(' ').filter(Boolean);

  const matchedWords = targetWords.map((w) => {
    const clean = normalizeText(w);
    const matched = spokenWords.some(
      (sw) =>
        sw === clean ||
        normalizeTranslit(sw) === normalizeTranslit(clean) ||
        (clean.length > 3 && levenshtein(sw, clean) <= 1)
    );
    return { word: w, matched };
  });

  const hits = matchedWords.filter((m) => m.matched).length;
  const accuracy =
    targetWords.length > 0 ? Math.round((hits / targetWords.length) * 100) : 0;

  const effectiveSec = Math.max(1.5, durationSeconds);
  const wpm = Math.round((spokenWords.length / effectiveSec) * 60);
  const fluencyScore = Math.min(
    100,
    Math.round(accuracy * 0.7 + (wpm >= 75 && wpm <= 165 ? 30 : Math.max(10, 30 - Math.abs(110 - wpm) * 0.25)))
  );

  let grammarIssues: string[] = [];
  if (mode === 'english' || mode === 'american') {
    grammarIssues = detectEnglishGrammarIssues(spokenSentence).issues;
  } else if (mode === 'hindi') {
    grammarIssues = detectHindiIssues(spokenSentence).issues;
  } else if (mode === 'tamil') {
    grammarIssues = detectTamilIssues(spokenSentence).issues;
  }

  const missed = matchedWords.filter((m) => !m.matched).map((m) => m.word);

  let feedbackTelugu = '';
  let feedbackTenglish = '';

  if (accuracy >= 85 && grammarIssues.length === 0) {
    feedbackTelugu =
      'చాలా స్పష్టంగా మరియు నమ్మకంగా పలికారు! మీ ఉచ్చారణ మరియు ఫ్లూయెన్సీ అద్భుతంగా ఉన్నాయి.';
    feedbackTenglish =
      'Chala clear & confident ga palikaru! Mee pronunciation and fluency superb ga unnayi.';
  } else {
    const missedText =
      missed.length > 0 ? `మిస్ అయిన లేదా తప్పుగా పలికిన పదాలు: ${missed.join(', ')}. ` : '';
    feedbackTelugu = `${missedText}నెమ్మదిగా విని మరోసారి స్పష్టంగా పలికే ప్రయత్నం చేయండి.`;
    feedbackTenglish = `${
      missed.length > 0 ? `Missed/unclear words: ${missed.join(', ')}. ` : ''
    }Audio malli vini clear ga repeat cheyyandi.`;
  }

  return {
    accuracy,
    fluencyScore,
    wpm,
    matchedWords,
    grammarIssues,
    feedbackTelugu,
    feedbackTenglish,
  };
}
