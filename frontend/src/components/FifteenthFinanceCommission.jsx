import React from "react";

function FifteenthFinanceCommission() {
  return (
    <div className="container mt-4">
      {/* Notification */}
      <div className="alert alert-warning d-flex align-items-center mb-4 shadow-sm rounded">
        <i className="fas fa-exclamation-circle me-2"></i>
        <strong>महत्वाची सूचना :</strong>&nbsp; शासकीय योजना संदर्भातील माहिती
        खाली पाहा.
      </div>

      {/* Header with link */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <h1 className="section-title mb-0">
          शासकीय योजना – १५ वा केंद्रीय वित्त आयोग
        </h1>
        <a
          href="https://fincomindia.nic.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary text-white fw-bold"
        >
          योजना सविस्तर माहिती
        </a>
      </div>

      {/* Finance Commission Card */}
      <div className="card shadow-lg rounded-4">
        <div className="card-header bg-primary text-white fw-bold fs-5">
          १५ वा केंद्रीय वित्त आयोग
        </div>
        <div className="card-body">
          <p>
            <strong>अध्यक्ष:</strong> श्री. एन. के. सिंग
          </p>
          <p>
            <strong>नेमणूक:</strong> २७ नोव्हेंबर २०१७
          </p>
          <p>
            <strong>शिफारस कालावधी:</strong> २०२० ते २०२५
          </p>
          <p>
            <strong>सदस्य:</strong> शक्तीकांत दास, डॉ. अनुप सिंग, अशोक लाहिरी,
            रमेश चांद
          </p>
          <p>
            <strong>सचिव:</strong> अरविंद मेहता
          </p>

          <h5 className="mt-3">योजनेचे स्वरूप</h5>
          <ul>
            <li>
              <strong>कालावधी:</strong> १ एप्रिल २०२० – ३१ मार्च २०२५
            </li>
            <li>
              <strong>उद्देश:</strong> ग्रामीण स्थानिक स्वराज्य संस्थांचे
              बळकटीकरण
            </li>
            <li>
              <strong>निधीचे प्रकार:</strong> मुलभूत (अनटाईड) व बंधनकारक (टाईड)
            </li>
            <li>
              <strong>वाटप:</strong> ५०% – ५०%
            </li>
            <li>
              <strong>गणना:</strong> २०११ च्या जनगणनेनुसार लोकसंख्या व क्षेत्रफळ
            </li>
          </ul>

          <h5 className="mt-3">बंधनकारक निधी अंतर्गत कामे</h5>
          <ul>
            <li>
              स्वच्छता व हगणदारीमुक्त दर्जा राखण्यासाठी सार्वजनिक शौचालय
              बांधकाम/दुरुस्ती, बंदिस्त नाली बांधकाम, कंपोस्ट / गांडूळ खत तयार
              करणे, गोबर गॅस योजना, शाळा/अंगणवाडीत शौचालय, कचरा संकलनासाठी
              घंटागाडी
            </li>
            <li>
              पाणीपुरवठा योजना: नळ पाणीपुरवठा विस्तार व दुरुस्ती,
              मोटार/पाईप/विहिरींची दुरुस्ती, आर.ओ. प्लांट बसवणे, टाक्या बांधकाम,
              विंधन विहिरी, जनावरांसाठी हौद
            </li>
            <li>
              पावसाचे पाणी संकलन व पुनर्भरण: रुफ वॉटर हार्वेस्टिंग, माती बांध,
              शेततळे, गावतळे, सार्वजनिक विहिरींचे पुनर्भरण
            </li>
          </ul>

          <h5 className="mt-3">अबंधनकारक निधी अंतर्गत कामे</h5>
          <ul>
            <li>पेयजल व साठवणूक साधने</li>
            <li>लसीकरण व कुपोषण निर्मूलन</li>
            <li>रस्ते दुरुस्ती व बांधकाम</li>
            <li>सौर/एलईडी दिवे</li>
            <li>स्मशानभूमी व देखभाल</li>
            <li>Wi-Fi सुविधा</li>
            <li>सार्वजनिक वाचनालय, उद्यान, खेळाचे मैदान</li>
            <li>आपत्ती व्यवस्थापन</li>
          </ul>

          <h5 className="mt-3 text-danger">खर्च करता न येणाऱ्या बाबी</h5>
          <ul>
            <li>एकाच योजनेवर दुबार खर्च</li>
            <li>मानधन, पगार, T.A./D.A.</li>
            <li>समारंभ, सांस्कृतिक कार्यक्रम, सजावट</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FifteenthFinanceCommission;
