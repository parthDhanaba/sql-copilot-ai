import { useState } from "react";

export default function useSpeechRecognition() {
  const [listening, setListening] = useState(false);

  const startListening = (callback) => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.interimResults = false;

    recognition.maxAlternatives = 1;

    recognition.start();

    setListening(true);

    recognition.onresult = (event) => {
      callback(event.results[0][0].transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  return {
    listening,
    startListening,
  };
}