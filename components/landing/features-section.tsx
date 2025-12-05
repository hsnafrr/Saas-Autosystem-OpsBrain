import { Bot, GitBranch, Database, Webhook, BarChart3, Shield } from "lucide-react"

const features = [
  {
    name: "AI Agent Engine",
    description:
      "Build custom AI agents with configurable models, prompts, tools, and memory. Support for GPT-4, Claude, and more.",
    icon: Bot,
  },
  {
    name: "Workflow Builder",
    description:
      "Visual drag-and-drop workflow builder with triggers, conditions, HTTP requests, and database actions.",
    icon: GitBranch,
  },
  {
    name: "RAG System",
    description: "Upload documents, build vector indexes, and give your agents access to your knowledge base.",
    icon: Database,
  },
  {
    name: "Webhooks & Integrations",
    description: "Connect with WhatsApp, Google Sheets, Stripe, and any webhook-enabled service.",
    icon: Webhook,
  },
  {
    name: "Real-time Monitoring",
    description: "Track agent runs, workflow executions, token usage, and costs in real-time.",
    icon: BarChart3,
  },
  {
    name: "Enterprise Security",
    description: "Multi-tenant isolation, RBAC, encrypted credentials, and SOC 2 compliance ready.",
    icon: Shield,
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wide">Features</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to build AI operations
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            From simple chatbots to complex multi-agent workflows, OpsBrain gives you the tools to build and scale.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="group relative rounded-xl border border-border bg-card p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{feature.name}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
