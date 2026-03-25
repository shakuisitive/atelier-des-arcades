import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BARBERS } from "@/data/constants";

const BarbersSection = () => {
  const navigate = useNavigate();

  return (
    <section id="barbers" className="relative w-full py-20 md:py-32 overflow-x-hidden bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center lg:text-left mb-16 md:mb-20 max-w-2xl lg:max-w-none lg:flex lg:justify-between lg:items-end gap-8">
          <div>
            <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent mb-3">Les artisans</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold text-ink leading-tight">
              Hands you&apos;ll remember
            </h2>
          </div>
          <p className="font-body text-sm text-body-muted mt-4 lg:mt-0 max-w-sm lg:text-right">
            Each barber keeps a different tempo — pick the one whose chair feels like yours.
          </p>
        </div>

        <div className="flex flex-col gap-16 md:gap-20">
          {BARBERS.map((barber, i) => {
            const reverse = i % 2 === 1;
            return (
              <motion.article
                key={barber.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.05 }}
              >
                <div className={`${reverse ? "lg:order-2" : "lg:order-1"} flex justify-center`}>
                  <div
                    className={`relative w-full max-w-sm ${reverse ? "lg:translate-x-4" : "lg:-translate-x-4"}`}
                  >
                    <div
                      className={`absolute -inset-2 rounded-[2rem] border-2 border-dashed border-secondary-tint1 opacity-70 ${reverse ? "rotate-2" : "-rotate-2"}`}
                      aria-hidden
                    />
                    <motion.div
                      className="arch-image-mask border-[3px] border-accent shadow-2xl bg-card relative z-[1]"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.35 }}
                    >
                      <img
                        src={barber.image}
                        alt={barber.name}
                        className="w-full aspect-[3/4] object-cover"
                        loading="lazy"
                      />
                    </motion.div>
                  </div>
                </div>

                <div className={`${reverse ? "lg:order-1 lg:text-right lg:items-end" : "lg:order-2"} flex flex-col text-center lg:text-left items-center lg:items-start`}>
                  <span className="font-body text-[0.6rem] tracking-[0.35em] uppercase text-primary mb-2">
                    Barber {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-3xl md:text-4xl font-semibold text-ink">{barber.name}</h3>
                  <div className={`flex flex-wrap gap-2 mt-4 ${reverse ? "lg:justify-end" : ""} justify-center`}>
                    {barber.specialty.map((s) => (
                      <Badge key={s} className="bg-primary text-primary-foreground border-0 font-body text-[0.65rem] rounded-full px-3">
                        {s}
                      </Badge>
                    ))}
                  </div>
                  <div className={`flex items-center gap-1 mt-3 ${reverse ? "lg:flex-row-reverse" : ""}`} aria-label={`${barber.rating} of 5`}>
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star
                        key={si}
                        className={`w-4 h-4 ${si < barber.rating ? "fill-accent text-accent" : "text-neutral-shade2"}`}
                      />
                    ))}
                  </div>
                  <p className="font-body text-sm text-body-muted mt-4 max-w-md leading-relaxed">{barber.experience}</p>
                  <Button
                    type="button"
                    onClick={() => navigate(`/book?barber=${barber.id}`)}
                    className="mt-8 rounded-full bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-[0.12em] uppercase px-10 py-6 shadow-md"
                  >
                    Book with {barber.name.split(" ")[0]}
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BarbersSection;
