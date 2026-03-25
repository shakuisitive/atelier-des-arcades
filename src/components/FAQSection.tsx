import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ_ITEMS } from "@/data/constants";

const FAQSection = () => {
  return (
    <section id="faq" className="relative w-full py-20 md:py-32 overflow-x-hidden bg-primary-shade3">
      <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(105deg,transparent_40%,white_50%,transparent_60%)] bg-[length:200%_100%] pointer-events-none" aria-hidden />

      <div className="relative z-[1] max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent-tint2 mb-3">Avant votre visite</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold text-band-blue-text">Questions &amp; réponses</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-start">
          <motion.div
            className="rounded-[2rem] border border-band-blue-text/20 bg-primary/40 backdrop-blur-sm p-6 md:p-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="font-subheading text-xl italic text-band-blue-text-soft leading-relaxed">
              Nous aimons les clients curieux — voici ce qu&apos;on entend le plus souvent dans le fauteuil.
            </p>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <motion.div
                key={i}
                layout
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="border-0 rounded-2xl bg-band-blue-text/10 px-5 data-[state=open]:bg-band-blue-text/15 data-[state=open]:ring-2 data-[state=open]:ring-accent/50 data-[state=open]:pl-5 transition-all duration-200"
                >
                  <AccordionTrigger className="font-body text-left text-[0.95rem] text-band-blue-text hover:text-band-blue-text hover:no-underline py-5 [&>svg]:text-accent-tint2">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="font-body text-[0.9rem] text-band-blue-text-soft leading-relaxed pb-5 pt-0 pr-2">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
