import { BillingOverview } from "@/components/billing/billing-overview"
import { UsageMetrics } from "@/components/billing/usage-metrics"
import { InvoiceHistory } from "@/components/billing/invoice-history"

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Billing</h1>
        <p className="text-muted-foreground">Manage your subscription and view usage.</p>
      </div>

      <BillingOverview />
      <UsageMetrics />
      <InvoiceHistory />
    </div>
  )
}
