import React from 'react';

type HighlightZone = 'inquiry' | 'documentation' | 'inspection' | 'decision';

interface SiteplanSVGProps {
  variant?: 'interactive' | 'ambient';
  activeZone?: HighlightZone;
  className?: string;
}

export const SiteplanSVG: React.FC<SiteplanSVGProps> = ({
  variant = 'interactive',
  activeZone = 'inquiry',
  className = '',
}) => {
  if (variant === 'ambient') {
    return (
      <svg
        viewBox="0 0 900 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        {/* Outer survey boundary */}
        <rect
          x="36"
          y="36"
          width="828"
          height="448"
          stroke="#DDD5C6"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        {/* Access road */}
        <path
          d="M 36 270 L 660 270 L 660 484"
          stroke="#D4AE68"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        <path
          d="M 36 312 L 618 312 L 618 484"
          stroke="#D4AE68"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        {/* Survey plots */}
        <rect x="82" y="76" width="136" height="156" stroke="#DDD5C6" strokeOpacity="0.14" strokeWidth="1" />
        <rect x="234" y="76" width="136" height="156" stroke="#DDD5C6" strokeOpacity="0.14" strokeWidth="1" />
        <rect x="386" y="76" width="136" height="156" stroke="#DDD5C6" strokeOpacity="0.14" strokeWidth="1" />
        <rect x="538" y="76" width="136" height="156" stroke="#DDD5C6" strokeOpacity="0.14" strokeWidth="1" />
        <rect x="82" y="346" width="154" height="104" stroke="#DDD5C6" strokeOpacity="0.12" strokeWidth="1" />
        <rect x="252" y="346" width="154" height="104" stroke="#DDD5C6" strokeOpacity="0.12" strokeWidth="1" />
        <rect x="422" y="346" width="154" height="104" stroke="#DDD5C6" strokeOpacity="0.12" strokeWidth="1" />
        <rect x="706" y="76" width="120" height="374" stroke="#DDD5C6" strokeOpacity="0.1" strokeWidth="1" />
      </svg>
    );
  }

  const isInquiry = activeZone === 'inquiry';
  const isDocs = activeZone === 'documentation';
  const isInspection = activeZone === 'inspection';
  const isDecision = activeZone === 'decision';

  return (
    <div className={`border border-[#DDD5C6] bg-[#FBF8F2] p-5 sm:p-6 ${className}`}>
      <div className="flex items-center justify-between border-b border-[#DDD5C6] pb-3 mb-4">
        <span className="eyebrow-label text-[#4A4540]">
          ESTATE SURVEY SHEET · SECTOR A
        </span>
        <span className="eyebrow-label text-[#7A5714] tabular-nums">
          SCALE 1 : 500
        </span>
      </div>

      <svg
        viewBox="0 0 540 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Architectural site plan highlighting ${activeZone} phase`}
        className="w-full h-auto block"
      >
        {/* Drawing border & registration ticks */}
        <rect x="12" y="12" width="516" height="356" stroke="#DDD5C6" strokeWidth="1" />
        <line x1="270" y1="6" x2="270" y2="18" stroke="#B8893B" strokeWidth="1" />
        <line x1="270" y1="362" x2="270" y2="374" stroke="#B8893B" strokeWidth="1" />

        {/* Access Road (highlighted during Inquiry & Site Inspection) */}
        <path
          d="M 24 214 L 404 214 L 404 354"
          stroke={isInquiry || isInspection ? '#B8893B' : '#DDD5C6'}
          strokeWidth={isInquiry || isInspection ? '1.75' : '1'}
          style={{ transition: 'stroke 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        <path
          d="M 24 252 L 366 252 L 366 354"
          stroke={isInquiry || isInspection ? '#B8893B' : '#DDD5C6'}
          strokeWidth={isInquiry || isInspection ? '1.75' : '1'}
          style={{ transition: 'stroke 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        {/* Road centerline */}
        <path
          d="M 32 233 L 385 233 L 385 346"
          stroke={isInspection ? '#12332B' : '#B8893B'}
          strokeOpacity={isInspection ? '0.85' : '0.35'}
          strokeDasharray="6 6"
          strokeWidth="1"
          style={{ transition: 'stroke 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
        <text
          x="38"
          y="237"
          fill="#4A4540"
          fontSize="9"
          letterSpacing="1.6"
          fontFamily="Hanken Grotesk, sans-serif"
        >
          PRIMARY ACCESS ROAD (12.0M)
        </text>

        {/* Plot 01 — Gatehouse / Inquiry Desk */}
        <g>
          <rect
            x="40"
            y="44"
            width="104"
            height="146"
            fill={isInquiry ? '#12332B' : '#F4EFE6'}
            fillOpacity={isInquiry ? 0.1 : 0.7}
            stroke={isInquiry ? '#12332B' : '#DDD5C6'}
            strokeWidth={isInquiry ? '1.5' : '1'}
            style={{ transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <rect
            x="56"
            y="72"
            width="72"
            height="76"
            stroke={isInquiry ? '#B8893B' : '#4A4540'}
            strokeOpacity={isInquiry ? 1 : 0.35}
            strokeWidth="1"
          />
          <text
            x="50"
            y="62"
            fill={isInquiry ? '#12332B' : '#4A4540'}
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            PLOT 01
          </text>
        </g>

        {/* Plot 02 — Documentation & Survey Beacons */}
        <g>
          <rect
            x="158"
            y="44"
            width="104"
            height="146"
            fill={isDocs ? '#12332B' : '#F4EFE6'}
            fillOpacity={isDocs ? 0.1 : 0.7}
            stroke={isDocs ? '#12332B' : '#DDD5C6'}
            strokeWidth={isDocs ? '1.5' : '1'}
            style={{ transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          {/* Corner survey beacons */}
          <circle cx="158" cy="44" r="3" fill={isDocs ? '#A4492B' : '#B8893B'} />
          <circle cx="262" cy="44" r="3" fill={isDocs ? '#A4492B' : '#B8893B'} />
          <circle cx="158" cy="190" r="3" fill={isDocs ? '#A4492B' : '#B8893B'} />
          <circle cx="262" cy="190" r="3" fill={isDocs ? '#A4492B' : '#B8893B'} />
          <line
            x1="158"
            y1="44"
            x2="262"
            y2="190"
            stroke={isDocs ? '#B8893B' : '#DDD5C6'}
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <text
            x="168"
            y="62"
            fill={isDocs ? '#12332B' : '#4A4540'}
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            PLOT 02
          </text>
        </g>

        {/* Plot 03 — Active Build Inspection */}
        <g>
          <rect
            x="276"
            y="44"
            width="104"
            height="146"
            fill={isInspection ? '#12332B' : '#F4EFE6'}
            fillOpacity={isInspection ? 0.1 : 0.7}
            stroke={isInspection ? '#12332B' : '#DDD5C6'}
            strokeWidth={isInspection ? '1.5' : '1'}
            style={{ transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <rect
            x="294"
            y="78"
            width="68"
            height="86"
            stroke={isInspection ? '#12332B' : '#4A4540'}
            strokeOpacity={isInspection ? 0.9 : 0.35}
            strokeWidth="1"
          />
          <line
            x1="294"
            y1="120"
            x2="362"
            y2="120"
            stroke={isInspection ? '#B8893B' : '#DDD5C6'}
            strokeWidth="1"
          />
          <text
            x="286"
            y="62"
            fill={isInspection ? '#12332B' : '#4A4540'}
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            PLOT 03
          </text>
        </g>

        {/* Plot 04 — Selected Allocation / Decision */}
        <g>
          <rect
            x="40"
            y="272"
            width="148"
            height="76"
            fill={isDecision ? '#12332B' : '#F4EFE6'}
            fillOpacity={isDecision ? 0.12 : 0.7}
            stroke={isDecision ? '#12332B' : '#DDD5C6'}
            strokeWidth={isDecision ? '1.5' : '1'}
            style={{ transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <rect
            x="202"
            y="272"
            width="146"
            height="76"
            fill={isDecision ? '#B8893B' : '#F4EFE6'}
            fillOpacity={isDecision ? 0.14 : 0.7}
            stroke={isDecision ? '#B8893B' : '#DDD5C6'}
            strokeWidth={isDecision ? '1.5' : '1'}
            style={{ transition: 'all 450ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          />
          <text
            x="52"
            y="292"
            fill={isDecision ? '#12332B' : '#4A4540'}
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            PLOT 04 · ALLOCATED
          </text>
          <text
            x="214"
            y="292"
            fill={isDecision ? '#7A5714' : '#4A4540'}
            fontSize="9.5"
            fontWeight="600"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            PLOT 05
          </text>
        </g>

        {/* Architectural Title Block (Right Side) */}
        <g>
          <rect
            x="426"
            y="44"
            width="86"
            height="304"
            fill="#F4EFE6"
            stroke={isDocs || isDecision ? '#B8893B' : '#DDD5C6'}
            strokeWidth="1"
          />
          <line x1="426" y1="112" x2="512" y2="112" stroke="#DDD5C6" strokeWidth="1" />
          <line x1="426" y1="248" x2="512" y2="248" stroke="#DDD5C6" strokeWidth="1" />
          {/* North arrow */}
          <circle cx="469" cy="74" r="14" stroke="#12332B" strokeWidth="1" />
          <path d="M 469 62 L 474 78 L 469 74 L 464 78 Z" fill="#B8893B" />
          <text
            x="466"
            y="102"
            fill="#4A4540"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            N
          </text>
          <text
            x="436"
            y="136"
            fill="#4A4540"
            fontSize="8"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            STAGE
          </text>
          <text
            x="436"
            y="154"
            fill="#12332B"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            {activeZone.toUpperCase()}
          </text>
          <text
            x="436"
            y="274"
            fill="#4A4540"
            fontSize="8"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            ARIEVEGOLD
          </text>
          <text
            x="436"
            y="288"
            fill="#7A5714"
            fontSize="8"
            letterSpacing="1"
            fontFamily="Hanken Grotesk, sans-serif"
          >
            FCT ABUJA
          </text>
        </g>
      </svg>

      <div className="mt-4 pt-3 border-t border-[#DDD5C6] flex items-center justify-between text-xs text-[#4A4540]">
        <span>Indicative parcel layout for buyer briefing</span>
        <span className="tabular-nums text-[#7A5714] font-medium">
          {isInquiry && '01 / Inquiry'}
          {isDocs && '02 / Documentation'}
          {isInspection && '03 / Site Inspection'}
          {isDecision && '04 / Allocation'}
        </span>
      </div>
    </div>
  );
};
