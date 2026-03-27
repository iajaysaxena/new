import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="inline-flex items-center gap-2 border border-border rounded-full px-5 py-2.5 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-lg">👋</span>
              <span className="font-mono text-xs tracking-[0.15em] text-muted-foreground">
                HI, I'M AJAY SAXENA
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-foreground mb-8">
              Building digital
              <br />
              products with
              <br />
              Purpose and
              <br />
              Precision.
            </h1>

            <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
              A B.Tech student passionate about building modern, scalable web applications and solving real-world problems.
            </p>

            <div className="flex items-center gap-6 mt-8">
              <span className="font-mono text-xs tracking-[0.15em] text-muted-foreground">
                EST. 2022 — Based in Gurugram
              </span>
            </div>
          </motion.div>

          {/* Right - Photo */}
          <motion.div
            className="flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative">
              <div className="w-72 h-[420px] md:w-80 md:h-[480px] lg:w-96 lg:h-[540px] rounded-2xl overflow-hidden bg-muted">
                {/* Photo placeholder - replace with your actual photo */}
                <div className="w-full h-full bg-gradient-to-b from-muted to-muted-foreground/20 flex items-center justify-center">
                  <span className="text-7xl md:text-8xl font-extrabold text-foreground/10">AS</span>
                </div>
              </div>
              {/* Live status badge */}
              <motion.div
                className="absolute top-4 right-4 flex items-center gap-2 bg-card/90 backdrop-blur-sm border border-border rounded-full px-4 py-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[10px] tracking-[0.15em] text-muted-foreground">
                  OPEN TO WORK
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
