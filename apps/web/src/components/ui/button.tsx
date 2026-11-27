import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-[0.0625em] disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-border disabled:text-faint aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary font-semibold text-primary-foreground hover:bg-primary/90",
        outline:
          "border-border bg-card text-foreground hover:bg-subtle aria-expanded:bg-subtle",
        secondary: "bg-secondary text-secondary-foreground hover:bg-border/60",
        ghost:
          "text-foreground hover:bg-subtle aria-expanded:bg-subtle",
        quiet:
          "text-muted-foreground hover:bg-subtle hover:text-foreground aria-expanded:bg-subtle",
        inverse: "bg-inverse font-semibold text-inverse-foreground hover:bg-inverse/90",
        destructive:
          "border-red-border bg-card font-semibold text-red hover:bg-red-bg",
        link: "px-0 font-semibold text-accent-foreground hover:underline",
      },
      size: {
        default: "h-9 gap-1.5 px-3.5",
        xs: "h-[1.625em] gap-1 rounded-md px-2.5 text-xs",
        sm: "h-[1.875em] gap-1.5 rounded-[0.4375em] px-3 text-[0.8125rem]",
        md: "h-8 gap-1.5 px-3 text-[0.8125rem]",
        lg: "h-[2.375em] gap-2 px-4",
        icon: "size-8",
        "icon-sm": "size-[1.875em] rounded-[0.4375em]",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
