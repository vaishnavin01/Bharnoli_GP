import React, { useState, useEffect } from "react";
import "./Accessibilitypanel.css";

function AccessibilityPanel() {
  const [textSize, setTextSize] = useState(16);
  const [darkMode, setDarkMode] = useState(false);
  const [speech, setSpeech] = useState(null);
  const [showPanel, setShowPanel] = useState(true); // new state

  // Apply text size dynamically
  useEffect(() => {
    document.body.style.fontSize = `${textSize}px`;
  }, [textSize]);

  // Apply dark mode
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#121212" : "#fff";
    document.body.style.color = darkMode ? "#fff" : "#000";
  }, [darkMode]);

  // Text-to-speech
  const readAloud = () => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(document.body.innerText);
      window.speechSynthesis.speak(utterance);
      setSpeech(utterance);
    } else {
      alert("Sorry, your browser does not support text-to-speech.");
    }
  };

  const stopReading = () => {
    window.speechSynthesis.cancel();
    setSpeech(null);
  };

  if (!showPanel) return null; // hide panel when closed

  return (
    <div className="accessibility-panel">
      {/* Close Button */}
      <button
        className="close-btn"
        onClick={() => setShowPanel(false)}
        style={{ float: "right", marginBottom: "10px" }}
      >
        <i className="fas fa-times"></i> Close
      </button>

      <button onClick={() => setTextSize((prev) => prev + 2)}>
        <i className="fas fa-text-height"></i> Increase Text Size
      </button>
      <button onClick={() => setTextSize((prev) => Math.max(prev - 2, 10))}>
        <i className="fas fa-text-height"></i> Decrease Text Size
      </button>
      <button onClick={() => setTextSize(16)}>
        <i className="fas fa-undo"></i> Reset Text Size
      </button>
      <button onClick={() => setDarkMode((prev) => !prev)}>
        <i className="fas fa-moon"></i> Toggle Dark Mode
      </button>
      <button onClick={readAloud}>
        <i className="fas fa-volume-up"></i> Read Aloud
      </button>
      <button onClick={stopReading}>
        <i className="fas fa-stop"></i> Stop Reading
      </button>
    </div>
  );
}

export default AccessibilityPanel;
