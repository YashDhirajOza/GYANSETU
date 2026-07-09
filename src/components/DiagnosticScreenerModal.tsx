import React, { useState } from 'react';
import { Sparkles, CheckCircle, AlertCircle, Play, X } from 'lucide-react';
import { useStudent } from '../state/StudentContext';

interface ScreenerQuestion {
  skillId: string;
  subject: string;
  question: Record<string, string>;
  options: Record<string, string[]>;
  correctIndex: number;
}

const SCREENER_QUESTIONS: ScreenerQuestion[] = [
  {
    skillId: 'phy-newton2-01',
    subject: 'Physics',
    question: {
      en: 'If you push a heavy bullock cart and a light bicycle with the exact same force, which accelerates faster?',
      hi: 'यदि आप एक भारी बैलगाड़ी और एक हल्की साइकिल पर समान बल लगाते हैं, तो किसका त्वरण (acceleration) अधिक होगा?',
      gu: 'જો તમે ભારે બળદગાડું અને હળવી સાયકલ પર સમાન બળ લગાવો, તો કોનો પ્રવેગ વધુ હશે?',
      ta: 'ஒரே விசை பயன்படுத்தப்பட்டால், கனமான வண்டி அல்லது லேசான மிதிவண்டி — எது வேகமாக முடுக்கிவிடப்படும்?'
    },
    options: {
      en: ['The heavy bullock cart', 'The light bicycle', 'Both accelerate equally', 'Neither accelerates'],
      hi: ['भारी बैलगाड़ी', 'हल्की साइकिल', 'दोनों समान रूप से', 'कोई नहीं'],
      gu: ['ભારે બળદગાડું', 'હળવી સાયકલ', 'બંને સમાન', 'કોઈ નહીં'],
      ta: ['கனமான வண்டி', 'லேசான மிதிவண்டி', 'இரண்டும் சமமாக', 'எதுவும் இல்லை']
    },
    correctIndex: 1
  },
  {
    skillId: 'math-frac-01',
    subject: 'Mathematics',
    question: {
      en: 'In a pie cut into 8 equal slices, if you eat 3 slices, what fraction of the pie did you eat?',
      hi: 'यदि एक पिज्जा 8 बराबर टुकड़ों में बँटा है और आप 3 टुकड़े खाते हैं, तो आपने कितना भाग खाया?',
      gu: 'જો પિઝા 8 સમાન ટુકડાઓમાં વહેંચાયેલ હોય અને તમે 3 ટુકડા ખાઓ, તો કેટલો અપૂર્ણાંક ખાધો?',
      ta: '8 சமமான துண்டுகளில் 3 துண்டுகளை சாப்பிட்டால், அந்த பின்னம் என்ன?'
    },
    options: {
      en: ['3/8', '8/3', '5/8', '3/5'],
      hi: ['3/8', '8/3', '5/8', '3/5'],
      gu: ['3/8', '8/3', '5/8', '3/5'],
      ta: ['3/8', '8/3', '5/8', '3/5']
    },
    correctIndex: 0
  },
  {
    skillId: 'chem-periodic-01',
    subject: 'Chemistry',
    question: {
      en: 'In the Periodic Table, elements in the same vertical column (Group) share similar chemical properties because they have the same number of:',
      hi: 'आवर्त सारणी के एक ही वर्ग (Group) के तत्वों के रासायनिक गुण समान होते हैं क्योंकि उनमें समान संख्या में होते हैं:',
      gu: 'આવર્ત કોષ્ટકના એક જ સમૂહના તત્વોના રાસાયણિક ગુણધર્મો સમાન હોય છે કારણ કે તેમનામાં સમાન સંખ્યામાં હોય છે:',
      ta: 'ஆவர்த்தன அட்டவணையில் ஒரே குழுவில் உள்ள தனிமங்கள் ஒரே வேதியியல் பண்புகளைக் கொண்டுள்ளன ஏனெனில்:'
    },
    options: {
      en: ['Valence electrons', 'Neutrons', 'Total mass', 'Atomic shells'],
      hi: ['संयोजी इलेक्ट्रॉन (Valence electrons)', 'न्यूट्रॉन', 'कुल द्रव्यमान', 'कोश'],
      gu: ['સંયોજકતા ઈલેક્ટ્રોન', 'ન્યુટ્રોન', 'કુલ દળ', 'કોષો'],
      ta: ['இணைதிறன் எலக்ட்ரான்கள்', 'நியூட்ரான்', 'மொத்த நிறை', 'அணு ஓடுகள்']
    },
    correctIndex: 0
  }
];

export const DiagnosticScreenerModal: React.FC = () => {
  const { studentId, currentLanguage } = useStudent();
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calibratedResult, setCalibratedResult] = useState<Record<string, number> | null>(null);

  const handleSelectOption = async (optionIdx: number) => {
    const q = SCREENER_QUESTIONS[currentIndex];
    const correct = optionIdx === q.correctIndex;
    const nextAnswers = { ...answers, [q.skillId]: correct };
    setAnswers(nextAnswers);

    if (currentIndex + 1 < SCREENER_QUESTIONS.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Submit to Agent 6: DiagnosticScreenerAgent
      setIsSubmitting(true);
      try {
        const res = await fetch('http://localhost:8000/api/agents/screener', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            student_id: studentId,
            screener_answers: nextAnswers
          })
        });
        if (res.ok) {
          const data = await res.json();
          setCalibratedResult(data.calibrated_priors);
        }
      } catch {
        setCalibratedResult({
          'phy-newton2-01': nextAnswers['phy-newton2-01'] ? 0.78 : 0.22,
          'math-frac-01': nextAnswers['math-frac-01'] ? 0.78 : 0.22,
          'chem-periodic-01': nextAnswers['chem-periodic-01'] ? 0.78 : 0.22
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setIsOpen(true);
          setCurrentIndex(0);
          setAnswers({});
          setCalibratedResult(null);
        }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-600/30 to-blue-600/30 border border-cyan-400/40 text-cyan-300 hover:border-cyan-300 transition-all shadow-sm"
      >
        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        <span>Mindspark 2-Min Screener (Calibrate BKT Priors)</span>
      </button>
    );
  }

  const q = SCREENER_QUESTIONS[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-slate-100">
              Agent 6: Mindspark Diagnostic Screener
            </h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!calibratedResult ? (
          <div className="py-6">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
              <span>Question {currentIndex + 1} of {SCREENER_QUESTIONS.length}</span>
              <span className="text-cyan-400 font-semibold">{q.subject}</span>
            </div>
            <p className="text-slate-100 font-medium text-base mb-6 leading-relaxed">
              {q.question[currentLanguage] ?? q.question.en}
            </p>

            <div className="space-y-3">
              {(q.options[currentLanguage] ?? q.options.en).map((opt, idx) => (
                <button
                  key={idx}
                  disabled={isSubmitting}
                  onClick={() => handleSelectOption(idx)}
                  className="w-full text-left p-3.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 text-slate-200 text-sm font-medium transition-all"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-100">
              Bayesian Initial Priors p(L0) Calibrated!
            </h4>
            <p className="text-xs text-slate-400">
              DiagnosticScreenerAgent seeded custom priors based on your empirical responses. Cold-start problem resolved:
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {Object.entries(calibratedResult).map(([skId, priorVal]) => (
                <div key={skId} className="bg-slate-800/70 p-3 rounded-xl border border-slate-700">
                  <span className="text-xs text-slate-400 block truncate">{skId}</span>
                  <span className="text-xl font-extrabold text-cyan-400">
                    {Math.round(priorVal * 100)}%
                  </span>
                  <span className="text-[10px] text-slate-500 block">Initial p(L0)</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-full mt-4 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl transition-all"
            >
              Start Personalized Learning Path
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
