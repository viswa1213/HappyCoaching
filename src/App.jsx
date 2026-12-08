import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Service from "./pages/service.jsx";
import Home from "./pages/home.jsx";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Service" element={<Service />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
