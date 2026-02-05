export const QuintanaEnergyLogo = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 300 75"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Quintana text with large ornate Q */}
      <text
        x="150"
        y="38"
        fontFamily="Arial, sans-serif"
        fontSize="36"
        fontWeight="600"
        fill="#556B2F"
        textAnchor="middle"
        dominantBaseline="middle"
        letterSpacing="0.5"
      >
        <tspan x="150" fontSize="48" fontWeight="700" letterSpacing="0">Q</tspan>
        <tspan>uintana</tspan>
      </text>
      {/* Energy text */}
      <text
        x="150"
        y="65"
        fontFamily="Arial, sans-serif"
        fontSize="16"
        fontWeight="500"
        fill="#556B2F"
        textAnchor="middle"
        dominantBaseline="middle"
        letterSpacing="0.3"
      >
        Energy
      </text>
    </svg>
  );
};

