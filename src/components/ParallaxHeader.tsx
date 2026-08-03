import React, { useEffect, useState } from 'react';

const ParallaxHeader: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className="parallax-header">
      {/* Background layer */}
      <div
        className="parallax-bg"
        style={{
          transform: `translateY(${scrollY * 0.4}px)`,
        }}
      ></div>

      {/* Midground layer - floating elements */}
      <div
        className="parallax-floating-coins"
        style={{
          transform: `translateY(${scrollY * 0.2}px)`,
        }}
      >
        <div className="floating-coin coin1">🪙</div>
        <div className="floating-coin coin2">🪙</div>
        <div className="floating-coin coin3">🪙</div>
        <div className="floating-coin coin4">🪙</div>
        <div className="floating-coin coin5">🪙</div>
      </div>

      {/* Foreground layer - text */}
      <div
        className="parallax-content"
        style={{
          transform: `translateY(${scrollY * -0.1}px)`,
        }}
      >
        <h1 className="parallax-title">Cryptonite</h1>
        <p className="parallax-subtitle">
          פורטל המידע, הדוחות והמלצות ה-AI של עולם הקריפטו
        </p>
      </div>
    </header>
  );
};

export default ParallaxHeader;
