import React, { useEffect, useRef, useState } from 'react';
import './CustomCursor.css';

const TRAIL_COUNT = 8;

function CustomCursor() {
  const cursorRef = useRef(null);
  const trailRefs = useRef([]);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const trails = trailRefs.current;

    let mouseX = 0;
    let mouseY = 0;
    let animId;

    const positions = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 }));

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    const animateTrails = () => {
      positions[0].x += (mouseX - positions[0].x) * 0.3;
      positions[0].y += (mouseY - positions[0].y) * 0.3;

      for (let i = 1; i < TRAIL_COUNT; i++) {
        positions[i].x += (positions[i - 1].x - positions[i].x) * 0.35;
        positions[i].y += (positions[i - 1].y - positions[i].y) * 0.35;
      }

      trails.forEach((el, i) => {
        if (!el) return;
        const scale = 1 - i * (0.9 / TRAIL_COUNT);
        const size = Math.max(2, 6 * scale);
        const opacity = Math.max(0, 0.9 - i * (0.9 / TRAIL_COUNT));
        el.style.transform = `translate(${positions[i].x}px, ${positions[i].y}px)`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.marginLeft = `${-size / 2}px`;
        el.style.marginTop = `${-size / 2}px`;
        el.style.opacity = opacity;
      });

      animId = requestAnimationFrame(animateTrails);
    };

    const onEnter = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('[data-hoverable]')
      ) {
        setHovering(true);
      }
    };

    const onLeave = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('[data-hoverable]')
      ) {
        setHovering(false);
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);
    animId = requestAnimationFrame(animateTrails);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className={`cursor-dot ${hovering ? 'cursor-dot--hover' : ''}`}
      >
        <svg
          className="cursor-triangle"
          viewBox="0 0 16 20"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="crispEdges"
        >
          <polygon
            points="0,0 0,16 4,12 7,18 9,17 6,11 11,11"
            fill="#f0e08a"
            stroke="#c4a83a"
            strokeWidth="0.8"
          />
        </svg>
      </div>

      {Array.from({ length: TRAIL_COUNT }, (_, i) => (
        <div
          key={i}
          className="cursor-trail"
          ref={(el) => { trailRefs.current[i] = el; }}
        />
      ))}
    </>
  );
}

export default CustomCursor;