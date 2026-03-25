import { Button } from "@/components/ui/button";
import { SHOP_NAME, NAV_LINKS, CONTACT_INFO } from "@/data/constants";

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden bg-primary-shade3 text-band-blue-text py-16 md:py-24">
      {/* Decorative arch line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(90%,48rem)] h-16 border-x-2 border-b-2 border-band-blue-text/15 rounded-b-[100%] pointer-events-none"
        aria-hidden
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-14">
          <div className="md:col-span-5">
            <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent-tint2 mb-3">Parisian grooming</p>
            <h3 className="font-display text-3xl md:text-4xl font-semibold text-band-blue-text mb-5 leading-tight">{SHOP_NAME}</h3>
            <p className="font-body text-sm text-band-blue-text-soft leading-relaxed max-w-sm border-l-2 border-accent pl-5">
              Soft light, brass fixtures, marble hush — cuts and shaves finished without rush.
            </p>
          </div>

          <div className="md:col-span-4 md:border-l md:border-band-blue-text/20 md:pl-10">
            <h4 className="font-body text-[0.65rem] tracking-[0.35em] uppercase text-accent-tint2 mb-5">Salon</h4>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Button
                  key={link.label}
                  variant="link"
                  asChild
                  className="h-auto p-0 justify-start font-body text-sm text-band-blue-text-soft hover:text-band-blue-text hover:no-underline w-fit"
                >
                  <a href={link.href}>{link.label}</a>
                </Button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-body text-[0.65rem] tracking-[0.35em] uppercase text-accent-tint2 mb-5">Hours</h4>
            <div className="space-y-2">
              {CONTACT_INFO.hours.map((h) => (
                <p key={h.day} className="font-body text-sm text-band-blue-text-soft leading-snug">
                  <span className="text-band-blue-text font-medium block">{h.day}</span>
                  {h.time}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-band-blue-text/20">
          <p className="font-body text-xs text-band-blue-text-soft text-center sm:text-left">
            © {new Date().getFullYear()} {SHOP_NAME}. Crafted with care.
          </p>
          <p className="font-body text-xs text-band-blue-text-soft text-center sm:text-right inline-flex flex-wrap items-center justify-center sm:justify-end gap-x-1">
            <span className="opacity-90">Powered by</span>
            <Button
              variant="ghost"
              asChild
              className="h-auto p-0 min-h-0 font-semibold text-[#F4E4BC] underline decoration-2 underline-offset-[5px] decoration-[#C49A3C] hover:!bg-transparent hover:!text-white hover:decoration-white"
            >
              <a href="https://boxndrops.ca/" target="_blank" rel="noopener noreferrer">
                BoxNDrops
              </a>
            </Button>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
