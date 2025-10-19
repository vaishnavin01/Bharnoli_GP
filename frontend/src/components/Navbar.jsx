import React, { useEffect } from "react";
import logo from "../Img/main_logo.png";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  useEffect(() => {
    // Google Translate Script
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "mr",
            includedLanguages: "en,mr,hi",
            layout:
              window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element"
        );
      };

      if (!document.getElementById("google-translate-script")) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src =
          "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }
    }
  }, []);
  const closeMobileMenu = () => {
    const navbarToggler = document.querySelector(".navbar-toggler");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    if (navbarToggler && navbarCollapse && window.innerWidth < 992) {
      if (!navbarToggler.classList.contains("collapsed")) {
        navbarToggler.click();
      }
    }
  };

  // Enhanced function for dropdown items
  const handleNavLinkClick = () => {
    closeMobileMenu();
  };

  return (
    <>
      {/* Top Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 top-bar-left">
              महाराष्ट्र शासन | GOVERNMENT OF MAHARASHTRA
            </div>

            <div className="col-md-6 d-flex justify-content-end align-items-center gap-3 flex-wrap top-bar-right">
              <span className="email-text">
                <i className="fas fa-envelope"></i>
                bharnoligp@rediffmail.com
              </span>
              <div id="google_translate_element"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Logo Header */}
      <div className="logo-header">
        <div className="container">
          <div className="d-flex align-items-center">
            <img src={logo} alt="ग्रामपंचायत लोगो" className="logo me-3" />
            <h2 className="mb-0 marathi-font"></h2>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark nav-bar">
        <div className="container">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav nav-main-container">
              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-home"></i> मुखपृष्ठ
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/members"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-users"></i> पदाधिकारी
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/villageinfo"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-info-circle"></i> गावाची माहिती
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/impnumbers"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-phone-alt"></i> महत्वाचे नंबर
                </Link>
              </li>

              {/* शासकीय योजना Dropdown */}
              <li className="nav-item dropdown  d-flex align-items-center">
                <Link
                  className="nav-link  text-white fw-semibold  hover-link text-white"
                  to="/fifteen"
                  onClick={handleNavLinkClick}
                >
                  <i className="fa-solid fa-landmark text-white"></i>
                  शासकीय योजना
                </Link>
                <a
                  className="nav-link dropdown-toggle text-primary fw-semibold"
                  href="/fifteen"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                ></a>
                <ul className="dropdown-menu dropdown-menu-custom">
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/fifteen"
                      onClick={handleNavLinkClick}
                    >
                      १५ वित्त आयोग
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/jaljeevan"
                      onClick={handleNavLinkClick}
                    >
                      जल जीवन मिशन
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/pmyojna"
                      onClick={handleNavLinkClick}
                    >
                      प्रधान मंत्री आवास योजना
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/mgandhi"
                      onClick={handleNavLinkClick}
                    >
                      महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/tandavasti"
                      onClick={handleNavLinkClick}
                    >
                      तांडा/वस्ती योजना
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/scneo"
                      onClick={handleNavLinkClick}
                    >
                      अनुसूचीत जाती व नवबौध्द विकास
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/ramaiyojna"
                      onClick={handleNavLinkClick}
                    >
                      रमाई आवास योजना
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/shabriyojna"
                      onClick={handleNavLinkClick}
                    >
                      शबरी आदिवासी घरकुल योजना
                    </Link>
                  </li>
                </ul>
              </li>

              {/* लाभार्थी रजिस्टर Dropdown */}
              <li className="nav-item dropdown d-flex align-items-center">
                <Link
                  className="nav-link  text-white fw-semibold  text-white px-2 hover-link"
                  to="/pmlabh"
                  onClick={handleNavLinkClick}
                >
                  <i className="fa-solid fa-users-line  text-white"></i>
                  लाभार्थी रजिस्टर
                </Link>
                <a
                  className="nav-link dropdown-toggle text-primary fw-semibold px-1"
                  href="/pmlabh"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                ></a>

                <ul className="dropdown-menu dropdown-menu-custom">
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/pmlabh"
                      onClick={handleNavLinkClick}
                    >
                      प्रधानमंत्री आवास योजना
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/shabrilabh"
                      onClick={handleNavLinkClick}
                    >
                      शबरी आवास योजना
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item dropdown-item-custom"
                      to="/ramailabh"
                      onClick={handleNavLinkClick}
                    >
                      रमाई आवास योजना
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/services"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-user-check"></i> नागरिकांसाठी सेवा
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link active"
                  to="/taxcollect"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-money-bill-wave"></i> कर संकलन
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  className="nav-link"
                  to="/complaint"
                  onClick={handleNavLinkClick}
                >
                  <i className="fas fa-comments"></i> तक्रार द्या
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Marquee */}
      <div className="marquee">
        <div className="container">
          <marquee behavior="scroll" direction="left">
            <i className="fas fa-bullhorn me-2"></i>
            ग्रामपंचायत मध्ये स्वच्छता अभियान चालू आहे. सर्व नागरिकांनी सहभागी
            व्हावे.
          </marquee>
        </div>
      </div>
    </>
  );
}

export default Navbar;
