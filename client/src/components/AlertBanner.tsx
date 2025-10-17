import { AlertCircle, CheckCircle, DollarSign, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AlertBanner() {
  return (
    <div className="bg-destructive text-destructive-foreground px-4 py-2 flex items-center justify-between gap-4">
      <div className="flex items-center gap-6 flex-1 overflow-x-auto">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <AlertCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Welcome to TechVendor Communication Dashboard</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <CheckCircle className="w-4 h-4" />
          <span className="text-sm">Stay connected with your team</span>
        </div>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <DollarSign className="w-4 h-4" />
          <span className="text-sm">Boost your productivity</span>
        </div>
      </div>
      <Button 
        variant="ghost" 
        size="icon" 
        className="text-destructive-foreground hover:bg-destructive-foreground/20 shrink-0"
        data-testid="button-close-alert"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}
