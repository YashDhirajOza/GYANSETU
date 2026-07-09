import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Sparkles, Volume2, X, Lightbulb } from 'lucide-react';
import { useStudent } from '../state/StudentContext';
import { speakText } from '../engine/speechEngine';

interface AgentTraceStep {
  agent_name: string;
  role: string;
  timestamp: string;
  action_taken: string;
  output_summary: string;
  confidence: number;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
  latex?: string;
  citation?: string;
  agentTrace?: AgentTraceStep[];
}

const GREETING: Record<string, string> = {
  hi: 'नमस्ते! मैं ज्ञानसेतु AI ट्यूटर हूँ। आप न्यूटन के नियम, ओम का नियम, भिन्न, आवर्त सारणी, अम्ल-क्षार, कोशिका संरचना या प्रकाश संश्लेषण — किसी भी विषय में संदेह पूछ सकते हैं!',
  gu: 'નમસ્તે! હું જ્ઞાનSetu AI ટ્યૂટર છું. ભૌتिकशास्त्र, रसायन विज्ञान, जीव विज्ञान या गणित — ज़रुर पूछो!',
  ta: 'வணக்கம்! நான் GyanSetu AI ஆசிரியர். இயற்பியல், வேதியியல், உயிரியல் அல்லது கணிதம் — ஏதேனும் கேளுங்கள்!',
  en: 'Hello! I am your GyanSetu Vernacular AI Tutor. Ask me anything about Newton\'s Laws, Ohm\'s Law, Fractions, the Periodic Table, Acids & Bases, Cell Biology, or Photosynthesis!',
};

const PLACEHOLDER: Record<string, string> = {
  hi: 'अपनी भाषा में कोई भी संदेह पूछें... (जैसे: "आवर्त सारणी में Group और Period क्या है?")',
  gu: 'ભૌतिकशास्त्र, रसायन, जीव विज्ञान — ज़रुर पूछो...',
  ta: 'எந்த STEM சந்தேகத்தையும் கேளுங்கள்...',
  en: 'Ask any STEM doubt... (e.g. "Why does photosynthesis stop in the dark?")',
};

const QUICK_QUESTIONS: Record<string, string[]> = {
  hi: [
    'F = ma का मतलब क्या है?',
    'pH 7 से कम होने पर विलयन क्या होता है?',
    'माइटोकॉन्ड्रिया को ऊर्जा केंद्र क्यों कहते हैं?',
    'प्रकाश संश्लेषण के लिए क्या ज़रूरी है?',
  ],
  en: [
    "What is Newton's 2nd Law?",
    'What happens at pH < 7?',
    'Why is mitochondria the powerhouse?',
    'What is the limiting factor in photosynthesis?',
  ],
  gu: [
    'F = ma शुं छे?',
    'pH < 7 = ?',
    'माइटोकोंड्रिया शुं करे?',
    'प्रकाश संश्लेषण केम?',
  ],
  ta: [
    'F = ma என்றால் என்ன?',
    'pH < 7 என்றால் என்ன?',
    'மைட்டோகாண்ட்ரியா ஏன் சக்தி நிலையம்?',
    'ஒளிச்சேர்க்கை வரம்பு காரணி என்ன?',
  ],
};

export const AITutorDrawer: React.FC = () => {
  const { currentLanguage, studentId } = useStudent();
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: GREETING[currentLanguage] ?? GREETING.en },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update greeting when language switches
  useEffect(() => {
    setMessages([{ sender: 'ai', text: GREETING[currentLanguage] ?? GREETING.en }]);
  }, [currentLanguage]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAskDoubt = async (query?: string) => {
    const text = query ?? inputQuery;
    if (!text.trim()) return;

    const userMsg: Message = { sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: studentId, text, language: currentLanguage }),
      });

        if (res.ok) {
          const data = await res.json();
          setMessages((prev) => [
            ...prev,
            {
              sender: 'ai',
              text: data.answer_vernacular,
              latex: data.latex_formula,
              citation: data.citation_module_id,
              agentTrace: data.agent_trace,
            },
          ]);
        } else throw new Error();
    } catch {
      // Local fallback covering all subjects
      const lang = currentLanguage;
      const q = text.toLowerCase();
      let reply = '';
      let latex: string | undefined;

      if (q.includes('newton') || q.includes('force') || q.includes('बल') || q.includes('f=ma') || q.includes('f = ma')) {
        reply = lang === 'hi' ? 'न्यूटन के दूसरे नियम के अनुसार: बल = द्रव्यमान × त्वरण। यदि बल बढ़ता है तो त्वरण भी बढ़ता है, लेकिन द्रव्यमान बढ़ने पर त्वरण घटता है।'
          : lang === 'ta' ? 'நியூட்டனின் இரண்டாம் விதி: F = m × a. விசை அதிகரிக்கும்போது முடுக்கம் அதிகரிக்கிறது.'
          : 'Newton\'s 2nd Law: F = m × a. Greater force → greater acceleration. Greater mass → less acceleration.';
        latex = 'F = m \\cdot a';
      } else if (q.includes('ohm') || q.includes('v=ir') || q.includes('voltage') || q.includes('resistance')) {
        reply = lang === 'hi' ? 'ओम के नियम के अनुसार: वोल्टेज = करंट × प्रतिरोध। V = I × R।'
          : 'Ohm\'s Law: V = I × R. If resistance increases, current decreases for the same voltage.';
        latex = 'V = I \\cdot R';
      } else if (q.includes('ph') || q.includes('acid') || q.includes('अम्ल') || q.includes('base')) {
        reply = lang === 'hi' ? 'pH < 7 = अम्लीय (जैसे नींबू)। pH = 7 = उदासीन (शुद्ध जल)। pH > 7 = क्षारीय (जैसे बेकिंग सोडा)। सूत्र: pH = −log[H⁺]'
          : lang === 'ta' ? 'pH < 7 = அமிலம். pH = 7 = நடுநிலை. pH > 7 = காரம். சூத்திரம்: pH = −log[H⁺]'
          : 'pH < 7 = Acidic. pH = 7 = Neutral. pH > 7 = Basic/Alkaline. Formula: pH = −log[H⁺]';
        latex = 'pH = -\\log[H^+]';
      } else if (q.includes('periodic') || q.includes('आवर्त') || q.includes('element') || q.includes('group')) {
        reply = lang === 'hi' ? 'आवर्त सारणी में तत्वों को बढ़ते परमाणु क्रमांक (Z) के आधार पर व्यवस्थित किया गया है। एक ही वर्ग के तत्वों के रासायनिक गुण समान होते हैं। आवर्त संख्या = इलेक्ट्रॉन कोशों की संख्या।'
          : 'Periodic Table: Elements arranged by increasing atomic number (Z). Same GROUP = same chemical properties. Period number = number of electron shells.';
        latex = 'Z = \\text{Atomic Number (protons)}';
      } else if (q.includes('cell') || q.includes('mitochondria') || q.includes('nucleus') || q.includes('कोशिका') || q.includes('केंद्रक')) {
        reply = lang === 'hi' ? 'माइटोकॉन्ड्रिया कोशिका का ऊर्जा केंद्र है जो ATP उत्पन्न करता है। केंद्रक (Nucleus) DNA धारण करता है। क्लोरोप्लास्ट केवल पादप कोशिका में पाया जाता है।'
          : lang === 'ta' ? 'மைட்டோகாண்ட்ரியா ATP உற்பத்தி செய்கிறது. உட்கரு DNA கொண்டுள்ளது. பச்சையம் தாவர செல்களில் மட்டும் உள்ளது.'
          : 'Mitochondria = Powerhouse (makes ATP). Nucleus = Control centre (has DNA). Chloroplasts = Plant cells only (photosynthesis).';
        latex = undefined;
      } else if (q.includes('photosynthesis') || q.includes('प्रकाश संश्लेषण') || q.includes('ஒளிச்சேர்க்கை') || q.includes('glucose') || q.includes('chlorophyll')) {
        reply = lang === 'hi' ? 'प्रकाश संश्लेषण में पौधे CO₂ + H₂O + सूर्य प्रकाश → ग्लूकोज + O₂ बनाते हैं। प्रकाश, CO₂ और जल तीनों सीमित कारक (Limiting Factors) हैं — किसी एक की कमी से दर घट जाती है।'
          : lang === 'ta' ? 'ஒளிச்சேர்க்கை: 6CO₂ + 6H₂O + ஒளி → C₆H₁₂O₆ + 6O₂. ஒளி, CO₂, நீர் — எல்லாம் வரம்பு காரணிகள்.'
          : 'Photosynthesis: 6CO₂ + 6H₂O + Sunlight → Glucose (C₆H₁₂O₆) + 6O₂. Light, CO₂ and water are all limiting factors.';
        latex = '6CO_2 + 6H_2O \\xrightarrow{\\text{light}} C_6H_{12}O_6 + 6O_2';
      } else if (q.includes('fraction') || q.includes('भिन्न') || q.includes('ratio') || q.includes('अनुपात')) {
        reply = lang === 'hi' ? 'भिन्न (Fraction) किसी पूर्ण वस्तु का एक हिस्सा है। a/b में a = अंश (numerator), b = हर (denominator)। अनुपात दो मात्राओं की तुलना करता है।'
          : 'A fraction represents a part of a whole. In a/b: a = numerator (parts taken), b = denominator (total parts). Ratios compare two quantities.';
        latex = '\\frac{a}{b} \\text{ where } b \\neq 0';
      } else {
        reply = lang === 'hi' ? 'आप न्यूटन के नियम, ओम का नियम, भिन्न, आवर्त सारणी, pH, कोशिका संरचना या प्रकाश संश्लेषण के बारे में प्रश्न पूछ सकते हैं।'
          : lang === 'ta' ? 'நியூட்டன், ஓம், பின்னங்கள், ஆவர்த்தன அட்டவணை, pH, செல், ஒளிச்சேர்க்கை — பற்றி கேளுங்கள்.'
          : 'Try asking about: Newton\'s Laws, Ohm\'s Law, Fractions, Periodic Table, pH Scale, Cell Biology, or Photosynthesis!';
      }

      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: reply, latex, citation: 'NCERT Grades 7–10 (Offline Mode)' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAskDoubt();
  };

  const quickQuestions = QUICK_QUESTIONS[currentLanguage] ?? QUICK_QUESTIONS.en;

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="floating-ai-button" title="Ask AI Vernacular Doubt Solver">
        <Sparkles className="icon-sm" />
        <span>{currentLanguage === 'hi' ? 'AI से पूछें' : currentLanguage === 'gu' ? 'AI ट्यूटर' : currentLanguage === 'ta' ? 'AI கேளுங்கள்' : 'Ask AI'}</span>
      </button>

      {isOpen && (
        <div className="ai-drawer-overlay" onClick={() => setIsOpen(false)}>
          <div className="ai-drawer-container" onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <div className="ai-drawer-header">
              <div className="ai-header-title">
                <Sparkles className="icon-sm text-cyan" />
                <div>
                  <h3>GyanSetu Vernacular AI Tutor</h3>
                  <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>Physics · Chemistry · Biology · Math</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="drawer-close-btn"><X className="icon-xs" /></button>
            </div>

            {/* Quick Question Chips */}
            <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleAskDoubt(q)}
                  style={{ fontSize: '0.75rem', padding: '0.25rem 0.7rem', background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '9999px', color: '#38bdf8', cursor: 'pointer', fontWeight: 600 }}
                >
                  <Lightbulb style={{ width: 10, height: 10, display: 'inline', marginRight: 4 }} />
                  {q}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="ai-messages-area">
              {messages.map((msg, idx) => (
                <div key={idx} className={`chat-message ${msg.sender === 'user' ? 'msg-user' : 'msg-ai'}`}>
                  <div className="msg-bubble">
                    <p>{msg.text}</p>
                    {msg.latex && (
                      <div className="msg-latex">
                        <code>{msg.latex}</code>
                      </div>
                    )}
                    {msg.citation && (
                      <span className="msg-citation">📖 {msg.citation}</span>
                    )}
                    {msg.agentTrace && msg.agentTrace.length > 0 && (
                      <details style={{
                        marginTop: '10px',
                        background: 'rgba(15, 23, 42, 0.75)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        fontSize: '0.75rem',
                        cursor: 'pointer'
                      }}>
                        <summary style={{ color: '#38bdf8', fontWeight: 600, outline: 'none' }}>
                          🤖 Multi-Agent Collaboration Trace ({msg.agentTrace.length} Autonomous Agents)
                        </summary>
                        <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {msg.agentTrace.map((step, sIdx) => (
                            <div key={sIdx} style={{
                              background: 'rgba(30, 41, 59, 0.8)',
                              padding: '6px 8px',
                              borderRadius: '6px',
                              borderLeft: '3px solid #38bdf8'
                            }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <strong style={{ color: '#f8fafc' }}>{step.agent_name}</strong>
                                <span style={{
                                  background: 'rgba(16, 185, 129, 0.2)',
                                  color: '#34d399',
                                  padding: '1px 5px',
                                  borderRadius: '4px',
                                  fontSize: '0.65rem'
                                }}>
                                  {Math.round(step.confidence * 100)}% Conf
                                </span>
                              </div>
                              <div style={{ color: '#94a3b8', fontSize: '0.68rem' }}>Role: {step.role}</div>
                              <div style={{ color: '#e2e8f0', marginTop: '2px', fontWeight: 500 }}>{step.action_taken}</div>
                              <div style={{ color: '#cbd5e1', fontStyle: 'italic', marginTop: '2px' }}>"{step.output_summary}"</div>
                            </div>
                          ))}
                        </div>
                      </details>
                    )}
                  </div>
                  {msg.sender === 'ai' && (
                    <button onClick={() => speakText(msg.text, currentLanguage)} className="msg-speak-btn" title="Read aloud">
                      <Volume2 className="icon-xs" />
                    </button>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="chat-message msg-ai">
                  <div className="msg-bubble">
                    <p className="loading-dots">Retrieving from knowledge base</p>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleFormSubmit} className="ai-input-form">
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={PLACEHOLDER[currentLanguage] ?? PLACEHOLDER.en}
                className="ai-input"
                autoComplete="off"
              />
              <button type="submit" className="ai-send-btn" disabled={isLoading}>
                <Send className="icon-xs" />
              </button>
            </form>

          </div>
        </div>
      )}
    </>
  );
};
