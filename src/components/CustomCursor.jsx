import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [ripples, setRipples] = useState([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let isMoving = false;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      if (!isVisible) setIsVisible(true);

      // Dot moves instantly
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    // Smooth follow loop for ring
    let animationFrameId;
    const updateRingPosition = () => {
      // Linear interpolation (lerp) for smooth trailing
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      animationFrameId = requestAnimationFrame(updateRingPosition);
    };

    updateRingPosition();

    // Click effect (Ripple)
    const onMouseDown = (e) => {
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY
      };
      setRipples((prev) => [...prev, newRipple]);

      // Remove ripple after animation ends
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 800);
    };

    // Hover detection for interactive items
    const addHoverEvents = () => {
      const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, select, .interactive-card');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovered(true));
        el.addEventListener('mouseleave', () => setIsHovered(false));
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('mousedown', onMouseDown);

    // Initial setup and periodic refresh (in case new elements render)
    addHoverEvents();
    const interval = setInterval(addHoverEvents, 1000);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mousedown', onMouseDown);
      cancelAnimationFrame(animationFrameId);
      clearInterval(interval);
    };
  }, [isVisible]);

  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    return null; // Disable custom cursor on mobile
  }

  return (
    <>
      {/* 1. Custom Cursor Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-secondary pointer-events-none z-[9999] transition-transform duration-75 mix-blend-screen ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />

      {/* 2. Custom Cursor Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-10 h-10 -ml-5 -mt-5 rounded-full border border-primary pointer-events-none z-[9998] transition-all duration-150 ease-out ${
          isVisible ? 'opacity-80' : 'opacity-0'
        } ${isHovered ? 'w-16 h-16 -ml-8 -mt-8 bg-primary/10 border-secondary scale-110 shadow-[0_0_20px_rgba(34,211,238,0.5)]' : ''}`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />

      {/* 3. Click ripples */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="fixed w-8 h-8 -ml-4 -mt-4 border border-secondary rounded-full pointer-events-none z-[9997] animate-ping opacity-70"
          style={{
            left: ripple.x,
            top: ripple.y,
            animationDuration: '800ms'
          }}
        />
      ))}
    </>
  );
};

export default CustomCursor;
