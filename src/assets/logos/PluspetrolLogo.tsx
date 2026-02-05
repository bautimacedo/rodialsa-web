export const PluspetrolLogo = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 240 60"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="plusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00D4C4" />
          <stop offset="100%" stopColor="#00A699" />
        </linearGradient>
      </defs>
      {/* Plus symbol with 3D effect */}
      <g>
        {/* Vertical bar - darker inner */}
        <rect x="18" y="12" width="10" height="36" fill="#00A699" />
        <rect x="20" y="14" width="6" height="32" fill="url(#plusGradient)" />
        {/* Horizontal bar */}
        <rect x="8" y="28" width="32" height="10" fill="#00A699" />
        <rect x="10" y="30" width="28" height="6" fill="url(#plusGradient)" />
      </g>
      {/* Text */}
      <text
        x="55"
        y="40"
        fontFamily="Arial, sans-serif"
        fontSize="22"
        fontWeight="500"
        fill="#00B4A6"
        dominantBaseline="middle"
        letterSpacing="0.5"
      >
        pluspetrol
      </text>
    </svg>
  );
};

