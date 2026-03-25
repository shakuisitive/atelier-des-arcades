import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CONTACT_INFO } from "@/data/constants";

const ContactSection = () => {
  return (
    <section id="contact" className="relative w-full py-20 md:py-32 overflow-x-hidden bg-neutral-shade1/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 md:mb-16">
          <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent mb-3">Rendez-vous</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold text-ink">Find the atelier</h2>
        </div>

        <motion.div
          className="grid grid-cols-1 xl:grid-cols-12 gap-8 xl:gap-10 items-stretch"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="xl:col-span-5 rounded-[2rem] bg-card border-2 border-secondary-tint2 p-8 md:p-10 shadow-xl flex flex-col justify-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                  <MapPin className="w-5 h-5" aria-hidden />
                </div>
                <p className="font-body text-ink/90 pt-1">{CONTACT_INFO.address}</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                  <Phone className="w-5 h-5" aria-hidden />
                </div>
                <p className="font-body text-ink/90 pt-1">{CONTACT_INFO.phone}</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                  <Mail className="w-5 h-5" aria-hidden />
                </div>
                <p className="font-body text-ink/90 pt-1">{CONTACT_INFO.email}</p>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-0.5 rounded-full bg-primary/10 p-2 text-primary">
                  <Clock className="w-5 h-5" aria-hidden />
                </div>
                <div className="space-y-2 pt-1">
                  {CONTACT_INFO.hours.map((h) => (
                    <p key={h.day} className="font-body text-ink/90 text-sm">
                      <span className="font-semibold text-ink">{h.day}</span> · {h.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 pt-8 mt-4 border-t border-neutral-shade1">
              <Button variant="outline" size="icon" asChild className="rounded-full border-2 border-accent text-ink hover:bg-primary hover:text-primary-foreground">
                <a href={CONTACT_INFO.socials.instagram} aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild className="rounded-full border-2 border-accent text-ink hover:bg-primary hover:text-primary-foreground">
                <a href={CONTACT_INFO.socials.facebook} aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild className="rounded-full border-2 border-accent text-ink hover:bg-primary hover:text-primary-foreground">
                <a href={CONTACT_INFO.socials.twitter} aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>

          <div className="xl:col-span-7 arch-image-mask border-[3px] border-accent shadow-2xl overflow-hidden bg-neutral-shade2 min-h-[280px] xl:min-h-[360px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.3522!3d48.8566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis!5e0!3m2!1sen!2sfr!4v1"
              width="100%"
              height="100%"
              className="min-h-[280px] xl:min-h-[360px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Salon location map"
            />
          </div>
        </motion.div>

        <motion.form
          className="mt-12 md:mt-16 rounded-[2rem] border-2 border-dashed border-primary/25 bg-secondary-tint3/50 p-8 md:p-10 max-w-3xl mx-auto space-y-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <p className="font-display text-xl text-ink text-center mb-2">Write to us</p>
          <p className="font-body text-sm text-body-muted text-center mb-6">We read every note between appointments.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contact-name" className="font-body text-ink">
                Name
              </Label>
              <Input id="contact-name" placeholder="Your name" className="rounded-full border-secondary-tint1" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email" className="font-body text-ink">
                Email
              </Label>
              <Input id="contact-email" type="email" placeholder="you@example.com" className="rounded-full border-secondary-tint1" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-message" className="font-body text-ink">
              Message
            </Label>
            <Textarea id="contact-message" placeholder="How can we help?" className="rounded-2xl min-h-[140px] border-secondary-tint1" />
          </div>
          <div className="flex justify-center pt-2">
            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary-shade1 font-body tracking-[0.15em] uppercase rounded-full px-12 py-6"
            >
              Send message
            </Button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
