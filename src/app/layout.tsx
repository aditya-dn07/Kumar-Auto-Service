import type { Metadata, Viewport } from "next";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/barlow-condensed/800-italic.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow/800.css";
import "./globals.css";
import { BookingProvider } from "@/components/booking";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: { default: "Certified Mechanic Lower Hutt & Upper Hutt | Kumar Auto Services", template: "%s | Kumar Auto Services" },
  description: "Kumar Auto Services is an owner-led workshop in Lower Hutt and Upper Hutt offering car servicing, tyre fitting, panel repairs, truck services, WoF and pre-CoF checks.",
  icons: { icon: "/icon.svg" },
};
export const viewport: Viewport = { themeColor: "#14181d" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NZ"><body><a className="skip" href="#main-content">Skip to content</a><BookingProvider><Header />{children}<Footer /></BookingProvider></body></html>;
}
