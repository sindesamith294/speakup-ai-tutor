import { AdvancedEnglishTopic } from '../types';

export const ADVANCED_ENGLISH_TOPICS: AdvancedEnglishTopic[] = [
  {
    id: 'adv-prof-1',
    category: 'professional',
    title: 'Polite Disagreement & Constructive Pushback',
    teluguTitle: 'ఆఫీసులో మర్యాదగా విభేదించడం (Polite Pushback)',
    tenglishTitle: 'Office lo polite ga disagree avvadam (Polite Pushback)',
    basicSentence: 'Your idea will not work because it takes too much time.',
    advancedSentence:
      'I see the merit in that approach; however, given our tight timeline, could we explore a leaner alternative?',
    teluguExplanation:
      'ప్రొఫెషనల్ కమ్యూనికేషన్‌లో నేరుగా "Your idea is wrong / will not work" అని చెబితే కఠినంగా అనిపిస్తుంది. ముందుగా వారి ఆలోచనను అభినందించి ("I see the merit..."), తర్వాత "however" తో ప్రత్యామ్నాయం సూచించడం సరైన పద్ధతి.',
    tenglishExplanation:
      'Direct ga "your idea is wrong" anakunda mundu vaalla point ni acknowledge chesi ("I see the merit..."), aa tarvata polite ga alternative suggest cheyyali.',
    keyPhrases: [
      {
        phrase: 'I see where you are coming from, however...',
        meaningTelugu: 'మీ ఉద్దేశ్యం నాకు అర్థమైంది, కానీ...',
        meaningTenglish: 'Mee point naaku ardham ayyindi, kaani...',
      },
      {
        phrase: 'From a feasibility standpoint...',
        meaningTelugu: 'ఆచరణాత్మక కోణం నుండి చూస్తే...',
        meaningTenglish: 'Practical ga workout ayye angle lo choosthe...',
      },
      {
        phrase: 'Could we align on a phased rollout?',
        meaningTelugu: 'మనం దశలవారీగా అమలు చేయడానికి అంగీకరించగలమా?',
        meaningTenglish: 'Manam step-by-step release cheyyadaniki agree avvagalama?',
      },
    ],
    practicePromptTelugu:
      'మీ సహోద్యోగి ఒక క్లిష్టమైన ఫీచర్‌ను ఈ రోజే లాంచ్ చేయాలని అంటున్నారు. మర్యాదగా సమయం కావాలని లేదా వేరే మార్గం చూడాలని ఇంగ్లీష్‌లో రాయండి:',
    practicePromptTenglish:
      'Mee colleague oka complex feature ni ee roje launch cheyyalani antunnaru. Polite ga time adigela leda better option suggest chesthu English lo rayandi:',
    sampleIdealAnswer:
      'I appreciate the urgency to ship this today; however, to ensure stability, could we target a phased release tomorrow morning?',
    keywords: ['however', 'appreciate', 'could', 'release'],
  },
  {
    id: 'adv-int-1',
    category: 'interview',
    title: 'Answering "Tell Me About Yourself" (Present–Past–Future)',
    teluguTitle: 'ఇంటర్వ్యూలో మిమ్మల్ని మీరు పరిచయం చేసుకోవడం',
    tenglishTitle: 'Interview lo "Tell Me About Yourself" strong ga cheppadam',
    basicSentence:
      'My name is Kiran. I studied B.Tech and I worked in a company for 3 years. Now I want this job.',
    advancedSentence:
      "I'm a software engineer with three years of experience building scalable web applications. Previously, I led our frontend performance overhaul, reducing load times by 40%, and I'm excited to bring that product mindset to your team.",
    teluguExplanation:
      'ఇంటర్వ్యూలో "Tell me about yourself" అన్నప్పుడు మీ పుట్టిన ఊరు, కాలేజీ కథంతా చెప్పకూడదు. Present (ఇప్పుడు ఏం చేస్తున్నారు) -> Past (మీ ముఖ్యమైన విజయం/Impact) -> Future (ఈ రోల్‌కు ఎందుకు ఆసక్తిగా ఉన్నారు) అనే 3-దశల ఫార్ములా వాడండి.',
    tenglishExplanation:
      'Interview lo Present -> Past Impact -> Future Goal structure follow avvandi. Numbers/metrics (e.g., 40% faster) chepthe answer chala strong ga untundi.',
    keyPhrases: [
      {
        phrase: 'I specialize in...',
        meaningTelugu: 'నేను ... లో ప్రత్యేక నైపుణ్యం కలిగి ఉన్నాను',
        meaningTenglish: 'Naaku ... lo strong expertise undi',
      },
      {
        phrase: 'A key highlight from my recent role was...',
        meaningTelugu: 'నా గత రోల్‌లో ముఖ్యమైన విజయం ఏమిటంటే...',
        meaningTenglish: 'Naa recent role lo main achievement enti ante...',
      },
      {
        phrase: "That's what drew me to this opportunity.",
        meaningTelugu: 'అదే నన్ను ఈ అవకాశానికి ఆకర్షించింది.',
        meaningTenglish: 'Andukane nenu ee role ki apply chesanu.',
      },
    ],
    practicePromptTelugu:
      'మీ ప్రస్తుత అనుభవం, ఒక ముఖ్యమైన పని లేదా స్కిల్, మరియు ఈ కొత్త ఉద్యోగంలో ఎందుకు చేరాలనుకుంటున్నారో 2-3 వాక్యాలలో ఇంగ్లీష్‌లో రాయండి:',
    practicePromptTenglish:
      'Mee current experience, oka main achievement/skill, mariyu ee company lo enduku join avvalanukuntunnaro 2-3 lines lo English lo rayandi:',
    sampleIdealAnswer:
      "I am a developer with two years of experience in React and APIs. Recently, I streamlined our checkout flow which improved conversions, and I'm eager to contribute to your product team.",
    keywords: ['experience', 'recently', 'team'],
  },
  {
    id: 'adv-corp-1',
    category: 'corporate',
    title: 'Executive Status Updates & Escalations',
    teluguTitle: 'మేనేజర్ & క్లయింట్లకు క్లియర్ స్టేటస్ అప్‌డేట్ ఇవ్వడం',
    tenglishTitle: 'Manager & Clients ki Clear Status Update Ivvadam',
    basicSentence:
      'The server broke yesterday so we are late and cannot finish on Friday.',
    advancedSentence:
      'We encountered an unexpected API bottleneck yesterday, which impacts our Friday milestone. Our team is actively mitigating it, and our revised ETA is Monday noon.',
    teluguExplanation:
      'కార్పొరేట్ ఇంగ్లీష్‌లో సమస్యను చెప్పేటప్పుడు ఎప్పుడూ 3 విషయాలు చెప్పాలి: 1) ఏం జరిగింది (Neutral tone), 2) దాని ప్రభావం ఏమిటి (Impact), 3) పరిష్కారం మరియు కొత్త సమయం (Mitigation & Revised ETA).',
    tenglishExplanation:
      'Corporate update lo blame cheyyakunda 3 points cheppali: Issue -> Impact -> Solution & Revised ETA.',
    keyPhrases: [
      {
        phrase: 'We encountered a blocker regarding...',
        meaningTelugu: '... విషయంలో మాకు ఒక అడ్డంకి ఎదురైంది',
        meaningTenglish: '... vishayam lo oka blocker vachindi',
      },
      {
        phrase: 'We are actively mitigating this by...',
        meaningTelugu: 'మేము దీన్ని పరిష్కరించడానికి ... చేస్తున్నాము',
        meaningTenglish: 'Memu deenni solve cheyyadaniki ... chesthunnamu',
      },
      {
        phrase: 'Our revised ETA is...',
        meaningTelugu: 'మా సవరించిన అంచనా సమయం...',
        meaningTenglish: 'Maa updated completion time...',
      },
    ],
    practicePromptTelugu:
      'క్లయింట్ ఇచ్చిన డేటా సరిగ్గా లేకపోవడం వల్ల రిపోర్ట్ రేపటికి వాయిదా పడిందని కార్పొరేట్ ఇంగ్లీష్‌లో రాయండి:',
    practicePromptTenglish:
      'Client ichina data lo issues valla report repatiki shift ayyindi ani corporate English lo rayandi:',
    sampleIdealAnswer:
      'Due to inconsistencies in the source data, the report delivery will shift by 24 hours. We are validating the records now and expect to share the final version tomorrow.',
    keywords: ['data', 'report', 'tomorrow'],
  },
  {
    id: 'adv-vocab-1',
    category: 'vocabulary',
    title: 'C1/C2 Vocabulary Upgrades for Everyday Words',
    teluguTitle: 'సాధారణ పదాలకు బదులు అడ్వాన్స్‌డ్ ఇంగ్లీష్ పదాలు',
    tenglishTitle: 'Simple words badulu Advanced C1/C2 Vocabulary Upgrades',
    basicSentence:
      'This plan is very good and it will help us fix the big problem fast.',
    advancedSentence:
      'This strategy is highly compelling and will enable us to swiftly remediate the critical bottleneck.',
    teluguExplanation:
      'ప్రతిసారి "very good", "big", "help", "fix" వంటి సాధారణ పదాలే వాడితే మీ భాష ప్రాథమిక స్థాయిలో ఉన్నట్లు అనిపిస్తుంది. వాటికి బదులుగా "compelling", "critical", "facilitate", "remediate" వంటి ప్రొఫెషనల్ పదాలు వాడితే మీ స్థాయి వెంటనే పెరుగుతుంది.',
    tenglishExplanation:
      'Simple words (very good, big, fix, help) badulu C1/C2 upgrades (compelling, critical, remediate, facilitate) vaadithe mee English chala polished ga untundi.',
    keyPhrases: [
      {
        phrase: 'Very good → Compelling / Exceptional',
        meaningTelugu: 'చాలా బాగుంది → ఆకట్టుకునే / అసాధారణమైన',
        meaningTenglish: 'Chala baagundi → Super impressive / Exceptional',
      },
      {
        phrase: 'Help → Facilitate / Empower',
        meaningTelugu: 'సహాయం → సులభతరం చేయడం',
        meaningTenglish: 'Sahayam → Easy cheyyadam / Enable cheyyadam',
      },
      {
        phrase: 'Fix → Rectify / Remediate',
        meaningTelugu: 'సరిచేయడం → లోపాన్ని చక్కదిద్దడం',
        meaningTenglish: 'Saricheyyadam → Issue ni correct cheyyadam',
      },
    ],
    practicePromptTelugu:
      '"This meeting is very important to fix our big problem" అనే వాక్యాన్ని అడ్వాన్స్‌డ్ పదాలతో తిరిగి రాయండి:',
    practicePromptTenglish:
      '"This meeting is very important to fix our big problem" ane sentence ni advanced words tho rewrite cheyyandi:',
    sampleIdealAnswer:
      'This discussion is crucial to address and rectify our critical challenge.',
    keywords: ['crucial', 'critical', 'rectify'],
  },
  {
    id: 'adv-pres-1',
    category: 'presentation',
    title: 'Presentations & Public Speaking Transitions',
    teluguTitle: 'ప్రజెంటేషన్ & పబ్లిక్ స్పీకింగ్ ట్రాన్సిషన్స్',
    tenglishTitle: 'Presentations & Public Speaking Transitions',
    basicSentence:
      'Now I will talk about the next slide. This slide shows our sales.',
    advancedSentence:
      "Shifting gears to our Q3 revenue growth, let's unpack the key drivers behind this 25% surge.",
    teluguExplanation:
      'ప్రజెంటేషన్‌లో "Next slide please" అని యాంత్రికంగా చెప్పకుండా "Shifting gears to...", "Building on that point...", "To put this into perspective..." వంటి ట్రాన్సిషన్ వాక్యాలు వాడితే ప్రేక్షకుల దృష్టి మీపైనే ఉంటుంది.',
    tenglishExplanation:
      'Presentation lo "Next slide" anadam badulu "Shifting gears to...", "Building on that...", "Let\'s unpack..." laanti phrases vaadithe speaker confidence kanipistundi.',
    keyPhrases: [
      {
        phrase: 'To put this into perspective...',
        meaningTelugu: 'దీన్ని మరింత స్పష్టంగా అర్థం చేసుకోవాలంటే...',
        meaningTenglish: 'Deenni inka clear ga ardham chesukovadaniki...',
      },
      {
        phrase: 'Shifting gears to...',
        meaningTelugu: 'ఇప్పుడు మనం తదుపరి అంశమైన ... వైపు వెళ్దాం',
        meaningTenglish: 'Ippudu manam next topic ... ki veldam',
      },
      {
        phrase: 'I’d love to open the floor for questions.',
        meaningTelugu: 'ఇప్పుడు మీ ప్రశ్నలను అడగవచ్చు.',
        meaningTenglish: 'Ippudu mee questions adagavachu.',
      },
    ],
    practicePromptTelugu:
      'మీ ప్రజెంటేషన్ ముగించి, ప్రేక్షకులను ప్రశ్నలు అడగమని ఆహ్వానిస్తూ 2 అడ్వాన్స్‌డ్ వాక్యాలు రాయండి:',
    practicePromptTenglish:
      'Mee presentation close chesi, audience ni questions adagamani invite chesthu 2 advanced lines rayandi:',
    sampleIdealAnswer:
      "To wrap up, our roadmap prioritizes reliability and speed. With that, I'd love to open the floor for any questions.",
    keywords: ['wrap', 'open', 'questions'],
  },
];
