import RecentTransactionsTable from '../RecentTransactionsTable';

export default function RecentTransactionsTableExample() {
  // TODO: Remove mock data
  const mockTransactions = [
    { id: '1', customer: 'Acme Corp', amount: 5420, status: 'paid' as const, date: '2024-01-15', invoiceNumber: 'INV-001' },
    { id: '2', customer: 'TechStart Inc', amount: 3200, status: 'pending' as const, date: '2024-01-14', invoiceNumber: 'INV-002' },
    { id: '3', customer: 'Global Solutions', amount: 8900, status: 'paid' as const, date: '2024-01-13', invoiceNumber: 'INV-003' },
  ];

  return (
    <div className="p-6 bg-background">
      <RecentTransactionsTable transactions={mockTransactions} />
    </div>
  );
}
