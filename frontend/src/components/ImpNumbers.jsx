import React, { useEffect } from "react";
import "../index.css";
import "./ImpNumbers.css";

// Data from “Gondia District All Important Contact No.” (IndiaCustomerCare) :contentReference[oaicite:1]{index=1}

// ⚙️ Toll Free Helplines / General
// ⚙️ Toll Free Helplines / General
const tollFree = [
  { name: "पोलीस हेल्पलाइन", number: "100" },
  { name: "अग्निशामक हेल्पलाइन", number: "101" },
  { name: "रुग्णवाहिका", number: "108" },
  { name: "बाल हेल्पलाइन", number: "1098" },
  { name: "महिला हेल्पलाइन", number: "1091" },
];

const colleges = [
  {
    sr: 1,
    name: "शासकीय पॉलिटेक्निक कॉलेज गोंदिया",
    contact: "07182-235140",
    address: "फुलचूर पेठ, गोरेगाव रोड, गोंदिया. 441601",
  },
  {
    sr: 2,
    name: "शासकीय वैद्यकीय महाविद्यालय गोंदिया",
    contact: "07182-238098",
    address: "इंदिरा गांधी स्टेडियमजवळ, नेहरू चौक, गोंदिया",
  },
];

const municipalities = [
  {
    sr: 3,
    name: "नगर परिषद, गोंदिया",
    contact: "07182-237060",
    address: "गांधी चौक, गोंदिया - 441601",
  },
  {
    sr: 4,
    name: "नगर परिषद, तिरोदा",
    contact: "07198-254060",
    address: "शहीद मिश्रा वॉर्ड, न्यायालयाच्या समोर, तिरोदा - 441911",
  },
];

const hospitals = [
  {
    sr: 5,
    name: "बीजीडब्ल्यू महिला जिल्हा रुग्णालय",
    contact: "07182-237033",
    address: "नेहरू चौक, गोंदिया - 441601",
  },
  {
    sr: 6,
    name: "कुवर तिलक सिंग (KTS) जिल्हा रुग्णालय",
    contact: "07182-234130",
    address: "नेहरू चौक, गोंदिया - 441601",
  },
  { sr: 7, name: "अमगाव", contact: "07189-225157", address: "अमगाव" },
  {
    sr: 8,
    name: "अर्जुनी मौरगाव",
    contact: "07196-220166",
    address: "अर्जुनी मौरगाव",
  },
  { sr: 9, name: "चिचगड", contact: "07199-224125", address: "चिचगड" },
  { sr: 10, name: "चिचगड", contact: "07199-225222", address: "देवरी" },
  { sr: 11, name: "गोरेगाव", contact: "07187-232334", address: "गोरेगाव" },
  {
    sr: 12,
    name: "नावेगाव/बांध",
    contact: "07196-228007",
    address: "नावेगाव/बांध",
  },
  { sr: 13, name: "राजेगाव", contact: "07182-270449", address: "राजेगाव" },
  {
    sr: 14,
    name: "सडक अर्जुनी",
    contact: "07199-233239",
    address: "सडक अर्जुनी",
  },
  { sr: 15, name: "सालेकसा", contact: "07180-244181", address: "सालेकसा" },
  { sr: 16, name: "सौंडाड", contact: "0799-232199", address: "सौंडाड" },
  {
    sr: 17,
    name: "उप-विभागीय रुग्णालय, तिरोदा",
    contact: "07198-254118",
    address: "तिरोदा",
  },
];

const electricity = [
  {
    sr: 18,
    name: "सर्कल ऑफिस गोंदिया",
    contact: "07182-253240",
    address: "ओल्ड पॉवर हाऊस, राम नगर, गोंदिया",
  },
  {
    sr: 19,
    name: "विभाग, देवरी",
    contact: "07199-225352",
    address: "BDCC बँकजवळ, राष्ट्रीय महामार्ग, देवरी",
  },
  {
    sr: 20,
    name: "विभाग, गोंदिया",
    contact: "07182-253336",
    address: "ओल्ड पॉवर हाऊस, राम नगर, गोंदिया",
  },
  {
    sr: 21,
    name: "उप-विभाग, अमगाव",
    contact: "07189-225273",
    address: "अग्रवाल कॉम्प्लेक्स, सीमा टॉकीजजवळ, मुख्य रोड, अमगाव",
  },
  {
    sr: 22,
    name: "उप-विभाग, देवरी",
    contact: "07199-225252",
    address: "जैन मंदिरजवळ, राष्ट्रीय महामार्ग, देवरी",
  },
  {
    sr: 23,
    name: "उप-विभाग, गोंदिया ग्रामीण",
    contact: "07182-251289",
    address: "सूर्यातोला पॉवर हाऊस, गोंदिया",
  },
  {
    sr: 24,
    name: "उप-विभाग, गोंदिया शहरी",
    contact: "07182-233473",
    address: "सूर्यातोला पॉवर हाऊस, गोंदिया",
  },
  {
    sr: 25,
    name: "उप-विभाग, गोरेगाव",
    contact: "07187-232341",
    address: "टेडा रोड, गोरेगाव",
  },
  {
    sr: 26,
    name: "उप-विभाग, सडक अर्जुनी",
    contact: "07199-233028",
    address: "GDCC बँकजवळ, कोहामारा, सडक अर्जुनी",
  },
  {
    sr: 27,
    name: "उप-विभाग, सालेकसा",
    contact: "07180-225490",
    address: "सालेकसा बस स्टॉपजवळ, पंचायत समिती इमारतीसमोर, सालेकसा",
  },
  {
    sr: 28,
    name: "उप-विभाग, तिरोदा",
    contact: "07198-254068",
    address: "ओल्ड पॉवर हाऊस, तहसील ऑफिसजवळ, तिरोदा",
  },
  {
    sr: 29,
    name: "झोनल ऑफिस गोंदिया",
    contact: "07182-253101",
    address: "ओल्ड पॉवर हाऊस, राम नगर, गोंदिया",
  },
  {
    sr: 30,
    name: "उप-विभाग, अर्जुनी मौरगाव",
    contact: "07196-220339",
    address: "शशिकांत चौरसिया, SBI बँकजवळ, सांगाडी रोड, अर्जुनी मौरगाव",
  },
];

const postal = [
  { sr: 31, name: "अमगाव", contact: "07189-225221", address: "अमगाव-441902" },
  {
    sr: 32,
    name: "अर्जुनी मौरगाव",
    contact: "07196-220121",
    address: "अर्जुनी मौरगाव-441701",
  },
  {
    sr: 33,
    name: "देवरी (गोंदिया)",
    contact: "07199-225121",
    address: "देवरी-441901",
  },
  {
    sr: 34,
    name: "गोंदिया बाजार",
    contact: "07182-222102",
    address: "गोंदिया बाजार-441601",
  },
  {
    sr: 35,
    name: "गोंदिया शहर",
    contact: "07182-252215",
    address: "गोंदिया शहर-441614",
  },
  {
    sr: 36,
    name: "गोंदिया मुख्यालय",
    contact: "07182-223080",
    address: "गोंदिया-441601",
  },
  {
    sr: 37,
    name: "नावेगाव बांध",
    contact: "07196-228021",
    address: "नावेगाव बांध-441702",
  },
  {
    sr: 38,
    name: "सडक अर्जुनी",
    contact: "07199-233221",
    address: "सडक अर्जुनी-441807",
  },
  {
    sr: 39,
    name: "सालेकसा",
    contact: "07189-244122",
    address: "सालेकसा-441916",
  },
  {
    sr: 40,
    name: "सौंडाड",
    contact: "07199-232121",
    address: "सौंडाड-441806",
  },
  { sr: 41, name: "तिरोरा", contact: "07198-254023", address: "तिरोरा-441911" },
];

const banks = [
  {
    sr: 42,
    name: "बँक ऑफ बडोदा",
    contact: "07182-252720",
    address: "रेलटॉली, गोंदिया",
  },
  {
    sr: 43,
    name: "बँक ऑफ इंडिया",
    contact: "07182-251305",
    address: "कौशल्या निकेतन, वल्लभभाई वॉर्ड, रेल टॉली, गोंदिया",
  },
  {
    sr: 44,
    name: "कॅनरा बँक",
    contact: "07182-233772",
    address: "पांडे राइस मिल हाऊस, जुना बस स्टँड रोड, गोंदिया",
  },
  {
    sr: 45,
    name: "डीना बँक",
    contact: "07182-222006",
    address: "अंसारी वॉर्ड, खोजा मशिद SS गर्ल्स कॉलेज रोड, गोंदिया",
  },
  {
    sr: 46,
    name: "इंडियन ओव्हरसीज बँक",
    contact: "07182-231251",
    address: "गुरुनानक वॉर्ड, गोंदिया",
  },
  {
    sr: 47,
    name: "पंजाब नॅशनल बँक",
    contact: "07182-222066",
    address: "प्रभात टॉकीजजवळ, गोंदिया",
  },
  {
    sr: 48,
    name: "पंजाब नॅशनल बँक (MIET)",
    contact: "07182-252041",
    address: "MIET कॉलेज, गोंदिया",
  },
  {
    sr: 49,
    name: "स्टेट बँक ऑफ इंडिया",
    contact: "07182-231524",
    address: "आग्रसेन भवन रोड, गोंदिया",
  },
  {
    sr: 50,
    name: "स्टेट बँक ऑफ इंडिया (रेलटॉली)",
    contact: "07182-223093",
    address: "रेलटॉली, गोंदिया",
  },
  {
    sr: 51,
    name: "यूको बँक",
    contact: "07182-2252871",
    address: "गांधी मार्केट, रेल टॉली रोड, गोंदिया",
  },
  {
    sr: 52,
    name: "युनियन बँक ऑफ इंडिया",
    contact: "07182-251857",
    address:
      "सौ. सुभदेवी बोपचे भवन, तिलक वॉर्ड, पूनाटोली, बालाघाट रोड, गोंदिया",
  },
];

export const medicalContacts = [
  {
    sr: 1,
    taluka: "गोंदिया",
    hospital: "KTS रुग्णालय, गोंदिया",
    incharge: "डा. बी. डी. जैसवाल",
    contact: "9423470974",
  },
  {
    sr: 2,
    taluka: "गोंदिया",
    hospital: "MS आयुर्वेदिक कॉलेज, गोंदिया",
    incharge: "डा. अविनाश येर्ने",
    contact: "9766950662",
  },
  {
    sr: 3,
    taluka: "तिरोरा",
    hospital: "उप जिल्हा रुग्णालय, तिरोरा",
    incharge: "डा. एच. मेश्राम",
    contact: "9975736319",
  },
  {
    sr: 4,
    taluka: "गोंदिया",
    hospital: "शासकीय वैद्यकीय महाविद्यालय, गोंदिया",
    incharge: "डा. अशिष लोटे",
    contact: "9730753151",
  },
  {
    sr: 5,
    taluka: "गोंदिया",
    hospital: "सेंट्रल हॉस्पिटल, गोंदिया",
    incharge: "डा. एल. एल. बजाज, धिरज बी. वासेकर",
    contact: "9823252700",
  },
  {
    sr: 6,
    taluka: "गोंदिया",
    hospital: "सहयोग रुग्णालय",
    incharge: "-",
    contact: "8888001426",
  },
  {
    sr: 7,
    taluka: "गोंदिया",
    hospital: "बहेकर मल्टीस्पेशॅलिटी आणि रिसर्च सेंटर",
    incharge: "डा. दीपक बहेकर, नेहा साटदेवे",
    contact: "9370711255, 8007762849",
  },
  {
    sr: 8,
    taluka: "गोंदिया",
    hospital: "श्री राधा कृष्ण हॉस्पिटल",
    incharge: "डा. पी. गिरी, आनंद कटरे",
    contact: "9403130084, 9689237010",
  },
  {
    sr: 9,
    taluka: "गोंदिया",
    hospital: "KMJ रुग्णालय",
    incharge: "डा. अमित जैसवाल",
    contact: "9922876476",
  },
  {
    sr: 10,
    taluka: "गोंदिया",
    hospital: "गायत्री हॉस्पिटल",
    incharge: "डा. संजय येडे",
    contact: "9822459270",
  },
  {
    sr: 11,
    taluka: "गोंदिया",
    hospital: "आयुष क्रिटिकल केअर हॉस्पिटल",
    incharge: "डा. जितेंद्र गुप्ता",
    contact: "07182-252200",
  },
  {
    sr: 12,
    taluka: "तिरोरा",
    hospital: "धुर्वे हॉस्पिटल",
    incharge: "डा. अमोल धुर्वे",
    contact: "9970878423",
  },
  {
    sr: 13,
    taluka: "तिरोरा",
    hospital: "दुबे हॉस्पिटल",
    incharge: "डा. निकेश दुबे",
    contact: "9730761874",
  },
  {
    sr: 14,
    taluka: "तिरोरा",
    hospital: "दया हॉस्पिटल",
    incharge: "डा. संदीप मेश्राम",
    contact: "9529478936",
  },
  {
    sr: 15,
    taluka: "गोंदिया",
    hospital: "हीलिंग हँड हॉस्पिटल",
    incharge: "डा. व्ही. मोहाबे",
    contact: "8275298630",
  },
  {
    sr: 16,
    taluka: "गोंदिया",
    hospital: "अनन्या हॉस्पिटल",
    incharge: "डा. प्रशांत मेश्राम",
    contact: "7517696862",
  },
  {
    sr: 17,
    taluka: "गोंदिया",
    hospital: "गोंदिया सिटी हॉस्पिटल",
    incharge: "डा. संजय अग्रवाल",
    contact: "9923433828",
  },
  {
    sr: 18,
    taluka: "गोंदिया",
    hospital: "राणी अवंती हॉस्पिटल",
    incharge: "डा. श्वेता महुले",
    contact: "9830706766, 9404212683",
  },
  {
    sr: 19,
    taluka: "अमगाव",
    hospital: "सिद्धिविनायक हॉस्पिटल, अमगाव",
    incharge: "डा. पियुष पांडे",
    contact: "9356680335",
  },
  {
    sr: 20,
    taluka: "गोंदिया",
    hospital: "एपिओन हॉस्पिटल, गोंदिया",
    incharge: "डा. अभिषेक भालोटिया",
    contact: "9960746354",
  },
];

const oddopGrievanceContacts = [
  {
    srNo: 1,
    name: "श्री. प्रजित नायर (I.A.S.)",
    designation: "जिल्हा कलेक्टर व मजिस्ट्रेट",
    contact: "07182-236149",
  },
  {
    srNo: 2,
    name: "श्री. सारंग पाटले",
    designation: "जनरल मॅनेजर, DIC",
    contact: "9970423843",
  },
  {
    srNo: 3,
    name: "श्री. हिंदुराव चव्हाण",
    designation: "DSAO",
    contact: "07182-230373",
  },
  {
    srNo: 4,
    name: "श्री. अजीत आदसुले",
    designation: "प्रोजेक्ट डायरेक्टर (ATMA)",
    contact: "9637252719",
  },
  {
    srNo: 5,
    name: "श्री. पंकज गजभिये",
    designation: "DIO, गोंदिया",
    contact: "07182-234404",
  },
  {
    srNo: 6,
    name: "श्री. रमन पाटील",
    designation: "मॅनेजर, DIC",
    contact: "9881867787",
  },
  {
    srNo: 7,
    name: "सुश्री. मीनाक्षी बागडे",
    designation: "EY कन्सल्टंट",
    contact: "7972692098",
  },
];

const ImpNumbers = () => {
  return (
    <>
      <div
        className="alert alert-warning d-flex align-items-center justify-content-center"
        role="alert"
      >
        <i className="fas fa-exclamation-circle me-2  fs-4"></i>
        <div>
          <strong>महत्वाची सूचना:</strong> नवीन जन्म नोंदणी प्रक्रिया ऑनलाईन
          सुरू झाली आहे.
        </div>
      </div>
      <div className="container my-5">
        <h2 className="section-subtitle mb-3" data-aos="fade-right">
          महत्वाचे संपर्क — गोंदिया जिल्हा
        </h2>

        {/* Colleges */}
        <section className="mb-5">
          <h4>Colleges</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {colleges.map((c) => (
                  <tr key={c.sr}>
                    <td>{c.sr}</td>
                    <td>{c.name}</td>
                    <td>{c.contact}</td>
                    <td>{c.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Municipalities */}
        <section className="mb-5">
          <h4 data-aos="fade-right">Municipalities</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {municipalities.map((m) => (
                  <tr key={m.sr}>
                    <td>{m.sr}</td>
                    <td>{m.name}</td>
                    <td>{m.contact}</td>
                    <td>{m.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Hospitals */}
        <section className="mb-5">
          <h4 data-aos="fade-right">Hospitals</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {hospitals.map((h) => (
                  <tr key={h.sr}>
                    <td>{h.sr}</td>
                    <td>{h.name}</td>
                    <td>{h.contact}</td>
                    <td>{h.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Electricity */}
        <section className="mb-5">
          <h4 data-aos="fade-right">Electricity Offices</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {electricity.map((e) => (
                  <tr key={e.sr}>
                    <td>{e.sr}</td>
                    <td>{e.name}</td>
                    <td>{e.contact}</td>
                    <td>{e.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Postal */}
        <section className="mb-5">
          <h4 data-aos="fade-right">Postal Offices</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {postal.map((p) => (
                  <tr key={p.sr}>
                    <td>{p.sr}</td>
                    <td>{p.name}</td>
                    <td>{p.contact}</td>
                    <td>{p.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Banks */}
        <section className="mb-5">
          <h4 data-aos="fade-right">Banks</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Address</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {banks.map((b) => (
                  <tr key={b.sr}>
                    <td>{b.sr}</td>
                    <td>{b.name}</td>
                    <td>{b.contact}</td>
                    <td>{b.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Medical Contacts */}
        <section className="mb-5">
          <h4 data-aos="fade-right">Medical Contacts</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" data-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Taluka</th>
                  <th>Hospital</th>
                  <th>Incharge</th>
                  <th>Contact</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {medicalContacts.map((m) => (
                  <tr key={m.sr}>
                    <td>{m.sr}</td>
                    <td>{m.taluka}</td>
                    <td>{m.hospital}</td>
                    <td>{m.incharge}</td>
                    <td>{m.contact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ODOP Grievance Contacts */}
        <section className="mb-5">
          <h4 data-aos="fade-right">ODOP Grievance Contacts</h4>
          <div className="table-responsive">
            <table className="table table-bordered text-center">
              <thead className="table-light" daat-aos="fade-down">
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Designation</th>
                  <th>Contact</th>
                </tr>
              </thead>
              <tbody data-aos="fade-up">
                {oddopGrievanceContacts.map((o) => (
                  <tr key={o.srNo}>
                    <td>{o.srNo}</td>
                    <td>{o.name}</td>
                    <td>{o.designation}</td>
                    <td>{o.contact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
};

export default ImpNumbers;
