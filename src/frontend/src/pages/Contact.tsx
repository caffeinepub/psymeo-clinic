import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const { actor } = useActor();
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || !actor)
      return;

    setFormState("submitting");
    setErrorMessage("");

    try {
      const submissionId = crypto.randomUUID();
      const fullMessage = formData.subject
        ? `Subject: ${formData.subject}\n\n${formData.message}`
        : formData.message;

      await actor.submitContactForm(
        formData.name,
        formData.email,
        formData.phone || null,
        fullMessage,
        submissionId,
      );

      setFormState("success");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error("Form submission error:", err);
      setErrorMessage(
        "Something went wrong. Please try again or call us directly.",
      );
      setFormState("error");
    }
  }

  const isSubmitting = formState === "submitting";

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
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="font-body text-base text-muted-clinic mt-3 max-w-lg mx-auto"
          >
            We’d love to hear from you. Reach out to schedule an appointment or
            ask any questions.
          </motion.p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-mint py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-card"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.38042688523!2d78.24323080468751!3d17.38504840000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Psymeo Clinic location in Hyderabad"
                className="w-full"
              />
              <div className="p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-semibold text-sm text-foreground">
                      Psymeo Clinic
                    </p>
                    <p className="font-body text-xs text-muted-clinic mt-0.5">
                      Hyderabad, Telangana, India
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card space-y-6"
            >
              <h2 className="font-display font-semibold text-lg text-foreground">
                Get in Touch
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full teal-icon-bg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider mb-0.5">
                      Phone
                    </p>
                    <a
                      href="tel:6309392184"
                      className="font-body text-sm text-foreground hover:text-primary transition-colors font-medium"
                    >
                      +91 6309392184
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full teal-icon-bg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider mb-0.5">
                      Email
                    </p>
                    <a
                      href="mailto:contact@psymeoclinic.com"
                      className="font-body text-sm text-foreground hover:text-primary transition-colors font-medium break-all"
                    >
                      contact@psymeoclinic.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full teal-icon-bg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider mb-0.5">
                      Address
                    </p>
                    <p className="font-body text-sm text-foreground font-medium">
                      Psymeo Clinic,
                      <br />
                      Hyderabad, Telangana
                      <br />
                      India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full teal-icon-bg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider mb-0.5">
                      Hours
                    </p>
                    <div className="space-y-0.5">
                      <p className="font-body text-sm text-foreground">
                        Mon–Fri: 9 AM – 7 PM
                      </p>
                      <p className="font-body text-sm text-foreground">
                        Sat: 9 AM – 5 PM
                      </p>
                      <p className="font-body text-sm text-muted-clinic">
                        Sun: By Appointment
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-card"
            >
              <h2 className="font-display font-semibold text-lg text-foreground mb-5">
                Send a Message
              </h2>

              {/* Success state */}
              {formState === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  data-ocid="contact.form.success_state"
                  className="flex flex-col items-center text-center gap-3 py-8"
                >
                  <CheckCircle2 className="w-12 h-12 text-primary" />
                  <h3 className="font-display font-semibold text-base text-foreground">
                    Message Sent!
                  </h3>
                  <p className="font-body text-sm text-muted-clinic">
                    Thank you for reaching out. Dr. Poonam’s team will get back
                    to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormState("idle")}
                    className="btn-primary mt-2 text-sm"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}

              {formState !== "success" && (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                  data-ocid="contact.form.panel"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider"
                      >
                        Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        data-ocid="contact.name.input"
                        className="font-body text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider"
                      >
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        data-ocid="contact.email.input"
                        className="font-body text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="phone"
                      className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider"
                    >
                      Phone
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXXXXXXX"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      data-ocid="contact.phone.input"
                      className="font-body text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="subject"
                      className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider"
                    >
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="What can we help you with?"
                      value={formData.subject}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      data-ocid="contact.subject.input"
                      className="font-body text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="font-body text-xs font-semibold text-muted-clinic uppercase tracking-wider"
                    >
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us a bit about what you’re looking for..."
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      data-ocid="contact.message.textarea"
                      className="font-body text-sm resize-none"
                    />
                  </div>

                  {/* Error state */}
                  {formState === "error" && (
                    <div
                      data-ocid="contact.form.error_state"
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-200"
                    >
                      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <p className="font-body text-xs text-red-600">
                        {errorMessage}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={
                      isSubmitting ||
                      !formData.name ||
                      !formData.email ||
                      !formData.message
                    }
                    data-ocid="contact.form.submit_button"
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
