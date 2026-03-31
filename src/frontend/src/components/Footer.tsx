import { Link } from "@tanstack/react-router";
import { Clock, Heart, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand + Address */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Heart className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-base">Psymeo</span>
                <span className="font-body text-xs text-white/60">Clinic</span>
              </div>
            </div>
            <p className="font-body text-sm text-white/70 leading-relaxed">
              Compassionate mental health care in the heart of Hyderabad. Your
              wellbeing is our priority.
            </p>
            <div className="flex items-start gap-2 text-white/70">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
              <span className="font-body text-sm">
                Psymeo Clinic, Hyderabad,
                <br />
                Telangana, India
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "About Dr. Poonam", to: "/about" },
                { label: "Our Services", to: "/services" },
                { label: "Contact Us", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-white/70 hover:text-primary transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href="tel:6309392184"
                  className="font-body text-sm text-white/70 hover:text-primary transition-colors"
                >
                  +91 6309392184
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a
                  href="mailto:contact@psymeoclinic.com"
                  className="font-body text-sm text-white/70 hover:text-primary transition-colors"
                >
                  contact@psymeoclinic.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-white/70">
                  Hyderabad, Telangana
                </span>
              </li>
            </ul>
          </div>

          {/* Hours + Social */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-white/90">
              Clinic Hours
            </h3>
            <ul className="space-y-2">
              {[
                { day: "Mon – Fri", hours: "9:00 AM – 7:00 PM" },
                { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
                { day: "Sunday", hours: "By Appointment" },
              ].map((item) => (
                <li key={item.day} className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-body text-xs font-semibold text-white/80 block">
                      {item.day}
                    </span>
                    <span className="font-body text-xs text-white/60">
                      {item.hours}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors duration-200"
              >
                <SiFacebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors duration-200"
              >
                <SiInstagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-white/50">
            &copy; {currentYear} Psymeo Clinic. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/50">
            Built with <Heart className="inline w-3 h-3 text-primary" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
