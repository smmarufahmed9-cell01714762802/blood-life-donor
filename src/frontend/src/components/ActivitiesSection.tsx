import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

const ACTIVITIES = [
  {
    icon: "🏥",
    title: "Blood Donation Camps",
    titleBn: "রক্তদান শিবির",
    desc: "We organize regular blood donation camps in partnership with hospitals, schools, universities, and community centers across Bangladesh.",
    cta: "View Schedule",
    ctaBn: "সময়সূচী দেখুন",
    color: "primary",
    items: [
      "Monthly camps in Dhaka",
      "District-level drives",
      "Corporate partnerships",
    ],
  },
  {
    icon: "📣",
    title: "Awareness Campaigns",
    titleBn: "সচেতনতামূলক প্রচারণা",
    desc: "Through social media, community meetings, and health fairs, we educate the public about blood donation's life-saving impact.",
    cta: "Learn More",
    ctaBn: "বিস্তারিত জানুন",
    color: "secondary",
    items: ["Social media outreach", "School programs", "Health workshops"],
  },
  {
    icon: "🚨",
    title: "Emergency Blood Supply",
    titleBn: "জরুরি রক্ত সরবরাহ",
    desc: "Our 24/7 emergency network connects patients with matching donors within hours, ensuring no one faces a critical shortage alone.",
    cta: "Request Help",
    ctaBn: "সাহায্য চাইতে",
    color: "accent",
    items: ["24/7 donor hotline", "All blood groups", "Rapid response team"],
  },
  {
    icon: "👥",
    title: "Volunteer Training",
    titleBn: "স্বেচ্ছাসেবক প্রশিক্ষণ",
    desc: "We train community volunteers in donation processes, first aid, and health education so they can serve their communities effectively.",
    cta: "Join Us",
    ctaBn: "আমাদের সাথে যোগ দিন",
    color: "secondary",
    items: ["Certification program", "Health education", "Field deployment"],
  },
  {
    icon: "🔬",
    title: "Blood Type Registry",
    titleBn: "রক্তের গ্রুপ নথিভুক্তি",
    desc: "We maintain a comprehensive registry of verified blood donors across Bangladesh, searchable by blood type, location, and availability.",
    cta: "Register",
    ctaBn: "নিবন্ধন করুন",
    color: "primary",
    items: ["All 8 blood types", "Verified donors", "Location-based search"],
  },
  {
    icon: "🎓",
    title: "Youth Engagement",
    titleBn: "যুব অংশগ্রহণ",
    desc: "Partnering with schools and universities to inspire the next generation of blood donors and humanitarian volunteers.",
    cta: "Get Involved",
    ctaBn: "অংশগ্রহণ করুন",
    color: "accent",
    items: ["Campus ambassador program", "Youth camps", "Leadership awards"],
  },
];

type ColorKey = "primary" | "secondary" | "accent";

const colorMap: Record<
  ColorKey,
  { badge: string; icon: string; border: string }
> = {
  primary: {
    badge: "bg-primary/10 text-primary border-primary/20",
    icon: "bg-primary/10",
    border: "hover:border-primary/40",
  },
  secondary: {
    badge: "bg-secondary/10 text-secondary border-secondary/20",
    icon: "bg-secondary/10",
    border: "hover:border-secondary/40",
  },
  accent: {
    badge: "bg-accent/10 text-accent-foreground border-accent/20",
    icon: "bg-accent/10",
    border: "hover:border-accent/40",
  },
};

export default function ActivitiesSection() {
  return (
    <section
      id="activities"
      className="bg-background py-20 px-4 sm:px-6"
      data-ocid="activities.section"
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
            কার্যক্রম • Our Activities
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl mb-4">
            আমরা কী করি?
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            From emergency blood drives to youth education — our activities span
            the full spectrum of humanitarian blood donation service.
          </p>
        </motion.div>

        {/* Activities grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACTIVITIES.map((activity, i) => {
            const colors = colorMap[activity.color as ColorKey];
            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={[
                  "bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-card-elevated hover:-translate-y-1 transition-smooth",
                  colors.border,
                ].join(" ")}
                data-ocid={`activities.item.${i + 1}`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${colors.icon} flex items-center justify-center mb-4`}
                >
                  <span
                    className="text-2xl"
                    role="img"
                    aria-label={activity.title}
                  >
                    {activity.icon}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-foreground text-lg mb-1">
                  {activity.title}
                </h3>
                <p className="font-body text-muted-foreground text-xs font-medium mb-3">
                  {activity.titleBn}
                </p>
                <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">
                  {activity.desc}
                </p>

                {/* Sub-items */}
                <ul className="space-y-1.5 mb-5">
                  {activity.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-body text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="w-full font-body text-sm border-border hover:border-primary hover:text-primary transition-smooth"
                  data-ocid={`activities.cta_button.${i + 1}`}
                >
                  {activity.cta} — {activity.ctaBn}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
