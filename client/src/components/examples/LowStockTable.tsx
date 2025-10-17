import LowStockTable from '../LowStockTable';

export default function LowStockTableExample() {
  // TODO: Remove mock data
  const mockProducts = [
    { id: '1', name: 'Premium Widget', sku: 'WDG-001', stock: 5, reorderLevel: 10 },
    { id: '2', name: 'Basic Tool', sku: 'TL-102', stock: 3, reorderLevel: 15 },
    { id: '3', name: 'Pro Service Kit', sku: 'SK-203', stock: 8, reorderLevel: 20 },
  ];

  return (
    <div className="p-6 bg-background">
      <LowStockTable products={mockProducts} />
    </div>
  );
}
