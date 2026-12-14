import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "jet-button inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "bg-card text-card-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        accent: "bg-spray text-ink",
        ghost: "jet-ghost hover:bg-muted",
        link: "jet-link underline underline-offset-4",
      },
      size: {
        default: "h-10 px-4 text-lg",
        xs: "h-6 gap-1 px-2 text-sm",
        sm: "h-8 gap-1.5 px-3 text-base",
        lg: "h-12 px-5 text-xl",
        icon: "size-10 text-lg",
        "icon-xs": "size-6 text-sm",
        "icon-sm": "size-8 text-base",
        "icon-lg": "size-12 text-xl",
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
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
