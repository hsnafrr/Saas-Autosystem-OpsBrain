import { IntegrationsList } from "@/components/integrations/integrations-list"

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Integrations</h1>
        <p className="text-muted-foreground">Connect external services and APIs to your workflows.</p>
      </div>

      <IntegrationsList />
    </div>
  )
}
