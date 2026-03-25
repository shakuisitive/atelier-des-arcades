import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { STATS } from "@/data/constants";

gsap.registerPlugin(ScrollTrigger);

const AboutStrip = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const nums = el.querySelectorAll<HTMLElement>(".stat-num");
      nums.forEach((numEl) => {
        const target = parseInt(numEl.getAttribute("data-value") || "0", 10);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: numEl,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            numEl.textContent = Math.round(obj.val).toLocaleString();
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative w-full overflow-hidden">
      <div className="absolute inset-0 bg-primary" />
      <div
        className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_30%_20%,white_0%,transparent_55%)]"
        aria-hidden
      />
      <div className="relative z-[1] max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-12 lg:gap-16">
          <motion.div
            className="lg:w-[38%] flex flex-col justify-center"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-body text-[0.65rem] tracking-[0.45em] uppercase text-accent-tint2 mb-4">The atelier in numbers</p>
            <h2 className="font-display text-3xl md:text-4xl text-band-blue-text leading-tight mb-6">
              Craft measured in calm precision
            </h2>
            <p className="font-body text-sm text-band-blue-text-soft leading-relaxed border-l-2 border-accent pl-5 max-w-sm">
              Every chair, every mirror arch — we built the room for focus. Here is what years of trust look like.
            </p>
          </motion.div>

          <div className="lg:flex-1 grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="relative rounded-3xl border border-band-blue-text/25 bg-primary-shade2/25 backdrop-blur-sm px-6 py-10 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
              >
                <div className="absolute top-4 right-4 h-8 w-8 rounded-full border border-accent/40 opacity-60" aria-hidden />
                <span
                  className="stat-num font-display text-5xl md:text-6xl font-bold text-band-blue-text tabular-nums block"
                  data-value={stat.value}
                >
                  0
                </span>
                <span className="font-body text-[0.65rem] sm:text-xs tracking-[0.28em] uppercase text-band-blue-text-soft mt-4 block leading-snug">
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

export default AboutStrip;
