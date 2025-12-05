"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, CreditCard, Zap } from "lucide-react"

const currentPlan = {
  name: "Pro",
  price: "$49",
  period: "month",
  features: [
    "20 AI Agents",
    "50 Workflows",
    "500K tokens/month",
    "5GB storage",
    "RAG system access",
    "Priority support",
  ],
}

export function BillingOverview() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>Your active subscription</CardDescription>
            </div>
            <Badge className="text-sm">{currentPlan.name}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold">{currentPlan.price}</span>
            <span className="text-muted-foreground">/{currentPlan.period}</span>
          </div>

          <ul className="space-y-2">
            {currentPlan.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 bg-transparent">
              <Zap className="mr-2 h-4 w-4" />
              Upgrade Plan
            </Button>
            <Button variant="ghost">Cancel</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>Manage your payment details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 rounded-lg border border-border">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">Visa ending in 4242</p>
                <p className="text-sm text-muted-foreground">Expires 12/2026</p>
              </div>
            </div>
            <Badge variant="outline">Default</Badge>
          </div>

          <Button variant="outline" className="w-full bg-transparent">
            <CreditCard className="mr-2 h-4 w-4" />
            Update Payment Method
          </Button>

          <div className="p-4 rounded-lg bg-secondary/50">
            <p className="text-sm text-muted-foreground">
              Next billing date: <strong className="text-foreground">February 1, 2025</strong>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
