import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";

export default function ResumePage() {
  return (
    <>
      <Navigation />
      <main id="main" className="resume-page section-wrap">
        <Link className="back-link" href="/"><ArrowLeft size={15} /> Back to portfolio</Link>
        <div className="resume-card">
          <span className="eyebrow">RESUME</span>
          <h1>Vishwas T R</h1>
          <p>Open or download my current resume PDF.</p>
          <a className="button button-primary" href="/Vishwas_TR_Resume_Updated.pdf" target="_blank" rel="noreferrer" download>
            <Mail size={16} /> Download resume
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
