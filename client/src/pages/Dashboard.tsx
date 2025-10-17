import { DollarSign, ShoppingCart, TrendingUp, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import MetricCard from "@/components/MetricCard";
import RecentTransactionsTable from "@/components/RecentTransactionsTable";
import LowStockTable from "@/components/LowStockTable";
import SalesTrendsChart from "@/components/SalesTrendsChart";
import PaymentMethodsSection from "@/components/PaymentMethodsSection";

export default function Dashboard() {
  // TODO: Remove mock data - fetch from API
  const metrics = [
    { title: "Total Sales", value: "$645,550", icon: DollarSign, trend: { value: 6, isPositive: true }, iconColor: "text-chart-1" },
    { title: "Total Transactions", value: "68", icon: ShoppingCart, trend: { value: 0, isPositive: true }, iconColor: "text-primary" },
    { title: "Profit", value: "$0", icon: TrendingUp, trend: { value: 0, isPositive: true }, iconColor: "text-chart-2" },
    { title: "Items Sold", value: "0", icon: Package, trend: { value: 5, isPositive: true }, iconColor: "text-chart-3" },
  ];

  const transactions = [
    { id: '1', customer: 'Acme Corp', amount: 5420, status: 'paid' as const, date: 'Jan 15, 2024', invoiceNumber: 'INV-001' },
    { id: '2', customer: 'TechStart Inc', amount: 3200, status: 'pending' as const, date: 'Jan 14, 2024', invoiceNumber: 'INV-002' },
    { id: '3', customer: 'Global Solutions', amount: 8900, status: 'paid' as const, date: 'Jan 13, 2024', invoiceNumber: 'INV-003' },
    { id: '4', customer: 'SmartBiz LLC', amount: 2100, status: 'overdue' as const, date: 'Jan 10, 2024', invoiceNumber: 'INV-004' },
    { id: '5', customer: 'Digital Ventures', amount: 6750, status: 'paid' as const, date: 'Jan 09, 2024', invoiceNumber: 'INV-005' },
  ];

  const lowStockProducts = [
    { id: '1', name: 'Premium Widget', sku: 'WDG-001', stock: 5, reorderLevel: 10 },
    { id: '2', name: 'Basic Tool', sku: 'TL-102', stock: 3, reorderLevel: 15 },
    { id: '3', name: 'Pro Service Kit', sku: 'SK-203', stock: 8, reorderLevel: 20 },
  ];

  const chartData = [
    { date: 'Jan 1', sales: 4000, profit: 2400 },
    { date: 'Jan 5', sales: 3000, profit: 1398 },
    { date: 'Jan 10', sales: 2000, profit: 9800 },
    { date: 'Jan 15', sales: 2780, profit: 3908 },
    { date: 'Jan 20', sales: 1890, profit: 4800 },
    { date: 'Jan 25', sales: 2390, profit: 3800 },
    { date: 'Jan 30', sales: 3490, profit: 4300 },
  ];

  const paymentMethods = [
    { id: '1', name: 'Credit Card', icon: 'card' as const, amount: 28500, percentage: 63 },
    { id: '2', name: 'Cash', icon: 'cash' as const, amount: 12300, percentage: 27 },
    { id: '3', name: 'Digital Wallet', icon: 'digital' as const, amount: 4500, percentage: 10 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Business Overview</h1>
          <p className="text-sm text-muted-foreground mt-1">Business performance snapshot for today</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-date-filter">
            📅 Current Day
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentTransactionsTable transactions={transactions} />
        </div>
        <div>
          <LowStockTable products={lowStockProducts} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SalesTrendsChart data={chartData} />
        </div>
        <div>
          <PaymentMethodsSection methods={paymentMethods} />
        </div>
      </div>
    </div>
  );
}
