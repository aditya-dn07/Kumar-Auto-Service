import Image from "next/image";
import Link from "next/link";
import { BookingButton } from "./booking";

export function Footer() {
  return <footer className="foot">
    <div className="wrap foot-in">
      <div>
        <Link href="/" aria-label="Kumar Auto Services home"><Image className="logo" src="/images/reference-logo.png" alt="Kumars Auto Services" width={290} height={46} unoptimized /></Link>
        <p>Owner-led automotive workshop serving the Hutt Valley since 2018.</p>
      </div>
      <div><h2>Explore</h2><ul><li><Link href="/#pricing">Pricing</Link></li><li><Link href="/#local-workshop">About Us</Link></li><li><Link href="/#book-in">Contact</Link></li><li><BookingButton className="footer-booking">Request a Booking</BookingButton></li></ul></div>
      <div><h2>Workshops</h2><ul><li><Link href="/#lower-hutt">Lower Hutt</Link></li><li><Link href="/#upper-hutt">Upper Hutt</Link></li></ul></div>
    </div>
    <div className="wrap legal">© {new Date().getFullYear()} Kumar Auto Services. Lower Hutt & Upper Hutt.</div>
  </footer>;
}
