import React, { useEffect, useState, useRef } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { fetchRealTimeRates } from '../services/cryptocompare';

interface ChartPoint {
  time: string;
  prices: { [symbol: string]: number };
}

// Glowing colors for up to 5 coins
const COIN_COLORS = [
  '#ffb703', // Orange/Gold
  '#00b4d8', // Cyan
  '#9d4edd', // Purple
  '#2a9d8f', // Emerald Green
  '#e76f51', // Coral Red
];

const Reports: React.FC = () => {
  const { selectedCoinIds, coins } = useSelector((state: RootState) => state.coins);
  const [dataPoints, setDataPoints] = useState<ChartPoint[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(800);

  // Get selected coin info
  const selectedCoins = coins.filter(c => selectedCoinIds.includes(c.id));
  const symbols = selectedCoins.map(c => c.symbol.toUpperCase());

  // Listen to window resize to make the SVG chart responsive
  useEffect(() => {
    if (!containerRef.current) return;
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth - 40); // account for padding
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update rates every second
  useEffect(() => {
    if (selectedCoins.length === 0) return;

    let isMounted = true;

    const updateRates = async () => {
      const rates = await fetchRealTimeRates(symbols);
      
      if (!isMounted) return;

      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0]; // HH:MM:SS

      setDataPoints(prev => {
        const next = [...prev, { time: timeStr, prices: rates }];
        // Keep last 25 points for smooth scrolling
        if (next.length > 25) {
          next.shift();
        }
        return next;
      });
    };

    // Run immediately on mount
    updateRates();

    const interval = setInterval(updateRates, 600000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [selectedCoinIds, coins]);

  if (selectedCoins.length === 0) {
    return (
      <div className="page-container reports-empty fade-in">
        <div className="info-card glass-panel">
          <span className="info-icon">📈</span>
          <h2>אין מטבעות מסומנים</h2>
          <p>
            כדי לצפות בדוחות זמן אמת, יש לסמן לפחות מטבע אחד (עד 5 מטבעות) בדף הבית.
          </p>
        </div>
      </div>
    );
  }

  // Calculate chart boundaries
  const paddingLeft = 70;
  const paddingRight = 30;
  const paddingTop = 40;
  const paddingBottom = 40;
  const chartHeight = 350;

  const plotWidth = containerWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  // Find min and max price across all selected coins to scale Y axis
  let maxVal = 0.0001;
  let minVal = Infinity;
  let hasData = false;

  dataPoints.forEach(point => {
    symbols.forEach(symbol => {
      const val = point.prices[symbol];
      if (val !== undefined) {
        hasData = true;
        if (val > maxVal) maxVal = val;
        if (val < minVal) minVal = val;
      }
    });
  });

  if (!hasData) {
    // Default placeholders if no ticks yet
    minVal = 0;
    maxVal = 100;
  } else {
    // Add small buffer to top and bottom
    const diff = maxVal - minVal;
    if (diff === 0) {
      maxVal = maxVal * 1.1;
      minVal = minVal * 0.9;
    } else {
      maxVal = maxVal + diff * 0.1;
      minVal = Math.max(0, minVal - diff * 0.1);
    }
  }

  // Create helper to map values to coordinates
  const getX = (index: number) => {
    if (dataPoints.length <= 1) return paddingLeft;
    return paddingLeft + (index / (dataPoints.length - 1)) * plotWidth;
  };

  const getY = (val: number) => {
    const scale = maxVal - minVal;
    if (scale === 0) return paddingTop + plotHeight / 2;
    // SVG coordinates are from top-left, so invert Y
    return chartHeight - paddingBottom - ((val - minVal) / scale) * plotHeight;
  };

  // Generate vertical grid lines
  const gridTicksY = 5;
  const gridLinesY = Array.from({ length: gridTicksY }).map((_, i) => {
    const val = minVal + (i / (gridTicksY - 1)) * (maxVal - minVal);
    const y = getY(val);
    return { val, y };
  });

  return (
    <div className="page-container fade-in" ref={containerRef}>
      <div className="section-title-wrapper">
        <h2 className="section-title">דוחות זמן אמת (Real-time)</h2>
        <p className="section-desc">
          גרף אינטראקטיבי המתעדכן מדי שנייה ומציג את שערי המטבעות המסומנים בדולר (USD).
        </p>
      </div>

      <div className="glass-panel chart-panel">
        <div className="chart-header">
          <div className="chart-legend">
            {selectedCoins.map((coin, index) => {
              const currentVal = dataPoints[dataPoints.length - 1]?.prices[coin.symbol.toUpperCase()];
              return (
                <div key={coin.id} className="legend-item">
                  <span
                    className="legend-color-dot"
                    style={{ backgroundColor: COIN_COLORS[index % COIN_COLORS.length] }}
                  ></span>
                  <span className="legend-symbol">{coin.symbol.toUpperCase()}:</span>
                  <span className="legend-value">
                    {currentVal !== undefined ? `$${currentVal.toLocaleString()}` : 'טוען...'}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="chart-status">
            <span className="pulse-dot"></span>
            עדכון חי (שנייה אחת)
          </div>
        </div>

        {dataPoints.length === 0 ? (
          <div className="chart-placeholder">
            <div className="pulse-spinner"></div>
            <span>מתחבר לשרת הנתונים...</span>
          </div>
        ) : (
          <div className="svg-wrapper" style={{ position: 'relative' }}>
            <svg width={containerWidth} height={chartHeight}>
              <defs>
                {/* Glowing glow filter for lines */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                
                {/* Area gradients */}
                {selectedCoins.map((coin, idx) => (
                  <linearGradient
                    key={coin.id}
                    id={`grad-${coin.id}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={COIN_COLORS[idx % COIN_COLORS.length]}
                      stopOpacity="0.15"
                    />
                    <stop
                      offset="100%"
                      stopColor={COIN_COLORS[idx % COIN_COLORS.length]}
                      stopOpacity="0.0"
                    />
                  </linearGradient>
                ))}
              </defs>

              {/* Horizontal Gridlines */}
              {gridLinesY.map((line, idx) => (
                <g key={idx} className="chart-grid-line">
                  <line
                    x1={paddingLeft}
                    y1={line.y}
                    x2={containerWidth - paddingRight}
                    y2={line.y}
                    stroke="#ffffff10"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={paddingLeft - 10}
                    y={line.y + 4}
                    fill="#a2a2a2"
                    fontSize="11"
                    textAnchor="end"
                  >
                    ${line.val.toLocaleString(undefined, {
                      maximumFractionDigits: line.val > 10 ? 2 : 4,
                    })}
                  </text>
                </g>
              ))}

              {/* Vertical timeline ticks (sample some points) */}
              {dataPoints.map((point, idx) => {
                const showLabel =
                  dataPoints.length < 8 ||
                  idx === 0 ||
                  idx === dataPoints.length - 1 ||
                  idx % Math.floor(dataPoints.length / 5) === 0;

                return showLabel ? (
                  <g key={idx}>
                    <line
                      x1={getX(idx)}
                      y1={paddingTop}
                      x2={getX(idx)}
                      y2={chartHeight - paddingBottom}
                      stroke="#ffffff08"
                    />
                    <text
                      x={getX(idx)}
                      y={chartHeight - paddingBottom + 20}
                      fill="#a2a2a2"
                      fontSize="10"
                      textAnchor="middle"
                    >
                      {point.time}
                    </text>
                  </g>
                ) : null;
              })}

              {selectedCoins.map((coin) => {
                const sym = coin.symbol.toUpperCase();
                let pathPoints = '';
                
                dataPoints.forEach((point, idx) => {
                  const val = point.prices[sym];
                  if (val !== undefined) {
                    const x = getX(idx);
                    const y = getY(val);
                    if (idx === 0) pathPoints += `M ${x} ${y}`;
                    else pathPoints += ` L ${x} ${y}`;
                  }
                });

                if (pathPoints) {
                  // Close the path to form a polygon for gradient area
                  const firstX = getX(0);
                  const lastX = getX(dataPoints.length - 1);
                  const bottomY = chartHeight - paddingBottom;
                  const areaPath = `${pathPoints} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
                  
                  return (
                    <path
                      key={`area-${coin.id}`}
                      d={areaPath}
                      fill={`url(#grad-${coin.id})`}
                    />
                  );
                }
                return null;
              })}

              {/* Glowing Lines */}
              {selectedCoins.map((coin, coinIdx) => {
                const sym = coin.symbol.toUpperCase();
                let pathPoints = '';
                
                dataPoints.forEach((point, idx) => {
                  const val = point.prices[sym];
                  if (val !== undefined) {
                    const x = getX(idx);
                    const y = getY(val);
                    if (idx === 0) pathPoints += `M ${x} ${y}`;
                    else pathPoints += ` L ${x} ${y}`;
                  }
                });

                return pathPoints ? (
                  <path
                    key={`line-${coin.id}`}
                    d={pathPoints}
                    fill="none"
                    stroke={COIN_COLORS[coinIdx % COIN_COLORS.length]}
                    strokeWidth="3"
                    filter="url(#glow)"
                  />
                ) : null;
              })}

              {/* Interactive Tracker Line & hover dots */}
              {hoveredIndex !== null && dataPoints[hoveredIndex] && (
                <g>
                  <line
                    x1={getX(hoveredIndex)}
                    y1={paddingTop}
                    x2={getX(hoveredIndex)}
                    y2={chartHeight - paddingBottom}
                    stroke="#ffffff33"
                    strokeWidth="1.5"
                  />
                  {selectedCoins.map((coin, coinIdx) => {
                    const sym = coin.symbol.toUpperCase();
                    const val = dataPoints[hoveredIndex].prices[sym];
                    if (val === undefined) return null;
                    return (
                      <circle
                        key={`dot-${coin.id}`}
                        cx={getX(hoveredIndex)}
                        cy={getY(val)}
                        r="5"
                        fill={COIN_COLORS[coinIdx % COIN_COLORS.length]}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    );
                  })}
                </g>
              )}

              {/* Invisible touch layers for hover capture */}
              {dataPoints.map((_, idx) => (
                <rect
                  key={`hover-rect-${idx}`}
                  x={getX(idx) - (idx === 0 ? 0 : (getX(idx) - getX(idx - 1)) / 2)}
                  y={paddingTop}
                  width={
                    idx === dataPoints.length - 1
                      ? plotWidth / (dataPoints.length - 1)
                      : getX(idx + 1) - getX(idx)
                  }
                  height={plotHeight}
                  fill="transparent"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ cursor: 'crosshair' }}
                />
              ))}
            </svg>

            {/* Hover Tooltip Card */}
            {hoveredIndex !== null && dataPoints[hoveredIndex] && (
              <div
                className="chart-tooltip glass-panel"
                style={{
                  position: 'absolute',
                  top: paddingTop + 10,
                  left:
                    getX(hoveredIndex) > containerWidth / 2
                      ? getX(hoveredIndex) - 220
                      : getX(hoveredIndex) + 20,
                  pointerEvents: 'none',
                  zIndex: 10,
                }}
              >
                <div className="tooltip-time">{dataPoints[hoveredIndex].time}</div>
                <div className="tooltip-divider"></div>
                {selectedCoins.map((coin, coinIdx) => {
                  const sym = coin.symbol.toUpperCase();
                  const val = dataPoints[hoveredIndex].prices[sym];
                  return (
                    <div key={coin.id} className="tooltip-row">
                      <span
                        className="tooltip-dot"
                        style={{ backgroundColor: COIN_COLORS[coinIdx % COIN_COLORS.length] }}
                      ></span>
                      <span className="tooltip-name">{coin.name}:</span>
                      <span className="tooltip-val">
                        {val !== undefined ? `$${val.toLocaleString()}` : 'N/A'}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="instructions-card glass-panel">
        <h3>💡 טיפ לניתוח</h3>
        <p>
          תוכל/י לרחף עם העכבר מעל נקודות בגרף כדי לראות את הערכים המדויקים של כל המטבעות המסומנים באותה שנייה.
          המערכת שומרת עד 25 שניות של היסטוריה ברצף.
        </p>
      </div>
    </div>
  );
};

export default Reports;
