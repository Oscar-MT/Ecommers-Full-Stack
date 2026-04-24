import { Slot } from "@radix-ui/react-slot";
import { clsx } from "clsx";
import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?:
    | "default"
    | "sm"
    | "lg"
    | "xl"
    | "sm-icon"
    | "icon"
    | "lg-icon"
    | "xl-icon";
  asChild?: boolean;
}

const buttonBaseClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0";

const buttonVariantClasses: Record<
  NonNullable<ButtonProps["variant"]>,
  string
> = {
  default:
    "bg-primary-background text-primary-foreground hover:bg-primary-background-hover",
  secondary:
    "bg-secondary-background text-secondary-foreground hover:bg-secondary-background-hover",
  outline:
    "border border-border bg-background text-muted-foreground hover:bg-muted-background",
  ghost: "bg-transparent text-muted-foreground hover:bg-muted-background",
};

const buttonSizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  default: "h-8 px-2.5 py-1.5 [&_svg]:h-4 [&_svg]:w-4",
  sm: "h-6 rounded-md px-2 py-1 [&_svg]:h-4 [&_svg]:w-4",
  lg: "h-10 rounded-lg px-3.5 py-2.5 [&_svg]:h-4 [&_svg]:w-4",
  xl: "h-12 rounded-lg px-8 py-3 text-base [&_svg]:h-5 [&_svg]:w-5",
  "sm-icon": "h-7 w-7 [&_svg]:h-5 [&_svg]:w-5",
  icon: "h-8 w-8 [&_svg]:h-5 [&_svg]:w-5",
  "lg-icon": "h-9 w-9 [&_svg]:h-5 [&_svg]:w-5",
  "xl-icon": "h-10 w-10 [&_svg]:h-6 [&_svg]:w-6",
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={clsx(
          buttonBaseClasses,
          buttonVariantClasses[variant],
          buttonSizeClasses[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
