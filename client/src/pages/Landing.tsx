import { Button } from "@/components/ui/button";
import { FileText, TrendingUp, Package, Users } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="max-w-4xl w-full text-center space-y-8">
          <div className="space-y-4">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-lg bg-primary flex items-center justify-center">
                <FileText className="w-12 h-12 text-primary-foreground" />
              </div>
            </div>
            <h1 className="text-5xl font-bold tracking-tight">
              INVOICE & QUOTES
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional invoice and quote management system with multi-tenant support, 
              inventory tracking, and comprehensive business analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 rounded-lg bg-card border border-border">
              <TrendingUp className="w-8 h-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Business Analytics</h3>
              <p className="text-sm text-muted-foreground">
                Track sales, profits, and performance metrics in real-time
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <Package className="w-8 h-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Inventory Management</h3>
              <p className="text-sm text-muted-foreground">
                Manage products, track stock levels, and get low stock alerts
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card border border-border">
              <Users className="w-8 h-8 text-primary mb-3 mx-auto" />
              <h3 className="font-semibold mb-2">Multi-Tenant</h3>
              <p className="text-sm text-muted-foreground">
                Complete data isolation for each company with role-based access
              </p>
            </div>
          </div>

          <div className="pt-8">
            <Button 
              size="lg" 
              onClick={() => window.location.href = '/api/login'}
              data-testid="button-login"
            >
              Get Started
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Sign in with your Replit account to continue
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
