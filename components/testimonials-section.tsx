export default function TeamSection() {
  const team = [
    {
      id: "LK-001",
      name: "Amara Osei",
      role: "CEO & CO-FOUNDER",
      bio: "Former ML lead at a top AR hardware lab. Obsessed with making AI invisible and useful. Believes the best interface is no interface.",
    },
    {
      id: "LK-002",
      name: "Daniel Reeves",
      role: "CTO & CO-FOUNDER",
      bio: "Built custom silicon for on-device inference at a stealth robotics company. Thinks in transistors and ships in weeks.",
    },
    {
      id: "LK-003",
      name: "Sofia Kwan",
      role: "HEAD OF DESIGN",
      bio: "Led product design for wearable devices at a major consumer hardware company. Advocates for technology that disappears into daily life.",
    },
  ]

  const advisors = [
    {
      id: "ADV-001",
      name: "Dr. James Holden",
      role: "ADVISOR -- OPTICS",
      note: "Professor of computational optics. 20+ patents in micro-display technology.",
    },
    {
      id: "ADV-002",
      name: "Priya Sharma",
      role: "ADVISOR -- AI",
      note: "Former research scientist focused on multimodal models and efficient edge inference.",
    },
  ]

  return (
    <section id="team" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-start justify-between mb-16">
          <div>
            <span className="text-xs font-mono text-muted-foreground tracking-wider">{"◆ THE_CREW"}</span>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 max-w-md leading-tight">
              Small team, big lighthouse
            </h2>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs hidden md:block">
            We iterate fast, ship faster, and believe the future is worn on your face.
          </p>
        </div>

        {/* Core team */}
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((member) => (
            <div key={member.id} className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-muted-foreground">CREW</span>
                <span className="text-xs font-mono text-primary">{member.id}</span>
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <span className="text-lg font-serif text-primary">{member.name.charAt(0)}</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-6">{member.bio}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{member.name}</p>
                  <p className="text-xs font-mono text-muted-foreground">{member.role}</p>
                </div>
                <div className="w-4 h-4 border border-border rounded flex items-center justify-center">
                  <span className="text-[8px]">{"↗"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Advisors row */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {advisors.map((advisor) => (
            <div key={advisor.id} className="bg-card border border-border rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-muted-foreground">ADVISOR</span>
                <span className="text-xs font-mono text-primary">{advisor.id}</span>
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <span className="text-lg font-serif text-primary">{advisor.name.charAt(0)}</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-6">{advisor.note}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{advisor.name}</p>
                  <p className="text-xs font-mono text-muted-foreground">{advisor.role}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Join us CTA */}
          <div className="bg-secondary/50 border border-dashed border-border rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center mb-3">
              <span className="text-lg">+</span>
            </div>
            <span className="text-sm font-mono text-muted-foreground">JOIN THE CREW</span>
            <p className="text-sm text-muted-foreground mt-1">{"We're hiring engineers and dreamers."}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
