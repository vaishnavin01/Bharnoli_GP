import React from "react";

function PMAwasLabharthi() {
  return (
    <>
      {/* Notification */}
      <div className="alert alert-warning d-flex align-items-center justify-content-center shadow-sm rounded mb-4">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; प्रधानमंत्री आवास योजना लाभार्थी
        यादी लवकरच उपलब्ध होईल.
      </div>
      <div className="container mt-4">
        {/* Coming Soon Section */}
        <div className="coming-soon-container text-center p-5 shadow-sm rounded bg-light">
          <div className="coming-soon-icon mb-3">
            <i className="fas fa-home fa-3x text-primary"></i>
          </div>

          <h1 className="coming-soon-title mb-3">
            प्रधानमंत्री आवास योजना लाभार्थी भरनोली
          </h1>

          <div className="coming-soon-message mb-4">
            <p>
              ही पृष्ठ सध्या तयारीच्या प्रक्रियेत आहे. लवकरच आम्ही प्रधानमंत्री
              आवास योजनेच्या लाभार्थ्यांची संपूर्ण माहिती उपलब्ध करून देत आहोत.
            </p>
            <p>कृपया थोड्या वेळानंतर पुन्हा भेट द्या.</p>
          </div>

          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress mb-2" style={{ height: "25px" }}>
              <div
                className="progress-bar progress-bar-striped progress-bar-animated"
                role="progressbar"
                style={{ width: "75%" }}
                aria-valuenow={75}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                75%
              </div>
            </div>
            <small className="text-muted">पृष्ठ तयारी प्रगती: 75%</small>
          </div>
        </div>
      </div>
    </>
  );
}

export default PMAwasLabharthi;
