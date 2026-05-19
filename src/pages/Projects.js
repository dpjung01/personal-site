import React from 'react';
import { useNavigate } from 'react-router-dom';

function Projects() {
  const navigate = useNavigate();
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#020917', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '24px' }}>
      <p style={{ fontFamily: 'Share Tech Mono, monospace', color: '#4fc3c3', letterSpacing: '0.2em' }}>SPECIAL FEATURES</p>
      <button onClick={() => navigate('/')} style={{ background: 'none', border: '1px solid #4fc3c3', color: '#4fc3c3', fontFamily: 'Share Tech Mono, monospace', padding: '8px 20px', cursor: 'pointer', letterSpacing: '0.1em' }}>
        back
      </button>
    </div>
  );
}

export default Projects;