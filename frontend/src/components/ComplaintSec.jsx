import React from "react";
import "./Complaintsec.css";

function Complaint() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center justify-content-center shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; आपली तक्रार कळवण्यासाठी कृपया
        खालील फॉर्म भरा. आम्ही लवकरात लवकर आपल्या तक्रेचे निराकरण करण्याचा
        प्रयत्न करू.
      </div>
      <div className="container mt-5">
        <h2 className="text-center mb-3 fw-bold text-primary display-6">
          <i className="fas fa-file-alt me-2"></i> तक्रार फॉर्म
        </h2>
        <div
          className="card shadow-lg border-0 rounded-4  mx-auto"
          style={{ maxWidth: "1500px" }}
        >
          <section className="container my-5">
            <form
              id="complainForm"
              className="p-5 bg-white rounded-4 shadow-sm"
            >
              {/* Name, Mobile, Email on one line */}
              <div className="row g-3 mb-3 align-items-center">
                {/* Name */}
                <div className="col-md-4">
                  <label htmlFor="name" className="form-label fw-semibold">
                    <i className="fas fa-user me-1 text-dark"></i> नाव{" "}
                    <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control rounded-3 shadow-sm"
                    id="name"
                    name="name"
                    placeholder="आपले पूर्ण नाव"
                    required
                  />
                </div>

                {/* Mobile */}
                <div className="col-md-4">
                  <label htmlFor="mobile" className="form-label fw-semibold">
                    <i className="fas fa-phone me-1 text-success"></i> मोबाइल
                    नंबर <span className="text-danger">*</span>
                  </label>
                  <input
                    type="tel"
                    className="form-control rounded-3 shadow-sm"
                    id="mobile"
                    name="mobile"
                    placeholder="10 अंकी मोबाइल नंबर"
                    pattern="[0-9]{10}"
                    required
                  />
                </div>

                {/* Email */}
                <div className="col-md-4">
                  <label htmlFor="email" className="form-label fw-semibold">
                    <i className="fas fa-envelope me-1 text-info"></i> ईमेल
                  </label>
                  <input
                    type="email"
                    className="form-control rounded-3 shadow-sm"
                    id="email"
                    name="email"
                    placeholder="आपला ईमेल"
                  />
                </div>
              </div>

              {/* Complaint textarea */}
              <div className="mb-3">
                <label htmlFor="complain" className="form-label fw-semibold">
                  <i className="fas fa-comment-alt me-1 text-warning"></i>{" "}
                  तक्रार <span className="text-danger">*</span>
                </label>
                <textarea
                  className="form-control rounded-3 shadow-sm"
                  id="complain"
                  name="complain"
                  rows="5"
                  placeholder="आपली तक्रार येथे लिहा..."
                  required
                ></textarea>
              </div>

              {/* Captcha */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  <i className="fas fa-lock me-1 text-secondary"></i> कॅप्चा कोड{" "}
                  <span className="text-danger">*</span>
                </label>
                <div className="d-flex align-items-center gap-2 flex-wrap">
                  <div
                    className="captcha-code border rounded-3 px-3 py-2 bg-light fw-bold shadow-sm"
                    id="captchaText"
                  >
                    A7B3C
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-3 shadow-sm"
                    id="refreshCaptcha"
                  >
                    <i className="fas fa-sync-alt me-1"></i> रिफ्रेश
                  </button>
                  <input
                    type="text"
                    className="form-control rounded-3 shadow-sm"
                    id="captchaInput"
                    placeholder="वरील कोड प्रविष्ट करा"
                    required
                  />
                </div>
              </div>

              {/* Privacy Note */}
              <div className="alert alert-light d-flex align-items-center rounded-4 shadow-sm border-start border-4 border-primary mb-4">
                <i className="fas fa-shield-alt me-2 text-dark"></i>
                <div>
                  <strong>गोपनीयता सूचना:</strong>&nbsp; आपली वैयक्तिक माहिती
                  गोपनीय ठेवली जाईल आणि केवळ तक्रार निराकरणासाठी वापरली जाईल.
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg rounded-3 px-5 shadow-sm"
                >
                  <i className="fas fa-paper-plane me-2"></i> तक्रार पाठवा
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Complaint Process */}
        <div className="alert alert-info mt-5 shadow-sm rounded">
          <h5>
            <i className="fas fa-info-circle me-2"></i> तक्रार प्रक्रिया
          </h5>
          <p>
            तक्रार मिळाल्यानंतर 7 कामकाजी दिवसांच्या आत आम्ही आपल्याशी संपर्क
            साधू. तक्रार निराकरणासाठी आवश्यक तेवढा वेळ लागू शकतो.
          </p>
        </div>
      </div>
      {/* Map Section */}
      <div className="d-flex justify-content-center">
        <div style={{ width: "100%", maxWidth: "800px" }}>
          <h2 className="text-center mb-3 fw-bold text-primary">
            📍 आमचा गावाचा नकाशा
          </h2>
          <div className="map-responsive">
            <iframe
              title="Gonde Dumala Village Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.5848540048014!2d80.25721897502162!3d20.68646213087862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2c7a68aebef4e7%3A0x35555e7455daa4ce!2sBharnoli%2C%20Maharashtra%20441702!5e0!3m2!1sen!2sin!4v1760430479113!5m2!1sen!2sin"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}

export default Complaint;
