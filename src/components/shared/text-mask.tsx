import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const textMaskVariants = cva(
  // Base styles chung cho mọi variant
  "inline-block font-bold",
  {
    variants: {
      variant: {
        gradient: "text-mask-gradient",
        "video-sim": "text-mask-video-sim",
        "moving-image": "text-mask-moving-image",
      },
    },
    defaultVariants: {
      variant: "video-sim",
    },
  },
);

interface TextMaskProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof textMaskVariants> {
  /** URL ảnh nền (chỉ dùng cho variant "moving-image") */
  imageSrc?: string;
}

export function TextMask({
  className,
  variant,
  imageSrc,
  style,
  children,
  ...props
}: TextMaskProps) {
  return (
    <span
      className={cn(textMaskVariants({ variant }), className)}
      style={
        variant === "moving-image" && imageSrc
          ? { backgroundImage: `url('${imageSrc}')`, ...style }
          : style
      }
      {...props}
    >
      {children}
    </span>
  );
}
