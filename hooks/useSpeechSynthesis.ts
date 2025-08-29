import { useState, useEffect, useRef, useCallback } from 'react';

const rates = [0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0];

export function useSpeechSynthesis(text: string) {
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [rate, setRate] = useState(1.0);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      synthRef.current = window.speechSynthesis;
      const loadVoices = () => {
        setVoices(synthRef.current?.getVoices() || []);
      };
      loadVoices();
      // Voices often load asynchronously
      synthRef.current.onvoiceschanged = loadVoices;
    }
    return () => {
      if (synthRef.current) {
        synthRef.current.onvoiceschanged = null;
        synthRef.current.cancel();
      }
    };
  }, []);
  
  const handleEnd = () => {
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const play = useCallback(() => {
    if (!synthRef.current || !text) return;
    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    const findVoice = (): SpeechSynthesisVoice | null => {
        if (!voices.length) return null;
        let voice = voices.find(v => v.lang === 'en-AU' && v.name.toLowerCase().includes('female'));
        if (voice) return voice;
        voice = voices.find(v => v.lang === 'en-AU');
        if (voice) return voice;
        voice = voices.find(v => v.lang.startsWith('en-') && v.name.toLowerCase().includes('google') && v.name.toLowerCase().includes('female'));
        if (voice) return voice;
        voice = voices.find(v => v.lang.startsWith('en-') && v.name.toLowerCase().includes('female'));
        if (voice) return voice;
        voice = voices.find(v => v.lang.startsWith('en-'));
        return voice || null;
    };

    const desiredVoice = findVoice();
    if (desiredVoice) {
      utterance.voice = desiredVoice;
    }

    utterance.rate = rate;
    utterance.pitch = 1.0;

    utterance.onend = handleEnd;
    utterance.onerror = (e) => {
        console.error("Speech synthesis error:", e);
        handleEnd();
    };
    utterRef.current = utterance;
    synthRef.current.speak(utterance);
    setIsSpeaking(true);
    setIsPaused(false);
  }, [text, voices, rate]);

  const pause = useCallback(() => {
    if (synthRef.current?.speaking && !synthRef.current.paused) {
      synthRef.current.pause();
      setIsPaused(true);
      setIsSpeaking(false);
    }
  }, []);
  
  const resume = useCallback(() => {
    if (synthRef.current?.paused) {
      synthRef.current.resume();
      setIsPaused(false);
      setIsSpeaking(true);
    }
  }, []);

  const stop = useCallback(() => {
    synthRef.current?.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);
  
  const increaseRate = useCallback(() => {
    setRate(currentRate => {
      const currentIndex = rates.indexOf(currentRate);
      const nextIndex = Math.min(currentIndex + 1, rates.length - 1);
      return rates[nextIndex];
    });
  }, []);

  const decreaseRate = useCallback(() => {
    setRate(currentRate => {
      const currentIndex = rates.indexOf(currentRate);
      const nextIndex = Math.max(currentIndex - 1, 0);
      return rates[nextIndex];
    });
  }, []);

  useEffect(() => {
    stop();
  }, [text, stop]);

  return { play, pause, resume, stop, isSpeaking, isPaused, rate, increaseRate, decreaseRate };
}