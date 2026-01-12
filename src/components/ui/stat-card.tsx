import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "warning" | "success";
  className?: string;
}

const variantStyles = {
  default: "bg-card border-border",
  primary: "gradient-primary shadow-glow",
  warning: "bg-warning/10 border-warning/30",
  success: "bg-success/10 border-success/30",
};

const iconStyles = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary-foreground/20 text-primary-foreground",
  warning: "bg-warning/20 text-warning",
  success: "bg-success/20 text-success",
};

const textStyles = {
  default: "text-foreground",
  primary: "text-primary-foreground",
  warning: "text-warning",
  success: "text-success",
};

export function StatCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = "default",
  className 
}: StatCardProps) {
  return (
    <div className={cn(
      "rounded-lg p-4 border shadow-card transition-all duration-300 hover:scale-[1.02]",
      variantStyles[variant],
      className
    )}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className={cn(
            "text-sm font-medium",
            variant === "primary" ? "text-primary-foreground/80" : "text-muted-foreground"
          )}>
            {title}
          </p>
          <p className={cn(
            "text-2xl font-bold tracking-tight",
            textStyles[variant]
          )}>
            {value}
          </p>
          {subtitle && (
            <p className={cn(
              "text-xs",
              variant === "primary" ? "text-primary-foreground/60" : "text-muted-foreground"
            )}>
              {subtitle}
            </p>
          )}
        </div>
        <div className={cn(
          "p-2 rounded-lg",
          iconStyles[variant]
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
