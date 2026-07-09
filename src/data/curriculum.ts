import { MicroModule } from '../types';

export const CURRICULUM_MODULES: MicroModule[] = [
  {
    id: 'mod-newton2-remedial',
    skillId: 'phy-newton2-01',
    difficulty: 1,
    title: {
      en: 'Newton\'s Second Law: Mass vs. Acceleration Lab',
      hi: 'न्यूटन का दूसरा नियम: द्रव्यमान और त्वरण प्रयोग',
      gu: 'ન્યૂટનનો બીજો નિયમ: દળ અને પ્રવેગ પ્રયોગ',
      ta: 'நியூட்டனின் இரண்டாம் விதி: நிறை மற்றும் முடுக்கம்',
    },
    explainer: {
      en: {
        text: 'When you apply a force (F) to an object, its acceleration (a) depends inversely on its mass (m). A heavier object accelerates less under the same force.',
        latex: 'F = m \\cdot a \\implies a = \\frac{F}{m}',
      },
      hi: {
        text: 'जब हम किसी वस्तु पर बल (F) लगाते हैं, तो उसका त्वरण (a) उसके द्रव्यमान (m) पर निर्भर करता है। अधिक द्रव्यमान वाली वस्तु को समान गति देने के लिए अधिक बल चाहिए।',
        latex: 'F = m \\cdot a \\implies a = \\frac{F}{m}',
      },
      gu: {
        text: 'જ્યારે તમે પદાર્થ પર બળ (F) લગાવો છો, ત્યારે તેનો પ્રવેગ (a) તેના દળ (m) ના વ્યસ્ત પ્રમાણમાં હોય છે. વધુ દળ ધરાવતા પદાર્થનો પ્રવેગ ઓછો થાય છે.',
        latex: 'F = m \\cdot a \\implies a = \\frac{F}{m}',
      },
      ta: {
        text: 'ஒரு பொருளின் மீது விசை (F) செலுத்தப்படும்போது, அதன் முடுக்கம் (a) நிறைக்கு (m) எதிர்விகிதத்தில் இருக்கும்.',
        latex: 'F = m \\cdot a \\implies a = \\frac{F}{m}',
      },
    },
    glossary: {
      en: [
        { term_en: 'Force', term_vernacular: 'Force (F)', definition: 'A push or pull acting upon an object measured in Newtons (N).' },
        { term_en: 'Acceleration', term_vernacular: 'Acceleration (a)', definition: 'The rate of change of velocity over time (m/s²).' },
        { term_en: 'Mass', term_vernacular: 'Mass (m)', definition: 'The amount of matter in an object measured in kilograms (kg).' },
      ],
      hi: [
        { term_en: 'Force', term_vernacular: 'बल (F)', definition: 'किसी वस्तु को धकेलने या खींचने का प्रभाव, जिसका मात्रक न्यूटन (N) है।' },
        { term_en: 'Acceleration', term_vernacular: 'त्वरण (a)', definition: 'समय के साथ वेग में परिवर्तन की दर (m/s²)।' },
        { term_en: 'Mass', term_vernacular: 'द्रव्यमान (m)', definition: 'किसी वस्तु में पदार्थ की कुल मात्रा (kg)।' },
      ],
      gu: [
        { term_en: 'Force', term_vernacular: 'બળ (F)', definition: 'પદાર્થને ધકેલવાની કે ખેંચવાની ક્રિયા, જેનો એકમ ન્યૂટન (N) છે.' },
        { term_en: 'Acceleration', term_vernacular: 'પ્રવેગ (a)', definition: 'સમય સાથે વેગમાં થતા ફેરફારનો દર (m/s²).' },
        { term_en: 'Mass', term_vernacular: 'દળ (m)', definition: 'પદાર્થમાં રહેલા દ્રવ્યનો જથ્થો (kg).' },
      ],
      ta: [
        { term_en: 'Force', term_vernacular: 'விசை (F)', definition: 'ஒரு பொருளை தள்ளுவது அல்லது இழுப்பது.' },
        { term_en: 'Acceleration', term_vernacular: 'முடுக்கம் (a)', definition: 'திசைவேக மாற்றத்தின் வீதம்.' },
        { term_en: 'Mass', term_vernacular: 'நிறை (m)', definition: 'பொருளில் உள்ள பருப்பொருளின் அளவு.' },
      ],
    },
    simulation: 'newton-second-law',
    items: [
      {
        id: 'q-newton-01',
        type: 'mcq',
        prompt: {
          en: 'If the mass (m) of a cart is doubled while keeping the force (F) constant, what happens to its acceleration (a)?',
          hi: 'यदि किसी गाड़ी का द्रव्यमान (m) दोगुना कर दिया जाए और बल (F) समान रहे, तो उसके त्वरण (a) पर क्या प्रभाव पड़ेगा?',
          gu: 'જો બળ (F) સમાન રાખીને પદાર્થનું દળ (m) બમણું કરવામાં આવે, તો તેના પ્રવેગ (a) પર શું અસર થશે?',
          ta: 'விசை (F) மாறாமல் நிறை (m) இருமடங்கானால் முடுக்கம் (a) என்னவாகும்?',
        },
        options: {
          en: ['It doubles (2a)', 'It becomes half (a/2)', 'It remains unchanged (a)', 'It becomes zero'],
          hi: ['त्वरण दोगुना हो जाएगा (2a)', 'त्वरण आधा हो जाएगा (a/2)', 'त्वरण समान रहेगा (a)', 'त्वरण शून्य हो जाएगा'],
          gu: ['પ્રવેગ બમણો થશે (2a)', 'પ્રવેગ અડધો થશે (a/2)', 'પ્રવેગ સમાન રહેશે (a)', 'પ્રવેગ શૂન્ય થશે'],
          ta: ['இருமடங்காகும் (2a)', 'பாதியாகும் (a/2)', 'மாறாது (a)', 'பூஜ்ஜியமாகும்'],
        },
        correctAnswerIndex: 1,
        hints: {
          en: [
            'Look at the formula solved for acceleration: a = F / m.',
            'Since m is in the denominator, increasing mass reduces acceleration.',
            'Replacing m with 2m gives a_new = F / (2m) = (1/2) * a. Thus acceleration becomes half.',
          ],
          hi: [
            'त्वरण के सूत्र पर ध्यान दें: a = F / m।',
            'चूँकि द्रव्यमान (m) हर (denominator) में है, द्रव्यमान बढ़ाने से त्वरण घटता है।',
            'm की जगह 2m रखने पर नया त्वरण a/2 हो जाता है, यानी त्वरण आधा हो जाएगा।',
          ],
          gu: [
            'પ્રવેગના સૂત્ર જુઓ: a = F / m.',
            'દળ (m) છેદમાં હોવાથી, દળ વધે તો પ્રવેગ ઘટે છે.',
            'm ની જગ્યાએ 2m મૂકતાં પ્રવેગ અડધો (a/2) થાય છે.',
          ],
          ta: [
            'சூத்திரத்தைப் பாருங்கள்: a = F / m.',
            'நிறை அதிகரித்தால் முடுக்கம் குறையும்.',
            'நிறை இருமடங்கானால் முடுக்கம் பாதியாகும் (a/2).',
          ],
        },
      },
      {
        id: 'q-newton-02',
        type: 'numeric',
        prompt: {
          en: 'A force of 20 N is applied to a block of mass 4 kg. What is its acceleration in m/s²?',
          hi: '4 kg द्रव्यमान के एक ब्लॉक पर 20 N का बल लगाया जाता है। m/s² में इसका त्वरण क्या होगा?',
          gu: '4 kg દળના બ્લોક પર 20 N બળ લગાવવામાં આવે છે. m/s² માં તેનો પ્રવેગ કેટલો થશે?',
          ta: '4 kg நிறையுள்ள பொருளின் மீது 20 N விசை செலுத்தப்பட்டால் முடுக்கம் (m/s²) என்ன?',
        },
        correctAnswerNumeric: 5,
        hints: {
          en: [
            'Use Newton\'s Second Law formula: a = F / m.',
            'Substitute F = 20 and m = 4 into the equation.',
            'Calculate 20 / 4 = 5 m/s².',
          ],
          hi: [
            'न्यूटन के दूसरे नियम का सूत्र उपयोग करें: a = F / m।',
            'F = 20 और m = 4 का मान रखें।',
            'गणना करें: 20 / 4 = 5 m/s²।',
          ],
          gu: [
            'સૂત્ર વાપરો: a = F / m.',
            'F = 20 અને m = 4 મૂકો.',
            'ગણતરી કરો: 20 / 4 = 5 m/s².',
          ],
          ta: [
            'a = F / m சூத்திரத்தை பயன்படுத்துங்கள்.',
            'F = 20, m = 4 என பிரதியிடுங்கள்.',
            '20 / 4 = 5 m/s².',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-ohm-circuit',
    skillId: 'phy-ohm-01',
    difficulty: 2,
    title: {
      en: 'Ohm\'s Law: Voltage, Resistance & Electric Current',
      hi: 'ओम का नियम: वोल्टेज, प्रतिरोध और विद्युत धारा',
      gu: 'ઓહ્મનો નિયમ: વોલ્ટેજ, અવરોધ અને વિદ્યુત પ્રવાહ',
      ta: 'ஓம் விதி: மின்னழுத்தம், மின்தடை மற்றும் மின்னோட்டம்',
    },
    explainer: {
      en: {
        text: 'Electric current (I) flowing through a circuit is directly proportional to the applied voltage (V) and inversely proportional to the resistance (R).',
        latex: 'I = \\frac{V}{R} \\implies V = I \\cdot R',
      },
      hi: {
        text: 'किसी विद्युत परिपथ में प्रवाहित होने वाली धारा (I) विभवांतर (V) के समानुपाती और प्रतिरोध (R) के व्युत्क्रमानुपाती होती है।',
        latex: 'I = \\frac{V}{R} \\implies V = I \\cdot R',
      },
      gu: {
        text: 'વિદ્યુત પરિપથમાંથી વહેતો પ્રવાહ (I) વોલ્ટેજ (V) ના સમપ્રમાણમાં અને અવરોધ (R) ના વ્યસ્ત પ્રમાણમાં હોય છે.',
        latex: 'I = \\frac{V}{R} \\implies V = I \\cdot R',
      },
      ta: {
        text: 'மின்சுற்றில் பாயும் மின்னோட்டம் (I) மின்னழுத்தத்திற்கு (V) நேர்விகிதத்திலும் மின்தடைக்கு (R) எதிர்விகிதத்திலும் இருக்கும்.',
        latex: 'I = \\frac{V}{R} \\implies V = I \\cdot R',
      },
    },
    glossary: {
      en: [
        { term_en: 'Voltage', term_vernacular: 'Voltage (V)', definition: 'Electric potential difference measured in Volts (V).' },
        { term_en: 'Resistance', term_vernacular: 'Resistance (R)', definition: 'Opposition to current flow measured in Ohms (Ω).' },
      ],
      hi: [
        { term_en: 'Voltage', term_vernacular: 'विभवांतर (V)', definition: 'विद्युत विभव में अंतर, जिसे वोल्ट (V) में मापा जाता है।' },
        { term_en: 'Resistance', term_vernacular: 'प्रतिरोध (R)', definition: 'धारा के प्रवाह में रुकावट, जिसका मात्रक ओम (Ω) है।' },
      ],
      gu: [
        { term_en: 'Voltage', term_vernacular: 'વોલ્ટેજ (V)', definition: 'વિદ્યુત સ્થિતિમાનનો તફાવત, જે વોલ્ટ (V) માં મપાય છે.' },
        { term_en: 'Resistance', term_vernacular: 'અવરોધ (R)', definition: 'પ્રવાહમાં અવરોધ, જેનો એકમ ઓહ્મ (Ω) છે.' },
      ],
      ta: [
        { term_en: 'Voltage', term_vernacular: 'மின்னழுத்தம் (V)', definition: 'மின்னழுத்த வேறுபாடு (வோல்ட்).' },
        { term_en: 'Resistance', term_vernacular: 'மின்தடை (R)', definition: 'மின்னோட்டத் தடை (ஓம்).' },
      ],
    },
    simulation: 'ohms-law',
    items: [
      {
        id: 'q-ohm-01',
        type: 'mcq',
        prompt: {
          en: 'If resistance (R) in a circuit is doubled while battery voltage (V) stays the same, what happens to current (I)?',
          hi: 'यदि बैटरी का वोल्टेज (V) स्थिर रखकर प्रतिरोध (R) को दोगुना कर दिया जाए, तो विद्युत धारा (I) पर क्या प्रभाव पड़ेगा?',
          gu: 'જો બેટરી વોલ્ટેજ (V) સમાન રાખીને અવરોધ (R) બમણો કરવામાં આવે, તો વિદ્યુત પ્રવાહ (I) પર શું અસર થશે?',
          ta: 'மின்னழுத்தம் (V) மாறாமல் மின்தடை (R) இருமடங்கானால் மின்னோட்டம் (I) என்னவாகும்?',
        },
        options: {
          en: ['Current is cut in half (I/2)', 'Current doubles (2I)', 'Current stays constant', 'Current becomes zero'],
          hi: ['धारा आधी हो जाएगी (I/2)', 'धारा दोगुनी हो जाएगी (2I)', 'धारा समान रहेगी', 'धारा शून्य हो जाएगी'],
          gu: ['પ્રવાહ અડધો થશે (I/2)', 'પ્રવાહ બમણો થશે (2I)', 'પ્રવાહ સમાન રહેશે', 'પ્રવાહ શૂન્ય થશે'],
          ta: ['பாதியாகும் (I/2)', 'இருமடங்காகும் (2I)', 'மாறாது', 'பூஜ்ஜியமாகும்'],
        },
        correctAnswerIndex: 0,
        hints: {
          en: [
            'Remember Ohm\'s Law relationship: I = V / R.',
            'Resistance R is in the denominator.',
            'Doubling R to 2R makes I_new = V / (2R) = I / 2. Current is cut in half.',
          ],
          hi: [
            'ओम के नियम का सूत्र देखें: I = V / R।',
            'प्रतिरोध (R) हर (denominator) में है।',
            'R को 2R करने पर नई धारा I/2 हो जाती है, यानी धारा आधी हो जाएगी।',
          ],
          gu: [
            'ઓહ્મનો નિયમ જુઓ: I = V / R.',
            'અવરોધ છેદમાં છે, તેથી અવરોધ વધે તો પ્રવાહ ઘટે.',
            'R બમણો થતાં પ્રવાહ અડધો (I/2) થાય છે.',
          ],
          ta: [
            'I = V / R சூத்திரத்தை பாருங்கள்.',
            'மின்தடை அதிகரித்தால் மின்னோட்டம் குறையும்.',
            'மின்தடை இருமடங்கானால் மின்னோட்டம் பாதியாகும் (I/2).',
          ],
        },
      },
    ],
  },
  {
    id: 'mod-fraction-partition',
    skillId: 'math-frac-01',
    difficulty: 1,
    title: {
      en: 'Fractions & Ratios: Visual Partitioning Lab',
      hi: 'भिन्न और अनुपात: विज़ुअल विभाजन प्रयोग',
      gu: 'અપૂર્ણાંક અને ગુણોત્તર: વિઝ્યુઅલ વિભાજન પ્રયોગ',
      ta: 'பின்னங்கள் மற்றும் விகிதங்கள்: காட்சி மாதிரி',
    },
    explainer: {
      en: {
        text: 'A fraction represents parts of a whole. The top number (numerator) counts selected parts, while the bottom number (denominator) counts total equal divisions.',
        latex: '\\text{Fraction} = \\frac{\\text{Numerator}}{\\text{Denominator}} = \\frac{a}{b}',
      },
      hi: {
        text: 'भिन्न (Fraction) किसी पूर्ण वस्तु के हिस्सों को दर्शाता है। ऊपर की संख्या (अंश) चुने गए हिस्सों को और नीचे की संख्या (हर) कुल बराबर हिस्सों को दिखाती है।',
        latex: '\\text{भिन्न} = \\frac{\\text{अंश (Numerator)}}{\\text{हर (Denominator)}} = \\frac{a}{b}',
      },
      gu: {
        text: 'અપૂર્ણાંક સમગ્ર ભાગમાંથી લીધેલા હિસ્સા દર્શાવે છે. ઉપરનો અંક અંશ છે અને નીચેનો અંક છેદ છે.',
        latex: '\\text{અપૂર્ણાંક} = \\frac{\\text{અંશ}}{\\text{છેદ}} = \\frac{a}{b}',
      },
      ta: {
        text: 'பின்னம் என்பது ஒரு முழுப் பொருளின் பகுதிகளைக் குறிக்கிறது. தொகுதி தேர்ந்தெடுக்கப்பட்ட பகுதிகளையும், பகுதி மொத்த சம பங்குகளையும் குறிக்கும்.',
        latex: '\\text{பின்னம்} = \\frac{\\text{தொகுதி}}{\\text{பகுதி}} = \\frac{a}{b}',
      },
    },
    glossary: {
      en: [
        { term_en: 'Numerator', term_vernacular: 'Numerator (Top)', definition: 'Number of shaded or chosen parts.' },
        { term_en: 'Denominator', term_vernacular: 'Denominator (Bottom)', definition: 'Total number of equal slices.' },
      ],
      hi: [
        { term_en: 'Numerator', term_vernacular: 'अंश (ऊपर)', definition: 'चुने गए या रंगे गए हिस्सों की संख्या।' },
        { term_en: 'Denominator', term_vernacular: 'हर (नीचे)', definition: 'कुल बराबर हिस्सों की संख्या।' },
      ],
      gu: [
        { term_en: 'Numerator', term_vernacular: 'અંશ', definition: 'પસંદ કરેલા ભાગોની સંખ્યા.' },
        { term_en: 'Denominator', term_vernacular: 'છેદ', definition: 'કુલ સમાન ભાગોની સંખ્યા.' },
      ],
      ta: [
        { term_en: 'Numerator', term_vernacular: 'தொகுதி', definition: 'தேர்ந்தெடுக்கப்பட்ட பகுதிகள்.' },
        { term_en: 'Denominator', term_vernacular: 'பகுதி', definition: 'மொத்த சம பங்குகள்.' },
      ],
    },
    simulation: 'fraction-partition',
    items: [
      {
        id: 'q-frac-01',
        type: 'mcq',
        prompt: {
          en: 'A circle is divided into 8 equal slices and 3 slices are shaded blue. What fraction represents the shaded region?',
          hi: 'एक वृत्त को 8 बराबर हिस्सों में बांटा गया है और 3 हिस्सों को नीला रंगा गया है। रंगे हुए भाग को दर्शाने वाली भिन्न क्या है?',
          gu: 'એક વર્તુળને 8 સમાન ભાગોમાં વહેંચવામાં આવ્યું છે અને 3 ભાગ વાદળી રંગના છે. રંગીન ભાગ કયો અપૂર્ણાંક દર્શાવે છે?',
          ta: 'ஒரு வட்டம் 8 சம துண்டுகளாக பிரிக்கப்பட்டு 3 துண்டுகள் நீல நிறமிடப்பட்டால், பின்ன மதிப்பு என்ன?',
        },
        options: {
          en: ['3/8', '8/3', '3/5', '5/8'],
          hi: ['3/8', '8/3', '3/5', '5/8'],
          gu: ['3/8', '8/3', '3/5', '5/8'],
          ta: ['3/8', '8/3', '3/5', '5/8'],
        },
        correctAnswerIndex: 0,
        hints: {
          en: [
            'Total number of equal slices = 8 (this is the denominator b).',
            'Shaded slices = 3 (this is the numerator a).',
            'Fraction = Shaded / Total = 3/8.',
          ],
          hi: [
            'कुल बराबर हिस्से = 8 (यह हर है)।',
            'रंगे गए हिस्से = 3 (यह अंश है)।',
            'भिन्न = रंगे गए हिस्से / कुल हिस्से = 3/8।',
          ],
          gu: [
            'કુલ સમાન ભાગ = 8 (છેદ).',
            'રંગીન ભાગ = 3 (અંશ).',
            'અપૂર્ણાંક = 3/8.',
          ],
          ta: [
            'மொத்த துண்டுகள் = 8 (பகுதி).',
            'வண்ணமிடப்பட்டவை = 3 (தொகுதி).',
            'பின்னம் = 3/8.',
          ],
        },
      },
    ],
  },
];
