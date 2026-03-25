import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/data/constants";

const ServicesSection = () => {
  const navigate = useNavigate();
  const [featured, ...rest] = SERVICES;
  const featuredImage = featured.image;
  const highlights = featured.highlights ?? [];

  return (
    <section id="services" className="relative w-full py-20 md:py-32 overflow-x-hidden bg-neutral-shade1/40">
      <div className="absolute left-0 top-1/4 h-64 w-1 bg-gradient-to-b from-transparent via-accent/50 to-transparent hidden lg:block" aria-hidden />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-[1]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent mb-3">Menu</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold text-ink leading-tight max-w-xl">
              Services we refuse to rush
            </h2>
          </div>
          <p className="font-body text-sm text-body-muted max-w-xs lg:text-right lg:pb-1">
            Select a ritual — we&apos;ll match you with the right chair and blade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
          <motion.div
            className="lg:col-span-7 lg:row-span-2"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full rounded-[2rem] border-2 border-primary/25 bg-card shadow-xl overflow-hidden flex flex-col">
              <div className="h-2 w-full bg-gradient-to-r from-accent via-primary to-secondary shrink-0" />

              <div className="grid flex-1 lg:grid-cols-2 lg:min-h-[min(28rem,70vh)]">
                {/* Image column — mobile first for visual punch */}
                {featuredImage ? (
                  <div className="relative order-1 lg:order-2 min-h-[220px] sm:min-h-[280px] lg:min-h-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary-tint3/40 lg:hidden" aria-hidden />
                    <div className="h-full arch-image-mask lg:rounded-none lg:border-0 border-b-2 lg:border-b-0 lg:border-l-2 border-secondary-tint2 overflow-hidden">
                      <img
                        src={featuredImage}
                        alt=""
                        className="h-full w-full object-cover min-h-[220px] sm:min-h-[280px] lg:min-h-full"
                        width={900}
                        height={1100}
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 lg:left-auto lg:right-4 lg:bottom-5 flex justify-start lg:justify-end pointer-events-none">
                      <span className="inline-block rounded-full border border-primary/20 bg-card/95 backdrop-blur-sm px-3 py-1 font-body text-[0.6rem] tracking-[0.2em] uppercase text-ink-soft shadow-sm">
                        In the chair
                      </span>
                    </div>
                  </div>
                ) : null}

                <div
                  className={`order-2 lg:order-1 flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${!featuredImage ? "lg:col-span-2" : ""}`}
                >
                  <div>
                    <CardHeader className="p-0 space-y-4 pb-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge className="bg-secondary-tint3 text-secondary-foreground border-0 font-body text-[0.65rem] tracking-widest uppercase rounded-full px-3">
                          Signature · {featured.duration}
                        </Badge>
                        <span className="font-display text-3xl md:text-4xl font-semibold text-accent">${featured.price}</span>
                      </div>
                      <CardTitle className="font-display text-2xl md:text-3xl text-ink leading-tight">{featured.name}</CardTitle>
                    </CardHeader>

                    <CardContent className="p-0 pb-6">
                      <p className="font-body text-base text-body-muted leading-relaxed">{featured.description}</p>

                      {highlights.length > 0 ? (
                        <div className="mt-8 pt-6 border-t border-secondary-tint2">
                          <p className="font-body text-[0.65rem] tracking-[0.28em] uppercase text-accent mb-4">What&apos;s included</p>
                          <ul className="space-y-3">
                            {highlights.map((line) => (
                              <li key={line} className="flex gap-3 items-start">
                                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                                  <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden />
                                </span>
                                <span className="font-body text-sm text-ink leading-snug pt-0.5">{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </CardContent>
                  </div>

                  <CardFooter className="p-0 pt-2">
                    <Button
                      type="button"
                      onClick={() => navigate(`/book?service=${featured.id}`)}
                      className="w-full sm:w-auto rounded-full bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-[0.15em] uppercase px-10 py-6 shadow-md shadow-primary/15"
                    >
                      Book this service
                    </Button>
                  </CardFooter>
                </div>
              </div>
            </Card>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col gap-5 md:gap-6">
            {rest.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
              >
                <Card className="rounded-2xl border border-secondary-tint2 bg-card/90 backdrop-blur-sm shadow-md hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                  <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-secondary-tint3 text-secondary-foreground border-0 text-[0.6rem] uppercase tracking-wide">
                          {service.duration}
                        </Badge>
                        <span className="font-display text-xl text-accent font-semibold">${service.price}</span>
                      </div>
                      <h3 className="font-display text-lg text-ink">{service.name}</h3>
                      <p className="font-body text-sm text-body-muted mt-1 line-clamp-2">{service.description}</p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => navigate(`/book?service=${service.id}`)}
                      className="shrink-0 rounded-full bg-primary/90 text-primary-foreground hover:bg-primary font-body text-[0.65rem] tracking-wider uppercase px-6"
                    >
                      Select
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
