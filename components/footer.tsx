import { ArrowUp } from "lucide-react";
import { portfolio } from "@/lib/portfolio";

export function Footer() {
  return (
    <>
    <footer className="site-footer">
      <div className="footer-inner section-wrap">
        <a className="wordmark" href="#home"><span className="wordmark-mark">V</span><span>vishwas<span className="wordmark-dot">.</span></span></a>
        <p>Software, AI and automation. Based in Bengaluru.</p>
        <div className="footer-links">
          <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">LI</a>
          <a href={portfolio.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
          <a href={portfolio.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">YT</a>
          <a className="back-top" href="#home" aria-label="Back to top"><ArrowUp size={16} /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Vishwas T R</span>
      </div>
      <div className="footer-bottom section-wrap">
        <span>Designed with intent.</span>
        <a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
      </div>
    </footer>
    <a className="floating-whatsapp" href={portfolio.whatsapp} target="_blank" rel="noreferrer" aria-label="Connect on WhatsApp">
      WhatsApp
    </a>
    </>
  );
}
