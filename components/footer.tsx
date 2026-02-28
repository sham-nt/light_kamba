import { LighthouseIcon } from "./header";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 border-2 border-foreground rounded-sm flex items-center justify-center">
                <LighthouseIcon className="w-3 h-3" />
              </div>
              <span className="font-serif">Light-Kamba.</span>
            </div>
            <p className="text-xs font-mono text-muted-foreground">
              AMBIENT INTELLIGENCE
              <br />
              WORN, NOT CARRIED
            </p>
            <p className="text-xs font-mono text-muted-foreground mt-4">
              {"◆ STEALTH MODE ACTIVE"}
            </p>
          </div>

          {/* Directory */}
          <div>
            <h4 className="text-xs font-mono text-muted-foreground mb-4">
              DIRECTORY
            </h4>
            <ul className="space-y-2">
              {["Vision", "Features", "Team", "Careers"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-mono text-muted-foreground mb-4">
              LEGAL
            </h4>
            <ul className="space-y-2">
              {["Privacy_Policy", "Terms_of_Service", "Security"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-primary transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Status */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-mono text-muted-foreground mb-4">
              BUILD_STATUS
            </h4>
            <div className="bg-secondary/50 rounded-xl p-4 font-mono text-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground">LIGHT-KAMBA LABS</span>
              </div>
              <div className="space-y-1">
                <p className="text-primary">KAMBA_FRAME</p>
                <p className="text-muted-foreground">
                  Shipping prototypes. Stay tuned.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mt-12 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            {"©2025 LIGHT-KAMBA LABS INC."}
          </p>
          <p className="text-xs text-muted-foreground">
            A LIGHTHOUSE FOR YOUR EVERYDAY.
          </p>
        </div>
      </div>
    </footer>
  );
}
