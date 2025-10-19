import "@fontsource/poppins/400.css";
import "@fontsource/poppins/700.css"; // Bold weight
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/700.css";
import Complaint from "./components/ComplaintSec";
import FifteenthFinanceCommission from "./components/FifteenthFinanceCommission";
import Footer from "./components/Footer";
import Homepage from "./components/Homepage";
import ImpNumbers from "./components/ImpNumbers";
import JalJeevanMission from "./components/JalJeevanMission";
import Members from "./components/Members";
import MGNREGA from "./components/MGNREGA";
import Navbar from "./components/Navbar";
import PMAwasLabharthi from "./components/PMAwasLabharthi";
import PMAwasYojana from "./components/PMAwasYojna";
import RamaiAwasLabharthi from "./components/RamaiAwasLabharthi";
import RamaiAwasYojana from "./components/RamaiAwasYojana";
import SCNeoBuddhistScheme from "./components/SCNeoBuddhistScheme";
import Services from "./components/Services";
import ShabriAdivasiYojana from "./components/ShabriAdivasiYojana";
import ShabriAwasLabharthi from "./components/ShabriAwasLabharthi";
import TandaVastiYojana from "./components/TandaVastiYojana";
import TaxCollection from "./components/TaxCollection";
import Villageinfo from "./components/Villageinfo";
import PopupLogo from "./components/PopupLogo";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  return (
    <Router>
      <PopupLogo />
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />}></Route>
        <Route path="/jaljeevan" element={<JalJeevanMission />}></Route>
        <Route path="/complaint" element={<Complaint />}></Route>
        <Route path="/fifteen" element={<FifteenthFinanceCommission />}></Route>
        <Route path="/impnumbers" element={<ImpNumbers />}></Route>
        <Route path="/members" element={<Members />}></Route>
        <Route path="/mgandhi" element={<MGNREGA />}></Route>
        <Route path="/pmlabh" element={<PMAwasLabharthi />}></Route>
        <Route path="/pmyojna" element={<PMAwasYojana />}></Route>
        <Route path="/ramailabh" element={<RamaiAwasLabharthi />}></Route>
        <Route path="/ramaiyojna" element={<RamaiAwasYojana />}></Route>
        <Route path="/scneo" element={<SCNeoBuddhistScheme />}></Route>
        <Route path="/services" element={<Services />}></Route>
        <Route path="/shabrilabh" element={<ShabriAwasLabharthi />}></Route>
        <Route path="/shabriyojna" element={<ShabriAdivasiYojana />}></Route>
        <Route path="/tandavasti" element={<TandaVastiYojana />}></Route>
        <Route path="/taxcollect" element={<TaxCollection />}></Route>
        <Route path="/villageinfo" element={<Villageinfo />}></Route>
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
