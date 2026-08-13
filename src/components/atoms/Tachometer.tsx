'use client';

interface TachometerProps {
  rpm: number;       // 0-9000
  isRedline: boolean;
  wpm: number;
  size?: number;     // pixel size
}

export function Tachometer({ rpm, isRedline, wpm, size = 48 }: TachometerProps) {
  const maxRpm = 9000;
  const redlineRpm = 7500;
  
  // Needle angle: -135° to 135° (270° sweep)
  const angle = -135 + (rpm / maxRpm) * 270;
  
  // Color zones
  const getColor = () => {
    if (rpm >= redlineRpm) return '#ef4444'; // Red
    if (rpm >= 5500) return '#f59e0b';        // Yellow
    if (rpm >= 3000) return '#22c55e';         // Green
    return '#6b7280';                         // Gray (idle)
  };

  const needleColor = getColor();
  const center = size / 2;
  const radius = (size / 2) - 4;
  const needleLength = radius - 6;

  // Arc path
  const createArc = (startAngle: number, endAngle: number, r: number) => {
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const x1 = center + r * Math.cos(startRad);
    const y1 = center + r * Math.sin(startRad);
    const x2 = center + r * Math.cos(endRad);
    const y2 = center + r * Math.sin(endRad);
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center p-1.5 border-2 border-border-default bg-surface-1 shadow-[2px_2px_0px_var(--brutalist-shadow-color)] ${isRedline ? 'redline-pulse' : ''}`}
      title={`${wpm} WPM / ${Math.round(rpm)} RPM`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background arc */}
        <path
          d={createArc(-225, 45, radius)}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          className="text-surface-3"
          strokeLinecap="round"
        />
        
        {/* Green zone arc (-225° to -90°) */}
        <path
          d={createArc(-225, -90, radius)}
          fill="none"
          stroke="#22c55e"
          strokeWidth={2}
          opacity={0.3}
          strokeLinecap="round"
        />
        
        {/* Yellow zone arc (-90° to -20°) */}
        <path
          d={createArc(-90, -20, radius)}
          fill="none"
          stroke="#f59e0b"
          strokeWidth={2}
          opacity={0.3}
          strokeLinecap="round"
        />
        
        {/* Red zone arc (-20° to 45°) */}
        <path
          d={createArc(-20, 45, radius)}
          fill="none"
          stroke="#ef4444"
          strokeWidth={2}
          opacity={0.5}
          strokeLinecap="round"
        />
        
        {/* Active arc */}
        {rpm > 800 && (
          <path
            d={createArc(-225, -225 + (rpm / maxRpm) * 270, radius)}
            fill="none"
            stroke={needleColor}
            strokeWidth={2.5}
            strokeLinecap="round"
            style={{
              filter: isRedline ? `drop-shadow(0 0 4px ${needleColor})` : 'none',
              transition: 'all 0.15s ease-out',
            }}
          />
        )}
        
        {/* Needle */}
        <line
          x1={center}
          y1={center}
          x2={center + needleLength * Math.cos((angle * Math.PI) / 180)}
          y2={center + needleLength * Math.sin((angle * Math.PI) / 180)}
          stroke={needleColor}
          strokeWidth={1.5}
          strokeLinecap="round"
          style={{
            transition: 'all 0.15s ease-out',
            filter: isRedline ? `drop-shadow(0 0 3px ${needleColor})` : 'none',
          }}
        />
        
        {/* Center dot */}
        <circle cx={center} cy={center} r={2} fill={needleColor} />
        
        {/* WPM text */}
        <text
          x={center}
          y={center + radius * 0.45}
          textAnchor="middle"
          className="fill-text-secondary"
          style={{ fontSize: size * 0.17, fontFamily: 'var(--font-mono)' }}
        >
          {wpm}
        </text>
        <text
          x={center}
          y={center + radius * 0.7}
          textAnchor="middle"
          className="fill-text-tertiary"
          style={{ fontSize: size * 0.12, fontFamily: 'var(--font-mono)' }}
        >
          WPM
        </text>
      </svg>
    </div>
  );
}
