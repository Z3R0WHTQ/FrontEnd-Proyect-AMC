import React from "react";
import Navbar from "./components/navbar/Navbar";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Registro from "./pages/registro/Registro";


function App() {
  return (
    <div>
      <Navbar />
        <Router>
          <Routes>
            <Route path="/" element={<h2>Inicio</h2>} />
            <Route path="/registro" element={<Registro />} />
          </Routes>
        </Router>
      <h1>Bienvenido a mi sitio</h1>
    </div>
  );
}
export default App;