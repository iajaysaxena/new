import { motion } from "framer-motion";
import { MapPin, GraduationCap, Calendar, Briefcase } from "lucide-react";

const stats = [
  { icon: MapPin, label: "LOCATION", value: "Gurugram, India" },
  { icon: GraduationCap, label: "EDUCATION", value: "B.Tech CSE (2022–2026)" },
  { icon: Calendar, label: "BORN", value: "27 Dec, 2004" },
  { icon: Briefcase, label: "EXPERIENCE", value: "Softpro India Intern" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label mb-4">03 / ABOUT</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 card-hover p-8 md:p-10">
            <p className="text-foreground/70 text-lg leading-relaxed">
              I'm a B.Tech Computer Science student at Invertis University (CGPA: 7.7), passionate about crafting modern web applications.
              I've interned at Softpro India where I built a full-stack Hospital Management System using the MERN stack.
              I love solving problems through code and constantly exploring new technologies.
            </p>
            <p className="text-foreground/70 text-lg leading-relaxed mt-4">
              My approach is rooted in clean code, scalable architecture, and user-centric design.
              I'm constantly pushing the boundaries of what's possible with web technologies.
            </p>
          </div>

          <div className="space-y-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="card-hover p-5 flex items-center gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="section-label">{stat.label}</p>
                    <p className="font-medium text-foreground text-sm mt-0.5">{stat.value}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
