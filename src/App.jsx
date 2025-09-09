
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./views/Home";
import MoneyCal from "./views/MoneyCal";
import Square from "./views/Square";
import CarCal from "./views/CarCal";
import BmrCal from "./views/BmrCal";
import Notfound from "./views/Notfound";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/Moneycal" element={<MoneyCal />}></Route>
          <Route path="/Square" element={<Square />}></Route>
          <Route path="/CarCal" element={<CarCal />}></Route>
          <Route path="/BmrCal" element={<BmrCal />}></Route>
          <Route path="/*" element={<Notfound />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
