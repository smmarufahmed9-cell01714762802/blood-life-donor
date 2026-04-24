import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

const VALUES = [
  {
    icon: "❤️",
    title: "Compassion",
    titleBn: "মানবিকতা",
    desc: "We believe every drop of blood carries the power to save a life and transform communities.",
  },
  {
    icon: "🤝",
    title: "Unity",
    titleBn: "ঐক্য",
    desc: "Together we build a network of voluntary donors committed to giving the gift of life.",
  },
  {
    icon: "🌿",
    title: "Hope",
    titleBn: "আশা",
    desc: "Each donation brings renewed hope to patients, families, and medical teams across Bangladesh.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-background py-20 px-4 sm:px-6"
      data-ocid="about.section"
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
          <Badge className="bg-primary/10 text-primary border-primary/20 font-body mb-4 px-3 py-1">
            আমাদের সম্পর্কে • About Us
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl mb-4">
            আমরা কারা?
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Blood Life Donor Society is a voluntary humanitarian organization
            dedicated to connecting blood donors with those in critical need
            across Bangladesh.
          </p>
        </motion.div>

        {/* Two column: text + visual */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h3 className="font-display font-semibold text-foreground text-2xl">
              আমাদের যাত্রার শুরু
            </h3>
            <p className="font-body text-muted-foreground leading-relaxed">
              Blood Life Donor Society প্রতিষ্ঠিত হয়েছে মানুষের জীবন বাঁচানোর অদম্য ইচ্ছা
              নিয়ে। আমরা বিশ্বাস করি প্রতিটি মানুষের রক্তদানের সামর্থ্য আছে এবং সেই সামর্থ্য
              ব্যবহার করে অসংখ্য জীবন রক্ষা করা সম্ভব।
            </p>
            <p className="font-body text-muted-foreground leading-relaxed">
              Our volunteers work tirelessly to organize blood donation camps,
              maintain an emergency donor registry, and spread awareness about
              the life-saving power of voluntary blood donation.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Voluntary", "Trusted", "Community-driven", "Nationwide"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-body font-medium border border-secondary/20"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary/8 to-secondary/8 rounded-2xl p-8 border border-border">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "স্বেচ্ছাসেবক", value: "১০০+", sub: "Volunteers" },
                  { label: "জেলা", value: "১৫+", sub: "Districts" },
                  { label: "রক্তদান শিবির", value: "৫০+", sub: "Camps held" },
                  { label: "প্রতিষ্ঠার বছর", value: "২০২৪", sub: "Founded" },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="bg-card rounded-xl p-4 text-center shadow-subtle border border-border"
                    data-ocid={`about.stats.item.${i + 1}`}
                  >
                    <p className="font-display font-bold text-primary text-2xl">
                      {item.value}
                    </p>
                    <p className="font-body text-foreground text-sm font-medium mt-1">
                      {item.label}
                    </p>
                    <p className="font-body text-muted-foreground text-xs">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-3 gap-6">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 border border-border shadow-subtle hover:shadow-card-elevated transition-smooth"
              data-ocid={`about.values.item.${i + 1}`}
            >
              <div className="text-3xl mb-3" role="img" aria-label={v.title}>
                {v.icon}
              </div>
              <h4 className="font-display font-semibold text-foreground text-lg mb-1">
                {v.title}{" "}
                <span className="text-muted-foreground text-sm font-body font-normal">
                  — {v.titleBn}
                </span>
              </h4>
              <p className="font-body text-muted-foreground text-sm leading-relaxed">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
