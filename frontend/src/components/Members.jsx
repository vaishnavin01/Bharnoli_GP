import React from "react";
import "./Members.css";
import dummy from "../Img/dummy.png";
import anganwadit1 from "../Img/anganwadit1.jpeg";
import anganwadit2 from "../Img/anganwadit2.jpeg";
import anganwadit3 from "../Img/anganwadit3.jpeg";
import anganwadit4 from "../Img/anganwadit4.jpeg";
import arogyasevak from "../Img/arogyasevak.jpeg";
import arogyasevika from "../Img/arogyasevika.jpeg";
import ashasevika1 from "../Img/ashasevika1.jpeg";
import ashasevika2 from "../Img/ashasevika2.jpeg";
import ashasevika3 from "../Img/ashasevika3.jpeg";
import ashasevika4 from "../Img/ashasevika4.jpeg";
import gpadhikari from "../Img/gpadhikari.jpeg";
import gramrojgarsahayyak from "../Img/gramrojgarsahayyak.jpeg";
import krishi from "../Img/krishi.jpeg";
import policepatil1 from "../Img/policepatil.jpeg";
import policepatil2 from "../Img/policepatil2.jpeg";
import policepatil3 from "../Img/policepatil3.jpeg";
import ration1 from "../Img/ration1.jpg";
import ration2 from "../Img/ration2.jpeg";
import sadasya1 from "../Img/sadasya1.jpeg";
import sadasya4 from "../Img/sadasya4.jpeg";
import sadasya5 from "../Img/sadasya5.jpeg";
import sadasya6 from "../Img/sadasya6.jpeg";
import sadasya7 from "../Img/sadasya7.jpeg";
import sanganak from "../Img/sanganak.jpg";
import sarpanch from "../Img/sarpanch.jpeg";
import shipai from "../Img/shipai.jpeg";
import tehsil from "../Img/tahsil.jpeg";
import teacher1 from "../Img/teacher1.jpeg";
import teacher2 from "../Img/teacher2.jpeg";
import teacher3 from "../Img/teacher3.jpeg";
import teacher4 from "../Img/teacher4.jpeg";
import upsarpanch from "../Img/upsarpanch.jpeg";

const villageEmployees = [
  {
    id: 1,
    name: "श्री. परमेश्वर वा.नेवारे",
    position: "ग्रामपंचायत अधिकारी",
    contact: "9765277411",
    photo: gpadhikari,
  },
  {
    id: 2,
    name: "सौ. सुनिता धर्मराज कवडो",
    position: "सरपंच",
    contact: "8805674929",
    photo: sarpanch,
  },
  {
    id: 3,
    name: "श्री. मन्साराम मुरारी ताराम ",
    position: "उपसरपंच",
    contact: " 7218284733",
    photo: upsarpanch,
  },
  {
    id: 4,
    name: "श्री.सुकलाल रैनलाल हारामी  ",
    position: "सदस्य  नंबर 1",
    contact: "8605238233",
    photo: sadasya1,
  },
  {
    id: 5,
    name: "श्री. विश्वनाथ लखा राऊत",
    position: "सदस्य  नंबर 2",
    contact: "8329016623",
    photo: dummy,
  },
  {
    id: 6,
    name: "श्री. विनोद जनिराम हलामी ",
    position: "सदस्य  नंबर 3",
    contact: "---",
    photo: dummy,
  },
  {
    id: 7,
    name: "श्रीमती. लता देवेंद्र देव्हारे ",
    position: " सदस्य  नंबर 4",
    contact: "8788614596",
    photo: sadasya4,
  },
  {
    id: 8,
    name: "श्रीमती. पूर्णा पितांबर शहारे",
    position: "सदस्य  नंबर 5",
    contact: "7620218988",
    photo: sadasya5,
  },
  {
    id: 9,
    name: "श्रीमती.कालिंदा सीताराम होळी ",
    position: "सदस्य  नंबर 6",
    contact: "9209156915",
    photo: sadasya6,
  },
  {
    id: 10,
    name: "श्रीमती. निशा यशवंत झाडे",
    position: "सदस्य  नंबर 7",
    contact: "8010694176",
    photo: sadasya7,
  },
  {
    id: 11,
    name: "श्रीमती. सपना हिवराज कोल्हे",
    position: "सदस्य  नंबर 8",
    contact: "---",
    photo: dummy,
  },
  {
    id: 12,
    name: "श्री. निलकंठ नत्थू जमदाळ ",
    position: "शिपाई",
    contact: "9011878374",
    photo: shipai,
  },

  {
    id: 13,
    name: "श्री. प्रभाकर रतन गावळे ",
    position: "ग्राम रोजगार सहाय्यक",
    contact: "9022531079",
    photo: gramrojgarsahayyak,
  },
  {
    id: 14,
    name: "सौ. करुणा गौतम कऱ्हाडे",
    position: "संगणक परिचालक",
    contact: "8459186912",
    photo: sanganak,
  },
  {
    id: 15,
    name: "श्री. नावेद ए. शेख",
    position: "ग्राम म्हसूल अधिकारी (तलाठी)",
    contact: "9834591598",
    photo: tehsil,
  },
  {
    id: 16,
    name: "कु. वर्षा मेश्राम",
    position: "कृषी सहायक",
    contact: "9309545634",
    photo: krishi,
  },

  {
    id: 17,
    name: "श्री.अरुण पंढरी घरकर",
    position: "आरोग्य सेवक",
    contact: "8308681353",
    photo: arogyasevak,
  },
  {
    id: 18,
    name: "कु. सविता बंडू पवार",
    position: "आरोग्य सेविका",
    contact: "9834735315",
    photo: arogyasevika,
  },
  {
    id: 19,
    name: "श्रीमती. मंजुषा रामलाल मुंगणकर",
    position: "आशा सेविका No.1",
    contact: "9011676638",
    photo: ashasevika1,
  },
  {
    id: 20,
    name: "सौ.रंजना रविंद्र कोल्हे ",
    position: "आशा सेविका No. 2",
    contact: "9322365884",
    photo: ashasevika2,
  },
  {
    id: 21,
    name: "सौ. सरिता मारोती पोरेटी ",
    position: "आशा सेविका No.3",
    contact: "9529581595",
    photo: ashasevika3,
  },
  {
    id: 22,
    name: "सौ. कौशल्या हिरासिंग मडावी",
    position: "आशा सेविका No.4",
    contact: "9067825118",
    photo: ashasevika4,
  },
  {
    id: 23,
    name: "श्रीमती . वेणूबाई उदाराम मन्से ",
    position: "रेशनदुकानदार  No. 1",
    contact: "9075085582",
    photo: ration1,
  },
  {
    id: 24,
    name: "श्रीमती. मिनाबाई मनिराम गावळ",
    position: "रेशनदुकानदार  No. 2",
    contact: "9765596703",
    photo: ration2,
  },
  {
    id: 25,
    name: "श्रीमती. सिंधू पुनाराम काटेंगे",
    position: "रेशनदुकानदार  No. 3",
    contact: "9765190713",
    photo: dummy,
  },
  {
    id: 26,
    name: "श्री.साईनाथ सुकलाल कोल्हे",
    position: "पोलीस पाटील No.1",
    contact: "9923044791",
    photo: policepatil1,
  },
  {
    id: 27,
    name: "सौ.सुषमा एकनाथ मडावी",
    position: "पोलीस पाटील  No.2",
    contact: "9307693194",
    photo: policepatil2,
  },
  {
    id: 28,
    name: "श्री.राहुल शंकर गावळे",
    position: "पोलीस पाटील No.3",
    contact: "9370857494",
    photo: policepatil3,
  },
  {
    id: 29,
    name: "सौ.मंदा जयदेव शहारे ",
    position: "अंगणवाडी सेविका क्र.1",
    contact: "7499129706",
    photo: anganwadit1,
  },
  {
    id: 30,
    name: "अंजना उमेश तुलावी",
    position: "अंगणवाडी सेविका क्र.2",
    contact: "7499124429",
    photo: anganwadit2,
  },
  {
    id: 31,
    name: "श्रीमती. ललिता संतोष कळयामी",
    position: "अंगणवाडी सेविका क्र.3",
    contact: "9370344102",
    photo: anganwadit3,
  },
  {
    id: 32,
    name: "सौ. सुनिता विजय नरेटी",
    position: "अंगणवाडी सेविका क्र.4",
    contact: "7499124584",
    photo: anganwadit4,
  },
  {
    id: 33,
    name: "सौ. चंदाराणी रेवनाथ गायकवाड ",
    position: "अंगणवाडी सेविका क्र.5",
    contact: "---",
    photo: anganwadit4,
  },

  {
    id: 34,
    name: "रूपेश सोनकुसरे",
    position: "शिक्षक",
    contact: "7057861669",
    photo: teacher1,
  },
  {
    id: 35,
    name: "मनोज तारेम",
    position: "शिक्षक",
    contact: "9049139692",
    photo: teacher2,
  },
  {
    id: 36,
    name: "चंदू बी. भुके",
    position: "शिक्षक",
    contact: "9075901622",
    photo: teacher3,
  },
  {
    id: 37,
    name: "सुनील रामदास शहारे",
    position: "शिक्षक",
    contact: "8459356673",
    photo: teacher4,
  },
];

const MemberCard = ({ member }) => (
  <div className="col">
    <div className="card shadow-sm h-100 border-0 rounded-4 hover-card p-3 text-center">
      <div className="avatar mb-3">
        {member.photo ? (
          <img src={member.photo} alt={member.name} className="img-fluid" />
        ) : (
          <i className="fas fa-user-circle text-primary"></i>
        )}
      </div>
      <h5 className="card-title fw-bold fs-5">{member.name}</h5>
      <p className="card-text mb-2 text-secondary">{member.position}</p>
      <p className="card-text text-primary fw-semibold">
        <i className="fas fa-phone me-2"></i>
        {member.contact}
      </p>
    </div>
  </div>
);

function Members() {
  return (
    <>
      {/* Notification */}
      <div
        className="alert alert-warning d-flex align-items-center justify-content-center mb-5"
        role="alert"
      >
        <i className="fas fa-exclamation-circle me-2 fs-4"></i>
        <div>
          <strong>महत्वाची सूचना:</strong> नवीन जन्म नोंदणी प्रक्रिया ऑनलाईन
          सुरू झाली आहे.
        </div>
      </div>

      <div className="container mt-5">
        {/* Village Employees */}
        <h2 className="text-center mb-4 fw-bold text-primary">
          ग्रामस्तरिय कर्मचारी
        </h2>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 mb-5">
          {villageEmployees.map((emp) => (
            <MemberCard key={emp.id} member={emp} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Members;
