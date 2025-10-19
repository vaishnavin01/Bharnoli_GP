import React from "react";

function PMAwasYojana() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>

      <div className="container-fluid mt-5 px-5">
        {/* Header with Link */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
          <h1 className="section-title mb-0">
            शासकीय योजना – प्रधानमंत्री आवास योजना (PM Awas Yojana)
          </h1>
          <a
            href="https://pmay-urban.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-warning text-white fw-bold"
          >
            योजना सविस्तर माहिती
          </a>
        </div>

        {/* PM Awas Yojana Card */}
        <div className="card shadow-lg rounded-4">
          <div className="card-header bg-warning text-white fw-bold fs-5">
            प्रधानमंत्री आवास योजना
          </div>
          <div className="card-body">
            <p>
              <strong>उद्देश:</strong> गरीब आणि मध्यमवर्गीय कुटुंबांसाठी
              सुरक्षित व दर्जेदार घर उपलब्ध करणे.
            </p>
            <p>
              <strong>प्रारंभ:</strong> जून २०१५
            </p>
            <p>
              <strong>अधिकार क्षेत्र:</strong> संपूर्ण भारतातील शहरी व ग्रामीण
              भाग
            </p>

            <h5 className="mt-3">योजनेचे मुख्य घटक</h5>
            <ul>
              <li>
                ग्रामीण आणि शहरी भागातील आर्थिकदृष्ट्या दुर्बल कुटुंबांना घराची
                सुविधा.
              </li>
              <li>घर बांधणीसाठी सबसिडी असलेले कर्ज प्रदान करणे.</li>
              <li>सस्टेनेबल व पर्यावरणपूरक बांधकाम पद्धती वापरणे.</li>
              <li>घरे पूर्ण झाल्यावर नोंदणी व जमीन हक्क देणे.</li>
            </ul>

            <h5 className="mt-3">योजनेअंतर्गत कामे</h5>
            <ul>
              <li>नवीन घर बांधणी व सुधारणा.</li>
              <li>सोलर लाइट, पाणीपुरवठा व स्वच्छताव्यवस्था सुनिश्चित करणे.</li>
              <li>घरांसाठी लोन व अनुदानाची सुविधा.</li>
              <li>घर मिळवण्यासाठी अर्ज प्रक्रिया आणि पात्रतेची पडताळणी.</li>
            </ul>

            <h5 className="mt-3 text-danger">खर्च करता न येणाऱ्या बाबी</h5>
            <ul>
              <li>मानधन, पगार, T.A./D.A.</li>
              <li>समारंभ, सांस्कृतिक कार्यक्रम, सजावट</li>
              <li>एकाच घरावर दुबार खर्च</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default PMAwasYojana;
