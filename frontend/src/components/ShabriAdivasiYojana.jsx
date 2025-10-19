import React from "react";
import ShabriImage from "../Img/sbawas.png"; // adjust the path according to your project structure

function ShabriAdivasiYojana() {
  return (
    <>
      {/* Notification */}
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>
      <section id="shabri-yojana" className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center">
            {/* Text Content */}
            <div className="col-md-7">
              <h2 className="mb-4">शबरी आदिवासी घरकुल योजना</h2>
              <p>
                आदिवासी समाजातील बेघर कुटुंबांना पक्के घर उपलब्ध करून देण्यासाठी
                राज्य सरकारने <strong>शबरी आदिवासी घरकुल योजना</strong> सुरू
                केली आहे. या योजनेअंतर्गत आदिवासी कुटुंबांना आर्थिक मदत देऊन
                त्यांचे स्वतःचे घरकुल उभारण्यात सहाय्य केले जाते.
              </p>
              <ul className="list-unstyled">
                <li>✅ लाभार्थी – राज्यातील गरीब व बेघर आदिवासी कुटुंबे</li>
                <li>
                  ✅ उद्दिष्ट – आदिवासी कुटुंबांना सुरक्षित व पक्के घर उपलब्ध
                  करणे
                </li>
                <li>✅ आर्थिक मदत – निश्चित प्रमाणात अनुदान</li>
                <li>✅ अंमलबजावणी – आदिवासी विकास विभाग</li>
              </ul>
            </div>

            {/* Image Content */}
            <div className="col-md-5 text-center">
              <img
                src={ShabriImage}
                alt="शबरी आदिवासी घरकुल योजना"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ShabriAdivasiYojana;
