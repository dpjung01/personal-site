import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Resume from './pages/Resume';
import Projects from './pages/Projects';
import Vault from './pages/Vault';
import CustomCursor from './components/CustomCursor';
import WMPChrome from './components/WMPChrome.js';

function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <WMPChrome>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/vault" element={<Vault />} />
        </Routes>
      </WMPChrome>
    </BrowserRouter>
  );
}

export default App;