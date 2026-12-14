import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return <main id="main-content" className="container not-found"><span className="eyebrow">404 — LET’S GET YOU BACK ON TRACK</span><h1>TAKEN A<br /><span className="blue-text">WRONG TURN?</span></h1><p>We couldn’t find that page. Your local workshop is still right here.</p><Link href="/" className="button button-blue">Back to home <ArrowUpRight size={18} /></Link></main>;
}
