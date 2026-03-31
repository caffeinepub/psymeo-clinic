import { Link } from "@tanstack/react-router";
import {
  Brain,
  ChevronRight,
  Heart,
  HeartPulse,
  SmilePlus,
  Users,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Brain,
    title: "Individual Therapy",
    desc: "Personalized one-on-one sessions to address emotional challenges, build self-awareness, and develop healthy coping strategies tailored specifically to you.",
    tag: "Most Popular",
  },
  {
    icon: HeartPulse,
    title: "Psychotherapy",
    desc: "Evidence-based psychotherapeutic interventions including CBT, mindfulness-based therapy, and other modalities to address deep-rooted patterns.",
    tag: "",
  },
  {
    icon: SmilePlus,
    title: "Counselling Sessions",
    desc: "Focused counselling support for life transitions, grief, career challenges, and personal growth — providing clarity in moments of confusion.",
    tag: "",
  },
  {
    icon: Wind,
    title: "Stress Management",
    desc: "Learn practical, science-backed techniques to identify stress triggers and build resilience. Includes breathwork, mindfulness, and lifestyle coaching.",
    tag: "",
  },
  {
    icon: Brain,
    title: "Anxiety & Depression Support",
    desc: "Compassionate, structured support for managing anxiety and depression through a combination of therapeutic techniques and holistic wellbeing strategies.",
    tag: "",
  },
  {
    icon: Users,
    title: "Relationship Counselling",
    desc: "Work through communication barriers, trust issues, and emotional disconnection to build healthier, more fulfilling relationships.",
    tag: "",
  },
];

const process = [
  {
    step: "01",
    title: "Book Consultation",
    desc: "Schedule your first session easily through phone or our contact form.",
  },
  {
    step: "02",
    title: "Initial Assessment",
    desc: "Dr. Poonam will understand your concerns and goals in a warm, judgment-free intake session.",
  },
  {
    step: "03",
    title: "Personalized Plan",
    desc: "A tailored therapy plan is crafted based on your unique needs and preferences.",
  },
  {
    step: "04",
    title: "Ongoing Support",
    desc: "Regular sessions to track progress, adapt strategies, and celebrate growth.",
  },
];

export default function Services() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="section-hero py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display font-bold text-3xl md:text-[2.75rem] text-foreground"
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-body text-base text-muted-clinic mt-3 max-w-xl mx-auto leading-relaxed"
          >
            Comprehensive mental health and counselling services delivered with
            expertise and compassion.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-mint py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                data-ocid={`services.item.${i + 1}`}
                className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 group flex flex-col"
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl teal-icon-bg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                    <service.icon
                      className="w-5 h-5 text-primary"
                      strokeWidth={1.75}
                    />
                  </div>
                  {service.tag && (
                    <span className="ml-auto inline-flex items-center bg-primary/10 text-primary text-[10px] font-semibold font-body px-2.5 py-1 rounded-full">
                      {service.tag}
                    </span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-base text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-body leading-relaxed flex-1">
                  {service.desc}
                </p>
                <div className="mt-4 pt-4 border-t border-border">
                  <Link
                    to="/contact"
                    className="font-body text-xs font-semibold text-primary hover:underline flex items-center gap-1"
                  >
                    Book this service <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-2xl md:text-[2rem] text-foreground">
              How It Works
            </h2>
            <p className="font-body text-sm text-muted-clinic mt-2">
              Your path to wellness in four simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center space-y-3"
              >
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mx-auto">
                  <span className="font-display font-bold text-sm text-white">
                    {step.step}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-base text-foreground">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-body leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-beige py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <Heart
              className="w-10 h-10 text-primary mx-auto"
              strokeWidth={1.5}
            />
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
              Ready to Begin?
            </h2>
            <p className="font-body text-base text-body max-w-md mx-auto leading-relaxed">
              Take the first step towards mental wellness today. Dr. Poonam is
              here to support you.
            </p>
            <Link to="/contact" data-ocid="services.book_session.button">
              <button type="button" className="btn-primary-lg">
                Book a Session <ChevronRight className="inline w-4 h-4 ml-1" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
