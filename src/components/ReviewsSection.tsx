import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { REVIEWS } from "@/data/constants";

const ReviewsSection = () => {
  return (
    <section id="reviews" className="relative w-full py-20 md:py-32 overflow-x-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-14 md:mb-20">
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent mb-4">Journal</p>
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold text-ink leading-[1.15]">
              Words left on the marble counter
            </h2>
            <div className="mt-8 h-px w-24 bg-gradient-to-r from-accent to-transparent" aria-hidden />
          </div>
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            {REVIEWS.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.05 }}
              >
                <Card
                  className={`rounded-3xl border-0 shadow-lg overflow-hidden ${
                    i === 0 ? "bg-primary-tint3/60 ring-1 ring-primary/15" : "bg-card border border-secondary-tint2"
                  }`}
                >
                  <CardContent className={`p-8 md:p-10 relative ${i % 2 === 1 ? "md:pl-14" : ""}`}>
                    <span
                      className="absolute top-4 left-4 md:left-8 font-display text-[5rem] md:text-[6rem] leading-none text-accent/25 select-none pointer-events-none"
                      aria-hidden
                    >
                      &ldquo;
                    </span>
                    <p
                      className={`font-body text-ink/90 leading-relaxed relative z-[1] ${
                        i === 0 ? "text-lg md:text-xl" : "text-base"
                      }`}
                    >
                      {review.text}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-neutral-shade1 pt-6">
                      <p className="font-display text-xl text-primary">{review.name}</p>
                      <div className="flex gap-0.5" aria-label={`${review.rating} of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star
                            key={j}
                            className={`w-4 h-4 ${j < review.rating ? "fill-accent text-accent" : "text-neutral-shade2"}`}
                          />
                        ))}
                      </div>
                    </div>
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

export default ReviewsSection;
