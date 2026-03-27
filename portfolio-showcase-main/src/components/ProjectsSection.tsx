import { motion } from "framer-motion";
import { ArrowUpRight, Video, Building2, Gamepad2 } from "lucide-react";

const projects = [
  {
    title: "Talk Hub",
    subtitle: "Video Call & Chat Application",
    period: "Sep 2025 – Oct 2025",
    icon: Video,
    tech: ["HTML", "CSS", "JavaScript", "MongoDB", "Tailwind CSS"],
    points: [
      "Full-stack social networking app with real-time chat and video calling",
      "Responsive modern UI with cross-device compatibility",
      "Scalable architecture with clean code practices",
    ],
    num: "01",
  },
  {
    title: "Hospital Management System",
    subtitle: "Internship Project @ Softpro India",
    period: "Jul 2025 – Aug 2025",
    icon: Building2,
    tech: ["React", "Node.js", "Express", "MongoDB"],
    points: [
      "Fully working hospital management system built with the MERN stack",
      "Developed during internship at Softpro India, Lucknow",
    ],
    num: "02",
  },
  {
    title: "Flappy Bird Game",
    subtitle: "Python Game Development",
    period: "Jan 2024 – Feb 2024",
    icon: Gamepad2,
    tech: ["Python"],
    points: [
      "Physics-based bird movement with gravity and flap mechanics",
      "Scrolling background and ground for continuous environment",
      "Score tracking on pipe pass detection",
    ],
    num: "03",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label mb-4">01 / WORK</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-16">
          Featured Projects
        </h2>

        <div className="space-y-6">
          {projects.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                className="card-hover p-8 md:p-10 group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Number */}
                  <span className="font-mono text-6xl md:text-7xl font-bold text-muted/80 leading-none select-none">
                    {project.num}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-2xl font-bold text-foreground group-hover:text-foreground/80 transition-colors">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="section-label mt-1">{project.subtitle.toUpperCase()}</p>
                      </div>
                      <span className="font-mono text-xs text-muted-foreground mt-2 md:mt-0">{project.period}</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {project.points.map((point, j) => (
                        <li key={j} className="text-muted-foreground text-sm flex gap-3">
                          <span className="text-foreground/30 mt-0.5">—</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 rounded-full border border-border text-xs font-mono text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
