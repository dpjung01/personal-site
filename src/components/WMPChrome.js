import React from 'react';
import { useLocation } from 'react-router-dom';
import './WMPChrome.css';

const progressMap = {
  '/about':    25,
  '/resume':   50,
  '/projects': 75,
  '/vault':    100,
};

function WMPChrome({ children }) {
  const location = useLocation();
  const progress = progressMap[location.pathname] || 0;

  return (
    <div className="wmp-shell">
      <div className="wmp-titlebar">
        <div className="wmp-titlebar-left">
          <div className="wmp-logo" />
          <span className="wmp-title">Windows Media Player</span>
        </div>
        <div className="wmp-titlebar-controls">
          <div className="wmp-btn wmp-btn--min" />
          <div className="wmp-btn wmp-btn--max" />
          <div className="wmp-btn wmp-btn--close" />
        </div>
      </div>
      <div className="wmp-tabs">
        <div className="wmp-nav-arrows">
          <div className="wmp-arrow wmp-arrow--back" />
          <div className="wmp-arrow wmp-arrow--fwd" />
        </div>
        <span className="wmp-tab wmp-tab--active">Now Playing</span>
        <span className="wmp-tab">Library</span>
        <span className="wmp-tab">Rip</span>
        <span className="wmp-tab wmp-tab--arrow">&raquo;</span>
      </div>
      <div className="wmp-viewport">
        {children}
      </div>
      <div className="wmp-toolbar">
        <div className="wmp-progress-bar">
          <div className="wmp-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="wmp-controls">
          <div className="wmp-ctrl wmp-ctrl--stop" />
          <div className="wmp-ctrl-group">
            <div className="wmp-ctrl wmp-ctrl--prev" />
            <div className="wmp-ctrl wmp-ctrl--play" />
            <div className="wmp-ctrl wmp-ctrl--next" />
          </div>
          <div className="wmp-vol-group">
            <div className="wmp-ctrl wmp-ctrl--vol">
              <svg className="wmp-vol-svg" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9v6h4l5 5V4L7 9H3z" />
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                <path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            </div>
            <span className="wmp-vol-arrow">&#9660;</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WMPChrome;