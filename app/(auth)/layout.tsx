import type React from "react"
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">{children}</div>
      </div>

      {/* Right side - Branding */}
      <div className="hidden lg:flex lg:flex-1 relative bg-secondary/30 border-l border-border items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
        </div>
        <div className="relative text-center p-12">
          <div className="flex justify-center mb-8">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
              <span className="text-2xl font-bold text-primary-foreground">M</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Morfosa OpsBrain</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-sm mx-auto">
            Build, deploy, and scale AI agents with powerful workflow automation.
          </p>

          <div className="mt-12 grid gap-4 text-left max-w-sm mx-auto">
            {[
              "Create custom AI agents in minutes",
              "Visual workflow builder",
              "RAG-powered knowledge base",
              "Enterprise-grade security",
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                  <svg className="h-3 w-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
