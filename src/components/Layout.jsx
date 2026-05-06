import { Github, Linkedin, Mail } from "lucide-react";
import { Link, Outlet } from "react-router-dom";

/** @typedef {{ darkMode: boolean; setDarkMode: (value: boolean) => void }} LayoutProps */

/**
 * @param {LayoutProps} props
 */
export default function Layout({ darkMode, setDarkMode }) {
  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-4">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <p className="font-playfair text-lg font-semibold text-primary">
                AS<span className="text-accent">.</span>
              </p>
              <nav className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                <Link to="/about" className="hover:text-primary transition-colors">About</Link>
                <Link to="/projects" className="hover:text-primary transition-colors">Projects</Link>
                <Link to="/skills" className="hover:text-primary transition-colors">Skills</Link>
                <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
              </nav>
            </div>
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-full border border-border px-4 py-2 text-sm hover:bg-accent/10 transition"
            >
              {darkMode ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-6">
          <Outlet />
        </main>

        <footer className="border-t border-border bg-card mt-10">
          <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-playfair text-lg font-semibold text-primary">
              AS<span className="text-accent">.</span>
            </p>
            <p className="text-sm text-muted-foreground">
              © 2026 · Information Systems Portfolio
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <Link
                to="/contact"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
