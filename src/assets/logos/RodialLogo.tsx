import rodialLogo from "@/assets/logos/rodial-logo.png";

export const RodialLogo = ({ className = "", variant = "full" }: { className?: string; variant?: "full" | "icon" }) => {
  return (
    <img 
      src={rodialLogo} 
      alt="Rodial S.A." 
      className={className}
    />
  );
};