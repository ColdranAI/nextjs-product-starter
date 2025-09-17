import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth-utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  IconCreditCard, 
  IconReceipt, 
  IconCrown, 
  IconDownload,
  IconPlus,
  IconCheck,
  IconX,
  IconCalendar,
  IconCurrencyDollar
} from "@tabler/icons-react";

export default async function BillingPage() {
  const user = await getUser();

  if (!user) {
    redirect("/auth/login");
  }

  // Mock data - in a real app, this would come from your billing provider (Stripe, etc.)
  const subscription = {
    plan: "Pro",
    status: "active",
    price: 29,
    interval: "month",
    nextBilling: "2024-02-15",
    features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom integrations"]
  };

  const paymentMethods = [
    {
      id: "pm_1",
      type: "card",
      brand: "visa",
      last4: "4242",
      expiryMonth: 12,
      expiryYear: 2025,
      isDefault: true
    },
    {
      id: "pm_2", 
      type: "card",
      brand: "mastercard",
      last4: "5555",
      expiryMonth: 8,
      expiryYear: 2026,
      isDefault: false
    }
  ];

  const invoices = [
    {
      id: "inv_1",
      date: "2024-01-15",
      amount: 29,
      status: "paid",
      downloadUrl: "#"
    },
    {
      id: "inv_2",
      date: "2023-12-15", 
      amount: 29,
      status: "paid",
      downloadUrl: "#"
    },
    {
      id: "inv_3",
      date: "2023-11-15",
      amount: 29,
      status: "paid", 
      downloadUrl: "#"
    }
  ];

  const plans = [
    {
      name: "Free",
      price: 0,
      interval: "month",
      features: ["5 projects", "Basic analytics", "Community support"],
      current: false
    },
    {
      name: "Pro",
      price: 29,
      interval: "month", 
      features: ["Unlimited projects", "Advanced analytics", "Priority support", "Custom integrations"],
      current: true
    },
    {
      name: "Enterprise",
      price: 99,
      interval: "month",
      features: ["Everything in Pro", "SSO integration", "Dedicated support", "Custom contracts"],
      current: false
    }
  ];

  return (
    <div className="container mx-auto max-w-6xl py-8 px-6">
      <div className="space-y-3 mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Billing & Subscription</h1>
        <p className="text-muted-foreground">
          Manage your subscription, payment methods, and billing history.
        </p>
      </div>

      <Separator className="mb-10" />

      <div className="space-y-20">
        {/* Current Subscription */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <IconCrown className="h-5 w-5" />
              Current Subscription
            </h2>
            <p className="text-muted-foreground text-sm">
              Your current plan and billing information.
            </p>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    {subscription.plan} Plan
                    <Badge variant={subscription.status === "active" ? "default" : "secondary"}>
                      {subscription.status}
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    ${subscription.price}/{subscription.interval} • Next billing: {subscription.nextBilling}
                  </CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">${subscription.price}</div>
                  <div className="text-sm text-muted-foreground">per {subscription.interval}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Plan Features</h4>
                  <ul className="space-y-1">
                    {subscription.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <IconCheck className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex gap-3 pt-4">
                  <Button variant="outline">Change Plan</Button>
                  <Button variant="outline">Cancel Subscription</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Methods */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <IconCreditCard className="h-5 w-5" />
              Payment Methods
            </h2>
            <p className="text-muted-foreground text-sm">
              Manage your payment methods and billing information.
            </p>
          </div>

          <div className="space-y-4">
            {paymentMethods.map((method) => (
              <Card key={method.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center">
                        <IconCreditCard className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium capitalize">{method.brand}</span>
                          <span className="text-muted-foreground">•••• {method.last4}</span>
                          {method.isDefault && (
                            <Badge variant="secondary" className="text-xs">Default</Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Expires {method.expiryMonth}/{method.expiryYear}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!method.isDefault && (
                        <Button variant="outline" size="sm">Set as Default</Button>
                      )}
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Remove</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Card className="border-dashed">
              <CardContent className="p-6">
                <div className="flex items-center justify-center">
                  <Button variant="outline" className="flex items-center gap-2">
                    <IconPlus className="h-4 w-4" />
                    Add Payment Method
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Billing History */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <IconReceipt className="h-5 w-5" />
              Billing History
            </h2>
            <p className="text-muted-foreground text-sm">
              Download your invoices and view payment history.
            </p>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="divide-y">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <IconReceipt className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-medium">Invoice #{invoice.id}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <IconCalendar className="h-3 w-3" />
                          {invoice.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-medium flex items-center gap-1">
                          <IconCurrencyDollar className="h-4 w-4" />
                          {invoice.amount}
                        </div>
                        <Badge variant={invoice.status === "paid" ? "default" : "secondary"} className="text-xs">
                          {invoice.status}
                        </Badge>
                      </div>
                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                        <IconDownload className="h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Available Plans */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Available Plans</h2>
            <p className="text-muted-foreground text-sm">
              Choose the plan that best fits your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card key={plan.name} className={plan.current ? "border-primary" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      {plan.name}
                      {plan.current && <Badge>Current</Badge>}
                    </CardTitle>
                  </div>
                  <div className="text-3xl font-bold">
                    ${plan.price}
                    <span className="text-sm font-normal text-muted-foreground">/{plan.interval}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <IconCheck className="h-4 w-4 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full" 
                    variant={plan.current ? "outline" : "default"}
                    disabled={plan.current}
                  >
                    {plan.current ? "Current Plan" : "Upgrade"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}