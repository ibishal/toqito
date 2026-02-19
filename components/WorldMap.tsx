import React from 'react';

interface WorldMapProps {
  className?: string;
}

export const WorldMap: React.FC<WorldMapProps> = ({ className }) => {
  // A simplified manual set of dots representing continents for a stylized "quantum" look
  const dots = [
    // North America
    {x: 15, y: 15}, {x: 18, y: 14}, {x: 20, y: 15}, {x: 25, y: 12}, {x: 28, y: 14}, {x: 12, y: 18}, {x: 16, y: 18}, {x: 20, y: 18}, {x: 24, y: 17}, {x: 28, y: 18},
    {x: 14, y: 22}, {x: 18, y: 22}, {x: 22, y: 22}, {x: 26, y: 21}, {x: 16, y: 26}, {x: 20, y: 26}, {x: 24, y: 25}, {x: 19, y: 30}, {x: 22, y: 29}, {x: 24, y: 32},
    
    // South America
    {x: 28, y: 38}, {x: 31, y: 36}, {x: 34, y: 40}, {x: 30, y: 42}, {x: 33, y: 44}, {x: 31, y: 48}, {x: 34, y: 49}, {x: 32, y: 54}, {x: 35, y: 55}, {x: 33, y: 60},
    
    // Europe
    {x: 46, y: 14}, {x: 49, y: 12}, {x: 45, y: 18}, {x: 48, y: 17}, {x: 52, y: 16}, {x: 46, y: 21}, {x: 49, y: 20}, {x: 52, y: 20}, {x: 55, y: 18},
    
    // Africa
    {x: 45, y: 28}, {x: 49, y: 27}, {x: 53, y: 26}, {x: 46, y: 32}, {x: 50, y: 32}, {x: 54, y: 31}, {x: 58, y: 30},
    {x: 48, y: 36}, {x: 52, y: 36}, {x: 56, y: 35}, {x: 50, y: 40}, {x: 54, y: 40}, {x: 58, y: 39}, {x: 53, y: 45}, {x: 56, y: 44}, {x: 55, y: 49},
    
    // Asia
    {x: 60, y: 14}, {x: 64, y: 13}, {x: 68, y: 12}, {x: 72, y: 13}, {x: 76, y: 12}, {x: 80, y: 13}, {x: 85, y: 12},
    {x: 58, y: 18}, {x: 62, y: 18}, {x: 66, y: 17}, {x: 70, y: 17}, {x: 74, y: 17}, {x: 78, y: 16}, {x: 82, y: 17}, {x: 86, y: 18},
    {x: 60, y: 22}, {x: 64, y: 22}, {x: 68, y: 21}, {x: 72, y: 21}, {x: 76, y: 21}, {x: 80, y: 21}, {x: 84, y: 22},
    {x: 62, y: 26}, {x: 66, y: 26}, {x: 70, y: 26}, {x: 74, y: 25}, {x: 78, y: 25}, {x: 82, y: 26}, {x: 88, y: 25},
    {x: 68, y: 30}, {x: 72, y: 30}, {x: 76, y: 30}, {x: 80, y: 30},
    
    // Australia / Oceania
    {x: 82, y: 48}, {x: 86, y: 47}, {x: 84, y: 52}, {x: 88, y: 51}, {x: 90, y: 55}, {x: 92, y: 60}
  ];

  // Active "hubs" to simulate usage data
  const hubs = [
    {x: 25, y: 25, r: 1.5}, // USA
    {x: 49, y: 20, r: 1.5}, // Europe
    {x: 75, y: 25, r: 1.2}, // Asia
    {x: 88, y: 51, r: 0.8}, // Australia
  ];

  return (
    <svg viewBox="0 0 100 70" className={className}>
      {/* Background Dots */}
      {dots.map((d, i) => (
        <circle 
            key={i} 
            cx={d.x} 
            cy={d.y} 
            r="0.6" 
            className="fill-gray-300"
        />
      ))}
      
      {/* Active Hubs (simulating users) */}
      {hubs.map((h, i) => (
        <g key={`hub-${i}`}>
            <circle cx={h.x} cy={h.y} r={h.r} className="fill-black opacity-80" />
            <circle cx={h.x} cy={h.y} r={h.r * 2} className="fill-black animate-ping opacity-10" style={{animationDuration: '3s'}} />
        </g>
      ))}
    </svg>
  );
};