import { LanguageCode } from '../types';

const LOCALE_MAP: Record<LanguageCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  gu: 'gu-IN',
  ta: 'ta-IN',
};

export function speakText(text: string, langCode: LanguageCode, onEnd?: () => void) {
  if (!('speechSynthesis' in window)) {
    console.warn('Web Speech API speechSynthesis not supported on this browser.');
    return;
  }

  // Cancel existing utterances
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = LOCALE_MAP[langCode] || 'en-IN';
  utterance.rate = 0.95; // Slightly slower for clear STEM learning read-aloud

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
