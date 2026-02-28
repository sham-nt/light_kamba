import { ArrowRight } from "lucide-react"

export default function VisionSection() {
  return (
    <section id="vision" className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-muted-foreground tracking-wider">{"◆ THE_VISION"}</span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-4 text-balance">
            A lighthouse for
            <br />
            human attention
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="bg-[#fffef0] px-3 py-1 rounded shadow-sm rotate-[-2deg] border border-amber-100">
              <span className="text-xs font-mono">FOUNDED_2025</span>
            </div>
            <p className="text-muted-foreground text-sm">Stealth mode. Building in public soon.</p>
            <div className="bg-[#fffef0] px-3 py-1 rounded shadow-sm rotate-[2deg] border border-amber-100">
              <span className="text-xs font-mono">PRE_SEED</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* The Problem */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="mb-6">
              <span className="text-xs font-mono text-muted-foreground">THE PROBLEM</span>
              <h3 className="font-serif text-2xl mt-3">Screens stole our eyes</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              We spend 7+ hours a day staring at rectangles. Every notification pulls us out of the real world. The phone was revolutionary, but it was never the endgame.
            </p>
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-serif text-primary">7h</span>
                <div className="flex-1">
                  <div className="h-2 bg-primary/30 rounded-full">
                    <div className="h-2 bg-primary rounded-full w-[70%]" />
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground mt-1 block">AVG DAILY SCREEN TIME</span>
                </div>
              </div>
            </div>
          </div>

          {/* Our Bet */}
          <div className="bg-card border border-primary shadow-lg rounded-2xl p-6 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-mono px-3 py-1 rounded-full">
              {"◆ OUR BET"}
            </div>
            <div className="mb-6">
              <span className="text-xs font-mono text-muted-foreground">THE THESIS</span>
              <h3 className="font-serif text-2xl mt-3">AI belongs on your face</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              The next computing platform is not on your wrist or in your pocket. It sits where your eyes already are. Lightweight frames with powerful on-device AI that augments reality without replacing it.
            </p>
            <button className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
              Read Our Thesis
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* The Future */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="mb-6">
              <span className="text-xs font-mono text-muted-foreground">THE FUTURE</span>
              <h3 className="font-serif text-2xl mt-3">Ambient intelligence</h3>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Imagine never being lost, never misunderstanding a language, never forgetting a name. Kamba Frames make your world legible, navigable, and deeply personal.
            </p>
            <div className="bg-secondary/50 rounded-xl p-4">
              <div className="space-y-2">
                {["Translation in real-time", "Navigation by sight", "Face & context memory", "Hands-free everything"].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-xs font-mono text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
