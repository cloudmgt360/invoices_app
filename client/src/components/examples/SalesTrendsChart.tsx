import SalesTrendsChart from '../SalesTrendsChart';

export default function SalesTrendsChartExample() {
  // TODO: Remove mock data
  const mockData = [
    { date: 'Jan 1', sales: 4000, profit: 2400 },
    { date: 'Jan 5', sales: 3000, profit: 1398 },
    { date: 'Jan 10', sales: 2000, profit: 9800 },
    { date: 'Jan 15', sales: 2780, profit: 3908 },
    { date: 'Jan 20', sales: 1890, profit: 4800 },
    { date: 'Jan 25', sales: 2390, profit: 3800 },
    { date: 'Jan 30', sales: 3490, profit: 4300 },
  ];

  return (
    <div className="p-6 bg-background">
      <SalesTrendsChart data={mockData} />
    </div>
  );
}
