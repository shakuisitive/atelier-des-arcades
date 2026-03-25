import { useEffect, useRef, type RefObject } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SHOP_NAME, TAGLINE, STATS, HERO_IMAGE } from "@/data/constants";

const BotanicalSvg = ({ svgRef }: { svgRef: RefObject<SVGSVGElement | null> }) => (
  <svg
    ref={svgRef}
    viewBox="0 0 320 140"
    className="w-52 sm:w-64 md:w-72 text-accent drop-shadow-sm"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <g className="botanical-strokes" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M160 120 V88" />
      <path d="M160 88 C140 72 118 68 102 82 C90 92 88 108 96 118" />
      <path d="M160 88 C180 72 202 68 218 82 C230 92 232 108 224 118" />
      <path d="M160 96 C148 78 132 58 124 38 C118 24 128 18 138 28 C148 40 152 62 158 78" />
      <path d="M160 96 C172 78 188 58 196 38 C202 24 192 18 182 28 C172 40 168 62 162 78" />
      <path d="M160 104 C152 92 138 84 126 90" />
      <path d="M160 104 C168 92 182 84 194 90" />
      <path d="M130 100 C122 88 108 76 94 72" />
      <path d="M190 100 C198 88 212 76 226 72" />
    </g>
  </svg>
);

const HeroSection = () => {
  const navigate = useNavigate();
  const rootRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const paths = svg.querySelectorAll<SVGPathElement>(".botanical-strokes path");
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    tl.to(paths, { strokeDashoffset: 0, duration: 0.8, stagger: 0.05 }, 0)
      .fromTo(".hero-name", { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.5 }, 0.3)
      .fromTo(".hero-tagline", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.42 }, "-=0.2")
      .fromTo(
        ".hero-buttons .hero-btn",
        { opacity: 0, y: 22, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.07, ease: "back.out(1.4)" },
        "-=0.15",
      )
      .fromTo(".hero-visual", { opacity: 0, x: 40, rotate: 2 }, { opacity: 1, x: 0, rotate: 0, duration: 0.65, ease: "power3.out" }, 0.25)
      .fromTo(".hero-stat", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06 }, "-=0.3");

    const float = gsap.to(svg, {
      y: 5,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.2,
    });

    return () => {
      tl.kill();
      float.kill();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden bg-background pt-24 sm:pt-28 pb-8 md:pb-16"
    >
      {/* Soft color blooms */}
      <div
        className="pointer-events-none absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-secondary-tint3/80 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-32 h-[22rem] w-[22rem] rounded-full bg-primary-tint3/70 blur-3xl"
        aria-hidden
      />
      <span
        className="pointer-events-none select-none absolute right-[-5%] top-16 md:top-24 font-display text-[clamp(6rem,22vw,14rem)] leading-none font-semibold text-primary/[0.07] rotate-[-8deg]"
        aria-hidden
      >
        A
      </span>

      <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-center lg:min-h-[calc(100svh-8rem)]">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <BotanicalSvg svgRef={svgRef} />

            <h1 className="hero-name font-display text-[clamp(2.15rem,6vw,3.75rem)] font-semibold text-ink tracking-tight mt-4 mb-5 max-w-xl lg:max-w-none leading-[1.08] border-l-0 lg:border-l-4 lg:border-accent lg:pl-8">
              {SHOP_NAME}
            </h1>

            <p className="hero-tagline font-subheading text-lg sm:text-xl md:text-2xl italic text-ink-soft max-w-lg mb-10 leading-relaxed">
              {TAGLINE}
            </p>

            <div className="hero-buttons flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
              <Button
                type="button"
                onClick={() => navigate("/book")}
                size="lg"
                className="hero-btn w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-[0.18em] uppercase rounded-full px-10 py-7 shadow-lg shadow-primary/20"
              >
                Reserve your seat
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                asChild
                className="hero-btn w-full sm:w-auto border-2 border-primary bg-card/60 backdrop-blur-sm text-primary hover:bg-primary hover:text-primary-foreground font-body tracking-[0.18em] uppercase rounded-full px-10 py-7"
              >
                <a href="/#services">Explore services</a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              className="hero-visual relative w-full max-w-md lg:max-w-lg"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <div
                className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-secondary-tint2 to-primary-tint2 blur-xl opacity-80"
                aria-hidden
              />
              <div className="relative arch-image-mask border-[3px] border-accent shadow-2xl bg-card ring-4 ring-background">
                <img
                  src={HERO_IMAGE}
                  alt=""
                  className="w-full aspect-[4/5] object-cover"
                  width={900}
                  height={1100}
                />
              </div>
              <div className="absolute -bottom-5 -left-2 sm:-left-6 max-w-[14rem] rounded-2xl border border-secondary-tint1 bg-card/95 backdrop-blur-md px-4 py-3 shadow-lg">
                <p className="font-subheading text-sm italic text-ink leading-snug">
                  &ldquo;Un rythme tranquille, une lame sûre.&rdquo;
                </p>
                <p className="font-body text-[0.65rem] tracking-widest uppercase text-accent mt-2">Since 2007</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats: angled ribbon */}
        <div
          className="mt-14 md:mt-20 -mx-4 sm:-mx-6 lg:mx-0 px-6 py-8 md:py-10 bg-secondary-tint2 border-y border-secondary-tint1"
          style={{ clipPath: "polygon(0 8%, 100% 0, 100% 92%, 0 100%)" }}
        >
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                className="hero-stat flex flex-col items-center text-center min-w-[6.5rem]"
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <span className="font-display text-3xl sm:text-4xl font-bold text-ink tabular-nums">
                  {stat.value.toLocaleString()}
                </span>
                <span className="font-body text-[0.6rem] sm:text-[0.65rem] tracking-[0.28em] uppercase text-ink-soft mt-2 max-w-[10rem] leading-tight">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
