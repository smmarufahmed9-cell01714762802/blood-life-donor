import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface ContactForm {
  name: string;
  phone: string;
  bloodGroup: string;
  message: string;
}

export default function ContactSection() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    phone: "",
    bloodGroup: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      toast.error("নাম ও ফোন নম্বর দেওয়া আবশ্যক।");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success("আপনার বার্তা পাঠানো হয়েছে! আমরা শীঘ্রই যোগাযোগ করব। 🩸");
    setForm({ name: "", phone: "", bloodGroup: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="bg-muted/30 py-20 px-4 sm:px-6 border-t border-border"
      data-ocid="contact.section"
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
            যোগাযোগ • Contact Us
          </Badge>
          <h2 className="font-display font-bold text-foreground text-3xl sm:text-4xl mb-4">
            আমাদের সাথে যোগাযোগ করুন
          </h2>
          <p className="font-body text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            রক্তদান করতে চান, জরুরি রক্ত প্রয়োজন, বা আমাদের স্বেচ্ছাসেবক হতে চান — আজই
            যোগাযোগ করুন।
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-card rounded-2xl p-6 border border-border shadow-subtle space-y-5">
              <h3 className="font-display font-semibold text-foreground text-xl mb-2">
                যোগাযোগের তথ্য
              </h3>

              {[
                {
                  icon: "📞",
                  label: "Helpline",
                  value: "+880 1700-000000",
                  sub: "24/7 Emergency",
                },
                {
                  icon: "✉️",
                  label: "Email",
                  value: "info@bloodlifedonor.org",
                  sub: "We reply within 24h",
                },
                {
                  icon: "📍",
                  label: "Location",
                  value: "Bangladesh",
                  sub: "Nationwide operations",
                },
                {
                  icon: "🕐",
                  label: "Hours",
                  value: "Saturday – Thursday",
                  sub: "9:00 AM – 9:00 PM",
                },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4"
                  data-ocid={`contact.info.item.${i + 1}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span
                      className="text-lg"
                      role="img"
                      aria-label={item.label}
                    >
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <p className="font-body font-medium text-foreground text-sm">
                      {item.label}
                    </p>
                    <p className="font-body text-foreground text-base">
                      {item.value}
                    </p>
                    <p className="font-body text-muted-foreground text-xs">
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency CTA */}
            <div
              className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 text-white"
              data-ocid="contact.emergency_panel"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl" role="img" aria-label="emergency">
                  🚨
                </span>
                <h4 className="font-display font-bold text-white text-lg">
                  জরুরি রক্তের প্রয়োজন?
                </h4>
              </div>
              <p className="font-body text-white/80 text-sm mb-4">
                Emergency blood needed? Call us immediately. We have donors
                available 24/7.
              </p>
              <a
                href="tel:+8801700000000"
                className="inline-flex items-center gap-2 bg-white text-primary font-body font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-white/90 transition-smooth"
                data-ocid="contact.emergency_call_button"
              >
                📞 এখনই কল করুন — Call Now
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-2xl p-6 sm:p-8 border border-border shadow-subtle space-y-5"
              data-ocid="contact.form"
              noValidate
            >
              <h3 className="font-display font-semibold text-foreground text-xl mb-1">
                বার্তা পাঠান / Register as Donor
              </h3>
              <p className="font-body text-muted-foreground text-sm">
                রক্তদানে আগ্রহী? নীচের ফর্মটি পূরণ করুন।
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="name"
                    className="font-body text-sm font-medium"
                  >
                    পূর্ণ নাম <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="আপনার নাম লিখুন"
                    className="font-body"
                    required
                    data-ocid="contact.name_input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="phone"
                    className="font-body text-sm font-medium"
                  >
                    ফোন নম্বর <span className="text-primary">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="+880 1700-000000"
                    className="font-body"
                    required
                    data-ocid="contact.phone_input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="blood-group"
                  className="font-body text-sm font-medium"
                >
                  রক্তের গ্রুপ — Blood Group
                </Label>
                <Select
                  value={form.bloodGroup}
                  onValueChange={(val) =>
                    setForm((f) => ({ ...f, bloodGroup: val }))
                  }
                >
                  <SelectTrigger
                    id="blood-group"
                    className="font-body"
                    data-ocid="contact.blood_group_select"
                  >
                    <SelectValue placeholder="রক্তের গ্রুপ নির্বাচন করুন" />
                  </SelectTrigger>
                  <SelectContent>
                    {BLOOD_GROUPS.map((bg) => (
                      <SelectItem key={bg} value={bg} className="font-body">
                        {bg}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="message"
                  className="font-body text-sm font-medium"
                >
                  বার্তা — Message
                </Label>
                <Textarea
                  id="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="আপনার বার্তা লিখুন... (রক্তের প্রয়োজন, স্বেচ্ছাসেবী হতে চান, বা যেকোনো প্রশ্ন)"
                  className="font-body min-h-[100px] resize-none"
                  data-ocid="contact.message_textarea"
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body font-bold py-6 text-base transition-smooth"
                data-ocid="contact.submit_button"
              >
                {submitting ? (
                  <span
                    className="flex items-center gap-2"
                    data-ocid="contact.loading_state"
                  >
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    পাঠানো হচ্ছে...
                  </span>
                ) : (
                  "🩸 বার্তা পাঠান — Send Message"
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
