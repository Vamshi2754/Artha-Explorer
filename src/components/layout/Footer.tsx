import { Github, Twitter, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-card/30 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="text-sm text-muted-foreground">
              © 2024 Arthachain. All rights reserved.
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-fast">
              About
            </a>
            <a href="/api" className="text-sm text-muted-foreground hover:text-foreground transition-fast">
              API Documentation
            </a>
            <a href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-fast">
              Terms of Service
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/arthachain"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-fast"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com/arthachain"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-fast"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://discord.gg/arthachain"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted-foreground hover:text-foreground transition-fast"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;