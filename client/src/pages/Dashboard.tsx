import { DollarSign, ShoppingCart, TrendingUp, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import MetricCard from "@/components/MetricCard";
import RecentTransactionsTable from "@/components/RecentTransactionsTable";
import LowStockTable from "@/components/LowStockTable";
import SalesTrendsChart from "@/components/SalesTrendsChart";
import PaymentMethodsSection from "@/components/PaymentMethodsSection";
import type { Transaction, Product } from "@shared/schema";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: metricsData, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: transactions = [], isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: lowStockProducts = [], isLoading: lowStockLoading } = useQuery<Product[]>({
    queryKey: ["/api/products/low-stock"],
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  const metrics = metricsData ? [
    { title: "Total Sales", value: formatCurrency((metricsData as any).totalSales || 0), icon: DollarSign, trend: { value: 0, isPositive: true }, iconColor: "text-chart-1" },
    { title: "Total Transactions", value: ((metricsData as any).totalTransactions || 0).toString(), icon: ShoppingCart, trend: { value: 0, isPositive: true }, iconColor: "text-primary" },
    { title: "Profit", value: formatCurrency((metricsData as any).profit || 0), icon: TrendingUp, trend: { value: 0, isPositive: true }, iconColor: "text-chart-2" },
    { title: "Items Sold", value: ((metricsData as any).itemsSold || 0).toString(), icon: Package, trend: { value: 0, isPositive: true }, iconColor: "text-chart-3" },
  ] : [];

  const formattedTransactions = transactions.slice(0, 5).map(t => ({
    id: t.id,
    customer: t.customerId || 'N/A',
    amount: parseFloat(t.amount),
    status: t.status === 'completed' ? 'paid' as const : 'pending' as const,
    date: format(new Date(t.transactionDate), 'MMM dd, yyyy'),
    invoiceNumber: t.invoiceId ? `INV-${t.invoiceId.slice(0, 6)}` : `TXN-${t.id.slice(0, 6)}`,
  }));

  const chartData = [
    { date: 'Jan 1', sales: 0, profit: 0 },
  ];

  const paymentMethods = [
    { id: '1', name: 'Credit Card', icon: 'card' as const, amount: 0, percentage: 0 },
    { id: '2', name: 'Cash', icon: 'cash' as const, amount: 0, percentage: 0 },
    { id: '3', name: 'Digital Wallet', icon: 'digital' as const, amount: 0, percentage: 0 },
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
        {metricsLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))
        ) : (
          metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {transactionsLoading ? (
            <Skeleton className="h-96" />
          ) : (
            <RecentTransactionsTable transactions={formattedTransactions} />
          )}
        </div>
        <div>
          {lowStockLoading ? (
            <Skeleton className="h-96" />
          ) : (
            <LowStockTable products={lowStockProducts} />
          )}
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
