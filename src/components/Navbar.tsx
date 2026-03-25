import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SHOP_NAME, NAV_LINKS } from "@/data/constants";

const leftLinks = NAV_LINKS.slice(0, 3);
const rightLinks = NAV_LINKS.slice(3);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none">
      <motion.nav
        className="pointer-events-auto max-w-6xl mx-auto rounded-full border backdrop-blur-xl px-2 sm:px-3 py-2 transition-[box-shadow,border-color,background-color] duration-500 ease-out supports-[backdrop-filter]:bg-background/60"
        animate={{
          backgroundColor: scrolled ? "hsl(33 43% 96% / 0.92)" : "hsl(33 43% 96% / 0.55)",
          borderColor: scrolled ? "hsl(42 54% 51% / 0.45)" : "hsl(199 28% 61% / 0.2)",
          boxShadow: scrolled ? "0 12px 48px hsl(199 28% 61% / 0.14), 0 2px 0 hsl(42 54% 51% / 0.12) inset" : "0 4px 24px hsl(199 28% 61% / 0.06)",
        }}
      >
        <div className="flex items-center justify-between gap-1 sm:gap-2">
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1 flex-1 justify-end min-w-0">
            {leftLinks.map((link) => (
              <Button
                key={link.label}
                variant="ghost"
                asChild
                className="font-body text-[0.65rem] lg:text-xs tracking-[0.18em] uppercase text-ink-soft hover:text-primary hover:bg-primary/8 rounded-full px-2 lg:px-3"
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            ))}
          </div>

          <Link
            to="/"
            className="group flex flex-col items-center shrink-0 px-2 sm:px-4 text-center"
          >
            <span className="font-display text-lg sm:text-xl md:text-2xl font-semibold text-ink tracking-[0.02em] leading-tight group-hover:text-primary transition-colors">
              {SHOP_NAME}
            </span>
            <span className="font-body text-[0.55rem] tracking-[0.35em] uppercase text-accent hidden sm:block opacity-90">
              Coiffure
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-0.5 lg:gap-1 flex-1 justify-start min-w-0">
            {rightLinks.map((link) => (
              <Button
                key={link.label}
                variant="ghost"
                asChild
                className="font-body text-[0.65rem] lg:text-xs tracking-[0.18em] uppercase text-ink-soft hover:text-primary hover:bg-primary/8 rounded-full px-2 lg:px-3"
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            ))}
            <Button
              onClick={() => navigate("/book")}
              className="ml-1 lg:ml-2 bg-primary text-primary-foreground hover:bg-primary-shade1 font-body text-[0.65rem] lg:text-xs tracking-[0.15em] uppercase rounded-full px-4 lg:px-6 shadow-md shrink-0"
            >
              Book
            </Button>
          </div>

          <div className="flex md:hidden items-center gap-1.5 pr-1">
            <Button
              onClick={() => navigate("/book")}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary-shade1 font-body text-[0.6rem] tracking-wider uppercase rounded-full px-3 h-9"
            >
              Book
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-ink rounded-full h-9 w-9 hover:bg-secondary-tint3">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-full bg-background border-l-2 border-accent/30 p-0 rounded-l-3xl">
                <div className="flex flex-col items-center justify-center min-h-full gap-5 py-20 px-8">
                  <span className="font-display text-2xl text-ink font-semibold">{SHOP_NAME}</span>
                  {NAV_LINKS.map((link) => (
                    <Button
                      key={link.label}
                      variant="ghost"
                      asChild
                      className="font-body text-base tracking-[0.22em] uppercase text-ink hover:text-primary"
                    >
                      <a href={link.href} onClick={() => setOpen(false)}>
                        {link.label}
                      </a>
                    </Button>
                  ))}
                  <Button
                    onClick={() => {
                      setOpen(false);
                      navigate("/book");
                    }}
                    className="bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-wider uppercase rounded-full px-12 py-6 mt-4"
                  >
                    Reserve a seat
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.nav>
    </header>
  );
};

export default Navbar;
