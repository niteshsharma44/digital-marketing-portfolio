import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="px-[10px] bg-card border-t border-border pt-16 pb-8">
      <div className="container-narrow">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="font-heading text-2xl font-extrabold text-foreground">
              NS<span className="text-primary">44</span>
            </Link>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Helping local businesses and startups build a powerful online presence with affordable, results-driven digital solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {["Home", "Services", "About", "Testimonials", "Contact"].map((label) => (
                <Link
                  key={label}
                  to={label === "Contact" ? "/contact" : label === "Home" ? "/" : `/#${label.toLowerCase()}`}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-foreground">Contact Us</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="tel:+919875071961" className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <Phone size={16} /> +91 9875071961
              </a>
              <a href="mailto:nikkishrma668@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <Mail size={16} /> nikkishrma668@gmail.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" /> 151 yogendra nagar, sitapura, jaipur, rajasthan - 302022
              </div>
              <a
                href="https://wa.me/9875071961"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-accent transition-colors duration-300"
              >
                <MessageCircle size={16} /> WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          © {new Date().getFullYear()} NS44. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
