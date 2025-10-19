import React from "react";

function RamaiAwasYojana() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>

      <div className="container-fluid mt-5 px-5">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
          <h1 className="section-title mb-0">शासकीय योजना – रमाई आवास योजना</h1>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-dark text-white fw-bold"
          >
            योजना सविस्तर माहिती
          </a>
        </div>

        {/* Ramai Awas Yojana Card */}
        <div className="card shadow-lg rounded-4">
          <div className="card-header bg-dark text-white fw-bold fs-5">
            रमाई आवास योजना
          </div>
          <div className="card-body">
            <p>
              <strong>उद्देश:</strong> आर्थिकदृष्ट्या दुर्बल कुटुंबांसाठी
              सुरक्षित व दर्जेदार घर उपलब्ध करून देणे.
            </p>
            <p>
              <strong>प्रारंभ:</strong> २०१८
            </p>
            <p>
              <strong>अधिकार क्षेत्र:</strong> ग्रामीण व अर्ध-शहरी भागातील पात्र
              कुटुंबे
            </p>

            <h5 className="mt-3">योजनेचे मुख्य घटक</h5>
            <ul>
              <li>गरीब कुटुंबांना घर मिळवून देणे.</li>
              <li>घर बांधणीसाठी अनुदान व सहाय्यक कर्ज देणे.</li>
              <li>घराचे आरोग्यदायी व सुरक्षित बांधकाम सुनिश्चित करणे.</li>
              <li>
                सामाजिक समावेश व जीवनमान सुधारण्यासाठी मूलभूत सुविधा उपलब्ध
                करणे.
              </li>
            </ul>

            <h5 className="mt-3">योजनेअंतर्गत कामे</h5>
            <ul>
              <li>नवीन घर बांधणी व सुधारणा</li>
              <li>पाणीपुरवठा, स्वच्छता व विजेची सुविधा</li>
              <li>घरासाठी अनुदान वितरण व अर्ज प्रक्रिया</li>
              <li>सामुदायिक कल्याण सुविधा व प्रशिक्षण कार्यक्रम</li>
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

export default RamaiAwasYojana;
