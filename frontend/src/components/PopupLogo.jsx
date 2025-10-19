import React, { useState } from "react";
import "./PopupLogo.css";
import poplogo from "../Img/popup.jpeg"; // Ensure the path is correct

const PopupLogo = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button className="close-btn" onClick={() => setIsVisible(false)}>
          &times;
        </button>
        <img src={poplogo} alt="Popup" className="popup-image" />
      </div>
    </div>
  );
};

export default PopupLogo;
