import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page section-wrap">
      <span className="not-found-code">404</span>
      <h1>This page isn&apos;t in the system.</h1>
      <p>The page may have moved, or the link may be incorrect.</p>
      <Link className="button button-primary" href="/"><ArrowLeft size={16} /> Back to home</Link>
    </main>
  );
}
