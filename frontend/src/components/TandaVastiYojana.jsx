import React from "react";

function TandaVastiYojana() {
  return (
    <>
      {/* Notification */}
      <div className="alert alert-warning d-flex align-items-center justify-content-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>
      <div className="container mt-4">
        <h1 className="section-title mb-4">शासकीय योजना – तंदा वस्ती योजना</h1>

        {/* Tanda Vasti Yojana Card */}
        <div className="card shadow-lg rounded-4">
          <div className="card-header bg-secondary text-white fw-bold fs-5">
            तंदा वस्ती योजना
          </div>
          <div className="card-body">
            <p>
              <strong>उद्देश:</strong> तंबाखू वस्तीतील रहिवाशांना सुरक्षित,
              नियमित व स्वच्छ राहणीमान पुरवणे व सामाजिक व आरोग्य सुविधांचा लाभ
              देणे.
            </p>
            <p>
              <strong>प्रारंभ:</strong> २०१०
            </p>
            <p>
              <strong>अधिकार क्षेत्र:</strong> ग्रामीण व अर्ध-शहरी भागातील
              तंबाखू वस्ती
            </p>

            <h5 className="mt-3">योजनेचे मुख्य घटक</h5>
            <ul>
              <li>
                तंबाखू वस्तीतील रहिवाशांसाठी आधारभूत पायाभूत सुविधा निर्माण
                करणे.
              </li>
              <li>
                सार्वजनिक स्वच्छता, पाणीपुरवठा आणि विजेची सुविधा सुनिश्चित करणे.
              </li>
              <li>
                आरोग्य व शिक्षण सेवा, मुलांसाठी शाळा/अंगणवाडी उपलब्ध करणे.
              </li>
              <li>
                सामाजिक समावेश व कौशल्य विकासासाठी प्रशिक्षण सुविधा पुरवणे.
              </li>
            </ul>

            <h5 className="mt-3">योजनेअंतर्गत कामे</h5>
            <ul>
              <li>घरे व समुदाय केंद्रांची उभारणी व दुरुस्ती</li>
              <li>पाणीपुरवठा टाक्या, नळ, आर.ओ. प्लांट्स व स्वच्छता यंत्रणा</li>
              <li>स्मार्ट वस्ती मॅपिंग व मॉनिटरिंग</li>
              <li>
                शैक्षणिक आणि आरोग्य सेवा, महिला व बाल कल्याण योजना समाविष्ट करणे
              </li>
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

export default TandaVastiYojana;
