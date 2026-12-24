import {
  ConversationDialogue,
  DailySentenceExercise,
  VocabItem,
} from '../types';

export const TAMIL_DAILY_VOCAB: VocabItem[] = [
  {
    id: 'ta-v1',
    mode: 'tamil',
    word: 'வணக்கம்',
    pronunciationTelugu: 'వణక్కమ్',
    pronunciationTenglish: 'vanakkam',
    transliteration: 'vanakkam',
    teluguMeaning: 'నమస్కారం / హలో',
    tenglishMeaning: 'Namaskaram / Hello',
    partOfSpeech: 'Greeting',
    exampleSentence: 'வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?',
    exampleTelugu: 'నమస్కారం! మీరు ఎలా ఉన్నారు? (వణక్కమ్! నీంగళ్ ఎప్పడి ఇరుక్కిరీర్గళ్?)',
    exampleTenglish: 'Namaskaram! Meeru ela unnaru? (Vanakkam! Neengal eppadi irukkirirgal?)',
    level: 'beginner',
  },
  {
    id: 'ta-v2',
    mode: 'tamil',
    word: 'நன்றி',
    pronunciationTelugu: 'నండ్రి',
    pronunciationTenglish: 'nandri',
    transliteration: 'nandri',
    teluguMeaning: 'ధన్యవాదాలు',
    tenglishMeaning: 'Dhanyavaadaalu (Thank you)',
    partOfSpeech: 'Noun / Expression',
    exampleSentence: 'உங்கள் உதவிக்கு மிக்க நன்றி.',
    exampleTelugu: 'మీ సహాయానికి చాలా ధన్యవాదాలు. (ఉంగళ్ ఉదవిక్కు మిక్క నండ్రి)',
    exampleTenglish: 'Mee sahayaniki chala thanks. (Ungal udhavikku mikka nandri)',
    level: 'beginner',
  },
  {
    id: 'ta-v3',
    mode: 'tamil',
    word: 'தண்ணீர்',
    pronunciationTelugu: 'తణ్ణీర్',
    pronunciationTenglish: 'thanneer',
    transliteration: 'thanneer',
    teluguMeaning: 'నీళ్లు / మంచి నీరు',
    tenglishMeaning: 'Neellu / Water',
    partOfSpeech: 'Noun',
    exampleSentence: 'கொஞ்சம் தண்ணீர் கொடுங்கள்.',
    exampleTelugu: 'కొంచెం నీళ్లు ఇవ్వండి. (కొంజమ్ తణ్ణీర్ కొడుంగళ్)',
    exampleTenglish: 'Konchem neellu ivvandi. (Konjam thanneer kodungal)',
    level: 'beginner',
  },
  {
    id: 'ta-v4',
    mode: 'tamil',
    word: 'மெதுவாக',
    pronunciationTelugu: 'మెదువాగ',
    pronunciationTenglish: 'medhuvaaga',
    transliteration: 'medhuvaaga',
    teluguMeaning: 'నెమ్మదిగా',
    tenglishMeaning: 'Nemmadiga (Slowly)',
    partOfSpeech: 'Adverb',
    exampleSentence: 'தயவுசெய்து மெதுவாகப் பேசுங்கள்.',
    exampleTelugu: 'దయచేసి నెమ్మదిగా మాట్లాడండి. (దయవుసెయ్దు మెదువాగప్ పేసుంగళ్)',
    exampleTenglish: 'Dayachesi nemmadiga maatladandi. (Dhayavuseidhu medhuvaaga pesungal)',
    level: 'beginner',
  },
  {
    id: 'ta-v5',
    mode: 'tamil',
    word: 'புரிந்தது',
    pronunciationTelugu: 'పురిందదు / పురింజిదు',
    pronunciationTenglish: 'purindhadhu / purinjidhu',
    transliteration: 'purindhadhu / purinjidhu',
    teluguMeaning: 'అర్థమైంది',
    tenglishMeaning: 'Ardham ayyindi (Understood)',
    partOfSpeech: 'Verb (Past)',
    exampleSentence: 'ஆமாம், எனக்கு நன்றாகப் புரிந்தது.',
    exampleTelugu: 'అవును, నాకు బాగా అర్థమైంది. (ఆమామ్, ఎనక్కు నండ్రాగప్ పురిందదు)',
    exampleTenglish: 'Avunu, naaku baaga ardham ayyindi. (Aamaam, enakku nandraga purindhadhu)',
    level: 'beginner',
  },
  {
    id: 'ta-v6',
    mode: 'tamil',
    word: 'வேலை',
    pronunciationTelugu: 'వేలై',
    pronunciationTenglish: 'velai',
    transliteration: 'velai',
    teluguMeaning: 'పని / ఉద్యోగం',
    tenglishMeaning: 'Pani / Job (Work)',
    partOfSpeech: 'Noun',
    exampleSentence: 'நான் இப்போது வேலைக்குப் போகிறேன்.',
    exampleTelugu: 'నేను ఇప్పుడు పనికి వెళ్తున్నాను. (నాన్ ఇప్పోదు వేలైక్కుప్ పోగిరేన్)',
    exampleTenglish: 'Nenu ippudu paniki velthunnanu. (Naanippodhu velaikku pogiren)',
    level: 'intermediate',
  },
  {
    id: 'ta-v7',
    mode: 'tamil',
    word: 'முயற்சி',
    pronunciationTelugu: 'ముయర్చీ',
    pronunciationTenglish: 'muyarchi',
    transliteration: 'muyarchi',
    teluguMeaning: 'ప్రయత్నం',
    tenglishMeaning: 'Prayatnam (Effort / Try)',
    partOfSpeech: 'Noun',
    exampleSentence: 'நான் தமிழ் பேச முயற்சி செய்கிறேன்.',
    exampleTelugu: 'నేను తమిళం మాట్లాడటానికి ప్రయత్నం చేస్తున్నాను.',
    exampleTenglish: 'Nenu Tamil maatladadaniki try chesthunnanu.',
    level: 'intermediate',
  },
];

export interface TamilBridgeRule {
  id: string;
  titleTelugu: string;
  titleTenglish: string;
  explanationTelugu: string;
  explanationTenglish: string;
  teluguExample: string;
  tenglishExample: string;
  tamilScript: string;
  tamilPronTelugu: string;
  tamilPronTenglish: string;
}

export const TAMIL_TELUGU_BRIDGE_RULES: TamilBridgeRule[] = [
  {
    id: 'tb-1',
    titleTelugu: 'సర్వనామాలు (నేను -> நான், మీరు -> நீங்கள்)',
    titleTenglish: 'Pronouns Bridge (Nenu -> Naan, Meeru -> Neengal)',
    explanationTelugu:
      'తెలుగు మరియు తమిళం రెండూ ద్రావిడ భాషలు కావడం వల్ల నిర్మాణం చాలా దగ్గరగా ఉంటుంది! "నేను" కు తమిళంలో "நான் (నాన్)", "మీరు" కు "நீங்கள் (నీంగళ్)", "నాకు" కు "எனக்கு (ఎనక్కు)" అంటారు.',
    explanationTenglish:
      'Telugu mariyu Tamil rendu Dravidian languages kabatti sentence order same ga untundi! Nenu = Naan, Meeru = Neengal, Naaku = Enakku.',
    teluguExample: 'నాకు తమిళం నేర్చుకోవాలి.',
    tenglishExample: 'Naaku Tamil nerchukovali.',
    tamilScript: 'எனக்கு தமிழ் கற்றுக்கொள்ள வேண்டும்.',
    tamilPronTelugu: 'ఎనక్కు తమిళ్ కట్రుక్కొళ్ళ వేండుమ్.',
    tamilPronTenglish: 'Enakku Tamil katrukkolla vendum.',
  },
  {
    id: 'tb-2',
    titleTelugu: 'గౌరవ పదం "-ங்க" / "-ங்கள்" (తెలుగులో "-అండి")',
    titleTenglish: 'Polite suffix "-nga / -ungal" (Telugu lo "-andi" laaga)',
    explanationTelugu:
      'తెలుగులో "రండి, కూర్చోండి, ఇవ్వండి" అని "-అండి" చేర్చినట్లే, తమిళంలో క్రియ చివర "-ungal / -nga" (-ங்கள்) చేరిస్తే గౌరవంగా మారుతుంది!',
    explanationTenglish:
      'Telugu lo "-andi" add chesinatte, Tamil lo "-ungal / -nga" add chesthe polite request avuthundi (Vaanga = randi, Kodunga = ivvandi).',
    teluguExample: 'దయచేసి లోపలికి రండి, కూర్చోండి.',
    tenglishExample: 'Dayachesi lopaliki randi, koorchondi.',
    tamilScript: 'தயவுசெய்து உள்ளே வாருங்கள், உட்காருங்கள்.',
    tamilPronTelugu: 'దయవుసెయ్దు ఉళ్ళే వారుంగళ్ (వాంగ), ఉట్కారుంగళ్ (ఉక్కారుంగ).',
    tamilPronTenglish: 'Dhayavuseidhu ulle vaarungal (vaanga), utkaarungal (ukkaanga).',
  },
  {
    id: 'tb-3',
    titleTelugu: '"నాకు అర్థమైంది" vs "నాకు అర్థం కాలేదు"',
    titleTenglish: '"Naaku ardham ayyindi" vs "Naaku ardham kaaledu"',
    explanationTelugu:
      'తమిళంలో పాజిటివ్ "పురింజిదు / పురిందదు" (అర్థమైంది), నెగటివ్ అయితే చివర "-లె / -ల్లై" చేరుతుంది: "పురియలె / పురియవిల్లై" (అర్థం కాలేదు).',
    explanationTenglish:
      'Positive: "Purinjidhu" (ardham ayyindi). Negative ki "-illa / -la" add chestharu: "Enakku puriyala" (naaku ardham kaaledu).',
    teluguExample: 'క్షమించండి, నాకు అర్థం కాలేదు.',
    tenglishExample: 'Sorry, naaku ardham kaaledu.',
    tamilScript: 'மன்னிக்கவும், எனக்கு புரியவில்லை.',
    tamilPronTelugu: 'మన్నిక్కవుమ్, ఎనక్కు పురియవిల్లై (పురియలె).',
    tamilPronTenglish: 'Mannikkavum, enakku puriyavillai (puriyala).',
  },
];

export const TAMIL_DAILY_EXERCISES: DailySentenceExercise[] = [
  {
    id: 'ta-d1-1',
    day: 1,
    mode: 'tamil',
    level: 'beginner',
    teluguPrompt: 'నమస్కారం! మీరు ఎలా ఉన్నారు?',
    tenglishPrompt: 'Namaskaram! Meeru ela unnaru?',
    teluguHint: 'తమిళ లిపిలో లేదా Tanglish (Vanakkam, neengal eppadi irukkeenga?) లో రాయండి.',
    tenglishHint: 'Tamil script lo leda Tanglish (Vanakkam, neengal eppadi irukkeenga?) lo type cheyyandi.',
    expectedAnswers: [
      'வணக்கம்! நீங்கள் எப்படி இருக்கிறீர்கள்?',
      'வணக்கம், நீங்கள் எப்படி இருக்கீங்க?',
    ],
    transliterationAccepted: [
      'vanakkam neengal eppadi irukkirirgal',
      'vanakkam neengal eppadi irukkeenga',
      'vanakkam neenga eppadi irukinga',
    ],
    targetPronunciationTelugu: 'వణక్కమ్! నీంగళ్ ఎప్పడి ఇరుక్కిరీర్గళ్? (మాట్లాడుకలో: ఎప్పడి ఇరుక్కీంగ)',
    targetPronunciationTenglish: 'Vanakkam! Neengal eppadi irukkirirgal? (Spoken: eppadi irukkeenga)',
    advancedVersion: 'வணக்கம்! நீங்கள் நலமாக இருக்கிறீர்களா?',
    advancedPronunciationTelugu: 'వణక్కమ్! నీంగళ్ నలమాగ ఇరుక్కిరీర్గళా?',
    advancedPronunciationTenglish: 'Vanakkam! Neengal nalamaaga irukkirirgala?',
    grammarRuleTitle: 'Polite Greetings (நீங்கள் + இருக்கிறீர்கள்)',
    teluguExplanation:
      '"మీరు" అనడానికి "நீங்கள் (నీంగళ్)" వాడాలి; నువ్వు కోసం "நீ (నీ)" వాడతారు. ప్రశ్న చివర ఎల్లప్పుడూ "இருக்கிறீர்கள்" (లేదా మాట్లాడుకలో "ఇరుక్కీంగ") వస్తుంది.',
    tenglishExplanation:
      '"Meeru" ki "Neengal / Neenga" vaadali. Spoken Tamil lo "irukkirirgal" ni short ga "irukkeenga" antaaru.',
    commonMistakeExample: {
      wrong: 'நீ எப்படி இருக்கிறீர்கள்?',
      whyWrongTelugu: '"நீ" (నువ్వు) తో "இருக்கிறீர்கள்" (ఉన్నారు) కలవదు! "நீங்கள்" తో మాత్రమే వాడాలి.',
      whyWrongTenglish: '"Nee" (nuvvu) tho respectful verb "irukkirirgal" match avvadu; "Neengal" vaadali.',
    },
    keywordsRequired: ['vanakkam', 'eppadi'],
  },
  {
    id: 'ta-d1-2',
    day: 1,
    mode: 'tamil',
    level: 'beginner',
    teluguPrompt: 'నాకు కొంచెం నీళ్లు ఇవ్వండి.',
    tenglishPrompt: 'Naaku konchem neellu ivvandi.',
    teluguHint: 'కొంచెం = கொஞ்சம் (konjam), నీళ్లు = தண்ணீர் (thanneer), ఇవ్వండి = கொடுங்கள் (kodunga).',
    tenglishHint: 'Konchem = konjam, neellu = thanneer, ivvandi = kodungal / kodunga.',
    expectedAnswers: [
      'எனக்கு கொஞ்சம் தண்ணீர் கொடுங்கள்.',
      'கொஞ்சம் தண்ணீர் கொடுங்க.',
    ],
    transliterationAccepted: [
      'enakku konjam thanneer kodungal',
      'enakku konjam thanni kodunga',
      'konjam thanneer kodunga',
    ],
    targetPronunciationTelugu: 'ఎనక్కు కొంజమ్ తణ్ణీర్ కొడుంగళ్.',
    targetPronunciationTenglish: 'Enakku konjam thanneer kodungal.',
    advancedVersion: 'தயவுசெய்து எனக்குக் குடிக்கக் கொஞ்சம் தண்ணீர் கொடுங்கள்.',
    advancedPronunciationTelugu: 'దయవుసెయ్దు ఎనక్కుక్ కుడిక్కక్ కొంజమ్ తణ్ణీర్ కొడుంగళ్.',
    advancedPronunciationTenglish: 'Dhayavuseidhu enakku kudikka konjam thanneer kodungal.',
    grammarRuleTitle: 'Polite Requests with "-ங்கள்" (-nga)',
    teluguExplanation:
      '"ఇవ్వు" అంటే "கொடு (కొడు)", కానీ మర్యాదగా "ఇవ్వండి" అని అడగడానికి "-ங்கள்" చేర్చి "கொடுங்கள் (కొడుంగళ్)" అని వాడాలి.',
    tenglishExplanation:
      '"Kodu" ante ivvu (casual), polite ga "ivvandi" anadaniki "-ungal / -nga" add chesi "Kodungal / Kodunga" anali.',
    keywordsRequired: ['konjam', 'thanneer'],
  },
  {
    id: 'ta-d2-1',
    day: 2,
    mode: 'tamil',
    level: 'intermediate',
    teluguPrompt: 'దయచేసి నెమ్మదిగా మాట్లాడండి, నాకు తమిళం కొంచెం మాత్రమే తెలుసు.',
    tenglishPrompt: 'Dayachesi nemmadiga maatladandi, naaku Tamil konchem maathrame telusu.',
    teluguHint: 'నెమ్మదిగా = மெதுவாக, మాట్లాడండి = பேசுங்கள், కొంచెం మాత్రమే = கொஞ்சம் தான்.',
    tenglishHint: 'Nemmadiga = medhuvaaga, maatladandi = pesungal, konchem maathrame = konjam thaan.',
    expectedAnswers: [
      'தயவுசெய்து மெதுவாகப் பேசுங்கள், எனக்கு தமிழ் கொஞ்சம் தான் தெரியும்.',
      'கொஞ்சம் மெதுவாக பேசுங்க, எனக்கு தமிழ் கொஞ்சம் தான் தெரியும்.',
    ],
    transliterationAccepted: [
      'dhayavuseidhu medhuvaaga pesungal enakku tamil konjam thaan theriyum',
      'medhuva pesunga enakku tamil konjam thaan theriyum',
      'konjam medhuvaaga pesunga enakku tamil konjam thaan theriyum',
    ],
    targetPronunciationTelugu: 'దయవుసెయ్దు మెదువాగప్ పేసుంగళ్, ఎనక్కు తమిళ్ కొంజమ్ తాన్ తెరియుమ్.',
    targetPronunciationTenglish: 'Dhayavuseidhu medhuvaaga pesungal, enakku Tamil konjam thaan theriyum.',
    advancedVersion: 'தயவுசெய்து சற்று மெதுவாகப் பேசுங்கள், நான் இப்போதுதான் தமிழ் கற்றுக்கொள்கிறேன்.',
    advancedPronunciationTelugu: 'దయవుసెయ్దు సట్రు మెదువాగప్ పేసుంగళ్, నాన్ ఇప్పోదుదాన్ తమిళ్ కట్రుక్కొళ్గిరేన్.',
    advancedPronunciationTenglish: 'Dhayavuseidhu satru medhuvaaga pesungal, naanippodhudhaan Tamil katrukkolgiren.',
    grammarRuleTitle: 'Expressing Ability ("எனக்கு ... தெரியும்")',
    teluguExplanation:
      '"నాకు తెలుసు" అనడానికి "எனக்கு தெரியும் (ఎనక్కు తెరియుమ్)" వాడతారు. "మాత్రమే" అనే అర్థంలో "தான் (తాన్)" చేరుస్తారు (కొంజమ్ తాన్ = కొంచెం మాత్రమే).',
    tenglishExplanation:
      '"Naaku telusu" = "Enakku theriyum". "Maatrame" (only) anadaniki "thaan" add chestharu -> "konjam thaan".',
    keywordsRequired: ['medhuva', 'tamil', 'theriyum'],
  },
];

export const TAMIL_CONVERSATIONS: ConversationDialogue[] = [
  {
    id: 'ta-conv-1',
    mode: 'tamil',
    title: 'Everyday Travel & Auto Conversation',
    teluguTitle: 'ఆటోలో ప్రయాణం & చిరునామా అడగడం',
    tenglishTitle: 'Auto lo travel & address adagadam',
    situationTelugu: 'చెన్నైలో ఒక ఆటో డ్రైవర్‌తో మర్యాదగా మాట్లాడి ప్రయాణించడం.',
    situationTenglish: 'Chennai lo oka auto driver tho polite ga maatladadam.',
    level: 'beginner',
    lines: [
      {
        speaker: 'You',
        text: 'அண்ணா, ரயில்வே ஸ்டேஷனுக்குப் போகணும். எவ்வளவு ஆகும்?',
        pronunciationTelugu: 'అణ్ణా, రైల్వే స్టేషనుక్కుప్ పోగణుమ్. ఎవ్వళవు ఆగుమ్?',
        pronunciationTenglish: 'Anna, railway station-ukku poganum. Evvalavu aagum?',
        transliteration: 'Anna, railway station-ukku poganum. Evvalavu aagum?',
        teluguTranslation: 'అన్నా, రైల్వే స్టేషన్‌కు వెళ్ళాలి. ఎంత అవుతుంది?',
        tenglishTranslation: 'Anna, railway station ki vellali. Entha avuthundi?',
      },
      {
        speaker: 'Driver',
        text: 'நூறு ரூபாய் ஆகும் சார்.',
        pronunciationTelugu: 'నూరు రూపాయ్ ఆగుమ్ సార్.',
        pronunciationTenglish: 'Nooru roobai aagum sir.',
        transliteration: 'Nooru roobai aagum sir.',
        teluguTranslation: 'వంద రూపాయలు అవుతుంది సార్.',
        tenglishTranslation: '100 rupees avuthundi sir.',
      },
      {
        speaker: 'You',
        text: 'சரி அண்ணா, சீக்கிரம் போகலாம். நன்றி!',
        pronunciationTelugu: 'సరి అణ్ణా, సీక్కిరమ్ పోగలామ్. నండ్రి!',
        pronunciationTenglish: 'Sari anna, seekkiram pogalaam. Nandri!',
        transliteration: 'Sari anna, seekkiram pogalaam. Nandri!',
        teluguTranslation: 'సరే అన్నా, త్వరగా వెళ్దాం. ధన్యవాదాలు!',
        tenglishTranslation: 'Sare anna, tvaraga veldam. Thanks!',
        note: '"Seekkiram" = tvaraga; "Pogalaam" = veldam.',
      },
    ],
  },
];
