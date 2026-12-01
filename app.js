const tests = [
  {id:"ssc",name:"SSC Foundation Mock Test",exam:"SSC",questions:100,price:99,level:"Beginner"},
  {id:"rail",name:"Railway Group D Test Pack",exam:"Railway",questions:100,price:149,level:"Practice"},
  {id:"police",name:"Police Constable Mock Test",exam:"Police",questions:100,price:99,level:"Practice"},
  {id:"bank",name:"Banking Foundation Test",exam:"Banking",questions:100,price:99,level:"Beginner"},
  {id:"teaching",name:"Teaching Exam Mock Test",exam:"Teaching",questions:100,price:99,level:"Practice"},
  {id:"all",name:"All Exams Practice Pack",exam:"All Exams",questions:100,price:199,level:"Advanced"}
,
  {id:"ukpsc_upper",name:"UKPSC Upper PCS",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"ukpsc_lower",name:"UKPSC Lower PCS",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"ukpsc_roaro",name:"UKPSC RO / ARO",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"ukpsc_lecturer",name:"UKPSC Lecturer",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"ukpsc_assistant_prof",name:"UKPSC Assistant Professor",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"ukpsc_ae",name:"UKPSC Assistant Engineer (AE)",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"ukpsc_je",name:"UKPSC Junior Engineer (JE)",exam:"UKPSC",questions:100,price:149,level:"Practice"},
  {id:"uksssc_grad",name:"UKSSSC नई स्नातक स्तरीय भर्ती 2026",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_inter",name:"UKSSSC इंटरमीडिएट स्तरीय भर्ती",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_junior_asst",name:"UKSSSC कनिष्ठ सहायक",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_patwari",name:"पटवारी / लेखपाल",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_vdo",name:"ग्राम विकास अधिकारी (VDO)",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_accountant",name:"सहायक लेखाकार",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_forest",name:"वन आरक्षी (Forest Guard)",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uk_police_constable",name:"उत्तराखंड पुलिस कांस्टेबल — नई भर्ती 2026",exam:"Police",questions:100,price:99,level:"Practice"},
  {id:"uk_police_si",name:"उत्तराखंड पुलिस उपनिरीक्षक (SI) — नई भर्ती 2026",exam:"Police",questions:100,price:99,level:"Practice"},
  {id:"uk_fireman",name:"अग्निशमन / फायरमैन",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uk_excise",name:"आबकारी सिपाही",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uk_jail",name:"बंदी रक्षक",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_steno",name:"आशुलिपिक / वैयक्तिक सहायक",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_scaler",name:"UKSSSC स्केलर (सामान्य विज्ञान + गणित)",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uksssc_technical",name:"UKSSSC तकनीकी पद",exam:"UKSSSC",questions:100,price:99,level:"Practice"},
  {id:"uk_agri",name:"कृषि / उद्यान / पशुधन विभागीय भर्ती",exam:"Other UK Exams",questions:100,price:99,level:"Practice"},
  {id:"uk_utet",name:"UTET शिक्षक पात्रता परीक्षा",exam:"Teaching",questions:100,price:99,level:"Practice"},
  {id:"uk_lt",name:"LT सहायक अध्यापक भर्ती",exam:"Teaching",questions:100,price:99,level:"Practice"},
  {id:"uksssc_grad_2026",name:"UKSSSC नई स्नातक स्तरीय भर्ती 2026 — अलग टेस्ट सीरीज",exam:"UKSSSC",questions:100,price:99,level:"नई भर्ती · सिलेबस समीक्षा जारी"},
  {id:"uk_police_si_2026",name:"UKSSSC SI भर्ती 2026 — अलग टेस्ट सीरीज",exam:"Police",questions:100,price:99,level:"नई भर्ती · सिलेबस समीक्षा जारी"},
  {id:"uksssc_surveyor_2026",name:"UKSSSC Draftsman / Surveyor / Map Maker 2026 — अलग टेस्ट सीरीज",exam:"UKSSSC",questions:100,price:99,level:"नई भर्ती · तकनीकी सिलेबस समीक्षा जारी"},
  {id:"uk_police_constable_2026",name:"UKSSSC पुलिस कांस्टेबल नई भर्ती 2026 — अलग टेस्ट सीरीज",exam:"Police",questions:100,price:99,level:"नई भर्ती · सिलेबस समीक्षा जारी"}];

// फिलहाल अभ्यास के लिए 20 सामान्य ज्ञान के डेमो प्रश्न।
const examQuestions = {
  ssc: [
    ["संविधान में मौलिक अधिकार किस भाग में हैं?",["भाग I","भाग II","भाग III","भाग IV"],2],
    ["'जय जवान जय किसान' नारा किसने दिया?",["नेहरू","लाल बहादुर शास्त्री","पटेल","गांधी"],1],
    ["RBI की स्थापना कब हुई?",["1935","1947","1950","1955"],0],
    ["विटामिन C की कमी से कौन सा रोग होता है?",["रिकेट्स","स्कर्वी","बेरी-बेरी","रतौंधी"],1],
    ["पंचायती राज को संवैधानिक दर्जा किस संशोधन से मिला?",["42वां","44वां","73वां","86वां"],2],
    ["सौरमंडल का सबसे बड़ा ग्रह कौन है?",["पृथ्वी","शनि","बृहस्पति","मंगल"],2],
    ["भारत छोड़ो आंदोलन किस वर्ष शुरू हुआ?",["1930","1942","1946","1919"],1],
    ["मानव शरीर की सबसे बड़ी ग्रंथि कौन सी है?",["अग्न्याशय","थायरॉइड","यकृत","पीयूष"],2],
    ["'गीतांजलि' के लेखक कौन हैं?",["प्रेमचंद","रवींद्रनाथ टैगोर","महादेवी वर्मा","बच्चन"],1],
    ["हरित क्रांति का संबंध मुख्यतः किससे है?",["दूध","खाद्यान्न","मछली","तेल"],1],
    ["12 का 25% कितना है?",["2","3","4","6"],1],
    ["श्रृंखला: 2, 4, 8, 16, ?",["20","24","30","32"],3],
    ["500 का 10% कितना है?",["5","25","50","100"],2],
    ["₹100 की वस्तु ₹120 में बेचने पर लाभ प्रतिशत?",["10%","15%","20%","25%"],2],
    ["A=1, B=2 तो D का मान?",["3","4","5","6"],1],
    ["'सुंदर' का विलोम क्या है?",["मनोहर","कुरूप","आकर्षक","सुशील"],1],
    ["'जल' का पर्यायवाची कौन सा है?",["अनल","नीर","पवन","गगन"],1],
    ["शुद्ध वर्तनी चुनें।",["आर्शीवाद","आशीर्वाद","आर्शिवाद","आशिरवाद"],1],
    ["CAG का उल्लेख किस अनुच्छेद में है?",["148","280","324","356"],0],
    ["लोकसभा का सामान्य कार्यकाल कितना है?",["4 वर्ष","5 वर्ष","6 वर्ष","7 वर्ष"],1]
  ],
  rail: [
    ["भारतीय रेल का मुख्यालय कहाँ है?",["मुंबई","नई दिल्ली","कोलकाता","चेन्नई"],1],
    ["भारत में पहली यात्री ट्रेन कब चली?",["1853","1869","1885","1901"],0],
    ["पहली यात्री ट्रेन किन स्थानों के बीच चली?",["दिल्ली-आगरा","मुंबई-ठाणे","हावड़ा-पटना","चेन्नई-बेंगलुरु"],1],
    ["रेलवे बोर्ड की स्थापना किस वर्ष हुई?",["1901","1905","1925","1947"],1],
    ["रेल की पटरियों के बीच की दूरी क्या कहलाती है?",["गेज","सिग्नल","प्लेटफॉर्म","स्लीपर"],0],
    ["भारत में मेट्रो सेवा सबसे पहले कहाँ शुरू हुई?",["दिल्ली","मुंबई","कोलकाता","चेन्नई"],2],
    ["रेलवे में लाल सिग्नल का अर्थ?",["आगे बढ़ें","धीरे चलें","रुकें","सीटी दें"],2],
    ["लोको पायलट का मुख्य कार्य?",["ट्रेन चलाना","टिकट जाँचना","पटरियाँ बनाना","सफाई"],0],
    ["भारत की पहली विद्युत ट्रेन किस वर्ष चली?",["1925","1935","1947","1951"],0],
    ["PNR का पूरा नाम क्या है?",["Passenger Name Record","Public Number Register","Passenger Number Route","Personal Name Receipt"],0],
    ["बल की SI इकाई क्या है?",["जूल","न्यूटन","वाट","पास्कल"],1],
    ["विद्युत धारा की SI इकाई?",["वोल्ट","ओम","एम्पियर","वाट"],2],
    ["ध्वनि किसमें यात्रा नहीं कर सकती?",["जल","वायु","निर्वात","इस्पात"],2],
    ["मानव शरीर का सामान्य तापमान लगभग?",["27°C","37°C","47°C","57°C"],1],
    ["लोहे में जंग लगने के लिए क्या चाहिए?",["केवल धूप","ऑक्सीजन और नमी","केवल नाइट्रोजन","केवल गर्मी"],1],
    ["1 किलोमीटर में कितने मीटर?",["100","500","1000","1500"],2],
    ["24 और 36 का HCF क्या है?",["6","8","12","18"],2],
    ["60 किमी/घंटा से 2 घंटे में दूरी?",["60 किमी","100 किमी","120 किमी","150 किमी"],2],
    ["भारत का राष्ट्रीय जलीय जीव?",["मगरमच्छ","गंगा डॉल्फिन","कछुआ","शार्क"],1],
    ["सौर ऊर्जा का मुख्य स्रोत?",["चंद्रमा","सूर्य","पृथ्वी","मंगल"],1]
  ],
  police: [
    ["भारत में पुलिस किस सूची का विषय है?",["संघ सूची","राज्य सूची","समवर्ती सूची","कोई नहीं"],1],
    ["FIR का पूरा नाम क्या है?",["First Information Report","Final Investigation Record","First Inquiry Register","Formal Incident Report"],0],
    ["भारत का एकीकृत आपातकालीन नंबर?",["100","101","108","112"],3],
    ["अनुच्छेद 21 किससे संबंधित है?",["समानता","जीवन और व्यक्तिगत स्वतंत्रता","धर्म","शिक्षा"],1],
    ["राष्ट्रीय मानवाधिकार आयोग की स्थापना कब हुई?",["1990","1993","2001","2005"],1],
    ["पीली ट्रैफिक बत्ती का अर्थ?",["सावधान/रुकने की तैयारी","तेज चलें","पार्क करें","हॉर्न बजाएँ"],0],
    ["भारतीय दंड संहिता किस वर्ष लागू हुई?",["1857","1860","1861","1872"],1],
    ["पुलिस स्मृति दिवस कब मनाया जाता है?",["15 अगस्त","21 अक्टूबर","26 जनवरी","2 अक्टूबर"],1],
    ["NCRB का पूरा नाम?",["National Crime Records Bureau","National Criminal Rules Board","National Court Records Branch","National Crime Research Board"],0],
    ["साइबर वित्तीय धोखाधड़ी हेल्पलाइन नंबर?",["112","181","1930","1098"],2],
    ["रक्त को छानने का मुख्य कार्य कौन करता है?",["हृदय","गुर्दे","फेफड़े","आमाशय"],1],
    ["वयस्क मनुष्य के सामान्यतः कितने दाँत होते हैं?",["28","30","32","34"],2],
    ["विटामिन D का प्रमुख प्राकृतिक स्रोत?",["सूर्य का प्रकाश","चीनी","नमक","चावल"],0],
    ["भारत का राष्ट्रीय पशु?",["एशियाई शेर","बंगाल टाइगर","हाथी","तेंदुआ"],1],
    ["भारतीय संविधान कब लागू हुआ?",["15 अगस्त 1947","26 जनवरी 1950","26 नवंबर 1949","2 अक्टूबर 1950"],1],
    ["15 + 27 कितना है?",["32","40","42","44"],2],
    ["200 का 15% कितना है?",["15","20","30","35"],2],
    ["श्रृंखला: 5, 10, 15, 20, ?",["22","24","25","30"],2],
    ["'साहस' का समानार्थी शब्द?",["भय","वीरता","आलस्य","क्रोध"],1],
    ["भारत के राष्ट्रपति का कार्यकाल कितने वर्ष?",["4","5","6","7"],1]
  ]
};

const examQuestionSets = Object.fromEntries(Object.entries(examQuestions).map(([id, rows]) => [id, rows.map(([q, options, answer]) => ({q, options, answer}))]));

// उत्तराखंड सामान्य ज्ञान: पुलिस अभ्यास बैंक के लिए अतिरिक्त प्रश्न।
examQuestionSets.police.push(...[
{q:"उत्तराखंड राज्य का गठन कब हुआ?",options:["9 नवंबर 2000","15 अगस्त 2000","1 जनवरी 2001","26 जनवरी 2001"],answer:0},
{q:"उत्तराखंड की ग्रीष्मकालीन राजधानी कौन-सी है?",options:["देहरादून","गैरसैंण (भराड़ीसैंण)","नैनीताल","अल्मोड़ा"],answer:1},
{q:"उत्तराखंड की शीतकालीन राजधानी कौन-सी है?",options:["देहरादून","हरिद्वार","रुद्रप्रयाग","पिथौरागढ़"],answer:0},
{q:"उत्तराखंड में कुल कितने जिले हैं?",options:["11","12","13","14"],answer:2},
{q:"उत्तराखंड के दो मंडल कौन-से हैं?",options:["गढ़वाल और कुमाऊँ","तराई और भाबर","पूर्व और पश्चिम","हिमालय और शिवालिक"],answer:0},
{q:"उत्तराखंड उच्च न्यायालय कहाँ स्थित है?",options:["देहरादून","नैनीताल","हरिद्वार","श्रीनगर"],answer:1},
{q:"उत्तराखंड का राज्य पशु कौन है?",options:["हिम तेंदुआ","कस्तूरी मृग","बाघ","हाथी"],answer:1},
{q:"उत्तराखंड का राज्य पक्षी कौन है?",options:["मोर","हिमालयी मोनाल","कोयल","सारस"],answer:1},
{q:"उत्तराखंड का राज्य पुष्प कौन-सा है?",options:["कमल","ब्रह्मकमल","गुलाब","बुरांश"],answer:1},
{q:"उत्तराखंड का राज्य वृक्ष कौन-सा है?",options:["देवदार","बांज","बुरांश","चीड़"],answer:2},
{q:"गंगा नदी का नाम देवप्रयाग में किन नदियों के संगम के बाद पड़ता है?",options:["अलकनंदा और भागीरथी","मंदाकिनी और पिंडर","यमुना और टोंस","धौलीगंगा और गोरीगंगा"],answer:0},
{q:"केदारनाथ मंदिर किस जिले में स्थित है?",options:["चमोली","रुद्रप्रयाग","उत्तरकाशी","पौड़ी"],answer:1},
{q:"बद्रीनाथ धाम किस नदी के तट पर स्थित है?",options:["भागीरथी","अलकनंदा","यमुना","कोसी"],answer:1},
{q:"फूलों की घाटी राष्ट्रीय उद्यान किस जिले में है?",options:["चमोली","पिथौरागढ़","नैनीताल","टिहरी"],answer:0},
{q:"जिम कॉर्बेट राष्ट्रीय उद्यान मुख्यतः किस जिले में स्थित है?",options:["चंपावत","नैनीताल और पौड़ी क्षेत्र","उत्तरकाशी","बागेश्वर"],answer:1},
{q:"टिहरी बाँध किस नदी पर बनाया गया है?",options:["अलकनंदा","भागीरथी","यमुना","रामगंगा"],answer:1},
{q:"नंदा देवी शिखर किस राज्य में स्थित है?",options:["हिमाचल प्रदेश","उत्तराखंड","सिक्किम","अरुणाचल प्रदेश"],answer:1},
{q:"कुमाऊँ का प्रसिद्ध लोकनृत्य कौन-सा है?",options:["छोलिया","भांगड़ा","गरबा","घूमर"],answer:0},
{q:"गढ़वाल क्षेत्र की प्रमुख लोकभाषा कौन-सी है?",options:["कुमाऊँनी","गढ़वाली","बुंदेली","बघेली"],answer:1},
{q:"उत्तराखंड का प्रसिद्ध हरेला पर्व मुख्यतः किससे जुड़ा है?",options:["कृषि और हरियाली","समुद्री व्यापार","रेगिस्तानी जीवन","नौका दौड़"],answer:0}
]);

// अलग-अलग भर्ती के लिए साझा सामान्य प्रश्नों को प्रश्न-बैंक नहीं माना जाएगा।
// केवल उस परीक्षा का अपना प्रकाशित प्रश्न-बैंक ही डेमो में इस्तेमाल होगा।
// कनिष्ठ सहायक के पहले दो मुफ्त टेस्ट के लिए अलग सार्वजनिक अभ्यास प्रश्न।
// कनिष्ठ सहायक का सत्यापित 100-प्रश्न बैंक अलग फाइल से लोड होता है।
if (Array.isArray(window.UKTS_SCALER_QUESTIONS) && window.UKTS_SCALER_QUESTIONS.length === 100) {
  examQuestionSets.uksssc_scaler = window.UKTS_SCALER_QUESTIONS;
}
if (Array.isArray(window.UKTS_JUNIOR_ASSISTANT_QUESTIONS) && window.UKTS_JUNIOR_ASSISTANT_QUESTIONS.length === 100) {
  examQuestionSets.uksssc_junior_asst = window.UKTS_JUNIOR_ASSISTANT_QUESTIONS;
}

// सामान्य गणित के कृत्रिम filler प्रश्न किसी परीक्षा के प्रश्न-बैंक में नहीं जोड़े जाते।

const questions = [
  {q:"भारत की राजधानी क्या है?",options:["मुंबई","नई दिल्ली","कोलकाता","चेन्नई"],answer:1},
  {q:"भारत का राष्ट्रीय पशु कौन है?",options:["शेर","हाथी","बाघ","घोड़ा"],answer:2},
  {q:"भारत का राष्ट्रीय पक्षी कौन है?",options:["तोता","मोर","कबूतर","हंस"],answer:1},
  {q:"भारत का संविधान कब लागू हुआ?",options:["15 अगस्त 1947","26 जनवरी 1950","2 अक्टूबर 1950","26 नवंबर 1949"],answer:1},
  {q:"एक सप्ताह में कितने दिन होते हैं?",options:["5","6","7","8"],answer:2},
  {q:"सूर्य किस दिशा से निकलता है?",options:["पश्चिम","उत्तर","दक्षिण","पूर्व"],answer:3},
  {q:"भारत के प्रथम प्रधानमंत्री कौन थे?",options:["महात्मा गांधी","जवाहरलाल नेहरू","सरदार पटेल","डॉ. राजेंद्र प्रसाद"],answer:1},
  {q:"15 + 10 कितना होता है?",options:["20","25","30","35"],answer:1},
  {q:"पानी का रासायनिक सूत्र क्या है?",options:["CO2","O2","H2O","NaCl"],answer:2},
  {q:"भारत का राष्ट्रीय फूल कौन सा है?",options:["गुलाब","कमल","गेंदा","चमेली"],answer:1},
  {q:"कंप्यूटर का मस्तिष्क किसे कहा जाता है?",options:["मॉनिटर","की-बोर्ड","CPU","माउस"],answer:2},
  {q:"एक घंटे में कितने मिनट होते हैं?",options:["पैंतालीस","50","60","100"],answer:2},
  {q:"ताजमहल किस शहर में है?",options:["दिल्ली","जयपुर","आगरा","लखनऊ"],answer:2},
  {q:"भारत का राष्ट्रीय गान किसने लिखा?",options:["प्रेमचंद","रवींद्रनाथ टैगोर","बंकिमचंद्र चट्टोपाध्याय","सुभाष चंद्र बोस"],answer:1},
  {q:"लाल किला कहाँ स्थित है?",options:["आगरा","दिल्ली","भोपाल","पटना"],answer:1},
  {q:"पृथ्वी का प्राकृतिक उपग्रह कौन है?",options:["सूर्य","मंगल","चंद्रमा","शुक्र"],answer:2},
  {q:"2 × 8 कितना होता है?",options:["12","14","16","18"],answer:2},
  {q:"भारत में स्वतंत्रता दिवस कब मनाया जाता है?",options:["26 जनवरी","15 अगस्त","2 अक्टूबर","14 नवंबर"],answer:1},
  {q:"मानव शरीर में रक्त पंप करने वाला अंग कौन सा है?",options:["फेफड़ा","गुर्दा","हृदय","यकृत"],answer:2},
  {q:"भारत का राष्ट्रीय जलीय जीव कौन है?",options:["मगरमच्छ","गंगा डॉल्फिन","कछुआ","शार्क"],answer:1}
];

let current = [];
let answers = [];
let markedQuestions = [];
let currentQuestion = 0;
let timeLeft = 60 * 60;
let timerId = null;
let testFinished = false;
let activeExamName = "General";
let currentFirebaseExamId = "";

const closeButton = `<button onclick="closeTest()">Close</button>`;

const testTopics = {
  ssc: ['इतिहास','भूगोल','भारतीय राजव्यवस्था','सामान्य विज्ञान','अर्थव्यवस्था','करंट अफेयर्स','गणित','रीजनिंग','हिंदी भाषा','अंग्रेजी भाषा','मिश्रित अभ्यास 1','मिश्रित अभ्यास 2','मिश्रित अभ्यास 3','मिश्रित अभ्यास 4','मिश्रित अभ्यास 5','मिश्रित अभ्यास 6','मिश्रित अभ्यास 7','मिश्रित अभ्यास 8','मिश्रित अभ्यास 9','फुल मॉक टेस्ट'],
  rail: ['गणित','सामान्य बुद्धिमत्ता','रीजनिंग','सामान्य विज्ञान','भौतिक विज्ञान','रसायन विज्ञान','जीव विज्ञान','भारतीय इतिहास','भूगोल','राजव्यवस्था','करंट अफेयर्स','रेलवे सामान्य ज्ञान','मिश्रित अभ्यास 1','मिश्रित अभ्यास 2','मिश्रित अभ्यास 3','मिश्रित अभ्यास 4','मिश्रित अभ्यास 5','मिश्रित अभ्यास 6','मिश्रित अभ्यास 7','मिश्रित अभ्यास 8','फुल मॉक टेस्ट'],
  police: ['उत्तराखंड सामान्य ज्ञान','उत्तराखंड इतिहास','उत्तराखंड भूगोल','उत्तराखंड संस्कृति','भारतीय संविधान','सामान्य ज्ञान','करंट अफेयर्स','सामान्य हिंदी','गणित','रीजनिंग','सामान्य विज्ञान','कंप्यूटर ज्ञान','पुलिस एवं कानून की मूल जानकारी','महत्वपूर्ण दिवस','खेलकूद','मिश्रित अभ्यास 1','मिश्रित अभ्यास 2','मिश्रित अभ्यास 3','मिश्रित अभ्यास 4','फुल मॉक टेस्ट'],
  bank: ['रीजनिंग','क्वांटिटेटिव एप्टीट्यूड','अंग्रेजी भाषा','बैंकिंग जागरूकता','वित्तीय जागरूकता','करंट अफेयर्स','कंप्यूटर ज्ञान','डेटा इंटरप्रिटेशन','संख्या श्रेणी','सरलीकरण','मिश्रित अभ्यास 1','मिश्रित अभ्यास 2','मिश्रित अभ्यास 3','मिश्रित अभ्यास 4','मिश्रित अभ्यास 5','मिश्रित अभ्यास 6','मिश्रित अभ्यास 7','मिश्रित अभ्यास 8','मिश्रित अभ्यास 9','फुल मॉक टेस्ट'],
  teaching: ['UTET Paper I बाल विकास','UTET Paper I भाषा I','UTET Paper I भाषा II','UTET Paper I गणित','UTET Paper I पर्यावरण अध्ययन','UTET Paper II बाल विकास','UTET Paper II भाषा I','UTET Paper II भाषा II','UTET Paper II गणित-विज्ञान','UTET Paper II सामाजिक अध्ययन','LT हिंदी','LT अंग्रेजी','LT गणित','LT विज्ञान','LT सामाजिक विज्ञान','शिक्षण अभिरुचि','शिक्षा एवं बाल मनोविज्ञान','उत्तराखंड सामान्य ज्ञान','मिश्रित अभ्यास','फुल मॉक टेस्ट'],
  all: ['उत्तराखंड सामान्य ज्ञान','इतिहास','भूगोल','भारतीय संविधान','सामान्य विज्ञान','गणित','रीजनिंग','हिंदी','अंग्रेजी','करंट अफेयर्स','SSC मिश्रित','रेलवे मिश्रित','पुलिस मिश्रित','बैंकिंग मिश्रित','Teaching मिश्रित','मिश्रित अभ्यास 1','मिश्रित अभ्यास 2','मिश्रित अभ्यास 3','मिश्रित अभ्यास 4','फुल मॉक टेस्ट'],
  ukpsc_upper: ["उत्तराखंड सामान्य ज्ञान","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","भारतीय इतिहास","भारतीय संविधान","राजव्यवस्था","अर्थव्यवस्था","भूगोल","सामान्य विज्ञान","पर्यावरण","आपदा प्रबंधन","अंतरराष्ट्रीय संगठन","करंट अफेयर्स","हिंदी","अंग्रेजी","गणित","रीजनिंग","उत्तराखंड योजनाएँ","फुल मॉक टेस्ट"],
  ukpsc_lower: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","भारतीय संविधान","भारतीय इतिहास","सामान्य विज्ञान","सामान्य हिंदी","सामान्य अंग्रेजी","गणित","रीजनिंग","कंप्यूटर","अर्थव्यवस्था","पर्यावरण","करंट अफेयर्स","उत्तराखंड प्रशासन","सामान्य ज्ञान","महत्वपूर्ण दिवस","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  ukpsc_roaro: ["सामान्य हिंदी","हिंदी व्याकरण","हिंदी गद्य","हिंदी शब्दावली","उत्तराखंड GK","भारतीय इतिहास","भूगोल","संविधान","सामान्य विज्ञान","अर्थव्यवस्था","करंट अफेयर्स","गणित","रीजनिंग","कंप्यूटर","अनुवाद अभ्यास","वाक्य शुद्धि","संधि-समास","पर्यायवाची-विलोम","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  ukpsc_lecturer: ["विषय ज्ञान भाग 1","विषय ज्ञान भाग 2","शिक्षण अभिरुचि","शिक्षा मनोविज्ञान","शिक्षण विधियाँ","मूल्यांकन","शैक्षिक तकनीक","समावेशी शिक्षा","बाल विकास","भारतीय संविधान","उत्तराखंड GK","हिंदी","रीजनिंग","सामान्य विज्ञान","करंट अफेयर्स","शिक्षा नीति","कक्षा प्रबंधन","शिक्षण-अधिगम","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  ukpsc_assistant_prof: ["विषय विशेषज्ञता 1","विषय विशेषज्ञता 2","विषय विशेषज्ञता 3","शोध अभिरुचि","उच्च शिक्षा व्यवस्था","शिक्षण अभिरुचि","शिक्षा मनोविज्ञान","मूल्यांकन","शैक्षिक तकनीक","समावेशी शिक्षा","राष्ट्रीय शिक्षा नीति","उत्तराखंड GK","भारतीय संविधान","सामान्य ज्ञान","करंट अफेयर्स","तर्कशक्ति","शोध पद्धति","उच्च शिक्षा आयोग","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  ukpsc_ae: ["इंजीनियरिंग विषय 1","इंजीनियरिंग विषय 2","इंजीनियरिंग गणित","निर्माण सामग्री","सर्वेक्षण","जल संसाधन","पर्यावरण इंजीनियरिंग","संरचनात्मक अभियांत्रिकी","मृदा यांत्रिकी","परिवहन अभियांत्रिकी","विद्युत मूलभूत","यांत्रिकी मूलभूत","सामान्य हिंदी","उत्तराखंड GK","भारतीय संविधान","सामान्य विज्ञान","रीजनिंग","गणित","करंट अफेयर्स","फुल मॉक टेस्ट"],
  ukpsc_je: ["तकनीकी विषय 1","तकनीकी विषय 2","इंजीनियरिंग गणित","निर्माण सामग्री","सर्वेक्षण","मृदा यांत्रिकी","जल संसाधन","परिवहन अभियांत्रिकी","संरचनात्मक अभियांत्रिकी","विद्युत मूलभूत","यांत्रिकी मूलभूत","सामान्य हिंदी","उत्तराखंड GK","भारतीय संविधान","सामान्य विज्ञान","रीजनिंग","गणित","करंट अफेयर्स","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  uksssc_grad_2026: ["आधिकारिक परीक्षा योजना की समीक्षा","उत्तराखंड सामान्य ज्ञान","उत्तराखंड इतिहास","उत्तराखंड भूगोल","भारतीय इतिहास","भारतीय संविधान","सामान्य विज्ञान","सामान्य हिंदी","गणित","रीजनिंग","कंप्यूटर ज्ञान","अर्थव्यवस्था","पर्यावरण","करंट अफेयर्स","उत्तराखंड प्रशासन","पंचायती राज","सामान्य ज्ञान","महत्वपूर्ण दिवस","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  uk_police_si_2026: ["आधिकारिक परीक्षा योजना की समीक्षा","उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","भारतीय संविधान","आपराधिक कानून की मूल बातें","पुलिस प्रशासन","मानवाधिकार","सामान्य ज्ञान","करंट अफेयर्स","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कंप्यूटर एवं साइबर जागरूकता","महिला एवं बाल सुरक्षा","आपदा प्रबंधन","मिश्रित अभ्यास","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_surveyor_2026: ["तकनीकी सिलेबस की समीक्षा","सर्वेक्षण के मूल सिद्धांत","मानचित्र पठन","मापन एवं इकाइयाँ","गणितीय गणना","रेखाचित्र एवं ड्राइंग","तकनीकी ज्ञान","सामान्य विज्ञान","सामान्य हिंदी","उत्तराखंड GK","सुरक्षा एवं उपकरण जागरूकता","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","मिश्रित अभ्यास 3","मिश्रित अभ्यास 4","मिश्रित अभ्यास 5","मिश्रित अभ्यास 6","मिश्रित अभ्यास 7","मिश्रित अभ्यास 8","फुल मॉक टेस्ट"],
  uk_police_constable_2026: ["आधिकारिक परीक्षा योजना की समीक्षा","उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","भारतीय संविधान","पुलिस एवं कानून की मूल जानकारी","सामान्य ज्ञान","करंट अफेयर्स","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कंप्यूटर ज्ञान","महत्वपूर्ण दिवस","खेलकूद","महिला एवं बाल सुरक्षा","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_grad: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","भारतीय इतिहास","भारतीय संविधान","सामान्य विज्ञान","सामान्य हिंदी","गणित","रीजनिंग","कंप्यूटर ज्ञान","अर्थव्यवस्था","पर्यावरण","करंट अफेयर्स","उत्तराखंड प्रशासन","पंचायती राज","सामान्य ज्ञान","महत्वपूर्ण दिवस","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  uksssc_inter: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","भारतीय संविधान","भारतीय इतिहास","कंप्यूटर ज्ञान","सामान्य ज्ञान","करंट अफेयर्स","अर्थव्यवस्था","पर्यावरण","महत्वपूर्ण दिवस","उत्तराखंड योजनाएँ","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_scaler: ["सामान्य विज्ञान 01","सामान्य गणित 01","रसायन विज्ञान","भौतिक विज्ञान","जीव विज्ञान","पर्यावरण","प्रतिशत एवं अनुपात","लाभ-हानि एवं ब्याज","बीजगणित","ज्यामिति एवं क्षेत्रमिति","सांख्यिकी एवं प्रायिकता","समय-कार्य एवं चाल","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","मिश्रित अभ्यास 3","मिश्रित अभ्यास 4","मिश्रित अभ्यास 5","मिश्रित अभ्यास 6","मिश्रित अभ्यास 7","पूर्ण मॉक टेस्ट"],
  uksssc_junior_asst: ["हिंदी व्याकरण एवं शब्दावली","हिंदी वाक्य-शुद्धि एवं भाषा-बोध","हिंदी मुहावरे, लोकोक्तियाँ एवं शब्द-रचना","हिंदी मिश्रित अभ्यास","तर्कशक्ति एवं सामान्य बुद्धि परीक्षण","भारतीय इतिहास","विश्व एवं भारत का भूगोल","भारतीय संविधान एवं राजनीति विज्ञान","भारतीय अर्थव्यवस्था","राष्ट्रीय एवं अंतरराष्ट्रीय समसामयिक घटनाएँ","कंप्यूटर का आधारभूत ज्ञान","सामान्य ज्ञान एवं सामान्य अध्ययन मिश्रित","उत्तराखंड का भौगोलिक परिचय","उत्तराखंड का इतिहास एवं राज्य आंदोलन","उत्तराखंड की संस्कृति, परंपराएँ एवं लोकजीवन","उत्तराखंड की अर्थव्यवस्था, उद्योग एवं पर्यटन","उत्तराखंड की जैव विविधता, पर्यावरण एवं आपदा प्रबंधन","उत्तराखंड का प्रशासन एवं स्थानीय स्वशासन","उत्तराखंड की योजनाएँ एवं समसामयिक घटनाएँ","उत्तराखंड सामान्य ज्ञान मिश्रित अभ्यास"],
  uksssc_patwari: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","राजस्व प्रशासन","भूमि अभिलेख","भू-अभिलेख शब्दावली","भारतीय संविधान","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कंप्यूटर","पंचायती राज","ग्रामीण विकास","करंट अफेयर्स","सामान्य ज्ञान","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_vdo: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","पंचायती राज","ग्राम पंचायत व्यवस्था","ग्रामीण विकास","सरकारी योजनाएँ","भारतीय संविधान","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कंप्यूटर","अर्थव्यवस्था","कृषि एवं ग्रामीण अर्थव्यवस्था","करंट अफेयर्स","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_accountant: ["लेखा शास्त्र","बुक कीपिंग","वित्तीय लेखांकन","लागत लेखांकन","अंकगणित","प्रतिशत एवं अनुपात","सामान्य हिंदी","अंग्रेजी","कंप्यूटर ज्ञान","भारतीय संविधान","उत्तराखंड GK","सामान्य ज्ञान","अर्थव्यवस्था","बजट एवं कर","बैंकिंग","रीजनिंग","करंट अफेयर्स","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_forest: ["उत्तराखंड वन एवं पर्यावरण","वन्यजीव","राष्ट्रीय उद्यान","जैव विविधता","पारिस्थितिकी","वन संरक्षण","उत्तराखंड भूगोल","उत्तराखंड GK","सामान्य विज्ञान","जीव विज्ञान","सामान्य हिंदी","गणित","रीजनिंग","भारतीय संविधान","जलवायु परिवर्तन","प्रदूषण","करंट अफेयर्स","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uk_police_constable: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","भारतीय संविधान","पुलिस एवं कानून","सामान्य ज्ञान","करंट अफेयर्स","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कंप्यूटर ज्ञान","महत्वपूर्ण दिवस","खेलकूद","महिला एवं बाल सुरक्षा","साइबर जागरूकता","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uk_police_si: ["उत्तराखंड GK","उत्तराखंड इतिहास","उत्तराखंड भूगोल","उत्तराखंड संस्कृति","भारतीय संविधान","आपराधिक कानून की मूल बातें","पुलिस प्रशासन","मानवाधिकार","सामान्य ज्ञान","करंट अफेयर्स","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कंप्यूटर एवं साइबर","महिला एवं बाल सुरक्षा","आपदा प्रबंधन","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uk_fireman: ["उत्तराखंड GK","सामान्य ज्ञान","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","भौतिक विज्ञान","रसायन विज्ञान","अग्नि सुरक्षा सिद्धांत","आपदा प्रबंधन","प्राथमिक चिकित्सा जागरूकता","भारतीय संविधान","करंट अफेयर्स","कंप्यूटर ज्ञान","महत्वपूर्ण दिवस","पर्यावरण","उत्तराखंड भूगोल","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uk_excise: ["उत्तराखंड GK","भारतीय संविधान","सामान्य ज्ञान","करंट अफेयर्स","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","कानून की सामान्य जानकारी","आबकारी प्रशासन परिचय","कंप्यूटर ज्ञान","उत्तराखंड इतिहास","उत्तराखंड भूगोल","अर्थव्यवस्था","महत्वपूर्ण दिवस","खेलकूद","पर्यावरण","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uk_jail: ["उत्तराखंड GK","भारतीय संविधान","सामान्य ज्ञान","करंट अफेयर्स","सामान्य हिंदी","गणित","रीजनिंग","सामान्य विज्ञान","मानवाधिकार","कारागार प्रशासन परिचय","कंप्यूटर ज्ञान","उत्तराखंड इतिहास","उत्तराखंड भूगोल","महिला एवं बाल सुरक्षा","आपदा प्रबंधन","महत्वपूर्ण दिवस","खेलकूद","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_steno: ["हिंदी भाषा","हिंदी व्याकरण","आशुलिपि ज्ञान","टाइपिंग अभ्यास","कार्यालय प्रक्रिया","सामान्य ज्ञान","उत्तराखंड GK","भारतीय संविधान","कंप्यूटर ज्ञान","गणित","रीजनिंग","अंग्रेजी","करंट अफेयर्स","इतिहास","भूगोल","अर्थव्यवस्था","सामान्य विज्ञान","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uksssc_technical: ["तकनीकी विषय 1","तकनीकी विषय 2","तकनीकी विषय 3","तकनीकी गणित","सामान्य विज्ञान","कंप्यूटर ज्ञान","सामान्य हिंदी","सामान्य ज्ञान","उत्तराखंड GK","भारतीय संविधान","रीजनिंग","अंकगणित","पर्यावरण","सुरक्षा एवं मानक","करंट अफेयर्स","इतिहास","भूगोल","मिश्रित अभ्यास 1","मिश्रित अभ्यास 2","फुल मॉक टेस्ट"],
  uk_agri: ["कृषि विज्ञान","मृदा विज्ञान","फसल उत्पादन","बागवानी","पौध संरक्षण","कृषि अर्थशास्त्र","पशुपालन","पशुधन प्रबंधन","उत्तराखंड कृषि","उत्तराखंड GK","सामान्य विज्ञान","भारतीय संविधान","सामान्य हिंदी","गणित","रीजनिंग","ग्रामीण विकास","सरकारी योजनाएँ","करंट अफेयर्स","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  uk_utet: ["बाल विकास एवं शिक्षाशास्त्र","सीखना और विकास","समावेशी शिक्षा","हिंदी भाषा","अंग्रेजी भाषा","संस्कृत भाषा","गणित शिक्षण","पर्यावरण अध्ययन","विज्ञान शिक्षण","सामाजिक अध्ययन","शिक्षण विधियाँ","मूल्यांकन","शैक्षिक मनोविज्ञान","उत्तराखंड GK","भारतीय संविधान","शिक्षा का अधिकार","राष्ट्रीय शिक्षा नीति","भाषा शिक्षण","मिश्रित अभ्यास","फुल मॉक टेस्ट"],
  uk_lt: ["हिंदी विषय","अंग्रेजी विषय","गणित विषय","विज्ञान विषय","सामाजिक विज्ञान","विषय ज्ञान भाग 1","विषय ज्ञान भाग 2","बाल विकास","शिक्षण अभिरुचि","शिक्षण विधियाँ","शिक्षा मनोविज्ञान","मूल्यांकन","समावेशी शिक्षा","उत्तराखंड GK","भारतीय संविधान","शैक्षिक तकनीक","राष्ट्रीय शिक्षा नीति","करंट अफेयर्स","मिश्रित अभ्यास","फुल मॉक टेस्ट"]
};
function render() {
  const cards = document.getElementById('testCards');
  if (!cards) return;
  const groupOrder = ["UKPSC","UKSSSC","Police","SSC","Railway","Banking","Teaching","Other UK Exams","All Exams"];
  const query = (document.getElementById("examSearch")?.value || "").trim().toLocaleLowerCase();
  const grouped = new Map();
  tests.forEach(t => {
    const topics = testTopics[t.id] || testTopics.all;
    const haystack = [t.exam, t.name, t.level, ...(topics || [])].join(" ").toLocaleLowerCase();
    if (query && !haystack.includes(query)) return;
    const key = t.exam || "अन्य परीक्षाएँ";
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(t);
  });
  if (!grouped.size) {
    cards.innerHTML = '<p class="notice">इस विषय से मेल खाती टेस्ट सीरीज नहीं मिली। दूसरा शब्द खोजें।</p>';
    return;
  }
  const keys = [...grouped.keys()].sort((a,b) => {
    const ai = groupOrder.indexOf(a), bi = groupOrder.indexOf(b);
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
  });
  cards.innerHTML = keys.map(group => {
    const heading = '<div class="exam-group-title"><span class="tag">EXAM CATEGORY</span><h3>' + group + '</h3><p>इस श्रेणी की उपलब्ध टेस्ट सीरीज चुनें</p></div>';
    const items = grouped.get(group).map(t => {
      const topics = testTopics[t.id] || testTopics.all;
      const demoQuestionCount = Math.min(100, (examQuestionSets[t.id] || []).length);
      const buttons = topics.map((topic, index) => {
        const testNo = index + 1;
        const free = testNo === 1;
        const demoReady = free && demoQuestionCount > 0;
        const buttonTopic = testNo === 1 ? (t.id === "uksssc_junior_asst" ? "कनिष्ठ सहायक सिलेबस-आधारित डेमो" : t.id === "uksssc_scaler" ? "Scaler सिलेबस-आधारित डेमो" : "मिश्रित अभ्यास डेमो") : topic;
        const questionLabel = free ? (demoQuestionCount + ' प्रश्न-बैंक में उपलब्ध') : '100 प्रश्न; Firebase बैंक प्रकाशित होने पर';
        const action = demoReady ? 'onclick="startTest(&quot;' + t.id + '&quot;,' + testNo + ')"' : 'disabled aria-disabled="true"';
        const accessLabel = free ? (demoReady ? 'डेमो खोलें' : 'समीक्षा जारी') : 'पेड 🔒';
        return '<button class="btn light" style="margin:4px;white-space:normal" ' + action + '>टेस्ट ' + testNo + ': ' + buttonTopic + ' (' + questionLabel + ') — ' + accessLabel + '</button>';
      }).join('');
      const syllabusNotice = '<div class="notice" style="margin:10px 0;padding:10px"><b>प्रश्न-बैंक स्थिति:</b> ' + (demoQuestionCount > 0 ? ('इस कैटेगरी में ' + demoQuestionCount + ' डेमो प्रश्न उपलब्ध हैं। मुफ्त डेमो में इसी प्रश्न-बैंक के प्रश्न दिखेंगे; इसे पूर्ण पेड मॉक टेस्ट न समझें।') : 'इस भर्ती के लिए अलग, सिलेबस-मिलान किया हुआ प्रश्न-बैंक अभी उपलब्ध नहीं है। गलत या साझा प्रश्न दिखाने से बचने के लिए मुफ्त डेमो अस्थायी रूप से बंद है।') + ' पेड टेस्ट तभी खुलेंगे जब Firebase में ठीक 100 प्रश्नों वाला संबंधित भर्ती का प्रश्न-बैंक प्रकाशित और जाँचा जाएगा। परीक्षा का अंतिम पैटर्न नवीनतम आधिकारिक अधिसूचना से मिलाएँ। <a href="https://sssc.uk.gov.in/document-category/syllabus/" target="_blank" rel="noopener">आधिकारिक UKSSSC सिलेबस देखें</a>.</div>';
      return '<article class="test"><span class="pill">' + t.exam + '</span><h3>' + t.name + '</h3>' + syllabusNotice + '<p>पहला टेस्ट मुफ्त डेमो • बाकी 19 टेस्ट पेड</p><p>स्तर: ' + t.level + '</p><p>कीमत: ₹' + t.price + '</p><button class="btn" onclick="document.getElementById(\'topic-' + t.id + '\').style.display=document.getElementById(\'topic-' + t.id + '\').style.display===\'block\'?\'none\':\'block\'">20 टेस्ट देखें</button><div id="topic-' + t.id + '" style="display:none;margin-top:12px">' + buttons + '</div><button class="btn light" onclick="buyTest(\'' + t.id + '\')">टेस्ट खरीदें</button></article>';
    }).join('');
    return heading + items;
  }).join('');
};

function updateTimer() {
  const el = document.getElementById("testTimer");
  if (!el) return;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  el.textContent = "समय शेष: " + String(mins).padStart(2,"0") + ":" + String(secs).padStart(2,"0");
  if (timeLeft <= 60) el.style.color = "#c62828";
}

function renderQuestion() {
  const area = document.getElementById("testArea");
  if (!area || testFinished) return;
  const q = current[currentQuestion];
  const chosen = answers[currentQuestion];
  const marked = !!markedQuestions[currentQuestion];
  const answeredCount = answers.filter(value => value !== null && value !== undefined).length;
  const markedCount = markedQuestions.filter(Boolean).length;
  const palette = current.map((item, index) => {
    const state = answers[index] !== null && answers[index] !== undefined ? "answered" : "unanswered";
    return `<button type="button" class="question-palette-btn ${state} ${markedQuestions[index] ? "marked" : ""} ${index === currentQuestion ? "current" : ""}" onclick="goToQuestion(${index})" aria-label="प्रश्न ${index+1}">${index+1}</button>`;
  }).join("");
  area.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <strong>UK Test Series - ${activeExamName} Demo Test</strong>
      <strong id="testTimer">60:00</strong>
    </div>
    <p>प्रश्न ${currentQuestion + 1} / ${current.length}</p>
    <div class="test-answer-summary"><span>उत्तर दिए: <b>${answeredCount}</b></span><span>बाकी: <b>${current.length-answeredCount}</b></span><span>Review: <b>${markedCount}</b></span></div>
    <div style="height:7px;background:#e8edf3;border-radius:9px;overflow:hidden"><div style="height:7px;width:${((currentQuestion+1)/current.length)*100}%;background:#18a477"></div></div>
    <div class="question" style="margin-top:18px">
      <h3>Q${currentQuestion + 1}. ${q.q}</h3>
      ${q.options.map((op,j) => `
        <label class="option" style="${chosen === j ? "border:2px solid #18a477;background:#effaf5" : ""}">
          <input type="radio" name="currentAnswer" value="${j}" ${chosen === j ? "checked" : ""} onchange="saveAnswer(${j})">
          ${op}
        </label>
      `).join("")}
    </div>
    <button type="button" class="mark-review-btn ${marked ? "is-marked" : ""}" onclick="toggleQuestionMark()">${marked ? "★ Review से हटाएँ" : "☆ बाद में Review करें"}</button>
    <button type="button" class="question-report-btn" onclick="reportCurrentQuestion()">🚩 इस प्रश्न में गलती रिपोर्ट करें</button>
    <details class="question-palette"><summary>सभी प्रश्न देखें (${answeredCount} उत्तर दिए · ${markedCount} Review)</summary><div class="question-palette-grid">${palette}</div><div class="question-palette-legend"><span>हरा: उत्तर दिया</span><span>पीला: Review</span><span>सफेद: बाकी</span></div></details>
    <div style="display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-top:18px">
      <button class="btn light" onclick="previousQuestion()" ${currentQuestion === 0 ? "disabled" : ""}>पिछला</button>
      ${currentQuestion < current.length - 1 ? '<button class="btn" onclick="nextQuestion()">अगला प्रश्न</button>' : ''}
      <button class="btn" style="background:#c62828" onclick="submitTest()">टेस्ट जमा करें</button>
    </div>
    <p style="font-size:13px;color:#64748b">उत्तर चुने बिना भी अगले प्रश्न पर जा सकते हैं। Review में चिह्नित प्रश्न बाद में खोल सकते हैं।</p>
  `;
  updateTimer();
}

window.reportCurrentQuestion = async function() {
  const q = current[currentQuestion];
  if (!q) return;
  const fb = window.UKTS_FIREBASE;
  if (!fb?.submitQuestionReport) { alert("रिपोर्ट सुविधा अभी लोड नहीं हुई।"); return; }
  if (!fb.auth?.currentUser) { alert("रिपोर्ट भेजने के लिए पहले Login करें।"); return; }
  const reason = prompt("गलती का प्रकार लिखें: गलत उत्तर / गलत प्रश्न / विकल्प में गलती / अन्य", "गलत उत्तर");
  if (reason === null || !reason.trim()) return;
  const details = prompt("अतिरिक्त जानकारी (वैकल्पिक):", "") || "";
  try {
    await fb.submitQuestionReport({examId:currentFirebaseExamId || "practice",examName:activeExamName,question:q.q,options:q.options,answer:q.answer,reason:reason.trim().slice(0,120),details:details.trim().slice(0,500),questionNumber:currentQuestion+1});
    alert("आपकी रिपोर्ट Admin को भेज दी गई है। धन्यवाद!");
  } catch (error) { alert("रिपोर्ट नहीं भेजी जा सकी: " + (error.message || "Firebase Rules जाँचें।")); }
};
window.saveAnswer = function(value) { answers[currentQuestion] = Number(value); renderQuestion(); };
window.toggleQuestionMark = function() { markedQuestions[currentQuestion] = !markedQuestions[currentQuestion]; renderQuestion(); };
window.goToQuestion = function(index) { const n = Number(index); if (Number.isInteger(n) && n >= 0 && n < current.length) { currentQuestion = n; renderQuestion(); } };
window.nextQuestion = function() { if (currentQuestion < current.length - 1) { currentQuestion++; renderQuestion(); } };
window.previousQuestion = function() { if (currentQuestion > 0) { currentQuestion--; renderQuestion(); } };

window.startTest = async function(id, testNo) {
  const selectedNo = Math.max(1, Math.min(20, Number(testNo) || 1));
  if (selectedNo > 1) {
    const accessId = id + "_test_" + selectedNo;
    const fb = window.UKTS_FIREBASE;
    if (!fb || !fb.hasTestAccess) {
      alert("पेड टेस्ट खोलने के लिए Login करें।");
      return;
    }
    try {
      const allowed = await fb.hasTestAccess(accessId);
      if (!allowed) {
        alert("यह पेड टेस्ट है। भुगतान के बाद Admin से Access लें।");
        return;
      }
    } catch (e) {
      alert("Access जाँचा नहीं जा सका। कृपया Login करके दोबारा प्रयास करें।");
      return;
    }
  }
  // Paid tests must load their questions only from Firebase, never from the public bundled question bank.
  if (selectedNo > 1) {
    const paidExamId = id + "_test_" + selectedNo;
    await window.startFirebaseExam(paidExamId);
    return;
  }
  currentFirebaseExamId = "";
  const test = tests.find(t => t.id === id) || {};
  const topics = testTopics[id] || testTopics.all;
  const topic = selectedNo === 1 ? (id === "uksssc_junior_asst" ? "कनिष्ठ सहायक सिलेबस-आधारित डेमो" : id === "uksssc_scaler" ? "Scaler सिलेबस-आधारित डेमो" : "मिश्रित अभ्यास डेमो") : (topics[selectedNo - 1] || "मिश्रित अभ्यास");
  const baseQuestions = (id === "free" ? questions : (examQuestionSets[id] || [])).slice();
  const setNumber = Math.max(1, Math.min(20, Number(testNo) || 1));
  // केवल उपलब्ध वास्तविक प्रश्नों से डेमो बनाएं; कृत्रिम filler प्रश्न जोड़कर 100 का दावा न करें।
  current = baseQuestions.slice(0, 100);
  if (!current.length) {
    alert("इस परीक्षा का डेमो प्रश्न-बैंक अभी उपलब्ध नहीं है। प्रश्न प्रकाशित होने के बाद पुनः प्रयास करें।");
    return;
  }
  let shuffleSeed = setNumber * 83 + id.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  for (let i = current.length - 1; i > 0; i--) {
    shuffleSeed = (shuffleSeed * 9301 + 49297) % 233280;
    const j = shuffleSeed % (i + 1);
    const temp = current[i]; current[i] = current[j]; current[j] = temp;
  }
  activeExamName = (test.exam || 'General') + ' - टेस्ट ' + (Number(testNo) || 1) + ': ' + topic;
  answers = new Array(current.length).fill(null);
  markedQuestions = new Array(current.length).fill(false);
  currentQuestion = 0;
  timeLeft = id === "uksssc_junior_asst" ? 120 * 60 : 60 * 60;
  testFinished = false;
  const modal = document.getElementById("modal");
  if (!modal || !document.getElementById("testArea")) {
    alert("Test area नहीं मिला।");
    return;
  }
  modal.classList.add("open");
  renderQuestion();
  clearInterval(timerId);
  timerId = setInterval(() => {
    if (testFinished) return;
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) window.submitTest(true);
  }, 1000);
};


window.startFirebaseExam = async function(examId) {
  currentFirebaseExamId = String(examId || "").trim();
  examId = String(examId || "").trim();
  if (!examId) { alert("Test ID डालें।"); return; }
  if (!window.UKTS_FIREBASE || !window.UKTS_FIREBASE.auth.currentUser) {
    alert("पहले Login करें।"); return;
  }
  try {
    const data = await window.UKTS_FIREBASE.getExamData(examId);
    if (!data || !Array.isArray(data.questions) || data.questions.length === 0) {
      throw new Error("यह टेस्ट नहीं मिला या इसमें प्रश्न नहीं हैं।");
    }
    if (data.questions.length !== 100) {
      throw new Error("यह पेड मॉक टेस्ट अभी प्रकाशित करने योग्य नहीं है: प्रत्येक टेस्ट में ठीक 100 प्रश्न होने चाहिए।");
    }
    const valid = data.questions.every(q =>
      q && typeof (q.q || q.question) === "string" && (q.q || q.question).trim().length > 0 &&
      Array.isArray(q.options) && q.options.length === 4 &&
      q.options.every(option => typeof option === "string" && option.trim().length > 0) &&
      Number.isInteger(Number(q.answer)) &&
      Number(q.answer) >= 0 && Number(q.answer) < q.options.length
    );
    if (!valid) throw new Error("प्रश्न-बैंक में त्रुटि है: हर प्रश्न में प्रश्न-पाठ, चार भरे हुए विकल्प और सही उत्तर क्रमांक होना चाहिए।");
    current = data.questions.map(q => ({
      q: q.q || q.question,
      options: q.options.map(String),
      answer: Number(q.answer),
      explanation: typeof q.explanation === "string" ? q.explanation : ""
    }));
    activeExamName = "Firebase Test - " + examId;
    answers = new Array(current.length).fill(null);
    markedQuestions = new Array(current.length).fill(false);
    currentQuestion = 0;
    timeLeft = /^uksssc_junior_asst_test_/.test(examId) ? 120 * 60 : Math.max(1, Number(data.durationMinutes) || 60) * 60;
    testFinished = false;
    const modal = document.getElementById("modal");
    if (!modal || !document.getElementById("testArea")) throw new Error("Test area नहीं मिला।");
    modal.classList.add("open");
    renderQuestion();
    clearInterval(timerId);
    timerId = setInterval(() => {
      if (testFinished) return;
      timeLeft--;
      updateTimer();
      if (timeLeft <= 0) window.submitTest(true);
    }, 1000);
  } catch (e) {
    alert("टेस्ट नहीं खुला: " + (e.message || "कृपया access जाँचें।"));
  }
};

function getExplanation(q) {
  if (q && typeof q.explanation === "string" && q.explanation.trim()) return q.explanation.trim();
  const question = q.q;
  let m;
  if ((m = question.match(/^(\d+) \+ (\d+) = \?$/))) return m[1] + " + " + m[2] + " = " + (Number(m[1]) + Number(m[2])) + "।";
  if ((m = question.match(/^(\d+) - (\d+) = \?$/))) return m[1] + " - " + m[2] + " = " + (Number(m[1]) - Number(m[2])) + "।";
  if ((m = question.match(/^(\d+) × (\d+) = \?$/))) return m[1] + " × " + m[2] + " = " + (Number(m[1]) * Number(m[2])) + "।";
  if ((m = question.match(/^(\d+) का (\d+)% कितना है\?$/))) return m[1] + " का " + m[2] + "% = " + (Number(m[1]) * Number(m[2]) / 100) + "।";
  if ((m = question.match(/^(\d+) ÷ (\d+) = \?$/))) return m[1] + " ÷ " + m[2] + " = " + (Number(m[1]) / Number(m[2])) + "।";
  if ((m = question.match(/^श्रृंखला (\d+), (\d+), (\d+), (\d+), \? में अगली संख्या\?$/))) {
    const step = Number(m[2]) - Number(m[1]);
    return "हर बार " + step + " जोड़ा जा रहा है; अगली संख्या " + (Number(m[4]) + step) + " है।";
  }
  if ((m = question.match(/^(\d+) और (\d+) का औसत कितना है\?$/))) return "औसत = (" + m[1] + " + " + m[2] + ") ÷ 2 = " + ((Number(m[1]) + Number(m[2])) / 2) + "।";
  if ((m = question.match(/^(\d+) किमी\/घंटा की चाल से (\d+) घंटे में दूरी कितनी होगी\?$/))) return "दूरी = चाल × समय = " + m[1] + " × " + m[2] + " = " + (Number(m[1]) * Number(m[2])) + " किमी।";
  const explanations = {
    "संविधान में मौलिक अधिकार किस भाग में हैं?":"मौलिक अधिकार संविधान के भाग III (अनुच्छेद 12 से 35) में दिए गए हैं।",
    "'जय जवान जय किसान' नारा किसने दिया?":"यह नारा प्रधानमंत्री लाल बहादुर शास्त्री ने 1965 में दिया था।",
    "RBI की स्थापना कब हुई?":"भारतीय रिज़र्व बैंक की स्थापना 1 अप्रैल 1935 को हुई थी।",
    "विटामिन C की कमी से कौन सा रोग होता है?":"विटामिन C की कमी से स्कर्वी रोग हो सकता है।",
    "पंचायती राज को संवैधानिक दर्जा किस संशोधन से मिला?":"73वें संविधान संशोधन अधिनियम, 1992 ने पंचायती राज संस्थाओं को संवैधानिक दर्जा दिया।",
    "सौरमंडल का सबसे बड़ा ग्रह कौन है?":"बृहस्पति सौरमंडल का सबसे बड़ा ग्रह है।",
    "भारत छोड़ो आंदोलन किस वर्ष शुरू हुआ?":"भारत छोड़ो आंदोलन अगस्त 1942 में शुरू हुआ था।",
    "मानव शरीर की सबसे बड़ी ग्रंथि कौन सी है?":"यकृत (लिवर) मानव शरीर की सबसे बड़ी ग्रंथि है।",
    "'गीतांजलि' के लेखक कौन हैं?":"गीतांजलि की रचना रवींद्रनाथ टैगोर ने की थी।",
    "हरित क्रांति का संबंध मुख्यतः किससे है?":"हरित क्रांति का मुख्य संबंध कृषि और खाद्यान्न उत्पादन बढ़ाने से है।",
    "CAG का उल्लेख किस अनुच्छेद में है?":"अनुच्छेद 148 नियंत्रक एवं महालेखा परीक्षक (CAG) के पद से संबंधित है।",
    "लोकसभा का सामान्य कार्यकाल कितना है?":"लोकसभा का सामान्य कार्यकाल पाँच वर्ष होता है, जब तक उसे पहले भंग न किया जाए।",
    "भारतीय रेल का मुख्यालय कहाँ है?":"भारतीय रेलवे का मुख्यालय नई दिल्ली में है।",
    "भारत में पहली यात्री ट्रेन कब चली?":"भारत की पहली यात्री रेलगाड़ी 16 अप्रैल 1853 को चली थी।",
    "पहली यात्री ट्रेन किन स्थानों के बीच चली?":"पहली यात्री ट्रेन मुंबई (तत्कालीन बॉम्बे) से ठाणे के बीच चली थी।",
    "रेलवे बोर्ड की स्थापना किस वर्ष हुई?":"रेलवे बोर्ड की स्थापना 1905 में हुई थी।",
    "रेल की पटरियों के बीच की दूरी क्या कहलाती है?":"दो पटरियों के अंदरूनी किनारों के बीच की दूरी रेल गेज कहलाती है।",
    "भारत में मेट्रो सेवा सबसे पहले कहाँ शुरू हुई?":"भारत की पहली मेट्रो रेल सेवा कोलकाता में शुरू हुई थी।",
    "रेलवे में लाल सिग्नल का अर्थ?":"लाल सिग्नल का अर्थ है कि ट्रेन को रुकना चाहिए।",
    "लोको पायलट का मुख्य कार्य?":"लोको पायलट ट्रेन का संचालन और सुरक्षित परिचालन करता है।",
    "भारत की पहली विद्युत ट्रेन किस वर्ष चली?":"भारत की पहली विद्युत ट्रेन 1925 में बॉम्बे VT और कुर्ला के बीच चली थी।",
    "PNR का पूरा नाम क्या है?":"PNR का पूरा नाम Passenger Name Record है।",
    "बल की SI इकाई क्या है?":"बल की SI इकाई न्यूटन है।",
    "विद्युत धारा की SI इकाई?":"विद्युत धारा की SI इकाई एम्पियर है।",
    "ध्वनि किसमें यात्रा नहीं कर सकती?":"ध्वनि के प्रसार के लिए माध्यम चाहिए, इसलिए वह निर्वात में यात्रा नहीं कर सकती।",
    "मानव शरीर का सामान्य तापमान लगभग?":"औसत सामान्य शरीर तापमान लगभग 37°C माना जाता है; इसमें थोड़ा अंतर हो सकता है।",
    "लोहे में जंग लगने के लिए क्या चाहिए?":"लोहे में जंग लगने के लिए ऑक्सीजन और नमी की उपस्थिति जरूरी होती है।",
    "1 किलोमीटर में कितने मीटर?":"एक किलोमीटर में 1,000 मीटर होते हैं।",
    "24 और 36 का HCF क्या है?":"24 और 36 का महत्तम समापवर्तक 12 है।",
    "60 किमी/घंटा से 2 घंटे में दूरी?":"दूरी = चाल × समय = 60 × 2 = 120 किलोमीटर।",
    "भारत का राष्ट्रीय जलीय जीव?":"गंगा नदी डॉल्फिन भारत का राष्ट्रीय जलीय जीव है।",
    "सौर ऊर्जा का मुख्य स्रोत?":"सौर ऊर्जा का मुख्य स्रोत सूर्य है।",
    "भारत में पुलिस किस सूची का विषय है?":"संविधान की सातवीं अनुसूची की राज्य सूची में पुलिस विषय शामिल है।",
    "FIR का पूरा नाम क्या है?":"FIR का पूरा नाम First Information Report है।",
    "भारत का एकीकृत आपातकालीन नंबर?":"112 भारत का एकीकृत आपातकालीन सहायता नंबर है।",
    "अनुच्छेद 21 किससे संबंधित है?":"अनुच्छेद 21 जीवन और व्यक्तिगत स्वतंत्रता के संरक्षण से संबंधित है।",
    "राष्ट्रीय मानवाधिकार आयोग की स्थापना कब हुई?":"राष्ट्रीय मानवाधिकार आयोग की स्थापना 12 अक्टूबर 1993 को हुई थी।",
    "पीली ट्रैफिक बत्ती का अर्थ?":"पीली बत्ती सावधान रहने और सुरक्षित रूप से रुकने की तैयारी का संकेत देती है।",
    "भारतीय दंड संहिता किस वर्ष लागू हुई?":"भारतीय दंड संहिता 1860 में अधिनियमित हुई थी।",
    "पुलिस स्मृति दिवस कब मनाया जाता है?":"भारत में पुलिस स्मृति दिवस हर वर्ष 21 अक्टूबर को मनाया जाता है।",
    "NCRB का पूरा नाम?":"NCRB का पूरा नाम National Crime Records Bureau है।",
    "साइबर वित्तीय धोखाधड़ी हेल्पलाइन नंबर?":"भारत में साइबर वित्तीय धोखाधड़ी की सूचना देने के लिए 1930 हेल्पलाइन है।",
    "रक्त को छानने का मुख्य कार्य कौन करता है?":"गुर्दे (किडनी) रक्त से अपशिष्ट पदार्थ और अतिरिक्त पानी छानते हैं।",
    "वयस्क मनुष्य के सामान्यतः कितने दाँत होते हैं?":"अधिकांश वयस्कों में अक्ल दाढ़ सहित सामान्यतः 32 स्थायी दाँत होते हैं।",
    "विटामिन D का प्रमुख प्राकृतिक स्रोत?":"सूर्य का प्रकाश त्वचा में विटामिन D बनने में मदद करता है।",
    "भारत का राष्ट्रीय पशु?":"बंगाल टाइगर भारत का राष्ट्रीय पशु है।",
    "भारतीय संविधान कब लागू हुआ?":"भारतीय संविधान 26 जनवरी 1950 को लागू हुआ।",
    "भारत के राष्ट्रपति का कार्यकाल कितने वर्ष?":"भारत के राष्ट्रपति का कार्यकाल पाँच वर्ष होता है।",
    "भारत की राजधानी क्या है?":"नई दिल्ली भारत की राजधानी है।",
    "भारत का राष्ट्रीय पक्षी कौन है?":"भारतीय मोर भारत का राष्ट्रीय पक्षी है।",
    "एक सप्ताह में कितने दिन होते हैं?":"एक सप्ताह में सात दिन होते हैं।",
    "सूर्य किस दिशा से निकलता है?":"पृथ्वी के घूर्णन के कारण सूर्य पूर्व दिशा में उगता हुआ दिखाई देता है।",
    "भारत के प्रथम प्रधानमंत्री कौन थे?":"जवाहरलाल नेहरू स्वतंत्र भारत के पहले प्रधानमंत्री थे।",
    "पानी का रासायनिक सूत्र क्या है?":"पानी में दो हाइड्रोजन और एक ऑक्सीजन परमाणु होता है; इसका सूत्र H₂O है।",
    "भारत का राष्ट्रीय फूल कौन सा है?":"कमल भारत का राष्ट्रीय फूल है।",
    "कंप्यूटर का मस्तिष्क किसे कहा जाता है?":"CPU निर्देशों को संसाधित करता है, इसलिए इसे कंप्यूटर का मस्तिष्क कहते हैं।",
    "एक घंटे में कितने मिनट होते हैं?":"एक घंटे में 60 मिनट होते हैं।",
    "ताजमहल किस शहर में है?":"ताजमहल उत्तर प्रदेश के आगरा शहर में स्थित है।",
    "भारत का राष्ट्रीय गान किसने लिखा?":"जन गण मन की रचना रवींद्रनाथ टैगोर ने की थी।",
    "लाल किला कहाँ स्थित है?":"लाल किला दिल्ली में स्थित है।",
    "पृथ्वी का प्राकृतिक उपग्रह कौन है?":"चंद्रमा पृथ्वी का प्राकृतिक उपग्रह है।",
    "भारत में स्वतंत्रता दिवस कब मनाया जाता है?":"भारत हर वर्ष 15 अगस्त को स्वतंत्रता दिवस मनाता है।",
    "मानव शरीर में रक्त पंप करने वाला अंग कौन सा है?":"हृदय रक्त को पंप करके पूरे शरीर में पहुँचाता है।"
  };
  return explanations[question] || "इस प्रश्न की विस्तृत व्याख्या अभी उपलब्ध नहीं है।";
}

window.submitTest = function(autoSubmit = false) {
  if (testFinished) return;
  const attempted = answers.filter(a => a !== null && a !== undefined).length;
  const unanswered = current.length - attempted;
  const markedCount = markedQuestions.filter(Boolean).length;
  if (!autoSubmit) {
    const message = "टेस्ट जमा करने से पहले जाँच लें:\\n\\nउत्तर दिए: " + attempted +
      "\\nबिना उत्तर: " + unanswered + "\\nReview में: " + markedCount +
      "\\n\\nक्या आप टेस्ट जमा करना चाहते हैं?";
    if (!confirm(message)) return;
  }
  testFinished = true;
  clearInterval(timerId);
  const correct = answers.reduce((total,a,i) => total + (a === current[i].answer ? 1 : 0), 0);
  const wrong = answers.reduce((total,a,i) => total + (a !== null && a !== undefined && a !== current[i].answer ? 1 : 0), 0);
  const isJuniorAssistant = /^uksssc_junior_asst(?:_test_\d+)?$/.test(currentFirebaseExamId) || /कनिष्ठ सहायक/.test(activeExamName);
  const score = Math.round((correct - (isJuniorAssistant ? wrong * 0.25 : 0)) * 100) / 100;
  const percent = Math.round((score / current.length) * 10000) / 100;
  const area = document.getElementById("testArea");
  if (window.UKTS_FIREBASE?.saveStudentResult && window.UKTS_FIREBASE.auth?.currentUser) {
    const practiceId = "practice_" + String(activeExamName || "test").toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 50);
    window.UKTS_FIREBASE.saveStudentResult({
      examId: currentFirebaseExamId || practiceId,
      examName: activeExamName,
      score,
      total: current.length,
      attempted,
      wrong,
      unanswered,
      percent
    }).then(() => {
      const note = document.createElement("p");
      note.className = "result-save-note";
      note.textContent = "आपका रिजल्ट सेव हो गया है।";
      area?.appendChild(note);
    }).catch(error => {
      const note = document.createElement("p");
      note.className = "result-save-note result-save-error";
      note.textContent = "रिजल्ट सेव नहीं हो सका: " + (error.message || "Firebase Rules जाँचें।");
      area?.appendChild(note);
    });
  }
  if (!area) return;
  area.innerHTML = `
    <h2>आपका रिजल्ट</h2>
    <div class="result result-summary">
      <div class="result-main"><small>आपका स्कोर</small><strong>${score.toFixed(2).replace(/\\.00$/, "")} / ${current.length}</strong><b>${percent}%</b></div>
      <div class="result-stats">
        <div><small>सही उत्तर</small><strong>${correct}</strong></div>
        <div><small>गलत उत्तर</small><strong>${wrong}</strong></div>
        <div><small>छोड़े गए</small><strong>${unanswered}</strong></div>
        <div><small>कुल प्रयास</small><strong>${attempted} / ${current.length}</strong></div>
      </div>
      ${autoSubmit ? "<p class='result-auto-note'>समय पूरा होने पर टेस्ट अपने आप जमा हुआ।</p>" : ""}
    </div>
    <h3>उत्तर की विस्तृत जाँच</h3>
    <p class="panel-note">हरे रंग में सही उत्तर और लाल रंग में आपका गलत उत्तर दिखाया गया है।</p>
    ${current.map((q,i) => {
      const isCorrect = answers[i] === q.answer;
      const isSkipped = answers[i] === null;
      const status = isSkipped ? "छोड़ा गया" : (isCorrect ? "सही" : "गलत");
      const statusClass = isSkipped ? "answer-skipped" : (isCorrect ? "answer-correct" : "answer-wrong");
      return `
      <div class="question review-question ${statusClass}">
        <div class="review-heading"><b>प्रश्न ${i+1}. ${q.q}</b><span>${status}</span></div>
        <p>आपका उत्तर: <b>${isSkipped ? "नहीं दिया" : q.options[answers[i]]}</b></p>
        <p>सही उत्तर: <b>${q.options[q.answer]}</b></p>
        <p><b>व्याख्या:</b> ${getExplanation(q)}</p>
        <button type="button" class="btn light" onclick="window.UKTS_TOOLS.bookmarkQuestion(${i})">बुकमार्क करें</button>
      </div>`;
    }).join("")}
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px">
      <button class="btn light" onclick="window.UKTS_TOOLS.saveWrongQuestions()">गलत प्रश्न सेव करें</button>
      <button class="btn" onclick="window.UKTS_TOOLS.printCertificate(${score},${current.length},${percent})">प्रैक्टिस प्रमाणपत्र प्रिंट करें</button>
      <button class="btn light" onclick="closeTest()">बंद करें</button>
    </div>
  `;
};

window.UKTS_TOOLS = {
  _key(kind) {
    const uid = window.UKTS_FIREBASE?.auth?.currentUser?.uid || "guest";
    return "ukts_" + kind + "_" + uid;
  },
  _read(kind) {
    try { return JSON.parse(localStorage.getItem(this._key(kind)) || "[]"); } catch { return []; }
  },
  _write(kind, rows) {
    localStorage.setItem(this._key(kind), JSON.stringify(rows));
  },
  bookmarkQuestion(index) {
    const q = current[index];
    if (!q) return;
    const rows = this._read("bookmarks");
    const key = (currentFirebaseExamId || activeExamName) + "|" + q.q;
    const exists = rows.some(row => row.key === key);
    const next = exists ? rows.filter(row => row.key !== key) : rows.concat([{
      key, examName: activeExamName, question: q.q, options: q.options,
      answer: q.answer, explanation: getExplanation(q), savedAt: Date.now()
    }]);
    this._write("bookmarks", next);
    alert(exists ? "बुकमार्क हटाया गया।" : "प्रश्न बुकमार्क में सेव हो गया।");
  },
  saveWrongQuestions() {
    const rows = this._read("wrong");
    let added = 0;
    current.forEach((q, i) => {
      if (answers[i] !== null && answers[i] !== q.answer) {
        const key = (currentFirebaseExamId || activeExamName) + "|" + q.q;
        if (!rows.some(row => row.key === key)) {
          rows.push({ key, examName: activeExamName, question: q.q, options: q.options,
            selected: answers[i], answer: q.answer, explanation: getExplanation(q), savedAt: Date.now() });
          added++;
        }
      }
    });
    this._write("wrong", rows);
    alert(added ? added + " गलत प्रश्न सेव हुए।" : "कोई नया गलत प्रश्न नहीं मिला।");
  },
  async printCertificate(score, total, percent) {
    const examName = activeExamName;
    const win = window.open("", "_blank");
    if (!win) { alert("प्रमाणपत्र खोलने के लिए Popup की अनुमति दें।"); return; }
    let name = "विद्यार्थी";
    try { name = (await window.UKTS_FIREBASE?.getMyProfile?.())?.name || name; } catch {}
    const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
    win.document.write("<!doctype html><html lang='hi'><meta charset='utf-8'><title>Practice Certificate</title><style>body{font-family:Arial,sans-serif;padding:36px;color:#17324d}main{border:8px double #245b73;padding:45px;text-align:center;max-width:850px;margin:auto}h1{font-size:34px}p{font-size:19px;line-height:1.7}.score{font-size:28px;font-weight:bold;color:#137a58}@media print{button{display:none}}</style><main><h1>UK TEST SERIES</h1><h2>प्रैक्टिस पूर्णता प्रमाणपत्र</h2><p>यह प्रमाणित किया जाता है कि</p><h2>"+safe(name)+"</h2><p>ने <b>"+safe(examName)+"</b> अभ्यास टेस्ट पूरा किया।</p><p class='score'>स्कोर: "+safe(score)+" / "+safe(total)+" ("+safe(percent)+"%)</p><p>यह केवल अभ्यास पूर्णता का प्रमाणपत्र है, किसी सरकारी/शैक्षिक योग्यता का प्रमाणपत्र नहीं।</p><p>दिनांक: "+new Date().toLocaleDateString("hi-IN")+"</p><button onclick='window.print()'>Print / Save PDF</button></main></html>");
    win.document.close();
  }
};

window.closeTest = function() {
  clearInterval(timerId);
  const modal = document.getElementById("modal");
  if (modal) modal.classList.remove("open");
};

window.buyTest = function(id) {
  const test = tests.find(t => t.id === id);
  if (test) window.buy(test.name, test.price);
};

window.buyPass = function() { window.buy("All Exams Pass", 499); };

window.buy = function(name, price) {
  const area = document.getElementById("testArea");
  const modal = document.getElementById("modal");
  if (!area || !modal) {
    alert("Payment area नहीं मिला।");
    return;
  }
  const cfg = window.UKTS_CONFIG || {};
  const upi = cfg.upiId || "padiyarshubham73-1@okicici";
  const phone = String(cfg.whatsappNumber || "918859957323").replace(/\D/g,"");
  const amount = Number(price);
  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Payment amount सही नहीं है।");
    return;
  }
  const params = new URLSearchParams({
    pa: upi,
    pn: "UK Test Series",
    am: amount.toFixed(2),
    cu: "INR",
    tn: String(name || "Test purchase").slice(0, 80)
  });
  const query = params.toString();
  const genericLink = "upi://pay?" + query;
  const appLink = pkg => "intent://pay?" + query + "#Intent;scheme=upi;package=" + pkg + ";end";
  const safeUpi = String(upi).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  area.innerHTML = `
    ${closeButton}
    <h2>Payment Instructions</h2>
    <p>Test: ${String(name || "").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</p>
    <h3>Amount: ₹${amount.toFixed(2)}</h3>
    <p><b>UPI ID:</b> <span id="paymentUpi">${safeUpi}</span></p>
    <button class="btn" type="button" onclick="window.location.href='${genericLink}'">Other UPI App</button>
    <button class="btn" type="button" onclick="window.location.href='${appLink("com.google.android.apps.nbu.paisa.user")}'">Google Pay</button>
    <button class="btn" type="button" onclick="window.location.href='${appLink("com.phonepe.app")}'">PhonePe</button>
    <button class="btn" type="button" onclick="window.location.href='${appLink("net.one97.paytm")}'">Paytm</button>
    <button class="btn" type="button" onclick="navigator.clipboard.writeText('${upi}').then(()=>alert('UPI ID copied')).catch(()=>alert('UPI ID: ${upi}'))">Copy UPI ID</button>
    <p>If an app button does not open, copy the UPI ID and pay manually using the amount shown above.</p>
    <p>Payment के बाद WhatsApp पर screenshot भेजें। भुगतान की पुष्टि के बाद ही Admin test access देगा।</p>
    <a href="https://wa.me/${phone}" target="_blank" rel="noopener">WhatsApp पर संपर्क करें</a>
  `;
  modal.classList.add("open");
};

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const cfg = window.UKTS_CONFIG || {};
const n = String(cfg.whatsappNumber || "918449291875").replace(/\D/g, "");
const contact = document.getElementById("contactLink");
if (contact && n.length >= 10) contact.href = `https://wa.me/${n}`;

document.getElementById("examSearch")?.addEventListener("input", render);
render();
