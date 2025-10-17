import PaymentMethodsSection from '../PaymentMethodsSection';

export default function PaymentMethodsSectionExample() {
  // TODO: Remove mock data
  const mockMethods = [
    { id: '1', name: 'Credit Card', icon: 'card' as const, amount: 28500, percentage: 63 },
    { id: '2', name: 'Cash', icon: 'cash' as const, amount: 12300, percentage: 27 },
    { id: '3', name: 'Digital Wallet', icon: 'digital' as const, amount: 4500, percentage: 10 },
  ];

  return (
    <div className="p-6 bg-background">
      <PaymentMethodsSection methods={mockMethods} />
    </div>
  );
}
