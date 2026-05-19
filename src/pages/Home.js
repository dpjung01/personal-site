import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import backdropSrc from '../imgs/butterflies.gif';

const menuItems = [
  {
    path: '/about',
    dvdLabel: 'Play Movie',
    realLabel: 'about me',
  },
  {
    path: '/resume',
    dvdLabel: 'Scene Selection',
    realLabel: 'resume',
  },
  {
    path: '/projects',
    dvdLabel: 'Special Features',
    realLabel: 'projects',
  },
  {
    path: '/vault',
    dvdLabel: 'Director Commentary',
    realLabel: 'top tens',
  },
];

const FIREFLY_COLORS = [
  'rgba(240, 224, 138, 0.9)',
  'rgba(200, 240, 180, 0.9)',
  'rgba(180, 220, 255, 0.9)',
  'rgba(255, 220, 160, 0.9)',
  'rgba(220, 200, 255, 0.9)',
];

function Fireflies() {
  const flies = Array.from({ length: 22 }, (_, i) => {
    const size = Math.random() * 4 + 2;
    const color = FIREFLY_COLORS[Math.floor(Math.random() * FIREFLY_COLORS.length)];
    const glowSm = `${size * 2}px`;
    const glowLg = `${size * 5}px`;
    return {
      id: i,
      size,
      color,
      glowSm,
      glowLg,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      floatDur: `${12 + Math.random() * 16}s`,
      pulseDur: `${2 + Math.random() * 3}s`,
      delay: `${Math.random() * 8}s`,
      dx1: `${(Math.random() - 0.5) * 120}px`,
      dy1: `${(Math.random() - 0.5) * 80}px`,
      dx2: `${(Math.random() - 0.5) * 100}px`,
      dy2: `${(Math.random() - 0.5) * 120}px`,
      dx3: `${(Math.random() - 0.5) * 80}px`,
      dy3: `${(Math.random() - 0.5) * 60}px`,
      minOp: (0.15 + Math.random() * 0.2).toFixed(2),
      maxOp: (0.5 + Math.random() * 0.4).toFixed(2),
    };
  });

  return (
    <>
      {flies.map((f) => (
        <div
          key={f.id}
          className="firefly"
          style={{
            width: `${f.size}px`,
            height: `${f.size}px`,
            left: f.left,
            top: f.top,
            '--glow-color': f.color,
            '--glow-sm': f.glowSm,
            '--glow-lg': f.glowLg,
            '--dx1': f.dx1,
            '--dy1': f.dy1,
            '--dx2': f.dx2,
            '--dy2': f.dy2,
            '--dx3': f.dx3,
            '--dy3': f.dy3,
            '--min-op': f.minOp,
            '--max-op': f.maxOp,
            animationDuration: `${f.floatDur}, ${f.pulseDur}`,
            animationDelay: `${f.delay}, ${f.delay}`,
          }}
        />
      ))}
    </>
  );
}

function Home() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="home">
      <div className="backdrop" style={{ backgroundImage: `url(${backdropSrc})` }} />
      <Fireflies />

      <div className={`menu-overlay ${mounted ? 'menu-overlay--visible' : ''}`}>
        <div className="menu-scanline" />

        <div className="title-block">
          <div className="title-pre">DVD menu</div>
          <h1 className="title-name">Danielle Jung</h1>
          <div className="title-underline" />
        </div>

        <nav className="menu-nav">
          {menuItems.map((item, i) => {
            const isActive = activeIndex === i;
            return (
              <div
                key={item.path}
                className={`menu-item ${isActive ? 'menu-item--active' : ''}`}
                style={{ animationDelay: `${0.3 + i * 0.12}s` }}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() => navigate(item.path)}
                data-hoverable="true"
              >
                <div className="menu-item-text">
                  <span className="menu-item-dvd">{item.dvdLabel.toUpperCase()}</span>
                  <span className="menu-item-sep">/</span>
                  <span className="menu-item-real">{item.realLabel}</span>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="menu-footer">
          <span className="footer-mono">DJ-01 / PERSONAL ARCHIVE / {new Date().getFullYear()}</span>
        </div>
      </div>
    </div>
  );
}

export default Home;