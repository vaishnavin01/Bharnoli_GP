import React from "react";

function MGNREGA() {
  return (
    <>
      <div className="alert alert-warning d-flex align-items-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>

      <div className="container-fluid mt-5 px-5">
        {/* Header with Link */}
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
          <h1 className="section-title mb-0">
            शासकीय योजना – महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना
            (MGNREGA)
          </h1>
          <a
            href="https://nrega.nic.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-info text-white fw-bold"
          >
            योजना सविस्तर माहिती
          </a>
        </div>

        {/* MGNREGA Card */}
        <div className="card shadow-lg rounded-4">
          <div className="card-header bg-info text-white fw-bold fs-5">
            महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना
          </div>
          <div className="card-body">
            <p>
              <strong>उद्देश:</strong> ग्रामीण क्षेत्रातील बेरोजगारांना कमीतकमी
              १०० दिवस कामाची हमी देणे व आर्थिक सुरक्षा प्रदान करणे.
            </p>
            <p>
              <strong>प्रारंभ:</strong> २७ फेब्रुवारी २००६
            </p>
            <p>
              <strong>अधिकार क्षेत्र:</strong> संपूर्ण भारतातील ग्रामीण भाग
            </p>

            <h5 className="mt-3">योजनेचे मुख्य घटक</h5>
            <ul>
              <li>ग्रामीण कामगारांना रोजगाराची हमी देणे.</li>
              <li>श्रम आणि सामाजिक सुरक्षा सुधारणेसाठी कामांची रचना करणे.</li>
              <li>
                स्थानीय संसाधने विकसित करणे, जसे की नाल्या, तलाव, शेततळे,
                फॉरेस्टेशन इत्यादी.
              </li>
              <li>
                महिला व अनुसूचित जातीय/जनजातीय कामगारांना विशेष प्राधान्य देणे.
              </li>
            </ul>

            <h5 className="mt-3">योजनेअंतर्गत कामे</h5>
            <ul>
              <li>
                ग्रामीण पायाभूत सुविधा उभारणी (रस्ते, पाटबंधारे, पाण्याचे साठे)
              </li>
              <li>जलसंधारण आणि जमिनीची सुधारणा</li>
              <li>वनक्षेत्र आणि पर्यावरण संवर्धनासंबंधी कामे</li>
              <li>सामाजिक आणि आर्थिक समावेशनासाठी प्रशिक्षण व कौशल्य विकास</li>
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

export default MGNREGA;
