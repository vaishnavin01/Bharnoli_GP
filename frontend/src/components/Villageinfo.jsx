import React from "react";
import "./VillageInfo.css"; // We'll define styles here

function Villageinfo() {
  return (
    <>
      <div
        className="alert alert-warning d-flex align-items-center justify-content-center"
        role="alert"
      >
        <i className="fas fa-exclamation-circle me-2 fs-4"></i>
        <div>
          <strong>महत्वाची सूचना:</strong> नवीन जन्म नोंदणी प्रक्रिया ऑनलाईन
          सुरू झाली आहे.
        </div>
      </div>
      <div className="village-info-container">
        {/* Notification */}

        <div className="village-info-container my-5">
          <h1 className="section-title text-center mb-4">
            🏡 भरनोली गावाची माहिती
          </h1>

          {/* History Section */}
          <div className="section card-section p-4 mb-4 ">
            <h2 className="section-subtitle mb-3">📜 गावाचा इतिहास</h2>
            <p>
              {" "}
              भरनोली, ग्रामपंचायत ही गोंदिया जिल्हा परिषद,अर्जुनी/मोर.पंचायत
              समिती अंतर्गत येणारी एक ग्रामीण स्वराज्य संस्था आहे. ग्रामपंचायतची
              लोकसंख्या 1697 असून महाराष्ट्राच्या गोंदिया
              जिल्ह्यातीलअर्जुनी/मोर. तालुक्यात वसलेले एक महत्वपूर्ण गाव आहे. हे
              गाव भरनोली ग्रामपंचायतीचे मुख्यालय आहे. ज्यामध्ये भरनोली,खडकी व
              तिरखुरी या महसुली गावाचा समावेश असून बोरटोला,बलीटोला,शिवरामटोला व
              खडकीटोला ह्या पाड्यांचा समावेश आहे. गोंदिया जिल्हा मुख्यालयापासून
              सुमारे ११० किलोमीटर अंतरावर हे गाव आदिवासी बहुल भागातील विकास आणि
              प्रशासनाचे एक केंद्र आहे.{" "}
            </p>{" "}
            <p>
              {" "}
              भरनोली हे गाव महाराष्ट्र राज्यातील गोंदिया जिल्ह्यात
              अर्जुनी/मोरगाव तालुक्यातील एक गाव आहे.हे जिल्हा मुख्यालयापासून
              सुमारे ११० किलोमीटर अंतरावर आणि तालुका मुख्यालयापासून सुमारे 45
              किमी अंतरावर आहे. प्रशासकीय दृष्ट्या भरनोली हे स्वतःचे ग्रामपंचायत
              केंद्र आहे. पोस्टल सेवा: भरनोली गावाचा पिन कोड ४४१७०२ आहे. या
              गावासाठीची पोस्टल सेवा राजोली सब ऑफिस द्वारे पुरवली जाते. जवळची
              गावे: या गावाच्या आसपासची काही महत्त्वाची गावे राजोली (राजोली),
              धानोरी (Dhanori), तळेगाव (Talegaon), जोशिटोला आहेत. जवळची मोठी
              शहरे: भरनोली गावापासून केशोरी, कुरखेडा ही मोठी शहरे जवळ आहेत{" "}
            </p>{" "}
            <h2 className="section-subtitle mb-3">लोकजीवन माहिती</h2>
            <p>
              {" "}
              सादगीपूर्ण जीवन: येथील लोक निसर्गाच्या सानिध्यात, साधे आणि सरळ
              जीवन जगतात. त्यांची जीवनशैली कमी गरजांवर आधारित आहे. शेतीवर आधारित
              अर्थव्यवस्था: या भागातील लोकांचा मुख्य व्यवसाय शेती आहे. भात,
              तूर,हरबरा यांसारखी पारंपरिक पिके घेतली जातात. उन्हाळ्यामध्ये भातव
              मका पिके घेतले जातात. परंपरा आणि चालीरिती: आदिवासी जमातींमध्ये
              त्यांच्या स्वतःच्या विशिष्ट परंपरा, सण-उत्सव आणि चालीरिती आहेत. ते
              निसर्गपूजा आणि त्यांच्या कुलदेवतांना महत्त्व देतात. घरांची रचना:
              घरे नैसर्गिक साधनांचा वापर करून, जसे की लाकूड, बांबू, गवत आणि माती
              वापरून बांधलेली दिसतात. ती साधी पण मजबूत असतात. तसेच आता सिमेंटची
              पक्की घरे सुद्धा आहेत. एकूणच, भरनोली येथिल लोकजीवन हे ग्रामीण आणि
              आदिवासी संस्कृतीचे मिश्रण आहे, ज्यात साधेपणा, निसर्गाशी जवळीक आणि
              सामूहिक एकोपा हे प्रमुख गुण दिसून येतात. आधुनिकतेचा प्रभाव हळूहळू
              वाढत असला, तरी त्यांची पारंपरिक ओळख अजूनही टिकून आहे.{" "}
            </p>
            <p>
              निसर्गरम्य सौंदर्य: भरनोली ग्रामपंचायत मध्ये जवळच्या जंगलात भागात
              निसर्गरम्य असा मोठा तलाव आहे तसेच महादेव पहाडी आहे.भरनोली गावालगत
              शेती असून गावाच्या पूर्वेकडे डोंगरअसून महादेव पहाडी म्हणून
              प्रसिद्ध आहे. विशेषतः पावसाळ्यात हा परिसर हिरवागार दिसतो.
              जंगलामध्ये निसर्गरम्य असा मोठा तलाव आहे. स्थानिक मंदिर: गावामध्ये
              काही स्थानिक देवी-देवतांची मंदिरे आहेत, जी स्थानिकांच्या श्रद्धेचे
              केंद्र आहेत. या ठिकाणी विविध सण-उत्सवांच्या वेळी जत्रा भरते,
              ज्यामुळे स्थानिक संस्कृतीचा अनुभव घेता येतो. थोडक्यात, भरनोली हे
              स्वतः एक प्रमुख पर्यटन केंद्र नसले तरी, येथील शांत आणि निसर्गरम्य
              वातावरण तसेच या गावाच्या जवळच्या जंगलातील तलाव आणि महादेव ही
              प्रसिद्ध स्थळे पाहण्या सारखी आहेत.
            </p>
            <p>
              <strong>मुख्य पिके:</strong>पावसाळ्यात भात (Paddy) हे प्रमुख पिक
              असून उन्हाळ्यात मका घेतला जातो, तसेच तूर, उडीद आणि हरभरा ही पिकेही
              घेतली जातात.
            </p>
            <div className="info-grid my-3">
              <div>
                <i className="fas fa-water text-info me-2"></i>
                पाणीपुरवठा नियमित
              </div>
              <div>
                <i className="fas fa-road text-success me-2"></i>
                100% काँक्रिटिकृत रस्ते
              </div>
              <div>
                <i className="fas fa-trash text-warning me-2"></i>
                दैनिक कचरा संकलन
              </div>
              <div>
                <i className="fas fa-users text-info me-2"></i>
                विविध धर्माचे लोक एकत्र
              </div>
            </div>
          </div>
        </div>

        {/* Gram Panchayat Info */}
        <div className="section card-section p-4 mb-4 ">
          <h2 className="section-subtitle">ग्रामपंचायतीची सर्वसाधारण माहिती</h2>
          <div className="info-grid">
            <div>
              <i className="fas fa-home"></i>
              <strong>ग्रामपंचायतीचे नाव:</strong>
              <div className="info-value">भरनोली</div>
            </div>
            <div>
              <i className="fas fa-calendar-alt"></i>
              <strong>स्थापना:</strong>
              <div className="info-value">02 ऑक्टोबर 1959</div>
            </div>
            <div>
              <i className="fas fa-envelope"></i>
              <strong>Email ID:</strong>
              <div className="info-value">bharnoligp@rediffmail.com</div>
            </div>
            <div>
              <i className="fas fa-barcode"></i>
              <strong>सेन्सस कोड:</strong>
              <div className="info-value">538266</div>
            </div>
            <div>
              <i className="fas fa-road"></i>
              <strong>तालुक्यापासून अंतर:</strong>
              <div className="info-value">45कि.मी.</div>
            </div>
            <div>
              <i className="fas fa-city"></i>
              <strong>जिल्हा मुख्यालयापासून अंतर:</strong>
              <div className="info-value">110 कि.मी.</div>
            </div>
            <div>
              <i className="fas fa-store"></i>
              <strong>स्वस्त धान्य दुकान:</strong>
              <div className="info-value">1</div>
            </div>
            <div>
              <i className="fas fa-store"></i>
              <strong>प्राथमिक शाळा </strong>
              <div className="info-value">1 ते 4 जिल्हा परिषद शाळा</div>
            </div>

            {/* Correctly closed div */}
            <div>
              <i className="fas fa-store"></i>
              <strong> अंगणवाडी केंद्र: </strong>
              <div className="info-value">6</div>
            </div>
          </div>
        </div>

        {/* गावातील सुविधा */}
        <div className="section card-section p-4 mb-4 ">
          <h2 className="section-subtitle">🏢 गावातील सुविधा</h2>
          <p>
            <strong>पाणी पुरवठा:</strong> हर घर जल हर घर नल" अन्वये काम सुरु
            आहे.
          </p>
          <p>
            <strong>आरोग्य:</strong> आरोग्य उपकेंद्र
          </p>
          <p>
            <strong>पिण्याचे पाणी:</strong> आर. ओ. ATM सुविधा नाही
          </p>
          <p>
            <strong>हवामान केंद्र:</strong> हवामान विषयक माहिती गावात मोबाईलवर
            उपलब्ध आहे
          </p>
          <p>
            <strong>शिक्षण:</strong>
            <br /> 1. प्राथमिक शाळा : 1 ते 4 जिल्हा परिषद शाळा
          </p>
          <p>
            <strong>महिला व बाल कल्याण:</strong> अंगणवाडी केंद्र - 6 आहेत
          </p>
          <p>
            <strong>दुरसंचार:</strong> दूरध्वनी सुविधा इंटरनेट कनेक्टिव्हिटी
            उपलब्ध
          </p>
          <p>
            <strong>सामाजिक सभामंडप:</strong> गावात सामाजिक सभामंडप ६ असून येथे
            सार्वजनिक कार्यक्रम होतात.
          </p>
          <p>
            <strong>स्मशानभूमि:</strong> स्मशानभुमी शेड उपलब्ध
          </p>
          <p>
            <strong>आपले सरकार सेवा केंद्र:</strong> गावात स्वतंत्र सेतू केंद्र
            दाखले व ऑनलाईन सुविधा एकाच ठिकाणी उपलब्ध करून देणारे
          </p>
          <p>
            <strong>व्यायाम शाळा:</strong> गावात स्वतंत्र व्यायाम शाळा इमारत
            उपलब्ध आहे.
          </p>
          <p>
            <strong>अभ्यासिका:</strong> गावात दीपस्तंभ ही स्वतंत्र अभ्यासिका
            इमारत उपलब्ध आहे.
          </p>
          <p>
            <strong>सार्वजनिक क्रिडांगण:</strong> गावात खेळण्यासाठी मैदान नाही.
          </p>
        </div>

        {/* Geographical Area Table */}
        <div className="section card-section p-4 mb-4 ">
          <h3 className="section-subtitle">भौगोलिक क्षेत्र</h3>
          <div className="table-responsive">
            <table className="info-table enhanced-table">
              <thead>
                <tr>
                  <th>
                    <i className="fas fa-map"></i> गावाचे भौगोलिक क्षेत्र
                  </th>
                  <th>
                    <i className="fas fa-seedling"></i> जिरायत क्षेत्र
                  </th>
                  <th>
                    <i className="fas fa-apple-alt"></i> बागायत क्षेत्र
                  </th>
                  <th>
                    <i className="fas fa-ban"></i> गायराण क्षेत्र
                  </th>
                  <th>
                    <i className="fas fa-home"></i> गावठाण क्षेत्र
                  </th>
                  <th>
                    <i className="fas fa-tree"></i> वन क्षेत्र
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td> 2531.1</td>
                  <td>-------</td>
                  <td>-------</td>
                  <td>-------</td>
                  <td>-------</td>
                  <td>-------</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Population */}
        <div className="section card-section p-4 mb-4 ">
          <h3 className="section-subtitle">लोकसंख्या</h3>
          <div className="table-responsive">
            <table className="info-table population-table">
              <thead>
                <tr>
                  <th>
                    <i className="fas fa-list"></i> तपशील
                  </th>
                  <th>
                    <i className="fas fa-male text-dark"></i> पुरुष
                  </th>
                  <th>
                    <i className="fas fa-female text-pink"></i> स्त्रिया
                  </th>
                  <th>
                    <i className="fas fa-users text-success"></i> एकूण
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>एकुण लोकसंख्या</td>
                  <td>855</td>
                  <td>842</td>
                  <td>1697</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Rural Water Supply */}
      </div>
    </>
  );
}

export default Villageinfo;
