"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { MessageSquare, Sheet, CreditCard, Webhook, Slack, Globe, Plus, Settings } from "lucide-react"
import { cn } from "@/lib/utils"

const integrations = [
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    description: "Send and receive WhatsApp messages",
    icon: MessageSquare,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    connected: true,
    status: "active",
  },
  {
    id: "google_sheets",
    name: "Google Sheets",
    description: "Read and write to spreadsheets",
    icon: Sheet,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    connected: true,
    status: "active",
  },
  {
    id: "stripe",
    name: "Stripe",
    description: "Process payments and subscriptions",
    icon: CreditCard,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    connected: false,
    status: "disconnected",
  },
  {
    id: "slack",
    name: "Slack",
    description: "Send notifications to channels",
    icon: Slack,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    connected: true,
    status: "active",
  },
  {
    id: "webhook",
    name: "Custom Webhook",
    description: "Connect to any HTTP endpoint",
    icon: Webhook,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    connected: false,
    status: "disconnected",
  },
  {
    id: "notion",
    name: "Notion",
    description: "Sync with Notion databases",
    icon: Globe,
    color: "text-gray-500",
    bgColor: "bg-gray-500/10",
    connected: false,
    status: "disconnected",
  },
]

export function IntegrationsList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {integrations.map((integration) => (
        <Card key={integration.id} className="hover:border-primary/50 transition-colors">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg", integration.bgColor)}>
                <integration.icon className={cn("h-6 w-6", integration.color)} />
              </div>
              <Switch checked={integration.connected} />
            </div>

            <div className="mt-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{integration.name}</h3>
                <Badge variant={integration.connected ? "default" : "secondary"}>
                  {integration.connected ? "Connected" : "Not connected"}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{integration.description}</p>
            </div>

            <div className="mt-4 flex gap-2">
              {integration.connected ? (
                <>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Settings className="mr-2 h-3 w-3" />
                    Configure
                  </Button>
                </>
              ) : (
                <Button size="sm" className="flex-1">
                  <Plus className="mr-2 h-3 w-3" />
                  Connect
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
