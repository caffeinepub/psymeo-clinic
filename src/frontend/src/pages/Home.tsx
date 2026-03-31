import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Link } from "@tanstack/react-router";
import {
  Brain,
  ChevronRight,
  HeartPulse,
  Lightbulb,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

const whyChooseItems = [
  {
    icon: HeartPulse,
    title: "Compassionate Care",
    desc: "We approach every session with empathy and understanding, creating a safe space for healing and growth.",
  },
  {
    icon: Lightbulb,
    title: "Evidence-Based Approach",
    desc: "Dr. Poonam uses proven therapeutic techniques rooted in clinical research to ensure effective outcomes.",
  },
  {
    icon: ShieldCheck,
    title: "Confidential & Safe",
    desc: "Your privacy is paramount. Everything shared within our sessions remains strictly confidential.",
  },
];

const serviceHighlights = [
  {
    icon: Brain,
    title: "Individual Therapy",
    desc: "One-on-one sessions tailored to your unique needs.",
  },
  {
    icon: Users,
    title: "Relationship Counselling",
    desc: "Navigate relationship challenges with professional guidance.",
  },
  {
    icon: HeartPulse,
    title: "Stress & Anxiety Support",
    desc: "Evidence-based tools for managing stress and anxiety.",
  },
];

const homeoSlides = [
  {
    image: "/assets/generated/homeo-bottles-1.dim_800x500.jpg",
    title: "Classic Homoeopathic Remedies",
    subtitle: "Time-tested amber glass bottles with pure globule remedies",
  },
  {
    image: "/assets/generated/homeo-bottles-2.dim_800x500.jpg",
    title: "Nature's Healing Globules",
    subtitle: "Small white sugar globules — gentle yet powerful healing",
  },
  {
    image: "/assets/generated/homeo-bottles-3.dim_800x500.jpg",
    title: "Holistic Wellness Approach",
    subtitle: "Homoeopathy combined with psychotherapy for complete healing",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-hero">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              >
                <span className="inline-flex items-center gap-1.5 bg-white/70 text-primary text-xs font-semibold font-body px-3 py-1.5 rounded-full border border-primary/20 mb-4">
                  <Star className="w-3 h-3" />
                  Hyderabad's Trusted Mental Health Practice
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] text-foreground">
                  Your Journey to{" "}
                  <span className="text-primary">Mental Wellness</span> Starts
                  Here
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
                className="font-body text-base md:text-lg text-body leading-relaxed max-w-lg"
              >
                Compassionate, evidence-based mental health care in Hyderabad.
                Dr. Poonam brings warmth and expertise to every session, helping
                you reclaim clarity, balance, and joy.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
                className="flex flex-wrap gap-3"
              >
                <Link to="/contact" data-ocid="home.schedule_session.button">
                  <button type="button" className="btn-primary-lg">
                    Schedule Your First Session
                  </button>
                </Link>
                <Link to="/about" data-ocid="home.learn_more.button">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 font-body font-semibold text-base text-primary hover:text-primary/80 transition-colors px-4 py-3"
                  >
                    Meet Dr. Poonam <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.36, ease: "easeOut" }}
                className="flex items-center gap-6 pt-2"
              >
                {[
                  { value: "500+", label: "Patients Helped" },
                  { value: "14+", label: "Years Experience" },
                  { value: "98%", label: "Satisfaction Rate" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display font-bold text-xl text-foreground">
                      {stat.value}
                    </p>
                    <p className="font-body text-xs text-muted-clinic">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Doctor Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="relative flex justify-center"
            >
              <div className="relative">
                <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-card-hover">
                  <img
                    src="/assets/generated/dr-poonam-portrait.dim_400x500.jpg"
                    alt="Dr. Poonam — BHMS, Certified Psychotherapist and Counsellor"
                    className="w-full h-auto object-cover"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-xs text-foreground">
                      Dr. Poonam
                    </p>
                    <p className="font-body text-xs text-muted-clinic">
                      BHMS · Psychotherapist
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clinic Intro */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-display font-bold text-2xl md:text-3xl text-foreground"
            >
              Welcome to Psymeo Clinic
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-body text-base text-body leading-relaxed"
            >
              At Psymeo Clinic, we believe that mental health care should be
              accessible, compassionate, and effective. Founded by Dr. Poonam —
              a qualified BHMS practitioner and certified psychotherapist — our
              clinic offers a warm, judgment-free environment where healing
              begins.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-body text-sm text-muted-clinic leading-relaxed"
            >
              Whether you're navigating anxiety, relationship challenges,
              stress, or simply seeking personal growth — we're here to walk
              this path with you.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Homoeopathic Pills Carousel */}
      <section
        className="py-16 md:py-24"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.96 0.025 60) 0%, oklch(0.94 0.03 290) 100%)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="inline-block bg-white/70 text-primary text-xs font-semibold font-body px-3 py-1.5 rounded-full border border-primary/20 mb-3">
              BHMS Homoeopathy
            </span>
            <h2 className="font-display font-bold text-2xl md:text-[2rem] text-foreground">
              Healing Through Homoeopathy
            </h2>
            <p className="font-body text-sm text-muted-clinic mt-2 max-w-md mx-auto">
              Ancient wisdom, modern practice — Dr. Poonam's BHMS expertise
              brings you the gentle power of homoeopathic remedies
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Carousel
              className="w-full"
              opts={{ loop: true }}
              data-ocid="homeo.panel"
            >
              <CarouselContent>
                {homeoSlides.map((slide, i) => (
                  <CarouselItem
                    key={slide.title}
                    data-ocid={`homeo.item.${i + 1}`}
                  >
                    <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
                      <div className="relative h-72 md:h-96 overflow-hidden">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      </div>
                      <div className="p-6 text-center">
                        <h3 className="font-display font-bold text-lg md:text-xl text-foreground mb-1">
                          {slide.title}
                        </h3>
                        <p className="font-body text-sm text-muted-clinic">
                          {slide.subtitle}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious
                data-ocid="homeo.pagination_prev"
                className="-left-4 md:-left-12 bg-white border-primary/30 text-primary hover:bg-primary hover:text-white"
              />
              <CarouselNext
                data-ocid="homeo.pagination_next"
                className="-right-4 md:-right-12 bg-white border-primary/30 text-primary hover:bg-primary hover:text-white"
              />
            </Carousel>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="section-beige py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-2xl md:text-[2rem] text-foreground">
              Why Choose Psymeo Clinic?
            </h2>
            <p className="font-body text-sm text-muted-clinic mt-2">
              The care you deserve, delivered with heart
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyChooseItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-card text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full teal-icon-bg flex items-center justify-center mx-auto">
                  <item.icon
                    className="w-6 h-6 text-primary"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-display font-semibold text-base text-foreground">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-body leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="section-mint py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display font-bold text-2xl md:text-[2rem] text-foreground">
              Our Services
            </h2>
            <p className="font-body text-sm text-muted-clinic mt-2">
              Comprehensive mental health support tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceHighlights.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl teal-icon-bg flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-200">
                  <service.icon
                    className="w-5 h-5 text-primary"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-display font-semibold text-base text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-body leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-10"
          >
            <Link to="/services" data-ocid="home.view_all_services.button">
              <button type="button" className="btn-primary-lg">
                View All Services{" "}
                <ChevronRight className="inline w-4 h-4 ml-1" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
