import './App.css';
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Translator from "./components/Translator";
import RandomString from "./components/RandomString";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="p-4 bg-gray-800 text-white flex justify-center gap-6">
          <Link className="hover:underline" to="/translator">Translator</Link>
          <Link className="hover:underline" to="/random">Random String</Link>
        </nav>
        <Routes>
          <Route path="/translator" element={<Translator />} />
          <Route path="/random" element={<RandomString />} />
          <Route path="*" element={<Translator />} /> {/* default page */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;


