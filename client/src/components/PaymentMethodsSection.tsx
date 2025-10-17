import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Banknote, Smartphone } from "lucide-react";

interface PaymentMethod {
  id: string;
  name: string;
  icon: 'card' | 'cash' | 'digital';
  amount: number;
  percentage: number;
}

interface PaymentMethodsSectionProps {
  methods: PaymentMethod[];
}

export default function PaymentMethodsSection({ methods }: PaymentMethodsSectionProps) {
  const getIcon = (type: PaymentMethod['icon']) => {
    switch (type) {
      case 'card':
        return CreditCard;
      case 'cash':
        return Banknote;
      case 'digital':
        return Smartphone;
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">Payment Methods</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {methods.map((method) => {
            const Icon = getIcon(method.icon);
            return (
              <div key={method.id} className="flex items-center justify-between" data-testid={`payment-${method.id}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-md bg-primary/10">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{method.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">${method.amount.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{method.percentage}%</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
