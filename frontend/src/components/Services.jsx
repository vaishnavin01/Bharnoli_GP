import React from "react";

function Services() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-4">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; नवीन जन्म नोंदणी प्रक्रिया
        ऑनलाईन सुरू झाली आहे.
      </div>
      <div className="container mt-4">
        {/* Notification */}

        <h1 className="section-title mb-4">नागरिकांसाठी सेवा</h1>

        {/* Self Declaration Documents Section */}
        <div className="collapse-section mb-3">
          <div
            className="collapse-header d-flex justify-content-between align-items-center p-3 bg-light border rounded"
            data-bs-toggle="collapse"
            data-bs-target="#selfDeclaration"
            role="button"
          >
            <span>
              <i className="fas fa-file-alt me-2"></i> स्व: घोषणा पत्र
            </span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div id="selfDeclaration" className="collapse show">
            <div className="collapse-content p-3 border rounded mt-2">
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <a
                    href="docs/rahibashi_swamghoshana.pdf"
                    target="_blank"
                    className="text-decoration-none"
                  >
                    <i className="fas fa-file-pdf text-danger me-2"></i> रहिवाशी
                    स्वयंघोषणापत्र
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="docs/vij_jodni_swamghoshana.pdf"
                    target="_blank"
                    className="text-decoration-none"
                  >
                    <i className="fas fa-file-pdf text-danger me-2"></i> वीज
                    जोडणी स्वयंघोषणापत्र
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="docs/hayat_swamghoshana.pdf"
                    target="_blank"
                    className="text-decoration-none"
                  >
                    <i className="fas fa-file-pdf text-danger me-2"></i> हयात
                    असल्याबाबत स्वयंघोषणापत्र
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="docs/vidhava_swamghoshana.pdf"
                    target="_blank"
                    className="text-decoration-none"
                  >
                    <i className="fas fa-file-pdf text-danger me-2"></i> विधवा
                    असल्याबाबत स्वयंघोषणापत्र
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="docs/parityaktya_swamghoshana.pdf"
                    target="_blank"
                    className="text-decoration-none"
                  >
                    <i className="fas fa-file-pdf text-danger me-2"></i>{" "}
                    परित्यक्त्या असल्याबाबत स्वयंघोषणापत्र
                  </a>
                </li>
                <li>
                  <a
                    href="docs/vibhakt_kutumb_swamghoshana.pdf"
                    target="_blank"
                    className="text-decoration-none"
                  >
                    <i className="fas fa-file-pdf text-danger me-2"></i> विभक्त
                    कुटुंब असल्यास स्वयंघोषणापत्र
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Application Forms Section */}
        <div className="collapse-section mb-3">
          <div
            className="collapse-header d-flex justify-content-between align-items-center p-3 bg-light border rounded"
            data-bs-toggle="collapse"
            data-bs-target="#applicationForms"
            role="button"
          >
            <span>
              <i className="fas fa-edit me-2"></i> अर्ज
            </span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div id="applicationForms" className="collapse">
            <div className="collapse-content p-4 border rounded mt-2 text-center">
              <div className="coming-soon">
                <i className="fas fa-clock fa-3x mb-3 text-secondary"></i>
                <h4>Coming Soon..</h4>
                <p>या विभागात लवकरच सामग्री उपलब्ध होईल</p>
              </div>
            </div>
          </div>
        </div>

        {/* Certificates Section */}
        <div className="collapse-section mb-3">
          <div
            className="collapse-header d-flex justify-content-between align-items-center p-3 bg-light border rounded"
            data-bs-toggle="collapse"
            data-bs-target="#certificates"
            role="button"
          >
            <span>
              <i className="fas fa-certificate me-2"></i> ग्रामपंचायती मार्फत
              दिले दाखले
            </span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div id="certificates" className="collapse">
            <div className="collapse-content p-4 border rounded mt-2 text-center">
              <div className="coming-soon">
                <i className="fas fa-clock fa-3x mb-3 text-secondary"></i>
                <h4>Coming Soon..</h4>
                <p>या विभागात लवकरच सामग्री उपलब्ध होईल</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
