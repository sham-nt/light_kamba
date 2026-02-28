import { Eye, Shield, Cpu, Zap, Wifi } from "lucide-react"

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between mb-16">
          <div>
            <span className="text-xs font-mono text-muted-foreground tracking-wider">{"◆ CORE_CAPABILITIES"}</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 max-w-lg leading-tight">
              Intelligence you wear, not carry
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs hidden md:block">
            Built from scratch for on-face computing. Not a phone strapped to your head.
          </p>
        </div>

        {/* Top row features */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Real-Time Vision */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start justify-between mb-6">
              <span className="text-xs font-mono text-muted-foreground">FIELD</span>
              <span className="text-xs font-mono text-muted-foreground">VISION_ENGINE</span>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4 mb-6 flex items-center justify-center">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-accent flex items-center justify-center">
                  <Eye className="w-6 h-6 text-foreground" />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-[8px] font-mono text-primary-foreground">AI</span>
                </div>
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Real-Time Vision AI</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              See a sign in another language, scan a product, or identify a landmark. Kamba processes your field of view and responds instantly.
            </p>
          </div>

          {/* Ambient Audio */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start justify-between mb-6">
              <span className="text-xs font-mono text-muted-foreground">FIELD</span>
              <span className="text-xs font-mono text-muted-foreground">AUDIO_LAYER</span>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-1 justify-center">
                {[3, 5, 8, 12, 10, 7, 4, 6, 9, 11, 8, 5, 3].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-primary/60 rounded-full transition-all"
                    style={{ height: `${h * 3}px` }}
                  />
                ))}
              </div>
              <div className="flex justify-center mt-3">
                <span className="text-[10px] font-mono text-muted-foreground">VOICE_ACTIVE</span>
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Conversational AI</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ask Kamba anything hands-free. Get whispered answers through bone conduction audio without anyone around you hearing a thing.
            </p>
          </div>

          {/* Privacy */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-start justify-between mb-6">
              <span className="text-xs font-mono text-muted-foreground">FIELD</span>
              <span className="text-xs font-mono text-muted-foreground">PRIVACY_CORE</span>
            </div>
            <div className="bg-secondary/50 rounded-xl p-4 mb-6 flex items-center justify-center">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-accent flex items-center justify-center">
                  <Shield className="w-6 h-6 text-foreground" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-[8px] text-primary-foreground">ON</span>
                </div>
              </div>
            </div>
            <h3 className="font-semibold text-lg mb-2">Private by Architecture</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              On-device processing first. Your visual data never leaves the frame unless you explicitly allow it. A hardware kill switch for camera and mic.
            </p>
          </div>
        </div>

        {/* Bottom row features */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* On-Device Speed */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex gap-6">
              <div className="bg-secondary/50 rounded-xl p-4 flex-shrink-0">
                <div className="relative w-20 h-20 rounded-full border-4 border-accent flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-foreground" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-mono text-muted-foreground">METRIC</span>
                </div>
                <h3 className="font-semibold text-2xl mb-1">{"< 300ms Inference"}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Custom silicon designed for on-face AI. Runs our multimodal model locally so your glasses work even without a network connection.
                </p>
              </div>
            </div>
          </div>

          {/* Seamless Ecosystem */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex gap-6">
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-mono text-muted-foreground">ECOSYSTEM</span>
                </div>
                <h3 className="font-semibold text-2xl mb-1">Open App Platform</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Build apps for Kamba Frames. Our SDK lets developers create contextual overlays, AI agents, and ambient experiences for the real world.
                </p>
              </div>
              <div className="bg-secondary/50 rounded-xl p-4 flex-shrink-0 flex items-center justify-center">
                <div className="relative w-20 h-20 rounded-full border-4 border-accent flex items-center justify-center">
                  <Wifi className="w-8 h-8 text-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
