import { LanguageMode } from '../types';

export function getSpeechLang(mode: LanguageMode): string {
  switch (mode) {
    case 'english':
      return 'en-IN';
    case 'american':
      return 'en-US';
    case 'hindi':
      return 'hi-IN';
    case 'tamil':
      return 'ta-IN';
  }
}

export function speakText(
  text: string,
  lang: string = 'en-US',
  rate: number = 0.95,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const exactVoice =
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
    voices.find((v) =>
      v.lang.toLowerCase().startsWith(lang.split('-')[0].toLowerCase())
    );
  if (exactVoice) {
    utterance.voice = exactVoice;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export interface SpeechRecognitionHandle {
  stop: () => void;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startListening(
  lang: string,
  onTranscript: (text: string, isFinal: boolean) => void,
  onError: (message: string) => void,
  onEnd: () => void
): SpeechRecognitionHandle | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const SpeechRec = (w.SpeechRecognition || w.webkitSpeechRecognition) as
    | (new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: (event: {
          results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
        }) => void;
        onerror: (event: { error: string }) => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      })
    | undefined;

  if (!SpeechRec) {
    onError('Speech recognition is not supported in this browser. Try Chrome or Edge, or type below.');
    return null;
  }

  const recognition = new SpeechRec();
  recognition.lang = lang;
  recognition.interimResults = true;
  recognition.continuous = false;

  recognition.onresult = (event) => {
    let full = '';
    let finalFlag = false;
    for (let i = 0; i < event.results.length; i++) {
      full += event.results[i][0].transcript + ' ';
      if (event.results[i].isFinal) finalFlag = true;
    }
    onTranscript(full.trim(), finalFlag);
  };

  recognition.onerror = (event) => {
    onError(
      event.error === 'not-allowed'
        ? 'Microphone permission denied. Please allow mic access in your browser.'
        : `Voice recognition error: ${event.error}`
    );
  };

  recognition.onend = () => onEnd();
  recognition.start();

  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    },
  };
}
