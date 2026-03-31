import { Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Heart,
} from "lucide-react";
import { motion } from "motion/react";

const credentials = [
  {
    icon: GraduationCap,
    text: "BHMS (Bachelor of Homeopathic Medicine & Surgery)",
  },
  { icon: Award, text: "Certified Psychotherapist" },
  { icon: Award, text: "Certified Counsellor" },
  { icon: Heart, text: "15+ years of experience as a Homoeopath" },
  {
    icon: CheckCircle2,
    text: "Specialized in Cognitive Behavioral Therapy (CBT)",
  },
];

export default function About() {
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
            About Dr. Poonam
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-body text-base text-muted-clinic mt-3 max-w-xl mx-auto"
          >
            BHMS · Certified Psychotherapist & Counsellor · Hyderabad
          </motion.p>
        </div>
      </section>

      {/* Profile Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
            {/* Doctor image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="flex justify-center md:justify-start"
            >
              <div className="w-full max-w-sm rounded-3xl overflow-hidden shadow-card-hover">
                <img
                  src="/assets/generated/dr-poonam-portrait.dim_400x500.jpg"
                  alt="Dr. Poonam — Psychotherapist and Counsellor, Hyderabad"
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Profile Content */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-body text-xs font-semibold text-primary uppercase tracking-widest mb-2">
                  Meet Your Doctor
                </p>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                  Dr. Poonam
                </h2>
                <p className="font-body text-sm text-muted-clinic mt-1">
                  BHMS · Certified Psychotherapist and Counsellor
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-body text-base text-body leading-[1.8]"
              >
                Dr. Poonam is a compassionate and dedicated mental health
                professional based in Hyderabad. With over 15 years of
                experience as a Homoeopath, she combines her background in
                Homeopathic Medicine with advanced psychotherapeutic training to
                offer truly holistic care.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="font-body text-base text-body leading-[1.8]"
              >
                She believes that every individual carries within them the
                capacity for healing. Her practice is grounded in warmth,
                non-judgment, and a deep respect for each patient's unique
                journey. Whether you're dealing with stress, anxiety, trauma, or
                relationship difficulties, Dr. Poonam creates a safe and
                nurturing space for transformation.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Link to="/contact" data-ocid="about.book_session.button">
                  <button type="button" className="btn-primary">
                    Book a Session{" "}
                    <ChevronRight className="inline w-4 h-4 ml-1" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="section-mint py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-display font-bold text-2xl md:text-[2rem] text-foreground">
              Qualifications & Expertise
            </h2>
            <p className="font-body text-sm text-muted-clinic mt-2">
              A foundation built on evidence-based practice and continuous
              learning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {credentials.map((cred, i) => (
              <motion.div
                key={cred.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-card"
              >
                <div className="w-10 h-10 rounded-full teal-icon-bg flex items-center justify-center flex-shrink-0">
                  <cred.icon
                    className="w-5 h-5 text-primary"
                    strokeWidth={1.75}
                  />
                </div>
                <p className="font-body text-sm text-body">{cred.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-beige py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-2xl md:text-[2rem] text-foreground"
          >
            My Philosophy of Care
          </motion.h2>
          <motion.blockquote
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-xl md:text-2xl text-foreground/80 italic leading-relaxed border-l-4 border-primary pl-6 text-left"
          >
            "Healing is not a destination — it's a continuous journey of
            self-discovery and growth. My role is to walk alongside you,
            offering tools, insight, and compassionate support every step of the
            way."
          </motion.blockquote>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-sm text-muted-clinic text-right"
          >
            — Dr. Poonam, Psymeo Clinic
          </motion.p>
        </div>
      </section>
    </div>
  );
}
