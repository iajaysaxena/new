import { motion } from "framer-motion";
import { Code2, Wrench } from "lucide-react";

const coreSkills = ["C", "Java", "Python", "JavaScript", "React", "Node.js", "Express", "MongoDB"];
const tools = ["HTML", "CSS", "Tailwind CSS", "MySQL", "Oracle", "Git", "VS Code"];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label mb-4">02 / CAPABILITIES</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-16">
          Tech Stack
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Core Tech */}
          <motion.div
            className="card-hover p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-foreground">Core Tech</h3>
                <p className="section-label mt-1">FOUNDATIONAL POWERHOUSE</p>
              </div>
            </div>
            <div className="flex justify-center my-8">
              <div className="w-16 h-16 rounded-2xl bg-foreground flex items-center justify-center">
                <Code2 className="w-8 h-8 text-primary-foreground" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-border">
              <span className="section-label">STABLE RELEASE 2025</span>
              <span className="section-label">v.4.2.0</span>
            </div>
          </motion.div>

          {/* Tools & Infrastructure */}
          <motion.div
            className="card-hover p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="mb-8">
              <h3 className="text-xl font-bold text-foreground">Tools & Infrastructure</h3>
              <p className="section-label mt-1">MODERN PRODUCT ECOSYSTEM</p>
            </div>
            <div className="flex flex-wrap gap-3 mb-8">
              {coreSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2.5 rounded-full border border-border text-sm text-foreground font-medium hover:bg-foreground hover:text-primary-foreground transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2.5 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground transition-colors cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Terminal-style card */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <motion.div
            className="rounded-2xl bg-foreground text-primary-foreground p-6 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="font-mono text-xs text-primary-foreground/60 ml-2">&gt;_ bash — 80x24</span>
            </div>
            <div className="font-mono text-sm space-y-1.5 text-primary-foreground/80">
              <p><span className="text-green-400">$</span> node --version</p>
              <p className="text-primary-foreground/50">v20.11.0</p>
              <p><span className="text-green-400">$</span> npm run build</p>
              <p className="text-green-400">✓ Build successful</p>
              <p><span className="text-green-400">$</span> echo "Ready to ship 🚀"</p>
            </div>
          </motion.div>

          <motion.div
            className="card-hover p-8 flex items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl border border-border flex items-center justify-center">
                <Wrench className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h4 className="font-bold text-foreground">Standardized Workflow</h4>
                <p className="section-label mt-0.5">OPTIMIZED FOR SCALE & DEVELOPER VELOCITY</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default SkillsSection;
