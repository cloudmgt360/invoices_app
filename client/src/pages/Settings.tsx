import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { Separator } from "@/components/ui/separator";
import { CreditCard } from "lucide-react";
import { Link } from "wouter";

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and company settings</p>
      </div>

      <Separator />

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Subscription</CardTitle>
            <CardDescription>Manage your subscription plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Current Plan</Label>
                <div className="flex items-center gap-2">
                  <Badge variant="default" data-testid="badge-subscription-plan">
                    {user?.company?.subscriptionPlan || 'Free'}
                  </Badge>
                  <Badge 
                    variant={user?.company?.subscriptionStatus === 'active' ? 'default' : 'secondary'}
                    data-testid="badge-subscription-status"
                  >
                    {user?.company?.subscriptionStatus || 'Trial'}
                  </Badge>
                </div>
              </div>
              {user?.company?.subscriptionStatus !== 'active' && (
                <Link href="/subscribe">
                  <Button data-testid="button-upgrade-subscription">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Company Information</CardTitle>
            <CardDescription>View your company details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="company-name">Company Name</Label>
              <Input 
                id="company-name" 
                value={user?.company?.name || ''} 
                disabled 
                data-testid="input-company-name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="company-currency">Currency</Label>
              <Input 
                id="company-currency" 
                value={(user?.company as any)?.currency || 'USD'} 
                disabled 
                data-testid="input-company-currency"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>User Profile</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="first-name">First Name</Label>
              <Input 
                id="first-name" 
                value={user?.firstName || ''} 
                disabled 
                data-testid="input-first-name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="last-name">Last Name</Label>
              <Input 
                id="last-name" 
                value={user?.lastName || ''} 
                disabled 
                data-testid="input-last-name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                value={user?.email || ''} 
                disabled 
                data-testid="input-email"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
