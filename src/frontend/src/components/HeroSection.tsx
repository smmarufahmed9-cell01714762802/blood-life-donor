import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export default function HeroSection() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image + gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-blood-life.dim_1400x560.jpg"
          alt="Blood Life Donor Society hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/85 via-primary/60 to-secondary/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Decorative blood drop shapes */}
      <div className="absolute top-16 right-16 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-24 left-12 w-48 h-48 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5 mb-8"
        >
          <span className="text-sm" role="img" aria-label="blood drop">
            🩸
          </span>
          <span className="text-white/90 text-sm font-body font-medium tracking-wide">
            ব্লাড লাইফ ডোনার সোসাইটি
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6"
        >
          Blood Life
          <br />
          <span className="text-accent">Donor Society</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-body text-white/85 text-xl sm:text-2xl mb-3 tracking-wide"
        >
          Save Life • Donate Blood • Spread Hope
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-white/70 text-lg sm:text-xl mb-10"
        >
          রক্তদানে জীবন বাঁচাই, আশার আলো ছড়াই
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("#contact")}
            className="bg-white text-primary hover:bg-white/90 font-body font-bold text-base px-8 py-6 shadow-lg transition-smooth"
            data-ocid="hero.donate_button"
          >
            🩸 রক্তদান করুন — Donate Now
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("#about")}
            className="border-white/50 text-white hover:bg-white/10 bg-transparent font-body font-medium text-base px-8 py-6 transition-smooth"
            data-ocid="hero.learn_more_button"
          >
            আমাদের সম্পর্কে জানুন ↓
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto"
          data-ocid="hero.stats_section"
        >
          {[
            { value: "৫০০+", label: "Donors", labelBn: "রক্তদাতা" },
            { value: "২০০+", label: "Lives Saved", labelBn: "জীবন রক্ষা" },
            { value: "১০+", label: "Campaigns", labelBn: "ক্যাম্পেইন" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="text-center"
              data-ocid={`hero.stats.item.${i + 1}`}
            >
              <p className="font-display font-bold text-white text-2xl sm:text-3xl">
                {stat.value}
              </p>
              <p className="font-body text-white/70 text-xs sm:text-sm mt-1">
                {stat.label}
              </p>
              <p className="font-body text-white/50 text-xs">{stat.labelBn}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="w-1.5 h-1.5 bg-white/60 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
