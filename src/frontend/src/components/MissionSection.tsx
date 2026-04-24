import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

const MISSIONS = [
  {
    number: "০১",
    icon: "💉",
    title: "Voluntary Blood Donation",
    titleBn: "স্বেচ্ছায় রক্তদান",
    desc: "Encourage and organize voluntary blood donation drives across Bangladesh, ensuring safe and adequate blood supply for patients in need.",
  },
  {
    number: "০২",
    icon: "📢",
    title: "Awareness Campaigns",
    titleBn: "সচেতনতা প্রচার",
    desc: "Spread public awareness about the importance of regular blood donation, debunking myths and inspiring communities to participate.",
  },
  {
    number: "০৩",
    icon: "🚑",
    title: "Emergency Response",
    titleBn: "জরুরি সহায়তা",
    desc: "Maintain a 24/7 emergency donor network so that critical patients always have access to the blood they urgently need.",
  },
  {
    number: "০৪",
    icon: "📚",
    title: "Education & Training",
    titleBn: "শিক্ষা ও প্রশিক্ষণ",
    desc: "Train community volunteers in blood donation procedures, health screenings, and post-donation care best practices.",
  },
];

export default function MissionSection() {
  return (
    <section
      id="mission"
      className="bg-muted/30 py-20 px-4 sm:px-6 border-y border-border"
      data-ocid="mission.section"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <Badge className="bg-secondary/10 text-secondary border-secondary/20 font-body mb-4 px-3 py-1">
            আমাদের লক্ষ্য • Our Mission
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl mb-4">
            কেন আমরা এই কাজ করি?
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Our mission is to build a compassionate, well-organized blood
            donation movement that saves lives and unites communities across
            Bangladesh.
          </p>
        </motion.div>

        {/* Mission pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {MISSIONS.map((m, i) => (
            <motion.div
              key={m.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-card-elevated hover:-translate-y-1 transition-smooth group"
              data-ocid={`mission.item.${i + 1}`}
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl" role="img" aria-label={m.title}>
                  {m.icon}
                </span>
                <span className="font-display font-bold text-muted-foreground/40 text-2xl leading-none">
                  {m.number}
                </span>
              </div>
              <h3 className="font-display font-semibold text-foreground text-base mb-1 group-hover:text-primary transition-colors duration-200">
                {m.title}
              </h3>
              <p className="font-body text-secondary text-xs font-medium mb-3">
                {m.titleBn}
              </p>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {m.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Vision banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-secondary p-8 sm:p-12 text-center"
          data-ocid="mission.vision_banner"
        >
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_50%,white_0%,transparent_60%)]" />
          <p className="font-body text-white/70 text-sm uppercase tracking-widest mb-3">
            আমাদের দৃষ্টিভঙ্গি • Our Vision
          </p>
          <h3 className="font-display font-bold text-white text-2xl sm:text-3xl mb-4 leading-tight">
            "একটি বাংলাদেশ যেখানে
            <br className="hidden sm:block" /> রক্তের অভাবে কেউ মারা যাবে না"
          </h3>
          <p className="font-body text-white/80 text-base max-w-xl mx-auto">
            A Bangladesh where no one dies from lack of blood — that is the
            future we work toward every day.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
