import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 hover:shadow-lg hover:-translate-y-0.5 active:scale-100 active:translate-y-0",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 hover:scale-105 hover:shadow-lg hover:-translate-y-0.5 active:scale-100 active:translate-y-0",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-md hover:-translate-y-0.5 hover:border-primary/50 active:scale-100 active:translate-y-0",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105 hover:shadow-lg hover:-translate-y-0.5 active:scale-100 active:translate-y-0",
        ghost: "hover:bg-accent hover:text-accent-foreground hover:scale-105 hover:shadow-sm active:scale-100",
        link: "text-primary underline-offset-4 hover:underline hover:text-primary/80 hover:scale-105 active:scale-100",
        // New variants for special effects
        shimmer: "bg-secondary text-secondary-foreground hover:bg-primary hover:text-brand-primary hover:scale-105 hover:shadow-xl hover:-translate-y-1 active:scale-100 active:translate-y-0 before:absolute before:top-0 before:left-[-100%] before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent before:transition-all before:duration-600 hover:before:left-[100%]",
        pulse: "bg-secondary text-secondary-foreground hover:bg-white hover:text-brand-primary hover:scale-105 hover:shadow-xl hover:-translate-y-1 active:scale-100 active:translate-y-0 animate-pulse hover:animate-none",
        gradient: "bg-gradient-to-r from-secondary to-white/90 text-secondary-foreground hover:from-white hover:to-secondary hover:text-brand-primary hover:scale-105 hover:shadow-xl hover:-translate-y-1 active:scale-100 active:translate-y-0 bg-size-200 bg-pos-0 hover:bg-pos-100",
        cart: "bg-background border border-input text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 hover:shadow-lg hover:-translate-y-1 active:scale-105 active:translate-y-0",
        profile: "bg-background border border-input text-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent hover:scale-110 hover:shadow-md hover:-translate-y-0.5 active:scale-105 active:translate-y-0"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8 text-base font-semibold",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12"
      },
      effect: {
        none: "",
        bounce: "hover:animate-bounce",
        wiggle: "hover:animate-wiggle",
        glow: "hover:shadow-glow",
        ripple: "after:absolute after:top-1/2 after:left-1/2 after:w-0 after:h-0 after:rounded-full after:bg-white/30 after:transform after:-translate-x-1/2 after:-translate-y-1/2 after:transition-all after:duration-300 hover:after:w-full hover:after:h-full hover:after:scale-150"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      effect: "none"
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, effect, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    return (
      <Comp 
        className={cn(buttonVariants({ variant, size, effect, className }))} 
        ref={ref} 
        {...props}
      >
        {children}
        {variant === "shimmer" && (
          <span className="absolute inset-0 -top-[2px] -bottom-[2px] -left-[2px] -right-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />
        )}
        
        {effect === "ripple" && (
          <span className="absolute inset-0 rounded-md overflow-hidden">
            <span className="absolute top-1/2 left-1/2 w-0 h-0 bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:w-full group-hover:h-full group-hover:scale-150" />
          </span>
        )}
      </Comp>
    )
  },
)
Button.displayName = "Button"

export { Button, buttonVariants }
