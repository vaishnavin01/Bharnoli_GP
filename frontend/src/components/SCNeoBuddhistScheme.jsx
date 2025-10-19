import React from "react";

function SCNeoBuddhistScheme() {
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
          <h1 className="section-title mb-0">
            शासकीय योजना – अनुसूचित जाती व नवबौद्ध विकास योजना
          </h1>
          <a
            href="https://socialjustice.gov.in/schemes/36"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-danger text-white fw-bold"
          >
            योजना सविस्तर माहिती
          </a>
        </div>

        {/* Scheme Card */}
        <div className="card shadow-lg rounded-4">
          <div className="card-header bg-danger text-white fw-bold fs-5">
            अनुसूचित जाती व नवबौद्ध विकास योजना
          </div>
          <div className="card-body">
            <p>
              <strong>उद्देश:</strong> अनुसूचित जाती व नवबौद्ध समुदायाच्या
              आर्थिक, सामाजिक व शैक्षणिक विकासासाठी विविध योजना व सुविधा उपलब्ध
              करणे.
            </p>
            <p>
              <strong>प्रारंभ:</strong> २०००
            </p>
            <p>
              <strong>अधिकार क्षेत्र:</strong> महाराष्ट्रातील अनुसूचित जाती व
              नवबौद्ध समुदाय
            </p>

            <h5 className="mt-3">योजनेचे मुख्य घटक</h5>
            <ul>
              <li>
                शिक्षण व कौशल्य विकासासाठी प्रशिक्षण व छात्रवृत्ती सुविधा.
              </li>
              <li>
                आर्थिक विकासासाठी स्वरोजगार, सूक्ष्म कर्ज व उद्योग/उद्याने सुरू
                करणे.
              </li>
              <li>आरोग्य, घरवाडी व सामाजिक कल्याण सुविधा सुनिश्चित करणे.</li>
              <li>सांस्कृतिक व सामाजिक समावेशासाठी कार्यक्रम आयोजित करणे.</li>
            </ul>

            <h5 className="mt-3">योजनेअंतर्गत कामे</h5>
            <ul>
              <li>छात्रवृत्ती व शैक्षणिक अनुदान वितरण</li>
              <li>स्वरोजगार व व्यवसाय सुरू करण्यासाठी आर्थिक सहाय्य</li>
              <li>
                सामुदायिक केंद्र, आरोग्य शिबिरे व कौशल्य प्रशिक्षण कार्यक्रम
              </li>
              <li>सांस्कृतिक व सामाजिक समावेश कार्यक्रम</li>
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

export default SCNeoBuddhistScheme;
