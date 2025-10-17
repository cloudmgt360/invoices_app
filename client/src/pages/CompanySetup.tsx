import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

export default function CompanySetup() {
  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const { toast } = useToast();
  const { refreshUser } = useAuth();

  const createCompanyMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/companies", {
        name: companyName,
        email: companyEmail,
      });
      return response.json();
    },
    onSuccess: async () => {
      toast({
        title: "Success",
        description: "Company created successfully",
      });
      // Refresh user data to get the updated company information
      await refreshUser();
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCompanyMutation.mutate();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome! Set up your company</CardTitle>
          <CardDescription>
            Let's get your business set up on INVOICE & QUOTES
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company Name</Label>
              <Input
                id="company-name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Acme Corp"
                required
                data-testid="input-company-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company-email">Company Email</Label>
              <Input
                id="company-email"
                type="email"
                value={companyEmail}
                onChange={(e) => setCompanyEmail(e.target.value)}
                placeholder="contact@acmecorp.com"
                required
                data-testid="input-company-email"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full"
              disabled={createCompanyMutation.isPending}
              data-testid="button-create-company"
            >
              {createCompanyMutation.isPending ? "Creating..." : "Create Company"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
