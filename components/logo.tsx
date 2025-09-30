import { cn } from "@/lib/utils"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  className?: string
}

export function Logo({ size = "md", className }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }

  return (
    <div
      className={cn(
        "rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg",
        sizeClasses[size],
        className,
      )}
    >
      <span className="text-white font-bold text-lg">B</span>
    </div>
  )
}
