import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Homepage.css";
import { useLocation } from "react-router-dom";
// Import images
import slide1 from "../Img/zp_school2.jpeg";
import slide2 from "../Img/zp_school.jpeg";
import slide3 from "../Img/anganwadi2.jpeg";
import gpadhikari from "../Img/gpadhikari.jpeg";
import sarpanch from "../Img/sarpanch.jpeg";
import upsarpanch from "../Img/upsarpanch.jpeg";
import gl1 from "../Img/zp_school2.jpeg";
import gl2 from "../Img/zp_school.jpeg";
import gl3 from "../Img/anganwadi2.jpeg";
import gl4 from "../Img/anganwadi1.jpeg";

import sc1 from "../Images/sc1.png";

import sc2 from "../Images/sc2.png";
import sc3 from "../Images/sc3.png";
import sc4 from "../Images/sc4.png";
import sc5 from "../Images/sc5.png";
import sc6 from "../Images/sc6.png";
import sc7 from "../Images/sc7.png";
import sc8 from "../Images/sc8.png";
import sc9 from "../Images/sc9.png";
import sc10 from "../Images/sc10.png";
import sc11 from "../Images/sc11.png";
import sc12 from "../Images/sc12.png";

function Homepage() {
  const [counters, setCounters] = useState({
    families: 0,
    population: 0,
    male: 0,
    female: 0,
  });
  const [showMore, setShowMore] = useState(false);
  const [modalImg, setModalImg] = useState(null);
  const [modalCaption, setModalCaption] = useState("");

  // Animate counters
  useEffect(() => {
    const targets = {
      families: 661,
      population: 1697,
      male: 855,
      female: 842,
    };
    const duration = 2000;
    const steps = 60;
    let currentStep = 0;

    const counterInterval = setInterval(() => {
      if (currentStep <= steps) {
        setCounters({
          families: Math.floor((targets.families / steps) * currentStep),
          population: Math.floor((targets.population / steps) * currentStep),
          male: Math.floor((targets.male / steps) * currentStep),
          female: Math.floor((targets.female / steps) * currentStep),
        });
        currentStep++;
      } else clearInterval(counterInterval);
    }, duration / steps);

    return () => clearInterval(counterInterval);
  }, []);

  const toggleGallery = () => setShowMore(!showMore);
  const openModal = (img) => {
    setModalImg(img.src);
    setModalCaption(img.caption);
  };
  const closeModal = () => setModalImg(null);

  const galleryImages = [
    { src: gl1, caption: "शालेय विद्यार्थी" },
    { src: gl2, caption: "प्राथमिक शाळा" },
    { src: gl3, caption: "अंगणवाडी" },
    { src: gl4, caption: "अंगणवाडी" },
  ];
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#gallery") {
      const gallerySection = document.getElementById("gallery");
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const icons = [sc1, sc2, sc3, sc4, sc5, sc6, sc7, sc8, sc9, sc10, sc11, sc12];
  return (
    <>
      {/* Notification */}
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-0 rounded-0">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong> नवीन जन्म नोंदणी प्रक्रिया ऑनलाईन सुरू
        झाली आहे.
      </div>

      {/* Carousel */}
      <div
        id="mainCarousel"
        className="carousel slide carousel-fade mt-3"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              data-bs-target="#mainCarousel"
              data-bs-slide-to={i}
              className={i === 0 ? "active" : ""}
            />
          ))}
        </div>
        <div
          className="carousel-inner"
          style={{ maxHeight: "400px", overflow: "hidden" }}
        >
          {[slide1, slide2, slide3].map((slide, i) => (
            <div className={`carousel-item ${i === 0 ? "active" : ""}`} key={i}>
              <img
                src={slide}
                className="d-block w-100"
                alt={`Slide ${i + 1}`}
                style={{ height: "400px", objectFit: "cover" }}
              />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
                <h2>
                  {i === 0 && "भरनोली ग्रामपंचायत मध्ये आपले स्वागत आहे.."}
                  {i === 1 && "प्राथमिक शाळा भरनोली "}
                  {i === 2 && "अंगणवाडी भरनोली"}
                </h2>
              </div>
            </div>
          ))}
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#mainCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon bg-dark rounded-circle p-3"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#mainCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon bg-dark rounded-circle p-3"></span>
        </button>
      </div>

      <div className="container-fluid my-5">
        <div className="container my-5">
          <div className="card shadow-lg rounded-4 p-3">
            <div className="row g-3">
              {/* Left part: About Village */}
              <div className="col-md-8">
                <h3 className="section-title mb-3">गावा विषयी</h3>
                <p
                  style={{
                    fontSize: "18px",
                    textAlign: "justify",
                    lineHeight: 1.7,
                  }}
                >
                  भरनोली, ग्रामपंचायत ही गोंदिया जिल्हा परिषद, अर्जुनी/मोर.
                  पंचायत समिती अंतर्गत येणारी एक ग्रामीण स्वराज्य संस्था आहे.
                  ग्रामपंचायतची लोकसंख्या १६९७ असून महाराष्ट्राच्या गोंदिया
                  जिल्ह्यातील अर्जुनी/मोर. तालुक्यात वसलेले एक महत्वपूर्ण गाव
                  आहे. हे गाव भरनोली ग्रामपंचायतीचे मुख्यालय आहे. ज्यामध्ये
                  भरनोली, खडकी व तिरखुरी या महसुली गावाचा समावेश असून बोरटोला,
                  बलीटोला, शिवरामटोला व खडकीटोला ह्या पाड्यांचा समावेश आहे.
                  गोंदिया जिल्हा मुख्यालयापासून सुमारे ११० किलोमीटर अंतरावर हे
                  गाव आदिवासी बहुल भागातील विकास आणि प्रशासनाचे एक केंद्र आहे.
                </p>
                <p
                  style={{
                    fontSize: "18px",
                    textAlign: "justify",
                    lineHeight: 1.7,
                  }}
                >
                  भरनोली हे गाव महाराष्ट्र राज्यातील गोंदिया जिल्ह्यात
                  अर्जुनी/मोरगाव तालुक्यातील एक गाव आहे. हे जिल्हा
                  मुख्यालयापासून सुमारे ११० किलोमीटर अंतरावर आणि तालुका
                  मुख्यालयापासून सुमारे ४५ किमी अंतरावर आहे. प्रशासकीय दृष्ट्या
                  भरनोली हे स्वतःचे ग्रामपंचायत केंद्र आहे. पोस्टल सेवा: भरनोली
                  गावाचा पिन कोड ४४१७०२ आहे. या गावासाठीची पोस्टल सेवा राजोली सब
                  ऑफिस द्वारे पुरवली जाते. जवळची गावे: या गावाच्या आसपासची काही
                  महत्त्वाची गावे राजोली (राजोली), धानोरी (Dhanori), तळेगाव
                  (Talegaon), जोशिटोला आहेत. जवळची मोठी शहरे: भरनोली गावापासून
                  केशोरी, कुरखेडा ही मोठी शहरे जवळ आहेत.
                </p>
              </div>
              <div className="col-md-4">
                <div className="card h-100 shadow-sm border-0 rounded-3">
                  <div className="card-header bg-primary text-white fw-bold">
                    <i className="fas fa-link me-2"></i>महत्वाचे दुवे
                  </div>
                  <div className="card-body d-grid gap-2">
                    <a
                      href="https://www.india.gov.in/"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      भारत सरकार
                    </a>
                    <a
                      href="https://www.maharashtra.gov.in/"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      महाराष्ट्र शासन
                    </a>
                    <a
                      href="https://rdd.maharashtra.gov.in/"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      ग्रामीण विकास व पंचायतराज विभाग
                    </a>
                    <a
                      href="https://gondia.gov.in/"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      जिल्हाधिकारी कार्यालय
                    </a>
                    <a
                      href="https://gondiapolice.gov.in/"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      गोंदिया पोलीस
                    </a>
                    <a
                      href="https://aaplesarkar.mahaonline.gov.in/"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      आपले सरकार सेवा
                    </a>
                    <a
                      href="https://mahadbt.maharashtra.gov.in/login/login"
                      target="_blank"
                      className="btn btn-outline-primary btn-sm"
                    >
                      महा DBT
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Officers Section */}
        <h3 className="section-title text-center mb-4">ग्रामपंचायत अधिकारी</h3>
        <div className="officer-cards">
          <div className="officer-card">
            <img src={sarpanch} alt="सौ. सुनिता धर्मराज कवडो" />
            <div className="card-body">
              <h5 className="card-title">सौ. सुनिता धर्मराज कवडो</h5>
              <p className="card-text">सरपंच </p>
              <p className="card-text">
                <i className="fas fa-phone me-2"></i>8805674929
              </p>
            </div>
          </div>
          <div className="officer-card">
            <img src={upsarpanch} alt="श्री. मन्साराम मुरारी ताराम" />
            <div className="card-body">
              <h5 className="card-title">श्री. मन्साराम मुरारी ताराम</h5>
              <p className="card-text">उपसरपंच</p>
              <p className="card-text">
                <i className="fas fa-phone me-2"></i>7218284733
              </p>
            </div>
          </div>
          <div className="officer-card">
            <img src={gpadhikari} alt="श्री. परमेश्वर वा.नेवारे" />
            <div className="card-body">
              <h5 className="card-title">श्री. परमेश्वर वा.नेवारे</h5>
              <p className="card-text">ग्रामपंचायत अधिकारी</p>
              <p className="card-text">
                <i className="fas fa-phone me-2"></i>9765277411
              </p>
            </div>
          </div>
        </div>

        {/* Population Section */}
        <h3 className="section-title text-center mb-4">
          गावातील लोकसंख्या किती आहे
        </h3>
        <div className="row text-center mb-5">
          {[
            {
              icon: "fa-users",
              value: counters.families,
              label: "कुटुंबांची संख्या",
            },
            {
              icon: "fa-users-between-lines",
              value: counters.population,
              label: "लोकसंख्या",
            },
            { icon: "fa-male", value: counters.male, label: "पुरुष" },
            { icon: "fa-female", value: counters.female, label: "महिला" },
          ].map((item, i) => (
            <div className="col-6 col-md-3 mb-4" key={i}>
              <div className="p-3 shadow-sm rounded bg-light">
                <i className={`fas ${item.icon} fa-2x text-primary mb-2`}></i>
                <h4 className="fw-bold">{item.value}</h4>
                <p>{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Section */}
        <div
          id="gallery"
          className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3 mb-3"
        >
          {galleryImages
            .slice(0, showMore ? galleryImages.length : 4)
            .map((img, i) => (
              <div className="col" key={i}>
                <div
                  className="card shadow-sm position-relative gallery-card"
                  onClick={() => openModal(img)}
                  style={{
                    height: "250px",
                    cursor: "pointer",
                    overflow: "hidden",
                    borderRadius: "0.5rem",
                  }}
                >
                  <img
                    src={img.src}
                    alt={img.caption}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <div
                    className="hover-caption"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      textAlign: "center",
                      background: "rgba(0,0,0,0.6)",
                      color: "#fff",
                      padding: "5px",
                      opacity: 0,
                      transition: "opacity 0.3s ease",
                    }}
                  >
                    Click to zoom
                  </div>
                </div>
              </div>
            ))}
        </div>
        <div className="text-center mb-5">
          <button className="btn btn-primary" onClick={toggleGallery}>
            {showMore ? "See Less" : "See More"}
          </button>
        </div>

        {modalImg && (
          <div className="gallery-modal" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="btn-close custom-close"
                onClick={closeModal}
              ></button>
              <img src={modalImg} alt="Zoomed" />
              <div className="modal-caption">{modalCaption}</div>
            </div>
          </div>
        )}

        {/* Icon Carousel */}
        <div className="icon-carousel mb-5 overflow-hidden">
          <div
            className="icon-track d-flex"
            style={{ animation: "scroll 25s linear infinite" }}
          >
            {Array.from({ length: 24 }).map((_, i) => (
              <img
                key={i}
                src={icons[i % 12]}
                className="carousel-icon me-3"
                alt={`Icon ${i}`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Homepage;
