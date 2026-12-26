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

  // ── CHEMISTRY MODULE 1: Periodic Table ────────────────────────────────────
  {
    id: 'mod-periodic-table',
    skillId: 'chem-periodic-01',
    difficulty: 1,
    title: {
      en: 'Periodic Table: Groups, Periods & Atomic Trends',
      hi: 'आवर्त सारणी: वर्ग, आवर्त और परमाणु प्रवृत्तियाँ',
      gu: 'આવર્ત કોષ્ટક: સमूह, आवर्त अने परमाणु वृत्तिઓ',
      ta: 'ஆவர்த்தன அட்டவணை: குழுக்கள், ஆவர்த்தங்கள்',
    },
    explainer: {
      en: { text: 'The Periodic Table organizes all known elements by increasing atomic number (Z). Elements in the same GROUP share similar chemical properties. Elements in the same PERIOD have the same number of electron shells.', latex: 'Z = \\text{Atomic Number (protons in nucleus)}' },
      hi: { text: 'आवर्त सारणी में सभी ज्ञात तत्वों को बढ़ते हुए परमाणु क्रमांक (Z) के आधार पर व्यवस्थित किया गया है। एक ही वर्ग (Group) के तत्वों के रासायनिक गुण समान होते हैं।', latex: 'Z = \\text{परमाणु क्रमांक (नाभिक में प्रोटॉनों की संख्या)}' },
      gu: { text: 'આવर्त कोष्टकमां बधां ज्ञात तत्वोने वधतां परमाणु क्रमांक (Z) ना आधारे ग्राम्य कर्यां छे. एक ज वर्ग (Group) नां तत्वोना रासायनिक गुण समान होय छे.', latex: 'Z = \\text{Atomic Number}' },
      ta: { text: 'ஆவர்த்தன அட்டவணை அனைத்து தனிமங்களையும் அவற்றின் அணு எண் (Z) அடிப்படையில் ஒழுங்கமைக்கிறது. ஒரே குழுவின் தனிமங்கள் ஒத்த வேதியியல் பண்புகளைக் கொண்டுள்ளன.', latex: 'Z = \\text{Atomic Number}' },
    },
    glossary: {
      en: [
        { term_en: 'Atomic Number', term_vernacular: 'Atomic Number (Z)', definition: 'Number of protons in the nucleus. Defines which element it is.' },
        { term_en: 'Group', term_vernacular: 'Group (Column)', definition: 'Elements in the same vertical column share similar chemical properties.' },
        { term_en: 'Period', term_vernacular: 'Period (Row)', definition: 'Elements in the same horizontal row have the same number of electron shells.' },
      ],
      hi: [
        { term_en: 'Atomic Number', term_vernacular: 'परमाणु क्रमांक (Z)', definition: 'नाभिक में प्रोटॉनों की संख्या। यह तय करती है कि तत्व कौन सा है।' },
        { term_en: 'Group', term_vernacular: 'वर्ग (स्तंभ)', definition: 'एक ही वर्ग के तत्वों के रासायनिक गुण एक जैसे होते हैं।' },
        { term_en: 'Period', term_vernacular: 'आवर्त (पंक्ति)', definition: 'एक ही आवर्त के तत्वों में इलेक्ट्रॉन कोशों की संख्या समान होती है।' },
      ],
      gu: [
        { term_en: 'Atomic Number', term_vernacular: 'પरमाणु क्रमांक (Z)', definition: 'नाभिकमां प्रोटॉनोनी संख्या.' },
        { term_en: 'Group', term_vernacular: 'वर्ग (स्तंभ)', definition: 'एक ज वर्गनां तत्वोना रासायनिक गुण समान.' },
        { term_en: 'Period', term_vernacular: 'आवर्त (हरोळ)', definition: 'एक ज आवर्तनां तत्वोमां इलेक्ट्रॉन कोशोनी संख्या समान.' },
      ],
      ta: [
        { term_en: 'Atomic Number', term_vernacular: 'அணு எண் (Z)', definition: 'கருவில் உள்ள புரோட்டான்களின் எண்ணிக்கை.' },
        { term_en: 'Group', term_vernacular: 'குழு (நெடுவரிசை)', definition: 'ஒரே குழுவில் உள்ள தனிமங்கள் ஒத்த பண்புகளைக் கொண்டுள்ளன.' },
        { term_en: 'Period', term_vernacular: 'ஆவர்த்தம் (வரிசை)', definition: 'ஒரே ஆவர்த்தத்தில் உள்ள தனிமங்களுக்கு சம எண் மின்னணு கூடுகள் உள்ளன.' },
      ],
    },
    simulation: 'periodic-table' as any,
    items: [
      {
        id: 'q-periodic-01',
        type: 'mcq',
        prompt: {
          en: 'Sodium (Na) is in Group 1, Period 3. Which statement about sodium is CORRECT?',
          hi: 'सोडियम (Na) वर्ग 1 और आवर्त 3 में है। सोडियम के बारे में कौन सा कथन सही है?',
          gu: 'સोडিयम (Na) वर्ग 1, आवर्त 3 मां छे. सोडियम विशे कयुं कथन सही छे?',
          ta: 'சோடியம் (Na) குழு 1, ஆவர்த்தம் 3 இல் உள்ளது. சோடியம் பற்றி எது சரியான கூற்று?',
        },
        options: {
          en: ['It has 3 protons', 'It has 3 electron shells', 'It has 1 electron shell', 'It is a non-metal'],
          hi: ['इसमें 3 प्रोटॉन हैं', 'इसमें 3 इलेक्ट्रॉन कोश हैं', 'इसमें 1 इलेक्ट्रॉन कोश है', 'यह अधातु है'],
          gu: ['तेमां 3 प्रोटॉन छे', 'तेमां 3 इलेक्ट्रॉन कोश छे', 'तेमां 1 इलेक्ट्रॉन कोश छे', 'ते अधातु छे'],
          ta: ['அதில் 3 புரோட்டான்கள் உள்ளன', 'அதில் 3 மின்னணு கூடுகள் உள்ளன', 'அதில் 1 மின்னணு கூடு உள்ளது', 'அது உலோகமற்றது'],
        },
        correctAnswerIndex: 1,
        hints: {
          en: ['Period number = number of electron shells.', 'Sodium is in Period 3.', 'So sodium has 3 electron shells. Atomic number Z=11, not 3.'],
          hi: ['आवर्त संख्या = इलेक्ट्रॉन कोशों की संख्या।', 'सोडियम आवर्त 3 में है।', 'अतः सोडियम में 3 इलेक्ट्रॉन कोश हैं। परमाणु क्रमांक Z=11 है, 3 नहीं।'],
          gu: ['आवर्त संख्या = इलेक्ट्रॉन कोशोनी संख्या.', 'सोडियम आवर्त 3 मां.', 'माटे सोडियममां 3 इलेक्ट्रॉन कोश.'],
          ta: ['ஆவர்த்த எண் = மின்னணு கூடுகளின் எண்ணிக்கை.', 'சோடியம் ஆவர்த்தம் 3 இல் உள்ளது.', 'எனவே சோடியத்தில் 3 மின்னணு கூடுகள் உள்ளன.'],
        },
      },
    ],
  },

  // ── CHEMISTRY MODULE 2: Acids, Bases & pH ────────────────────────────────
  {
    id: 'mod-acid-base',
    skillId: 'chem-acid-base-01',
    difficulty: 2,
    title: {
      en: 'Acids, Bases & the pH Scale',
      hi: 'अम्ल, क्षार और pH पैमाना',
      gu: 'એसिड, બेઝ અને pH સ્કેલ',
      ta: 'அமிலங்கள், காரங்கள் மற்றும் pH அளவுகோல்',
    },
    explainer: {
      en: { text: 'Acids release H⁺ ions in water (pH < 7, turns blue litmus RED). Bases release OH⁻ ions (pH > 7, turns red litmus BLUE). Pure water is neutral (pH = 7). pH is measured using: pH = -log[H⁺]', latex: 'pH = -\\log[H^+]' },
      hi: { text: 'अम्ल जल में H⁺ आयन देते हैं (pH < 7, नीले लिटमस को लाल करते हैं)। क्षार OH⁻ आयन देते हैं (pH > 7, लाल लिटमस को नीला करते हैं)। शुद्ध जल उदासीन होता है (pH = 7)।', latex: 'pH = -\\log[H^+]' },
      gu: { text: 'एसिड H⁺ आयन आपे (pH < 7). बेझ OH⁻ आयन आपे (pH > 7). शुद्ध जल उदासीन (pH = 7).', latex: 'pH = -\\log[H^+]' },
      ta: { text: 'அமிலங்கள் H⁺ அயன்களை வழங்குகின்றன (pH < 7). காரங்கள் OH⁻ அயன்களை வழங்குகின்றன (pH > 7). நீர் நடுநிலையானது (pH = 7).', latex: 'pH = -\\log[H^+]' },
    },
    glossary: {
      en: [
        { term_en: 'Acid', term_vernacular: 'Acid', definition: 'A substance that donates H⁺ ions in solution. pH < 7.' },
        { term_en: 'Base', term_vernacular: 'Base', definition: 'A substance that donates OH⁻ ions. pH > 7.' },
        { term_en: 'pH', term_vernacular: 'pH Scale', definition: 'A logarithmic measure of H⁺ ion concentration. Range 0–14.' },
      ],
      hi: [
        { term_en: 'Acid', term_vernacular: 'अम्ल', definition: 'वह पदार्थ जो विलयन में H⁺ आयन देता है। pH < 7।' },
        { term_en: 'Base', term_vernacular: 'क्षार', definition: 'वह पदार्थ जो OH⁻ आयन देता है। pH > 7।' },
        { term_en: 'pH', term_vernacular: 'pH पैमाना', definition: 'H⁺ आयन सांद्रता का लघुगणकीय माप। परास 0–14।' },
      ],
      gu: [
        { term_en: 'Acid', term_vernacular: 'એसিड (અम्ल)', definition: 'H⁺ आयन देनार पदार्थ. pH < 7.' },
        { term_en: 'Base', term_vernacular: 'бेझ (क्षार)', definition: 'OH⁻ आयन देनार पदार्थ. pH > 7.' },
        { term_en: 'pH', term_vernacular: 'pH', definition: 'H⁺ सांद्रता नो लघुगणक.' },
      ],
      ta: [
        { term_en: 'Acid', term_vernacular: 'அமிலம்', definition: 'H⁺ அயன்களை கொடுக்கும் பொருள். pH < 7.' },
        { term_en: 'Base', term_vernacular: 'காரம்', definition: 'OH⁻ அயன்களை கொடுக்கும் பொருள். pH > 7.' },
        { term_en: 'pH', term_vernacular: 'pH அளவு', definition: 'H⁺ அடர்வின் அளவீடு. வரம்பு 0-14.' },
      ],
    },
    simulation: 'acid-base' as any,
    items: [
      {
        id: 'q-acid-01',
        type: 'mcq',
        prompt: {
          en: 'A solution has pH = 3. What does this tell us about the solution?',
          hi: 'किसी विलयन का pH = 3 है। इससे हमें क्या पता चलता है?',
          gu: 'कोई विलयननो pH = 3 छे. आथी आपणने शु ख़बर पडे?',
          ta: 'ஒரு கரைசலின் pH = 3 ஆகும். இது கரைசலை பற்றி என்ன தெரிவிக்கிறது?',
        },
        options: {
          en: ['The solution is neutral', 'The solution is acidic (strong)', 'The solution is basic', 'The solution has no H⁺ ions'],
          hi: ['विलयन उदासीन है', 'विलयन अम्लीय (प्रबल) है', 'विलयन क्षारीय है', 'विलयन में H⁺ आयन नहीं हैं'],
          gu: ['विलयन उदासीन छे', 'विलयन अम्लीय (प्रबल) छे', 'विलयन क्षारीय छे', 'विलयनमां H⁺ आयन नथी'],
          ta: ['கரைசல் நடுநிலையானது', 'கரைசல் அமிலமானது (வலிமையான)', 'கரைசல் காரமானது', 'கரைசலில் H⁺ அயன்கள் இல்லை'],
        },
        correctAnswerIndex: 1,
        hints: {
          en: ['pH < 7 means acidic. pH > 7 means basic. pH = 7 means neutral.', 'pH = 3 is less than 7.', 'pH = 3 means the solution is strongly acidic (like vinegar or citric acid).'],
          hi: ['pH < 7 अम्लीय। pH > 7 क्षारीय। pH = 7 उदासीन।', 'pH = 3 सात से कम है।', 'pH = 3 का अर्थ है विलयन प्रबल अम्लीय है (जैसे सिरका या नींबू)।'],
          gu: ['pH < 7 = अम्लीय. pH > 7 = क्षारीय. pH = 7 = उदासीन.', 'pH = 3 < 7.', 'pH = 3 मतलब प्रबल अम्लीय (सरका जेवुं).'],
          ta: ['pH < 7 = அமிலம். pH > 7 = காரம். pH = 7 = நடுநிலை.', 'pH = 3 < 7.', 'pH = 3 வலிமையான அமிலம் (வினிகர் போன்றது).'],
        },
      },
    ],
  },

  // ── BIOLOGY MODULE 1: Cell Structure ─────────────────────────────────────
  {
    id: 'mod-cell-structure',
    skillId: 'bio-cell-01',
    difficulty: 1,
    title: {
      en: 'Cell Structure: Organelles of Animal & Plant Cells',
      hi: 'कोशिका संरचना: जंतु और पादप कोशिका के अंगक',
      gu: 'ਕੋষ સंरचना: जंतु अने वनस्पति कोषनां अंगक',
      ta: 'செல் அமைப்பு: விலங்கு மற்றும் தாவர செல் உறுப்புகள்',
    },
    explainer: {
      en: { text: 'All living things are made of cells — the basic structural and functional unit of life. Animal cells have a nucleus, mitochondria, cell membrane, and vacuoles. Plant cells additionally have a cell wall, chloroplasts, and a large central vacuole.', latex: '\\text{Cell Theory: All life} \\rightarrow \\text{cells}' },
      hi: { text: 'सभी जीवित प्राणी कोशिकाओं से बने हैं — जीवन की मूल संरचनात्मक और कार्यात्मक इकाई। जंतु कोशिका में केंद्रक, माइटोकॉन्ड्रिया, कोशिका झिल्ली होती है। पादप कोशिका में अतिरिक्त कोशिका भित्ति, हरित लवक और बड़ी रिक्तिका होती है।', latex: '\\text{कोशिका सिद्धांत: सभी जीव} \\rightarrow \\text{कोशिका}' },
      gu: { text: 'बधां जीवित प्राणी कोशाओथी बनेलां छे. जंतु कोशामां केंद्रक, माइटोकोंड्रिया, कोश पट होय. वनस्पति कोशामां वधारामां कोश भित्ति, क्लोरोप्लास्ट होय.', latex: '\\text{Cell Theory}' },
      ta: { text: 'அனைத்து உயிரினங்களும் செல்களால் ஆனவை. விலங்கு செல்களில் உட்கரு, மைட்டோகாண்ட்ரியா, செல் சவ்வு உள்ளன. தாவர செல்களில் கூடுதலாக செல் சுவர், பச்சையம் உள்ளன.', latex: '\\text{செல் கோட்பாடு}' },
    },
    glossary: {
      en: [
        { term_en: 'Nucleus', term_vernacular: 'Nucleus', definition: 'Control centre of the cell. Contains DNA with genetic information.' },
        { term_en: 'Mitochondria', term_vernacular: 'Mitochondria', definition: 'Powerhouse of the cell. Produces ATP energy through respiration.' },
        { term_en: 'Chloroplast', term_vernacular: 'Chloroplast (Plant only)', definition: 'Site of photosynthesis. Contains chlorophyll pigment.' },
        { term_en: 'Cell Wall', term_vernacular: 'Cell Wall (Plant only)', definition: 'Rigid cellulose wall outside the cell membrane in plants.' },
      ],
      hi: [
        { term_en: 'Nucleus', term_vernacular: 'केंद्रक', definition: 'कोशिका का नियंत्रण केंद्र। DNA सहित आनुवंशिक जानकारी।' },
        { term_en: 'Mitochondria', term_vernacular: 'माइटोकॉन्ड्रिया', definition: 'कोशिका का ऊर्जा केंद्र। श्वसन द्वारा ATP उत्पन्न करता है।' },
        { term_en: 'Chloroplast', term_vernacular: 'हरित लवक (केवल पादप)', definition: 'प्रकाश संश्लेषण का स्थान। क्लोरोफिल वर्णक।' },
        { term_en: 'Cell Wall', term_vernacular: 'कोशिका भित्ति (केवल पादप)', definition: 'सेल्यूलोज से बनी कठोर दीवार।' },
      ],
      gu: [
        { term_en: 'Nucleus', term_vernacular: 'केंद्रक', definition: 'कोशनो नियंत्रण केंद्र. DNA धरावे.' },
        { term_en: 'Mitochondria', term_vernacular: 'मायटोकोंड्रिया', definition: 'कोशनो ऊर्जा स्त्रोत. ATP उत्पन्न करे.' },
        { term_en: 'Chloroplast', term_vernacular: 'हरित लवक', definition: 'प्रकाश संश्लेषणनुं स्थान.' },
        { term_en: 'Cell Wall', term_vernacular: 'कोश भित्ति', definition: 'सेल्यूलोजनी कठोर भित्ति.' },
      ],
      ta: [
        { term_en: 'Nucleus', term_vernacular: 'உட்கரு', definition: 'செல்லின் கட்டுப்பாட்டு மையம்.' },
        { term_en: 'Mitochondria', term_vernacular: 'மைட்டோகாண்ட்ரியா', definition: 'சக்தி உற்பத்தி நிலையம்.' },
        { term_en: 'Chloroplast', term_vernacular: 'பச்சையம்', definition: 'ஒளிச்சேர்க்கை நடைபெறும் இடம்.' },
        { term_en: 'Cell Wall', term_vernacular: 'செல் சுவர்', definition: 'செல்லுலோஸால் ஆன கடினமான சுவர்.' },
      ],
    },
    simulation: 'cell-structure' as any,
    items: [
      {
        id: 'q-cell-01',
        type: 'mcq',
        prompt: {
          en: 'Which organelle is the POWERHOUSE of the cell, producing ATP through cellular respiration?',
          hi: 'कौन सा अंगक कोशिका का ऊर्जा केंद्र है, जो कोशिकीय श्वसन द्वारा ATP उत्पन्न करता है?',
          gu: 'कयुं अंगक कोशनुं ऊर्जा केंद्र छे, जे ATP उत्पन्न करे छे?',
          ta: 'செல்லின் சக்தி நிலையம் எது, ATP உற்பத்தி செய்கிறது?',
        },
        options: {
          en: ['Nucleus', 'Chloroplast', 'Mitochondria', 'Cell Wall'],
          hi: ['केंद्रक', 'हरित लवक', 'माइटोकॉन्ड्रिया', 'कोशिका भित्ति'],
          gu: ['केंद्रक', 'हरित लवक', 'मायटोकोंड्रिया', 'कोश भित्ति'],
          ta: ['உட்கரு', 'பச்சையம்', 'மைட்டோகாண்ட்ரியா', 'செல் சுவர்'],
        },
        correctAnswerIndex: 2,
        hints: {
          en: ['The "powerhouse of the cell" is a famous biology fact.', 'It produces ATP through aerobic respiration.', 'Mitochondria is the powerhouse of the cell!'],
          hi: ['कोशिका का "ऊर्जा केंद्र" एक प्रसिद्ध जीव विज्ञान तथ्य है।', 'यह वायवीय श्वसन द्वारा ATP बनाता है।', 'माइटोकॉन्ड्रिया कोशिका का ऊर्जा केंद्र है!'],
          gu: ['कोशनो "ऊर्जा केंद्र" जाणीतो जीव विज्ञान तथ्य छे.', 'ते वायवीय श्वसन द्वारा ATP बनावे.', 'मायटोकोंड्रिया!'],
          ta: ['செல்லின் "சக்தி நிலையம்" பிரபலமான உயிரியல் உண்மை.', 'இது ATP உற்பத்தி செய்கிறது.', 'மைட்டோகாண்ட்ரியா!'],
        },
      },
    ],
  },

  // ── BIOLOGY MODULE 2: Photosynthesis ─────────────────────────────────────
  {
    id: 'mod-photosynthesis',
    skillId: 'bio-photosynthesis-01',
    difficulty: 2,
    title: {
      en: 'Photosynthesis: Light, Chlorophyll & Glucose',
      hi: 'प्रकाश संश्लेषण: प्रकाश, क्लोरोफिल और ग्लूकोज',
      gu: 'પ્રकाश સंश्लेषण: प्रकाश, क्लोरोफिल अने ग्लुकोझ',
      ta: 'ஒளிச்சேர்க்கை: ஒளி, குளோரோஃபில் மற்றும் குளுக்கோஸ்',
    },
    explainer: {
      en: { text: 'Photosynthesis is the process by which plants convert light energy into chemical energy (glucose). It occurs in chloroplasts using chlorophyll. Inputs: CO₂ + H₂O + Sunlight. Outputs: Glucose (C₆H₁₂O₆) + Oxygen (O₂). Sunlight, CO₂, and water are all LIMITING FACTORS — reducing any one reduces the overall rate.', latex: '6CO_2 + 6H_2O \\xrightarrow{\\text{light}} C_6H_{12}O_6 + 6O_2' },
      hi: { text: 'प्रकाश संश्लेषण वह प्रक्रिया है जिसमें पौधे प्रकाश ऊर्जा को रासायनिक ऊर्जा (ग्लूकोज) में बदलते हैं। यह हरित लवक (Chloroplast) में होता है। इनपुट: CO₂ + H₂O + सूर्य प्रकाश। आउटपुट: ग्लूकोज + O₂।', latex: '6CO_2 + 6H_2O \\xrightarrow{\\text{प्रकाश}} C_6H_{12}O_6 + 6O_2' },
      gu: { text: 'प्रकाश संश्लेषण एवी प्रक्रिया छे जेमां वनस्पति प्रकाश ऊर्जाने रासायनिक ऊर्जामां (ग्लुकोझ) रूपांतरित करे छे. इनपुट: CO₂ + H₂O + सूर्य प्रकाश. आउटपुट: ग्लुकोझ + O₂.', latex: '6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2' },
      ta: { text: 'ஒளிச்சேர்க்கை என்பது தாவரங்கள் ஒளி ஆற்றலை குளுக்கோஸாக மாற்றும் செயல்முறை. CO₂ + H₂O + சூரிய ஒளி → குளுக்கோஸ் + O₂.', latex: '6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2' },
    },
    glossary: {
      en: [
        { term_en: 'Chlorophyll', term_vernacular: 'Chlorophyll', definition: 'Green pigment in chloroplasts that absorbs sunlight energy.' },
        { term_en: 'Glucose', term_vernacular: 'Glucose (C₆H₁₂O₆)', definition: 'Sugar produced by photosynthesis. Used as food/energy by plants.' },
        { term_en: 'Limiting Factor', term_vernacular: 'Limiting Factor', definition: 'A factor (light, CO₂, water) whose shortage limits the rate of photosynthesis.' },
      ],
      hi: [
        { term_en: 'Chlorophyll', term_vernacular: 'क्लोरोफिल', definition: 'हरित लवक में पाया जाने वाला हरा वर्णक जो सूर्य प्रकाश को अवशोषित करता है।' },
        { term_en: 'Glucose', term_vernacular: 'ग्लूकोज (C₆H₁₂O₆)', definition: 'प्रकाश संश्लेषण द्वारा उत्पन्न शर्करा। पौधों का भोजन।' },
        { term_en: 'Limiting Factor', term_vernacular: 'सीमित कारक', definition: 'वह कारक (प्रकाश, CO₂, जल) जिसकी कमी से प्रकाश संश्लेषण की दर घटती है।' },
      ],
      gu: [
        { term_en: 'Chlorophyll', term_vernacular: 'क्लोरोफिल', definition: 'हरित लवकमां हरुं वर्णक जे सूर्य प्रकाश शोषे.' },
        { term_en: 'Glucose', term_vernacular: 'ग्लुकोझ', definition: 'प्रकाश संश्लेषणथी उत्पन्न शर्करा.' },
        { term_en: 'Limiting Factor', term_vernacular: 'सीमित कारक', definition: 'जेनी ओछाशथी दर घटे.' },
      ],
      ta: [
        { term_en: 'Chlorophyll', term_vernacular: 'குளோரோஃபில்', definition: 'சூரிய ஒளியை உறிஞ்சும் பச்சை நிற வண்ணப்பொருள்.' },
        { term_en: 'Glucose', term_vernacular: 'குளுக்கோஸ்', definition: 'ஒளிச்சேர்க்கையால் உற்பத்தியாகும் சர்க்கரை.' },
        { term_en: 'Limiting Factor', term_vernacular: 'வரம்பு காரணி', definition: 'குறைந்தால் ஒளிச்சேர்க்கை வீதம் குறையும் காரணி.' },
      ],
    },
    simulation: 'photosynthesis' as any,
    items: [
      {
        id: 'q-photo-01',
        type: 'mcq',
        prompt: {
          en: 'A plant is kept in a dark room. Why does photosynthesis stop completely?',
          hi: 'एक पौधे को अंधेरे कमरे में रखा जाता है। प्रकाश संश्लेषण पूरी तरह क्यों रुक जाता है?',
          gu: 'वनस्पतिने अंधारा ओरडामां राखवामां आवे. प्रकाश संश्लेषण पूर्णतः केम बंध थाय?',
          ta: 'ஒரு தாவரம் இருண்ட அறையில் வைக்கப்படுகிறது. ஒளிச்சேர்க்கை ஏன் நிற்கிறது?',
        },
        options: {
          en: ['No CO₂ available', 'No water available', 'Light (sunlight) is absent — the energy source is missing', 'Temperature is too low'],
          hi: ['CO₂ उपलब्ध नहीं है', 'जल उपलब्ध नहीं है', 'प्रकाश (सूर्य प्रकाश) अनुपस्थित है — ऊर्जा स्रोत नहीं है', 'तापमान बहुत कम है'],
          gu: ['CO₂ नथी', 'जल नथी', 'प्रकाश (सूर्य प्रकाश) नथी — ऊर्जा स्त्रोत नथी', 'तापमान ओछुं'],
          ta: ['CO₂ இல்லை', 'நீர் இல்லை', 'ஒளி இல்லை — ஆற்றல் மூலம் இல்லை', 'வெப்பநிலை குறைவு'],
        },
        correctAnswerIndex: 2,
        hints: {
          en: ['Photosynthesis requires three inputs: light, CO₂, and water.', 'In a dark room, light is completely absent.', 'Since light is the energy source for photosynthesis, its absence stops the entire process.'],
          hi: ['प्रकाश संश्लेषण के लिए तीन इनपुट चाहिए: प्रकाश, CO₂ और जल।', 'अंधेरे कमरे में प्रकाश पूरी तरह अनुपस्थित है।', 'चूँकि प्रकाश ऊर्जा स्रोत है, इसके बिना प्रकाश संश्लेषण रुक जाता है।'],
          gu: ['प्रकाश संश्लेषण माटे: प्रकाश, CO₂, जल जोईए.', 'अंधारामां प्रकाश नथी.', 'ऊर्जा स्त्रोत ना होवाथी प्रक्रिया बंध.'],
          ta: ['ஒளிச்சேர்க்கைக்கு ஒளி, CO₂, நீர் தேவை.', 'இருட்டில் ஒளி இல்லை.', 'ஒளி ஆற்றல் மூலம் இல்லாமல் செயல்முறை நிற்கிறது.'],
        },
      },
    ],
  },
];
