import React from "react";
import "./Footer.css";
import AccessibilityPanel from "./AccessibilityPanel";
import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [showAccessibility, setShowAccessibility] = useState(false);
  return (
    <>
      {/* Footer */}
      <footer className="footer pt-5">
        <div className="container">
          <div className="row">
            {/* General Info */}
            <div className="col-md-4 mb-4">
              <h5 className="footer-title">ग्रामपंचायतीची सर्वसाधारण माहिती</h5>
              <p>
                ग्रामपंचायतीचे नाव :भरनोली, ग्रामपंचायत <br />
                स्थापना : 02 ऑक्टोबर 1959 <br />
                Email ID: bharnoligp@rediffmail.com
                <br />
                सेन्सस कोड : 538266 <br />
                तालुक्यापासून अंतर :45 कि.मी. <br />
                जिल्हा मुख्यालयापासून अंतर : 110 कि.मी.
              </p>

              {/* Social Media Links */}
              <div className="social-links">
                <a href="#" className="facebook" title="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="twitter" title="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="instagram" title="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="youtube" title="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-md-4 mb-4">
              <h5 className="footer-title">द्रुत लिंक</h5>
              <div className="quick-links">
                <a href="/">मुख्य पृष्ठ</a>
                <a href="/villageinfo">ग्रामपंचायती विषयी</a>
                <a href="/villageinfo">आर्थिक माहिती</a>
                <a href="/fifteen">योजना व कामे</a>
                <a href="/services">ऑनलाइन सेवा</a>
                <Link to="/#gallery">गॅलरी</Link>
                <a href="/impnumbers">संपर्क</a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-md-4 mb-4">
              <h5 className="footer-title">संपर्क</h5>
              <div className="contact-info">
                <p>
                  <i className="fas fa-map-marker-alt"></i>
                  <span>
                    ग्रामपंचायत भरनोली,
                    <br />
                    ता.अर्जुनी/मोरगाव, जि.गोंदिया,
                    <br />
                    पिन.४४१७०२
                  </span>
                </p>
                <p>
                  <i className="fas fa-phone-alt"></i>
                  <span>+91 9765277411, 8805674929</span>
                </p>
                <p>
                  <i className="fas fa-envelope"></i>
                  <span>bharnoligp@rediffmail.com</span>
                </p>
                <p>
                  <i className="fas fa-clock"></i>
                  <span>सोम-शनि: ९:०० AM - ५:०० PM</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="copyright text-center mt-4">
          <div className="container">
            <p className="mb-2">© २०२५ भरनोली ग्रामपंचायत. सर्व हक्क राखीव.</p>
            <p className="mb-2">
              <span className="visitor-count">
                <i className="fas fa-eye me-1"></i>
                <span id="visitorCounter">१२,८९६</span> भेटी
              </span>
            </p>
            <p className="mb-0">
              Design & Developed By{" "}
              <a
                href="https://kumiradiinfotech.com/"
                className="developer-link"
              >
                KUMIRADI INFOTECH
              </a>
              [7507962607]
            </p>
          </div>
        </div>
      </footer>

      <button
        className="accessibility-btn"
        onClick={() => setShowAccessibility((prev) => !prev)}
      >
        <i className="fas fa-universal-access me-1"></i>
      </button>

      {/* Render Accessibility Component */}
      {showAccessibility && <AccessibilityPanel />}
    </>
  );
}

export default Footer;
