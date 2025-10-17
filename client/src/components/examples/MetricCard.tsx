import MetricCard from '../MetricCard';
import { DollarSign } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="p-6 bg-background">
      <MetricCard
        title="Total Sales"
        value="$45,231"
        icon={DollarSign}
        trend={{ value: 12.5, isPositive: true }}
        iconColor="text-chart-1"
      />
    </div>
  );
}
