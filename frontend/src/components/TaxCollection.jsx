import React from "react";

function TaxCollection() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-4">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; कर भरण्यासाठी कृपया ग्रामपंचायत
        कार्यालयात भेट द्या किंवा ऑनलाईन पेमेंट सुविधा वापरा.
      </div>
      <div className="container-fluid mt-4 px-5">
        <h1 className="section-title mb-4">कर संकलन</h1>

        {/* Tax Message */}
        <div className="tax-message text-center mb-5">
          <h1 className="word-rotator slide fw-bold fs-2 mb-3">
            <span>
              {" "}
              कृपया घरपट्टी पाणीपट्टि इतर कर भरणा वेळेवर करा व सहकार्य करा.
            </span>
          </h1>

          <div className="d-flex justify-content-center gap-4 payment-methods">
            <div className="payment-method text-center">
              <i className="fas fa-building fa-2x mb-2"></i>
              <div>ऑफिस</div>
            </div>
            <div className="payment-method text-center">
              <i className="fas fa-mobile-alt fa-2x mb-2"></i>
              <div>UPI</div>
            </div>
            <div className="payment-method text-center">
              <i className="fas fa-credit-card fa-2x mb-2"></i>
              <div>कार्ड</div>
            </div>
            <div className="payment-method text-center">
              <i className="fas fa-landmark fa-2x mb-2"></i>
              <div>बँक</div>
            </div>
          </div>
        </div>

        {/* House Tax Section */}
        <div className="collapse-section mb-3">
          <div
            className="collapse-header d-flex justify-content-between align-items-center p-3 bg-light border rounded"
            data-bs-toggle="collapse"
            data-bs-target="#houseTax"
            role="button"
          >
            <span>
              <i className="fas fa-home me-2"></i> घरपट्टी कर
            </span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div id="houseTax" className="collapse">
            <div className="collapse-content p-4 border rounded mt-2 text-center">
              <div className="coming-soon">
                <i className="fas fa-clock fa-3x mb-3 text-secondary"></i>
                <h4>Coming Soon..</h4>
                <p>या विभागात लवकरच सामग्री उपलब्ध होईल</p>
              </div>
            </div>
          </div>
        </div>

        {/* Water Tax Section */}
        <div className="collapse-section mb-3">
          <div
            className="collapse-header d-flex justify-content-between align-items-center p-3 bg-light border rounded"
            data-bs-toggle="collapse"
            data-bs-target="#waterTax"
            role="button"
          >
            <span>
              <i className="fas fa-tint me-2"></i> पाणीपट्टी कर
            </span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div id="waterTax" className="collapse">
            <div className="collapse-content p-4 border rounded mt-2 text-center">
              <div className="coming-soon">
                <i className="fas fa-clock fa-3x mb-3 text-secondary"></i>
                <h4>Coming Soon..</h4>
                <p>या विभागात लवकरच सामग्री उपलब्ध होईल</p>
              </div>
            </div>
          </div>
        </div>

        {/* Other Taxes Section */}
        <div className="collapse-section">
          <div
            className="collapse-header d-flex justify-content-between align-items-center p-3 bg-light border rounded"
            data-bs-toggle="collapse"
            data-bs-target="#otherTaxes"
            role="button"
          >
            <span>
              <i className="fas fa-receipt me-2"></i> इतर कर
            </span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <div id="otherTaxes" className="collapse">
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

export default TaxCollection;
