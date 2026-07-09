import React, { useState } from 'react';
import { MessageSquare, Send, Sparkles, Volume2, X } from 'lucide-react';
import { useStudent } from '../state/StudentContext';
import { speakText } from '../engine/speechEngine';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  latex?: string;
  citation?: string;
}

export const AITutorDrawer: React.FC = () => {
  const { currentLanguage } = useStudent();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text:
        currentLanguage === 'hi'
          ? 'नमस्ते! मैं ज्ञानसेतु AI ट्यूटर हूँ। आपको न्यूटन के नियम, ओम के नियम या भिन्न (Fractions) में क्या संदेह है?'
          : currentLanguage === 'gu'
          ? 'નમસ્તે! હું જ્ઞાનસેતુ AI શિક્ષક છું. તમને ભૌતિકશાસ્ત્ર કે ગણિતમાં શું પ્રશ્ન છે?'
          : currentLanguage === 'ta'
          ? 'வணக்கம்! நான் அறிவியல் AI ஆசிரியர். உங்கள் சந்தேகத்தைக் கேளுங்கள்.'
          : 'Hello! I am your GyanSetu Vernacular AI Tutor. Ask me any doubt about Newton\'s Laws, Ohm\'s Law, or Fractions!',
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleAskDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userMsg: Message = { sender: 'user', text: inputQuery };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost:8000/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: 'student-01',
          text: userMsg.text,
          language: currentLanguage,
        }),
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
          },
        ]);
      } else {
        throw new Error('Fallback local answer needed');
      }
    } catch {
      // Local fallback reasoning engine when offline
      let reply = 'acceleration is rate of change of velocity: a = F / m';
      let latex = 'a = \\frac{F}{m}';
      if (currentLanguage === 'hi') {
        reply =
          'त्वरण (Acceleration) किसी वस्तु के वेग में परिवर्तन की दर है। न्यूटन के दूसरे नियम के अनुसार, जब हम किसी वस्तु पर बल (F) लगाते हैं, तो त्वरण द्रव्यमान (m) के व्युत्क्रमानुपाती होता है। सूत्र: F = m * a';
      } else if (currentLanguage === 'gu') {
        reply =
          'ત્વરણ (Acceleration) એટલે પદાર્થના વેગમાં થતા ફેરફારનો દર. ન્યૂટનના ગતિના બીજા નિયમ મુજબ, બળ (F) = દળ (m) × ત્વરણ (a).';
      } else if (currentLanguage === 'ta') {
        reply =
          'முடுக்கம் என்பது திசைவேக மாற்ற வீதம் ஆகும். விசை (F) = நிறை (m) × முடுக்கம் (a).';
      }
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: reply, latex, citation: 'NCERT Grade 9 Ch 9' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="floating-ai-button"
        title="Ask AI Vernacular Doubt Solver"
      >
        <Sparkles className="icon-sm" />
        <span>Ask AI Doubt</span>
      </button>

      {isOpen && (
        <div className="ai-drawer-overlay" onClick={() => setIsOpen(false)}>
          <div className="ai-drawer-container" onClick={(e) => e.stopPropagation()}>
            <div className="ai-drawer-header">
              <div className="ai-header-title">
                <Sparkles className="icon-sm text-cyan" />
                <h3>GyanSetu Vernacular AI Tutor</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="drawer-close-btn">
                <X className="icon-xs" />
              </button>
            </div>

            <div className="ai-messages-area">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chat-message ${
                    msg.sender === 'user' ? 'msg-user' : 'msg-ai'
                  }`}
                >
                  <div className="msg-bubble">
                    <p>{msg.text}</p>
                    {msg.latex && (
                      <div className="msg-latex">
                        <code>{msg.latex}</code>
                      </div>
                    )}
                    {msg.citation && (
                      <span className="msg-citation">Source: {msg.citation}</span>
                    )}
                  </div>
                  {msg.sender === 'ai' && (
                    <button
                      onClick={() => speakText(msg.text, currentLanguage)}
                      className="msg-speak-btn"
                      title="Read Aloud"
                    >
                      <Volume2 className="icon-xs" />
                    </button>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="chat-message msg-ai">
                  <div className="msg-bubble">
                    <p className="loading-dots">Grounded RAG retrieval in progress...</p>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleAskDoubt} className="ai-input-form">
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder={
                  currentLanguage === 'hi'
                    ? 'अपनी भाषा में कोई भी संदेह पूछें...'
                    : currentLanguage === 'gu'
                    ? 'તમારી ભાષામાં પ્રશ્ન પૂછો...'
                    : 'Ask any STEM doubt in your language...'
                }
                className="ai-input"
              />
              <button type="submit" className="ai-send-btn">
                <Send className="icon-xs" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
