import { ArrowUpRight } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12 px-6 md:px-12">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground">
        © 2025 AJAY SAXENA. ALL RIGHTS RESERVED.
      </p>
      <div className="flex items-center gap-6">
        <a
          href="https://www.linkedin.com/in/ajay-saxena0713"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
        >
          LINKEDIN <ArrowUpRight className="w-3 h-3" />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
        >
          GITHUB <ArrowUpRight className="w-3 h-3" />
        </a>
        <a
          href="mailto:ajaysaxena0713@gmail.com"
          className="font-mono text-xs tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
        >
          EMAIL <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
