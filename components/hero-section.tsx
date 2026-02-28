import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground border border-border rounded-full px-3 py-1">
              <span>LIGHT-KAMBA LABS -- STEALTH BUILD</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-balance">
              AI that lives
              <br />
              on your face.
            </h1>

            <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
              Intelligent glasses that see what you see, understand context in
              real time, and surface the right information before you ask.
              Light-Kamba is the lighthouse for your everyday.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-3">
              <button className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                Request Early Access
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-full text-sm font-medium hover:bg-secondary transition-colors">
                Read the Manifesto
              </button>
            </div>
          </div>

          {/* Right visual -- AI Glasses mockup */}
          <div className="relative">
            <div className="relative bg-secondary/50 rounded-3xl p-8 border border-border/50">
              {/* Top labels */}
              <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-4">
                <span>NO.01 -- DEVICE:KAMBA_FRAME</span>
                <span>AI_LINK ACTIVE</span>
              </div>

              {/* Glasses frame illustration */}
              <div className="bg-[#1e3a5f] rounded-2xl p-6 my-4 mx-auto max-w-sm relative">
                <div className="flex justify-between text-[8px] text-primary-foreground/70 font-mono mb-3 px-2">
                  <span>KAMBA OS</span>
                  <span>AMBIENT AWARE</span>
                </div>
                {/* Simplified glasses shape */}
                <div className="flex items-center justify-center py-6">
                  <div className="flex items-center gap-1">
                    {/* Left arm */}
                    <div className="w-10 h-1 bg-primary-foreground/30 rounded-l-full" />
                    {/* Left lens */}
                    <div className="w-16 h-10 border-2 border-primary-foreground/60 rounded-lg flex items-center justify-center relative">
                      <div className="absolute inset-1 bg-primary-foreground/5 rounded" />
                      <span className="text-[8px] font-mono text-primary-foreground/50">
                        L
                      </span>
                    </div>
                    {/* Bridge */}
                    <div className="w-4 h-1.5 bg-primary-foreground/40 rounded" />
                    {/* Right lens */}
                    <div className="w-16 h-10 border-2 border-primary-foreground/60 rounded-lg flex items-center justify-center relative">
                      <div className="absolute inset-1 bg-primary-foreground/5 rounded" />
                      <span className="text-[8px] font-mono text-primary-foreground/50">
                        R
                      </span>
                    </div>
                    {/* Right arm */}
                    <div className="w-10 h-1 bg-primary-foreground/30 rounded-r-full" />
                  </div>
                </div>
                {/* Status indicators */}
                <div className="flex items-center justify-center gap-4 mt-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[8px] font-mono text-primary-foreground/60">
                      CAMERA
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[8px] font-mono text-primary-foreground/60">
                      MIC
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-[8px] font-mono text-primary-foreground/60">
                      AI
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating context cards */}
              <div className="absolute -left-4 top-20 bg-[#fffef0] p-3 rounded shadow-sm rotate-[-3deg] border border-amber-100 w-36">
                <p className="text-xs font-mono text-foreground/80">
                  CONTEXT_INPUT
                </p>
                <p className="text-sm font-serif italic mt-1">
                  {'"What\'s that building?"'}
                </p>
              </div>

              <div className="absolute -right-2 top-28 space-y-2">
                <div className="bg-card border border-border rounded-xl p-3 shadow-sm max-w-[190px]">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-[8px] font-mono text-primary">
                        AI
                      </span>
                    </div>
                    <span className="text-xs font-medium">Kamba</span>
                    <span className="text-[10px] text-muted-foreground">
                      0.3s
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {
                      "That's the Transamerica Pyramid, built in 1972. Want directions or historical context?"
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
