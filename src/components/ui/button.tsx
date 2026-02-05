import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-[#6CA6E6] text-primary-foreground hover:bg-[#6CA6E6]/80 shadow-md hover:shadow-lg",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-[#B4B0B1] bg-background hover:bg-[#6CA6E6] hover:text-primary-foreground",
        secondary: "bg-[#B4B0B1]/10 text-secondary-foreground hover:bg-[#B4B0B1]/20",
        ghost: "hover:bg-[#6CA6E6]/10 hover:text-[#6CA6E6]",
        link: "text-[#6CA6E6] underline-offset-4 hover:underline",
        // Industrial variants for Rodial
        hero: "bg-[#6CA6E6] text-primary-foreground hover:bg-[#6CA6E6]/80 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
        heroOutline: "border-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm",
        industrial: "bg-[#6CA6E6] text-primary-foreground hover:bg-[#6CA6E6]/80 shadow-md hover:shadow-lg",
        cta: "bg-gradient-to-r from-[#6CA6E6] to-[#6CA6E6]/80 text-primary-foreground shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-12 rounded-md px-8 text-base",
        xl: "h-14 rounded-lg px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };