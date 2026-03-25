import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "@/data/constants";

const rotations = ["rotate-0", "-rotate-1", "rotate-1", "-rotate-0", "rotate-1", "-rotate-1", "rotate-0", "-rotate-1", "rotate-1"];

const GallerySection = () => {
  return (
    <section id="gallery" className="relative w-full py-20 md:py-32 overflow-x-hidden bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.12),transparent)] pointer-events-none" />

      <div className="relative z-[1] max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-16">
          <div>
            <p className="font-body text-[0.65rem] tracking-[0.4em] uppercase text-accent-tint2 mb-3">Portfolio</p>
            <h2 className="font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold text-band-blue-text leading-tight max-w-lg">
              Cuts caught in the glass
            </h2>
          </div>
          <p className="font-body text-sm text-band-blue-text-soft max-w-xs md:text-right">
            Hover each frame — titles appear like chalk on marble.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={img.id}
              className="break-inside-avoid"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: (i % 5) * 0.04 }}
            >
              <div
                className={`relative rounded-2xl bg-band-blue-text p-2 sm:p-2.5 shadow-xl ${rotations[i % rotations.length]}`}
              >
                <div className="arch-image-mask overflow-hidden border border-band-blue-text/30">
                  <motion.div className="relative" initial="rest" whileHover="hover">
                    <motion.img
                      src={img.src}
                      alt={img.label}
                      className="w-full object-cover"
                      style={{ minHeight: i % 3 === 0 ? "14rem" : i % 3 === 1 ? "11rem" : "12rem" }}
                      loading="lazy"
                      variants={{
                        rest: { scale: 1 },
                        hover: { scale: 1.05 },
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.div
                      className="absolute inset-0 flex items-end justify-start p-4 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
                      variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="font-display text-lg text-band-blue-text font-medium leading-tight">{img.label}</span>
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
