import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const VoiceOrderButton = ({ onVoiceResult, onVoiceDelete }) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  const silenceTimerRef = useRef(null);

  const startVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognitionRef.current = recognition;

    recognition.onresult = (event) => {
      clearTimeout(silenceTimerRef.current);
      const transcript = event.results[0][0].transcript.toLowerCase();
      if (transcript.includes("remove") || transcript.includes("delete")) {
        onVoiceDelete(transcript);
      } else {
        onVoiceResult(transcript);
      }
    };

    recognition.onerror = (event) => {
      console.error("Error occurred in recognition: ", event.error);
      stopVoiceRecognition();
    };

    recognition.onspeechend = () => {
      silenceTimerRef.current = setTimeout(() => {
        stopVoiceRecognition();
      }, 3000);
    };

    recognition.onend = () => {
      clearTimeout(silenceTimerRef.current);
      setIsListening(false);
    };

    recognition.start();
    setIsListening(true);
  };

  const stopVoiceRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    clearTimeout(silenceTimerRef.current);
    setIsListening(false);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={isListening ? stopVoiceRecognition : startVoiceRecognition}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg shadow-md transition-colors ${
        isListening ? 'bg-red-600' : 'bg-indigo-600'
      } text-white`}
    >
      <span>{isListening ? '🛑' : '🎤'}</span>
      {isListening ? 'Stop Recording' : 'Start Voice Order'}
    </motion.button>
  );
};

export default VoiceOrderButton;
