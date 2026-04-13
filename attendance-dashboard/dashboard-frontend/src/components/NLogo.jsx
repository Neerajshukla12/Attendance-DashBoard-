import React from 'react';

const CSS = `
@keyframes nLogoSpin {
  from { transform: rotateY(0deg); }
  to   { transform: rotateY(360deg); }
}
@keyframes nLogoShimmer {
  0%        { transform: translateX(-120%) skewX(-20deg); opacity: 0; }
  30%       { opacity: 1; }
  60%, 100% { transform: translateX(220%) skewX(-20deg); opacity: 0; }
}
.n-logo-scene { display: inline-block; flex-shrink: 0; }
.n-logo-box {
  position: relative;
  transform-style: preserve-3d;
  animation: nLogoSpin 4s linear infinite;
}
.n-logo-shimmer-bar {
  position: absolute;
  top: 0; left: 0; width: 35%; height: 100%;
  background: linear-gradient(to right, transparent, rgba(255,255,255,0.55), transparent);
  animation: nLogoShimmer 4s linear infinite;
  pointer-events: none;
  border-radius: inherit;
}
`;

export default function NLogo({ size = 36 }) {
  const W = size;
  const H = size;
  const D = Math.round(size * 0.28);

  const base = { position: 'absolute', top: 0, left: 0 };

  return (
    <>
      <style>{CSS}</style>
      <div
        className="n-logo-scene"
        style={{ width: W, height: H, perspective: W * 5 }}
      >
        <div className="n-logo-box" style={{ width: W, height: H }}>

          {/* Front face — green gradient + N letter + shimmer */}
          <div style={{
            ...base, width: W, height: H,
            background: 'linear-gradient(145deg, #22c55e 0%, #16a34a 60%, #15803d 100%)',
            transform: `translateZ(${D / 2}px)`,
            borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <span style={{
              color: '#fff',
              fontWeight: 900,
              fontSize: Math.round(W * 0.58),
              lineHeight: 1,
              userSelect: 'none',
              textShadow: '0 1px 3px rgba(0,0,0,0.25)',
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
            }}>N</span>
            <div className="n-logo-shimmer-bar" />
          </div>

          {/* Back face */}
          <div style={{
            ...base, width: W, height: H,
            background: '#14532d',
            transform: `rotateY(180deg) translateZ(${D / 2}px)`,
            borderRadius: 6,
          }} />

          {/* Right face — light shading */}
          <div style={{
            ...base,
            width: D, height: H,
            left: (W - D) / 2,
            background: 'linear-gradient(to bottom, #166534 0%, #14532d 100%)',
            transform: `rotateY(90deg) translateZ(${W / 2}px)`,
          }} />

          {/* Left face — slightly lighter shading */}
          <div style={{
            ...base,
            width: D, height: H,
            left: (W - D) / 2,
            background: 'linear-gradient(to bottom, #15803d 0%, #166534 100%)',
            transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
          }} />

          {/* Top face — brightest */}
          <div style={{
            ...base,
            width: W, height: D,
            top: (H - D) / 2,
            background: '#4ade80',
            transform: `rotateX(-90deg) translateZ(${H / 2}px)`,
          }} />

          {/* Bottom face — darkest */}
          <div style={{
            ...base,
            width: W, height: D,
            top: (H - D) / 2,
            background: '#14532d',
            transform: `rotateX(90deg) translateZ(${H / 2}px)`,
          }} />

        </div>
      </div>
    </>
  );
}
