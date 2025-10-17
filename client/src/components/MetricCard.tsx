import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  iconColor?: string;
}

export default function MetricCard({ 
  title, 
  value, 
  icon: Icon, 
  trend,
  iconColor = "text-primary" 
}: MetricCardProps) {
  return (
    <Card className="p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-3">{title}</p>
          <p className="text-3xl font-bold tracking-tight mb-1">{value}</p>
          {trend && (
            <p className="text-xs text-muted-foreground">
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}% from last day
            </p>
          )}
        </div>
        <div className={`${iconColor}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
}
