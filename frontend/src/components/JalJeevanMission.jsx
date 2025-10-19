import React from "react";

function JalJeevanMission() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>

      <div className="container-fluid mt-5 px-5">
        {/* Notification */}

        {/* Header with Link */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
          <h1 className="section-title mb-0">शासकीय योजना – जलजीवन मिशन</h1>
          <a
            href="https://jaljeevanmission.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success text-white fw-bold"
          >
            योजना सविस्तर माहिती
          </a>
        </div>

        {/* Jal Jeevan Mission Card */}
        <div className="card shadow-lg rounded-4">
          <div className="card-header bg-success text-white fw-bold fs-5">
            जलजीवन मिशन
          </div>
          <div className="card-body">
            <p>
              <strong>उद्देश:</strong> प्रत्येक ग्रामीण घराण्याला सुरक्षित पाणी
              पुरवठा करणे.
            </p>
            <p>
              <strong>प्रारंभ:</strong> १५ ऑगस्ट २०१९
            </p>
            <p>
              <strong>अधिकार क्षेत्र:</strong> संपूर्ण भारतातील ग्रामीण भाग
            </p>

            <h5 className="mt-3">योजनेचे मुख्य घटक</h5>
            <ul>
              <li>ग्रामीण घरांपर्यंत नळाने पाणी पोहचवणे.</li>
              <li>जलबिंदू तपासणी व गुणवत्ता सुनिश्चित करणे.</li>
              <li>
                स्मार्ट मीटर व मॉनिटरिंग प्रणालीद्वारे पाणी वापराचे निरीक्षण.
              </li>
              <li>ग्रामीण पाणी समित्यांचे प्रशिक्षण आणि क्षमता वाढवणे.</li>
            </ul>

            <h5 className="mt-3">योजनेअंतर्गत कामे</h5>
            <ul>
              <li>सुरक्षित पाणी साठवणुकीसाठी टाक्या बांधणे.</li>
              <li>पाणी शुद्धीकरणासाठी आर.ओ. व फिल्ट्रेशन यंत्रणा बसवणे.</li>
              <li>नळ पाणीपुरवठा नेटवर्क बांधकाम व दुरुस्ती.</li>
              <li>गावातील जलस्रोताचे संवर्धन व रिचार्ज पद्धती राबवणे.</li>
            </ul>

            <h5 className="mt-3 text-danger">खर्च करता न येणाऱ्या बाबी</h5>
            <ul>
              <li>मानधन, पगार, T.A./D.A.</li>
              <li>समारंभ, सांस्कृतिक कार्यक्रम, सजावट</li>
              <li>एकाच प्रकल्पावर दुबार खर्च</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default JalJeevanMission;
