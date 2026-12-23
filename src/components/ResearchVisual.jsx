import React from 'react';

// Fixed amplitudes keep the prerendered markup identical to the client render.
const WAVE = [8, 14, 30, 52, 38, 66, 90, 58, 34, 46, 72, 48, 22, 36, 18, 10];

const LEAF = 'M80 14C128 46 142 104 80 164C18 104 32 46 80 14Z';

function AudioVisual() {
  return (
    <svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid meet">
      <g className="visual-stroke">
        {WAVE.map((height, index) => (
          <line key={index} x1={20 + index * 8} x2={20 + index * 8} y1={62 - height / 2} y2={62 + height / 2} />
        ))}
      </g>
      {/* Lip frames: the visual stream that accompanies the audio */}
      <g className="visual-frames">
        {[4, 10, 6].map((opening, index) => (
          <g key={index} transform={`translate(${16 + index * 45} 134)`}>
            <rect width="38" height="32" rx="4" />
            <path d={`M8 16Q19 ${16 - opening} 30 16Q19 ${16 + opening} 8 16Z`} />
          </g>
        ))}
      </g>
    </svg>
  );
}

function ImagePatches() {
  return (
    <svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid meet">
      <g transform="translate(0 10)">
        <path className="visual-fill" d={LEAF} />
        <g className="visual-stroke">
          <path d={LEAF} />
          <path d="M80 34V180M80 70L56 52M80 70L104 52M80 102L48 80M80 102L112 80M80 134L58 118M80 134L102 118" />
        </g>
        {/* Patch grid, as a Vision Transformer splits its input */}
        <path className="visual-grid" d="M20 14H140M20 44H140M20 74H140M20 104H140M20 134H140M20 164H140M20 14V164M50 14V164M80 14V164M110 14V164M140 14V164" />
      </g>
    </svg>
  );
}

// Neutral residue chain for publications without a dedicated illustration.
function ResidueChain() {
  return (
    <svg viewBox="0 0 160 200" preserveAspectRatio="xMidYMid meet">
      <g className="visual-stroke">
        <polyline points="50,30 110,65 50,100 110,135 50,170" />
        {[30, 65, 100, 135, 170].map((y, index) => (
          <circle key={y} className="visual-node" cx={index % 2 ? 110 : 50} cy={y} r="11" />
        ))}
      </g>
    </svg>
  );
}

const visuals = {
  'audio-visual': AudioVisual,
  patches: ImagePatches
};

export default function ResearchVisual({ variant, number }) {
  const Visual = visuals[variant] || ResidueChain;

  return (
    <div className="research-visual" aria-hidden="true">
      <span>{number}</span>
      <Visual />
    </div>
  );
}
