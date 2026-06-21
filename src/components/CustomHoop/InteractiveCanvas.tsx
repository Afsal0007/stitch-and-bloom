import React from 'react';

interface InteractiveCanvasProps {
  size: string;
  fabric: string;
  woodColor: string;
  customText: string;
  textStyle: string;
  textColor: string;
  accents: string[];
}

export const InteractiveCanvas: React.FC<InteractiveCanvasProps> = ({
  size,
  fabric,
  woodColor,
  customText,
  textStyle,
  textColor,
  accents,
}) => {
  // Determine wood frame border color
  const getWoodColors = () => {
    switch (woodColor) {
      case 'Dark Walnut':
        return { frame: '#5C4033', shadow: '#3D2B22', screw: '#C0C0C0' };
      case 'Bamboo Wood':
        return { frame: '#D2B48C', shadow: '#C39B6D', screw: '#B8860B' };
      case 'Natural Beechwood':
      default:
        return { frame: '#E6C2A0', shadow: '#D0A680', screw: '#DAA520' };
    }
  };

  // Determine fabric backing color
  const getFabricColor = () => {
    switch (fabric) {
      case 'Warm Cotton':
        return '#FFFDF9';
      case 'Navy Canvas':
        return '#1C2E4A';
      case 'Black Velvet':
        return '#121212';
      case 'Natural Linen':
      default:
        return '#EBE4D8';
    }
  };

  const wood = getWoodColors();
  const bg = getFabricColor();

  // Select font family for canvas render
  const getFontFamily = () => {
    switch (textStyle) {
      case 'cursive':
        return '"Playfair Display", Georgia, serif';
      case 'serif':
        return 'Georgia, serif';
      case 'monospace':
        return '"Courier New", Courier, monospace';
      case 'sans':
      default:
        return 'Inter, system-ui, sans-serif';
    }
  };

  const getFontStyleClass = () => {
    if (textStyle === 'cursive') return 'italic tracking-wider font-semibold';
    if (textStyle === 'monospace') return 'tracking-widest uppercase';
    return 'tracking-wide font-medium';
  };

  // Size factor scaling (visual only)
  const getScale = () => {
    if (size === '6"') return 0.85;
    if (size === '10"') return 1.0;
    return 0.92; // 8"
  };

  const scale = getScale();

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-accent/35 rounded-3xl border border-[#E2D4C5]/30">
      
      {/* Simulation Wrapper */}
      <div 
        className="relative transition-transform duration-500 ease-out" 
        style={{ transform: `scale(${scale})` }}
      >
        <svg
          width="360"
          height="380"
          viewBox="0 0 360 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl"
        >
          {/* Metallic Tension Screw (Hardware at top) */}
          <g id="hoop-screw">
            <rect x="165" y="10" width="30" height="20" rx="3" fill={wood.screw} stroke="#4A3F35" strokeWidth="1.5" />
            <rect x="177" y="0" width="6" height="15" rx="1" fill="#8E8E8E" />
            <circle cx="180" cy="20" r="4" fill="#6E6E6E" />
          </g>

          {/* Outer Wood Hoop Frame */}
          <circle cx="180" cy="200" r="150" fill="none" stroke={wood.shadow} strokeWidth="16" />
          <circle cx="180" cy="200" r="150" fill="none" stroke={wood.frame} strokeWidth="12" />

          {/* Inner Tension Ring */}
          <circle cx="180" cy="200" r="142" fill="none" stroke={wood.shadow} strokeWidth="2" opacity="0.3" />

          {/* Fabric Canvas Backing */}
          <circle cx="180" cy="200" r="141" fill={bg} />

          {/* Subtle Fabric Grid/Grain Texture Overlay */}
          <pattern id="fabric-grain" width="4" height="4" patternUnits="userSpaceOnUse">
            <line x1="0" y1="2" x2="4" y2="2" stroke="#000000" strokeWidth="0.4" opacity="0.04" />
            <line x1="2" y1="0" x2="2" y2="4" stroke="#000000" strokeWidth="0.4" opacity="0.04" />
          </pattern>
          <circle cx="180" cy="200" r="141" fill="url(#fabric-grain)" />

          {/* Decorative Stitch Patterns (Accents) */}
          
          {/* Floral Wreath Border */}
          {accents.includes('floral-wreath') && (
            <g id="accent-floral-wreath">
              {/* Main vine circles */}
              <circle cx="180" cy="200" r="105" fill="none" stroke="#7D8F69" strokeWidth="1.5" strokeDasharray="3 4" />
              <circle cx="180" cy="200" r="115" fill="none" stroke="#637351" strokeWidth="1.2" strokeDasharray="5 6" />
              
              {/* Hand embroidered leaves & stems */}
              {/* Bottom arrangement */}
              <path d="M 140,295 C 160,310 200,310 220,295" stroke="#7D8F69" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 135,290 C 130,285 125,295 135,290 Z" fill="#637351" />
              <path d="M 225,290 C 230,285 235,295 225,290 Z" fill="#637351" />
              
              {/* Leaves around circular path */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => {
                const rad = (angle * Math.PI) / 180;
                const leafX = 180 + 110 * Math.cos(rad);
                const leafY = 200 + 110 * Math.sin(rad);
                return (
                  <g key={idx} transform={`translate(${leafX}, ${leafY}) rotate(${angle + 45})`}>
                    <path d="M-4,0 C-10,-5 -5,-10 0,0 C-5,10 -10,5 -4,0 Z" fill={idx % 2 === 0 ? '#94A680' : '#637351'} />
                    <circle cx="1" cy="1" r="2.5" fill="#EAD3C7" />
                  </g>
                );
              })}

              {/* Flowers details (french knots and satin stitching) */}
              {/* Big Bottom Rose */}
              <circle cx="180" cy="305" r="9" fill="#D9B8A6" stroke="#B8907A" strokeWidth="1.5" />
              <path d="M 176,301 C 180,298 184,305 180,305" stroke="#9E6E5A" strokeWidth="1" fill="none" />
              <path d="M 184,309 C 180,312 176,305 180,305" stroke="#9E6E5A" strokeWidth="1" fill="none" />
              
              {/* Daisies */}
              <circle cx="100" cy="170" r="4.5" fill="#FAF6EF" />
              <circle cx="100" cy="170" r="1.5" fill="#DAA520" />
              
              <circle cx="260" cy="170" r="4.5" fill="#FAF6EF" />
              <circle cx="260" cy="170" r="1.5" fill="#DAA520" />
            </g>
          )}

          {/* Celestial Stars */}
          {accents.includes('celestial-stars') && (
            <g id="accent-celestial">
              {/* Crescent Moon */}
              <path 
                d="M 180,105 A 25,25 0 0,0 205,130 A 20,20 0 1,1 180,105 Z" 
                fill="#DAA520" 
                className="animate-pulse"
                opacity="0.9"
              />
              
              {/* Little Stars */}
              {[
                {x: 100, y: 120, r: 2}, {x: 260, y: 120, r: 2.5}, 
                {x: 80, y: 220, r: 1.5}, {x: 280, y: 220, r: 2},
                {x: 120, y: 280, r: 1.5}, {x: 240, y: 280, r: 2}
              ].map((star, idx) => (
                <circle key={idx} cx={star.x} cy={star.y} r={star.r} fill="#FFF" opacity="0.8" />
              ))}

              {/* Sparkle 4-point Stars */}
              {[
                {x: 130, y: 110}, {x: 230, y: 110},
                {x: 95, y: 260}, {x: 265, y: 260}
              ].map((sp, idx) => (
                <g key={idx} transform={`translate(${sp.x}, ${sp.y})`}>
                  <path d="M 0,-6 L 0,6 M -6,0 L 6,0" stroke="#FFD700" strokeWidth="1" />
                  <circle cx="0" cy="0" r="1.5" fill="#FFF" />
                </g>
              ))}
            </g>
          )}

          {/* Simple Running Stitch Border */}
          {accents.includes('simple-border') && (
            <circle cx="180" cy="200" r="125" fill="none" stroke={textColor} strokeWidth="1.8" strokeDasharray="4 4" opacity="0.75" />
          )}

          {/* Center Text (Embroidered Lettering Simulator) */}
          <g id="embroidery-text">
            {customText ? (
              <text
                x="180"
                y="208"
                textAnchor="middle"
                fill={textColor}
                style={{ fontFamily: getFontFamily() }}
                className={`${getFontStyleClass()} font-serif text-2xl filter drop-shadow-[0_1.5px_1px_rgba(0,0,0,0.15)]`}
              >
                {customText}
              </text>
            ) : (
              <text
                x="180"
                y="208"
                textAnchor="middle"
                fill={textColor}
                opacity="0.35"
                style={{ fontFamily: getFontFamily() }}
                className={`${getFontStyleClass()} font-serif text-lg`}
              >
                [Your Text Here]
              </text>
            )}
            
            {/* Thread Stitch Texture details on Text */}
            {customText && (
              <text
                x="180"
                y="208"
                textAnchor="middle"
                fill="none"
                stroke={bg}
                strokeWidth="0.8"
                strokeDasharray="2 3.5"
                opacity="0.25"
                style={{ fontFamily: getFontFamily() }}
                className={getFontStyleClass()}
              >
                {customText}
              </text>
            )}
          </g>

        </svg>
      </div>

      {/* Live Specifications badge */}
      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-white border border-[#E2D4C5] rounded-md text-earth">
          Hoop Size: {size}
        </span>
        <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-white border border-[#E2D4C5] rounded-md text-earth">
          Fabric: {fabric}
        </span>
        <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-white border border-[#E2D4C5] rounded-md text-earth">
          Frame: {woodColor}
        </span>
      </div>

    </div>
  );
};
