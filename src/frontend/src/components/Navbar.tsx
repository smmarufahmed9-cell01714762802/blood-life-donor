import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { NavLink } from "../types";

const NAV_LINKS: NavLink[] = [
  { label: "About Us", labelBn: "আমাদের সম্পর্কে", href: "#about" },
  { label: "Mission", labelBn: "আমাদের লক্ষ্য", href: "#mission" },
  { label: "Activities", labelBn: "কার্যক্রম", href: "#activities" },
  { label: "Contact", labelBn: "যোগাযোগ", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (const sectionId of sections.reverse()) {
        const el = document.getElementById(sectionId);
        if (el && el.getBoundingClientRect().top <= 80) {
          setActiveSection(sectionId);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-card-elevated border-b border-border"
          : "bg-card border-b border-border/60"
      }`}
      data-ocid="navbar"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-3 group"
          data-ocid="navbar.logo_link"
          aria-label="Blood Life Donor Society — Home"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-sm flex-shrink-0">
            <span className="text-base" role="img" aria-label="blood drop">
              🩸
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-foreground text-sm block group-hover:text-primary transition-colors duration-200">
              Blood Life Donor Society
            </span>
            <span className="font-body text-muted-foreground text-xs block">
              ব্লাড লাইফ ডোনার সোসাইটি
            </span>
          </div>
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all duration-200 ${
                activeSection === link.href.slice(1)
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
              data-ocid={`navbar.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
            >
              {link.label}
            </button>
          ))}
          <Button
            size="sm"
            onClick={() => scrollTo("#contact")}
            className="ml-2 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold shadow-sm"
            data-ocid="navbar.donate_button"
          >
            🩸 Donate Now
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          data-ocid="navbar.mobile_menu_toggle"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="md:hidden bg-card border-t border-border shadow-card-elevated"
          data-ocid="navbar.mobile_menu"
        >
          <nav
            className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-body font-medium transition-all duration-200 ${
                  activeSection === link.href.slice(1)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
                data-ocid={`navbar.mobile.${link.label.toLowerCase().replace(/\s+/g, "_")}_link`}
              >
                <span>{link.label}</span>
                <span className="text-xs text-muted-foreground">
                  {link.labelBn}
                </span>
              </button>
            ))}
            <Button
              onClick={() => scrollTo("#contact")}
              className="mt-2 w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-semibold"
              data-ocid="navbar.mobile_donate_button"
            >
              🩸 Donate Now — রক্তদান করুন
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
