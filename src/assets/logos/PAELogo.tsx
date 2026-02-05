export const PAELogo = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 280 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pan American text */}
      <text
        x="140"
        y="28"
        fontFamily="Arial, sans-serif"
        fontSize="18"
        fontWeight="500"
        fill="#003366"
        textAnchor="middle"
        dominantBaseline="middle"
        letterSpacing="0.5"
      >
        Pan American
      </text>
      {/* ENERGY text */}
      <text
        x="140"
        y="52"
        fontFamily="Arial, sans-serif"
        fontSize="26"
        fontWeight="bold"
        fill="#006633"
        textAnchor="middle"
        dominantBaseline="middle"
        letterSpacing="1"
      >
        ENERGY
      </text>
      {/* Red line - thicker and extending beyond */}
      <line
        x1="70"
        y1="62"
        x2="210"
        y2="62"
        stroke="#CC0000"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
};

