import Link from "next/link"

function LighthouseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Light beams */}
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="7" y1="3" x2="8.5" y2="4.5" />
      <line x1="17" y1="3" x2="15.5" y2="4.5" />
      {/* Lamp */}
      <rect x="10" y="4" width="4" height="3" rx="0.5" />
      {/* Tower body */}
      <path d="M9 7 L7 22 L17 22 L15 7 Z" />
      {/* Horizontal bands */}
      <line x1="8.4" y1="12" x2="15.6" y2="12" />
      <line x1="7.7" y1="17" x2="16.3" y2="17" />
      {/* Base */}
      <line x1="5" y1="22" x2="19" y2="22" />
    </svg>
  )
}

export { LighthouseIcon }

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 border-2 border-foreground rounded-sm flex items-center justify-center">
            <LighthouseIcon className="w-4 h-4" />
          </div>
          <span className="font-serif text-lg tracking-tight">Light-Kamba</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#vision" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Vision
          </Link>
          <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="#team" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Team
          </Link>
        </nav>

        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
          Join Waitlist
        </button>
      </div>
    </header>
  )
}
