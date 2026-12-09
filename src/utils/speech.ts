let cachedBritishVoice: SpeechSynthesisVoice | null = null;

export function loadBritishVoice(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  cachedBritishVoice =
    voices.find(
      (v) =>
        v.lang === 'en-GB' &&
        /google|daniel|kate|serena|libby|ryan/i.test(v.name),
    ) ||
    voices.find((v) => v.lang === 'en-GB') ||
    voices.find((v) => v.lang.startsWith('en-')) ||
    null;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadBritishVoice();
  window.speechSynthesis.onvoiceschanged = loadBritishVoice;
}

export function speakBritishEnglish(text: string, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (!cachedBritishVoice) {
    loadBritishVoice();
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-GB';
  utterance.rate = 0.94;
  utterance.pitch = 1.0;
  if (cachedBritishVoice) {
    utterance.voice = cachedBritishVoice;
  }
  if (onEnd) {
    utterance.onend = onEnd;
  }
  window.speechSynthesis.speak(utterance);
}
