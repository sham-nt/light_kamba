export default function WorkflowSection() {
  const steps = [
    {
      number: "01",
      title: "You Look",
      description: "The camera sees what you see. No tapping, no swiping, no pulling out a phone.",
      visual: "look",
    },
    {
      number: "02",
      title: "Kamba Understands",
      description: "On-device AI processes your visual and audio context in under a second.",
      visual: "process",
    },
    {
      number: "03",
      title: "Info Surfaces",
      description: "A discreet overlay or voice whisper delivers the answer you need, nothing more.",
      visual: "surface",
    },
    {
      number: "04",
      title: "You Move On",
      description: "No friction. No screen time. Just augmented living at the speed of thought.",
      visual: "done",
    },
  ]

  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between mb-16">
          <div>
            <span className="text-xs font-mono text-muted-foreground tracking-wider">{"◆ HOW_IT_WORKS"}</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 max-w-md leading-tight">
              From glance to answer in under a second.
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs hidden md:block">
            No app to open. No screen to check. The world is your interface.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              <div className="bg-card border border-border rounded-2xl p-6 h-full">
                <div className="aspect-square bg-secondary/50 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  {step.visual === "look" && (
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-4 border-primary/30 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full border-2 border-primary/60 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-primary" />
                        </div>
                      </div>
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-accent rounded-full flex items-center justify-center">
                        <span className="text-[8px] font-mono">REC</span>
                      </div>
                    </div>
                  )}
                  {step.visual === "process" && (
                    <div className="space-y-2 w-full px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <div className="h-2 bg-border rounded flex-1" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary/60 animate-pulse" style={{ animationDelay: "0.2s" }} />
                        <div className="h-2 bg-border rounded w-3/4" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary/40 animate-pulse" style={{ animationDelay: "0.4s" }} />
                        <div className="h-2 bg-border rounded w-2/3" />
                      </div>
                      <div className="mt-3 text-center">
                        <span className="text-[10px] font-mono text-primary">INFERENCE_ACTIVE</span>
                      </div>
                    </div>
                  )}
                  {step.visual === "surface" && (
                    <div className="bg-card border border-border rounded-lg p-3 shadow-sm w-4/5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono text-muted-foreground">OVERLAY</span>
                        <span className="text-[10px] font-mono text-primary">LIVE</span>
                      </div>
                      <div className="space-y-1">
                        <div className="h-1.5 bg-primary/20 rounded w-full" />
                        <div className="h-1.5 bg-primary/15 rounded w-4/5" />
                        <div className="h-1.5 bg-primary/10 rounded w-3/4" />
                      </div>
                    </div>
                  )}
                  {step.visual === "done" && (
                    <div className="text-center">
                      <div className="inline-flex items-center gap-2 bg-accent/50 rounded-full px-4 py-2">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs font-mono">SEAMLESS</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-mono text-muted-foreground">{step.number}</span>
                </div>
                <h3 className="font-medium text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 border-t border-dashed border-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
