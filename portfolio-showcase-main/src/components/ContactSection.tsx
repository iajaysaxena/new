import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, MapPin, ArrowUpRight } from "lucide-react";

const contacts = [
  { icon: Mail, label: "EMAIL", value: "ajaysaxena0713@gmail.com", href: "mailto:ajaysaxena0713@gmail.com" },
  { icon: Phone, label: "PHONE", value: "+91-9555791045", href: "tel:+919555791045" },
  { icon: Linkedin, label: "LINKEDIN", value: "ajay-saxena0713", href: "https://www.linkedin.com/in/ajay-saxena0713" },
  { icon: MapPin, label: "LOCATION", value: "Sector 49, Gurugram", href: undefined },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label mb-4">04 / CONTACT</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6">
          Let's work
          <br />
          together.
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mb-16">
          Have a project in mind or want to collaborate? I'd love to hear from you.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {contacts.map((item, i) => {
            const Icon = item.icon;
            const isLink = !!item.href;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {isLink ? (
                  <a
                    href={item.href}
                    target={item.href?.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="card-hover p-6 flex items-center justify-between group block"
                  >
                    <div className="flex items-center gap-4">
                      <Icon className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="section-label">{item.label}</p>
                        <p className="text-sm font-medium text-foreground mt-0.5">{item.value}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                ) : (
                  <div className="card-hover p-6 flex items-center gap-4">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="section-label">{item.label}</p>
                      <p className="text-sm font-medium text-foreground mt-0.5">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
