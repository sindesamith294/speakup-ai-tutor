import {
  ConversationDialogue,
  DailySentenceExercise,
  VocabItem,
} from '../types';

export const HINDI_DAILY_VOCAB: VocabItem[] = [
  {
    id: 'hi-v1',
    mode: 'hindi',
    word: 'अच्छा',
    pronunciationTelugu: 'అచ్చా',
    pronunciationTenglish: 'achha',
    transliteration: 'achha',
    teluguMeaning: 'మంచి / బాగుంది',
    tenglishMeaning: 'Manchi / Baagundi',
    partOfSpeech: 'Adjective',
    exampleSentence: 'यह बहुत अच्छा विचार है।',
    exampleTelugu: 'ఇది చాలా మంచి ఆలోచన. (యహ్ బహుత్ అచ్చా విచార్ హై)',
    exampleTenglish: 'Idi chala manchi alochana. (Yeh bahut achha vichar hai)',
    level: 'beginner',
    genderNote: 'పుల్లింగం: अच्छा (అచ్చా) | స్త్రీలింగం: अच्छी (అచ్చీ)',
    genderNoteTenglish: 'Masculine: achha | Feminine: achhi',
  },
  {
    id: 'hi-v2',
    mode: 'hindi',
    word: 'जल्दी',
    pronunciationTelugu: 'జల్దీ',
    pronunciationTenglish: 'jaldi',
    transliteration: 'jaldi',
    teluguMeaning: 'త్వరగా',
    tenglishMeaning: 'Tvaraga',
    partOfSpeech: 'Adverb',
    exampleSentence: 'कृपया जल्दी आइए।',
    exampleTelugu: 'దయచేసి త్వరగా రండి. (కృపయా జల్దీ ఆయియే)',
    exampleTenglish: 'Dayachesi tvaraga randi. (Kripya jaldi aaiye)',
    level: 'beginner',
  },
  {
    id: 'hi-v3',
    mode: 'hindi',
    word: 'धीरे',
    pronunciationTelugu: 'ధీరే',
    pronunciationTenglish: 'dheere',
    transliteration: 'dheere',
    teluguMeaning: 'నెమ్మదిగా',
    tenglishMeaning: 'Nemmadiga',
    partOfSpeech: 'Adverb',
    exampleSentence: 'कृपया थोड़ा धीरे बोलिए।',
    exampleTelugu: 'దయచేసి కొంచెం నెమ్మదిగా మాట్లాడండి. (కృపయా థోడా ధీరే బోలియే)',
    exampleTenglish: 'Dayachesi konchem nemmadiga maatladandi. (Kripya thoda dheere boliye)',
    level: 'beginner',
  },
  {
    id: 'hi-v4',
    mode: 'hindi',
    word: 'समझना',
    pronunciationTelugu: 'సమఝ్‌నా',
    pronunciationTenglish: 'samajhna',
    transliteration: 'samajhna',
    teluguMeaning: 'అర్థం చేసుకోవడం',
    tenglishMeaning: 'Ardham chesukovadam',
    partOfSpeech: 'Verb',
    exampleSentence: 'मैं आपकी बात समझ गया।',
    exampleTelugu: 'నాకు మీ మాట అర్థమైంది. (మైం ఆప్‌కీ బాత్ సమఝ్ గయా)',
    exampleTenglish: 'Naaku mee maata ardham ayyindi. (Main aapki baat samajh gaya)',
    level: 'beginner',
    genderNote: 'అబ్బాయి: समझ गया | అమ్మాయి: समझ गई',
    genderNoteTenglish: 'Abbayi: samajh gaya | Ammayi: samajh gayi',
  },
  {
    id: 'hi-v5',
    mode: 'hindi',
    word: 'कोशिश',
    pronunciationTelugu: 'కోశిష్',
    pronunciationTenglish: 'koshish',
    transliteration: 'koshish',
    teluguMeaning: 'ప్రయత్నం',
    tenglishMeaning: 'Prayatnam',
    partOfSpeech: 'Noun (Feminine)',
    exampleSentence: 'मैं हर दिन हिंदी बोलने की कोशिश करता हूँ।',
    exampleTelugu: 'నేను ప్రతిరోజూ హిందీ మాట్లాడటానికి ప్రయత్నం చేస్తాను.',
    exampleTenglish: 'Nenu prathiroju Hindi maatladadaniki prayatnam chesthanu.',
    level: 'beginner',
    genderNote: 'कोशिश ఎల్లప్పుడూ స్త్రీలింగం: "की कोशिश" అంటారు.',
    genderNoteTenglish: 'Koshish eppudu feminine: "ki koshish" antaaru.',
  },
  {
    id: 'hi-v6',
    mode: 'hindi',
    word: 'मदद',
    pronunciationTelugu: 'మదద్',
    pronunciationTenglish: 'madad',
    transliteration: 'madad',
    teluguMeaning: 'సహాయం',
    tenglishMeaning: 'Sahayam (Help)',
    partOfSpeech: 'Noun (Feminine)',
    exampleSentence: 'क्या आप मेरी मदद कर सकते हैं?',
    exampleTelugu: 'మీరు నాకు సహాయం చేయగలరా? (క్యా ఆప్ మేరీ మదద్ కర్ సక్తే హైం?)',
    exampleTenglish: 'Meeru naaku sahayam cheyagalara? (Kya aap meri madad kar sakte hain?)',
    level: 'intermediate',
    genderNote: '"मेरी मदद" (స్త్రీలింగం కాబట్టి मेरी వాడతారు)',
    genderNoteTenglish: '"Meri madad" (feminine kabatti "meri" vaadatharu)',
  },
  {
    id: 'hi-v7',
    mode: 'hindi',
    word: 'इंतज़ार',
    pronunciationTelugu: 'ఇంతజార్',
    pronunciationTenglish: 'intezaar',
    transliteration: 'intezaar',
    teluguMeaning: 'నిరీక్షణ / వేచి ఉండటం',
    tenglishMeaning: 'Wait cheyyadam',
    partOfSpeech: 'Noun (Masculine)',
    exampleSentence: 'मैं आपका इंतज़ार कर रहा हूँ।',
    exampleTelugu: 'నేను మీ కోసం వేచి ఉన్నాను. (మైం ఆప్‌కా ఇంతజార్ కర్ రహా హూం)',
    exampleTenglish: 'Nenu mee kosam wait chesthunnanu. (Main aapka intezaar kar raha hoon)',
    level: 'intermediate',
  },
  {
    id: 'hi-v8',
    mode: 'hindi',
    word: 'ज़रूरी',
    pronunciationTelugu: 'జరూరీ',
    pronunciationTenglish: 'zaroori',
    transliteration: 'zaroori',
    teluguMeaning: 'అవసరమైన / ముఖ్యమైన',
    tenglishMeaning: 'Avasaramaina / Mukhyamaina (Important)',
    partOfSpeech: 'Adjective',
    exampleSentence: 'आज एक बहुत ज़रूरी मीटिंग है।',
    exampleTelugu: 'ఈరోజు ఒక చాలా ముఖ్యమైన మీటింగ్ ఉంది.',
    exampleTenglish: 'Ee roju oka chala important meeting undi.',
    level: 'advanced',
  },
];

export interface HindiGenderLesson {
  id: string;
  ruleTelugu: string;
  ruleTenglish: string;
  masculine: {
    hindi: string;
    pronTelugu: string;
    pronTenglish: string;
    meaningTelugu: string;
    meaningTenglish: string;
  };
  feminine: {
    hindi: string;
    pronTelugu: string;
    pronTenglish: string;
    meaningTelugu: string;
    meaningTenglish: string;
  };
  tipTelugu: string;
  tipTenglish: string;
}

export const HINDI_GENDER_LESSONS: HindiGenderLesson[] = [
  {
    id: 'hg-1',
    ruleTelugu: 'క్రియా రూపాలు (తా హై / తీ హై): అబ్బాయి మాట్లాడేటప్పుడు "-ता हूँ / रहा हूँ", అమ్మాయి "-ती हूँ / रही हूँ" వాడాలి.',
    ruleTenglish: 'Verb forms: Abbayi maatladetappudu "-ta hoon / raha hoon", ammayi "-ti hoon / rahi hoon" vaadali.',
    masculine: {
      hindi: 'मैं रोज़ सुबह काम पर जाता हूँ।',
      pronTelugu: 'మైం రోజ్ సుబహ్ కామ్ పర్ జాతా హూం.',
      pronTenglish: 'Main roz subah kaam par jaata hoon.',
      meaningTelugu: 'నేను రోజూ ఉదయం పనికి వెళ్తాను (పుల్లింగం).',
      meaningTenglish: 'Nenu roju udayam paniki velthanu (Masculine).',
    },
    feminine: {
      hindi: 'मैं रोज़ सुबह काम पर जाती हूँ।',
      pronTelugu: 'మైం రోజ్ సుబహ్ కామ్ పర్ జాతీ హూం.',
      pronTenglish: 'Main roz subah kaam par jaati hoon.',
      meaningTelugu: 'నేను రోజూ ఉదయం పనికి వెళ్తాను (స్త్రీలింగం).',
      meaningTenglish: 'Nenu roju udayam paniki velthanu (Feminine).',
    },
    tipTelugu: 'తెలుగులో "వెళ్తాను" ఇద్దరికీ ఒకటే, కానీ హిందీలో పురుషులు "జాతా", స్త్రీలు "జాతీ" అని మార్చాలి.',
    tipTenglish: 'Telugu lo "velthanu" iddariki okate, kaani Hindi lo boys "jaata", girls "jaati" ani maarchali.',
  },
  {
    id: 'hg-2',
    ruleTelugu: 'విశేషణాలు & సంబంధాలు (मेरा / मेरी, अच्छा / अच्छी): ఎదుటి వస్తువు లింగాన్ని బట్టి మారుతాయి!',
    ruleTenglish: 'Possessives (Mera / Meri, Achha / Achhi) depend on the object gender, NOT the speaker!',
    masculine: {
      hindi: 'मेरा घर बहुत बड़ा और अच्छा है।',
      pronTelugu: 'మేరా ఘర్ బహుత్ బడా ఔర్ అచ్చా హై.',
      pronTenglish: 'Mera ghar bahut bada aur achha hai.',
      meaningTelugu: 'నా ఇల్లు చాలా పెద్దది మరియు మంచిది. (घर = పుల్లింగం)',
      meaningTenglish: 'Naa illu chala peddadi & manchidi. (Ghar = Masculine)',
    },
    feminine: {
      hindi: 'मेरी किताब बहुत अच्छी है।',
      pronTelugu: 'మేరీ కితాబ్ బహుత్ అచ్చీ హై.',
      pronTenglish: 'Meri kitaab bahut achhi hai.',
      meaningTelugu: 'నా పుస్తకం చాలా బాగుంది. (किताब = స్త్రీలింగం)',
      meaningTenglish: 'Naa book chala baagundi. (Kitaab = Feminine)',
    },
    tipTelugu: 'గుర్తుంచుకోండి: "किताब" (పుస్తకం), "गाड़ी" (కారు), "चाय" (టీ) స్త్రీలింగ పదాలు కాబట్టి "मेरी" వస్తుంది.',
    tipTenglish: 'Gurthunchukondi: "Kitaab" (book), "Gaadi" (car), "Chai" (tea) feminine words kabatti "Meri" vasthundi.',
  },
  {
    id: 'hg-3',
    ruleTelugu: 'గౌరవార్థక వాడుక (आप + हैं): పెద్దవారిని లేదా కొత్తవారిని "आप" (మీరు) అని పిలవాలి.',
    ruleTenglish: 'Respectful "Aap" always ends with plural "hain" and "-te / -ti hain".',
    masculine: {
      hindi: 'आप कहाँ जा रहे हैं?',
      pronTelugu: 'ఆప్ కహాం జా రహే హైం?',
      pronTenglish: 'Aap kahaan jaa rahe hain?',
      meaningTelugu: 'మీరు ఎక్కడికి వెళ్తున్నారు? (పురుషులు / సాధారణ గౌరవం)',
      meaningTenglish: 'Meeru ekkadiki velthunnaru? (Masculine / General polite)',
    },
    feminine: {
      hindi: 'आप कहाँ जा रही हैं?',
      pronTelugu: 'ఆప్ కహాం జా రహీ హైం?',
      pronTenglish: 'Aap kahaan jaa rahi hain?',
      meaningTelugu: 'మీరు ఎక్కడికి వెళ్తున్నారు? (స్త్రీలను గౌరవంగా అడగడం)',
      meaningTenglish: 'Meeru ekkadiki velthunnaru? (Feminine polite)',
    },
    tipTelugu: '"मैं" తో "हूँ" (హూం), "वह" తో "है" (హై), కానీ "आप / हम" తో ఎప్పుడూ "हैं" (హైం) వస్తుంది.',
    tipTenglish: '"Main" tho "hoon", "Woh" tho "hai", kaani "Aap / Hum" tho eppudu "hain" vasthundi.',
  },
];

export const HINDI_DAILY_EXERCISES: DailySentenceExercise[] = [
  {
    id: 'hi-d1-1',
    day: 1,
    mode: 'hindi',
    level: 'beginner',
    teluguPrompt: 'నా పేరు రామ్. నేను తెలుగు మాట్లాడతాను.',
    tenglishPrompt: 'Naa peru Ram. Nenu Telugu maatladathanu.',
    teluguHint: 'హిందీలో (లేదా Hinglish: Mera naam Ram hai...) రాయండి లేదా మైక్ తో చెప్పండి.',
    tenglishHint: 'Hindi lo (leda Hinglish: Mera naam Ram hai...) type cheyyandi leda mic tho cheppandi.',
    expectedAnswers: [
      'मेरा नाम राम है। मैं तेलुगु बोलता हूँ।',
      'मेरा नाम राम है, मैं तेलुगु बोलती हूँ।',
    ],
    transliterationAccepted: [
      'mera naam ram hai main telugu bolta hoon',
      'mera naam ram hai main telugu bolti hoon',
      'mera nam ram hai mai telugu bolta hu',
    ],
    targetPronunciationTelugu: 'మేరా నామ్ రామ్ హై. మైం తెలుగు బోల్తా హూం.',
    targetPronunciationTenglish: 'Mera naam Ram hai. Main Telugu bolta hoon.',
    advancedVersion: 'मेरा नाम राम है और मुझे तेलुगु भाषा बहुत अच्छे से आती है।',
    advancedPronunciationTelugu: 'మేరా నామ్ రామ్ హై ఔర్ ముఝే తెలుగు భాషా బహుత్ అచ్చే సే ఆతీ హై.',
    advancedPronunciationTenglish: 'Mera naam Ram hai aur mujhe Telugu bhasha bahut achhe se aati hai.',
    grammarRuleTitle: 'Introduction & Simple Present (मैं ... हूँ)',
    teluguExplanation:
      '"नाम" (పేరు) అనేది పుల్లింగం కాబట్టి "मेरा नाम" (నా పేరు) అనాలి — "मेरी नाम" అనకూడదు. అలాగే "मैं" వచ్చినప్పుడు వాక్యం చివర తప్పనిసరిగా "हूँ" (హూం) రావాలి, "है" కాదు.',
    tenglishExplanation:
      '"Naam" masculine kabatti "Mera naam" anali ("Meri naam" tappu). "Main" tho sentence end lo "hoon" raavali, "hai" kaadu.',
    commonMistakeExample: {
      wrong: 'मेरी नाम राम है। मैं तेलुगु बोलता है।',
      whyWrongTelugu: '"नाम" కు "मेरा" రావాలి, మరియు "मैं" తో చివర "हूँ" వాడాలి.',
      whyWrongTenglish: '"Meri naam" badulu "Mera naam", mariyu "Main ... hai" badulu "Main ... hoon" raavali.',
    },
    keywordsRequired: ['mera', 'naam', 'ram', 'telugu'],
  },
  {
    id: 'hi-d1-2',
    day: 1,
    mode: 'hindi',
    level: 'beginner',
    teluguPrompt: 'దయచేసి కొంచెం నెమ్మదిగా మాట్లాడండి, నేను హిందీ నేర్చుకుంటున్నాను.',
    tenglishPrompt: 'Dayachesi konchem nemmadiga maatladandi, nenu Hindi nerchukuntunnanu.',
    teluguHint: 'నెమ్మదిగా = धीरे (dheere), నేర్చుకుంటున్నాను = सीख रहा हूँ / सीख रही हूँ.',
    tenglishHint: 'Nemmadiga = dheere, nerchukuntunnanu = seekh raha hoon / seekh rahi hoon.',
    expectedAnswers: [
      'कृपया थोड़ा धीरे बोलिए, मैं हिंदी सीख रहा हूँ।',
      'कृपया थोड़ा धीरे बोलिए, मैं हिंदी सीख रही हूँ।',
      'कृपया धीरे बोलिए मैं हिंदी सीख रहा हूँ।',
    ],
    transliterationAccepted: [
      'kripya thoda dheere boliye main hindi seekh raha hoon',
      'kripya dheere boliye main hindi seekh raha hoon',
      'please thoda dheere boliye main hindi sikh raha hu',
      'kripya thoda dheere boliye main hindi seekh rahi hoon',
    ],
    targetPronunciationTelugu: 'కృపయా థోడా ధీరే బోలియే, మైం హిందీ సీఖ్ రహా హూం.',
    targetPronunciationTenglish: 'Kripya thoda dheere boliye, main Hindi seekh raha hoon.',
    advancedVersion: 'क्या आप थोड़ा धीरे बोल सकते हैं? दरअसल, मैं अभी हिंदी सीख रहा हूँ।',
    advancedPronunciationTelugu: 'క్యా ఆప్ థోడా ధీరే బోల్ సక్తే హైం? దరసల్, మైం అభీ హిందీ సీఖ్ రహా హూం.',
    advancedPronunciationTenglish: 'Kya aap thoda dheere bol sakte hain? Darasal, main abhi Hindi seekh raha hoon.',
    grammarRuleTitle: 'Polite Request (-इए) + Present Continuous',
    teluguExplanation:
      'గౌరవంగా "మాట్లాడండి" అని అడగడానికి "बोलो" (మాట్లాడు) బదులు "बोलिए" (బోలియే) వాడాలి. "నేర్చుకుంటున్నాను" అనేదానికి పురుషులు "सीख रहा हूँ", స్త్రీలు "सीख रही हूँ" అనాలి.',
    tenglishExplanation:
      'Respectful request kosam "bolo" kaadu "boliye" vaadali. Present continuous lo "seekh raha hoon" (M) / "seekh rahi hoon" (F) correct.',
    keywordsRequired: ['dheere', 'boliye', 'hindi'],
  },
  {
    id: 'hi-d2-1',
    day: 2,
    mode: 'hindi',
    level: 'intermediate',
    teluguPrompt: 'నేను త్వరగా ఇంటికి వెళ్లాలి.',
    tenglishPrompt: 'Nenu tvaraga intiki vellali.',
    teluguHint: 'త్వరగా = जल्दी (jaldi), వెళ్లాలి (need to go) = जाना है.',
    tenglishHint: 'Tvaraga = jaldi, vellali (need to go) = jana hai.',
    expectedAnswers: [
      'मुझे जल्दी घर जाना है।',
      'मुझे जल्दी घर जाना होगा।',
    ],
    transliterationAccepted: [
      'mujhe jaldi ghar jana hai',
      'mujhe jaldi ghar jaana hai',
    ],
    targetPronunciationTelugu: 'ముఝే జల్దీ ఘర్ జానా హై.',
    targetPronunciationTenglish: 'Mujhe jaldi ghar jaana hai.',
    advancedVersion: 'मुझे किसी ज़रूरी काम से जल्दी घर निकलना है।',
    advancedPronunciationTelugu: 'ముఝే కిసీ జరూరీ కామ్ సే జల్దీ ఘర్ నికల్నా హై.',
    advancedPronunciationTenglish: 'Mujhe kisi zaroori kaam se jaldi ghar nikalna hai.',
    grammarRuleTitle: 'Obligation with "मुझे ... जाना है"',
    teluguExplanation:
      '"నేను వెళ్లాలి" అనే అర్థంలో హిందీలో "मैं जाना है" అనకూడదు! "मुझे ... जाना है" (నాకు వెళ్లాల్సి ఉంది) అని "मुझे" వాడాలి.',
    tenglishExplanation:
      '"Nenu vellali" anadaniki "Main jana hai" tappu! Eppudu "Mujhe ... jana hai" ani vaadali.',
    keywordsRequired: ['mujhe', 'jaldi', 'ghar', 'jana'],
  },
];

export const HINDI_CONVERSATIONS: ConversationDialogue[] = [
  {
    id: 'hi-conv-1',
    mode: 'hindi',
    title: 'Asking Directions & Buying at a Shop',
    teluguTitle: 'మార్కెట్‌లో ధర అడగడం & మాట్లాడటం',
    tenglishTitle: 'Market lo rate adagadam & maatladadam',
    situationTelugu: 'ఒక షాపులో వస్తువు ధర అడిగి, తగ్గించమని మర్యాదగా అడగడం.',
    situationTenglish: 'Oka shop lo item rate adigi, thagginchamani polite ga adagadam.',
    level: 'beginner',
    lines: [
      {
        speaker: 'You',
        text: 'भैया, यह कितने का है?',
        pronunciationTelugu: 'భయ్యా, యహ్ కిత్నే కా హై?',
        pronunciationTenglish: 'Bhaiya, yeh kitne ka hai?',
        transliteration: 'Bhaiya, yeh kitne ka hai?',
        teluguTranslation: 'అన్నా, ఇది ఎంత (రేటు)?',
        tenglishTranslation: 'Anna, idi entha (rate)?',
      },
      {
        speaker: 'Shopkeeper',
        text: 'यह पांच सौ रुपये का है। बहुत अच्छा है।',
        pronunciationTelugu: 'యహ్ పాంచ్ సౌ రూపయే కా హై. బహుత్ అచ్చా హై.',
        pronunciationTenglish: 'Yeh paanch sau rupaye ka hai. Bahut achha hai.',
        transliteration: 'Yeh paanch sau rupaye ka hai. Bahut achha hai.',
        teluguTranslation: 'ఇది 500 రూపాయలు. చాలా బాగుంది.',
        tenglishTranslation: 'Idi 500 rupees. Chala baagundi.',
      },
      {
        speaker: 'You',
        text: 'थोड़ा कम कीजिए ना, मैं हमेशा यहीं से लेता हूँ।',
        pronunciationTelugu: 'థోడా కమ్ కీజియే నా, మైం హమేశా యహీం సే లేతా హూం.',
        pronunciationTenglish: 'Thoda kam kijiye na, main hamesha yahin se leta hoon.',
        transliteration: 'Thoda kam kijiye na, main hamesha yahin se leta hoon.',
        teluguTranslation: 'కొంచెం తగ్గించండి అన్నా, నేను ఎప్పుడూ ఇక్కడే తీసుకుంటాను.',
        tenglishTranslation: 'Konchem thagginchandi anna, nenu eppudu ikkade teesukuntanu.',
        note: 'Polite imperative: "kam kijiye" (thagginchandi).',
      },
    ],
  },
];
