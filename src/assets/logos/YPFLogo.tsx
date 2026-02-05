export const YPFLogo = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 200 80"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ypfGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00B4A6" />
          <stop offset="100%" stopColor="#0066CC" />
        </linearGradient>
      </defs>
      <text
        x="100"
        y="50"
        fontFamily="Georgia, serif"
        fontSize="52"
        fontWeight="bold"
        fill="#1a1a1a"
        textAnchor="middle"
        dominantBaseline="middle"
        letterSpacing="2"
      >
        YPF
      </text>
    </svg>
  );
};

