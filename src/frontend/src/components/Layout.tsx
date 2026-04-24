import type { ReactNode } from "react";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
    </div>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Mission", href: "#mission" },
    { label: "Activities", href: "#activities" },
    { label: "Contact", href: "#contact" },
  ];

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      {/* Top section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xl" role="img" aria-label="blood drop">
                🩸
              </span>
            </div>
            <div>
              <p className="font-display font-bold text-foreground text-sm leading-tight">
                Blood Life
              </p>
              <p className="font-display font-bold text-foreground text-sm leading-tight">
                Donor Society
              </p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm font-body leading-relaxed">
            রক্তদানে জীবন বাঁচাই,
            <br />
            আশার আলো ছড়াই।
          </p>
          <p className="text-muted-foreground text-xs font-body italic">
            Save Life • Donate Blood • Spread Hope
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm mb-4 uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <button
                  type="button"
                  onClick={() => handleScroll(link.href)}
                  className="text-muted-foreground hover:text-primary text-sm font-body transition-colors duration-200"
                  data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display font-semibold text-foreground text-sm mb-4 uppercase tracking-wider">
            যোগাযোগ করুন
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground font-body">
            <li className="flex items-center gap-2">
              <span>📞</span>
              <span>+880 1700-000000</span>
            </li>
            <li className="flex items-center gap-2">
              <span>✉️</span>
              <span>info@bloodlifedonor.org</span>
            </li>
            <li className="flex items-center gap-2">
              <span>📍</span>
              <span>বাংলাদেশ</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border bg-muted/40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-body">
          <span>© {year} Blood Life Donor Society. সর্বস্বত্ব সংরক্ষিত।</span>
          <span>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
