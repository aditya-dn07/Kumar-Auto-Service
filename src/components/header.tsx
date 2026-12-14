"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, slugify } from "@/lib/services";
import { BrandIcon } from "./brand-icon";
import { BookingButton } from "./booking";

export function Header() {
  const [panel, setPanel] = useState<"services" | "locations" | null>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const locationsButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const close = () => { setPanel(null); setMobile(false); };

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) { setPanel(null); setMobile(false); }
    }
    function keyboard(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (panel) {
        (panel === "services" ? servicesButton : locationsButton).current?.focus();
        setPanel(null);
      } else if (mobile) { setMobile(false); mobileButton.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keyboard);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", keyboard); };
  }, [panel, mobile]);

  function openWithKeyboard(event: React.KeyboardEvent<HTMLButtonElement>, target: "services" | "locations") {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    setPanel(target);
    requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(target === "services" ? "#svc-panel a" : "#loc-panel a")?.focus());
  }

  return <header className="site-header" ref={header}>
    <div className="wrap topbar">
      <Link href="/" onClick={close} aria-label="Kumar Auto Services home"><Image className="logo" src="/images/reference-logo.png" alt="Kumars Auto Services" width={290} height={46} priority unoptimized /></Link>
      <button ref={mobileButton} className="menu-btn" id="menu-btn" type="button" aria-expanded={mobile} aria-controls="nav" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => { setMobile(!mobile); setPanel(null); }}><span className="burger" aria-hidden="true"><i /><i /><i /></span></button>
      <nav className={`nav${mobile ? " open" : ""}`} id="nav" aria-label="Main navigation">
        <Link className="nav-link" href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={close}>Home</Link>
        <Link className="nav-link" href="/#pricing" onClick={close}>Pricing</Link>
        <button ref={servicesButton} className="nav-link" id="svc-btn" type="button" aria-expanded={panel === "services"} aria-controls="svc-panel" onClick={() => setPanel(panel === "services" ? null : "services")} onKeyDown={(event) => openWithKeyboard(event, "services")}>Services <span className="chev" aria-hidden="true" /></button>
        <section className="mega" id="svc-panel" aria-labelledby="svc-title" hidden={panel !== "services"}>
          <div className="mega-top"><span className="mt"><span className="ico sm"><BrandIcon type="grid" /></span><span id="svc-title">Browse Services</span></span><button className="x" type="button" aria-label="Close services menu" onClick={() => { setPanel(null); servicesButton.current?.focus(); }}><BrandIcon type="close" /></button></div>
          <div className="groups" id="groups">{navigation.map((group) => <section className="group" key={group.name}>
            <h3><span className="ico"><BrandIcon type={group.name} /></span>{group.name}</h3>
            <ul>{group.services.map((service) => <li key={service.name}>
              <Link href={`/services/${slugify(service.name)}`} onClick={close}>{service.name}</Link>
              <div className="chips">{service.locations.map((location) => <Link href={`/services/${slugify(location)}`} key={location} aria-label={location} onClick={close}>{location.endsWith("Lower Hutt") ? "Lower Hutt" : "Upper Hutt"}</Link>)}</div>
            </li>)}</ul>
          </section>)}</div>
        </section>
        <div className="loc-item">
          <button ref={locationsButton} className="nav-link" id="loc-btn" type="button" aria-expanded={panel === "locations"} aria-controls="loc-panel" onClick={() => setPanel(panel === "locations" ? null : "locations")} onKeyDown={(event) => openWithKeyboard(event, "locations")}>Our Locations <span className="chev" aria-hidden="true" /></button>
          <div className="loc-menu" id="loc-panel" aria-labelledby="loc-title" hidden={panel !== "locations"}>
            <div className="mega-top"><span className="mt"><span className="ico sm"><BrandIcon type="pin" /></span><span id="loc-title">Our Locations</span></span><button className="x" type="button" aria-label="Close locations menu" onClick={() => { setPanel(null); locationsButton.current?.focus(); }}><BrandIcon type="close" /></button></div>
            <div className="loc-body">{[{ name: "Lower Hutt", detail: "Fisk Street, Naenae", id: "lower-hutt" }, { name: "Upper Hutt", detail: "Cars and trucks", id: "upper-hutt" }].map((location) => <Link className="loc-row" href={`/#${location.id}`} key={location.id} onClick={close}><span className="ico"><BrandIcon type="pin" /></span><span><strong>{location.name}</strong><small>{location.detail}</small></span><span className="go"><BrandIcon type="arrow" /></span></Link>)}</div>
          </div>
        </div>
        <Link className="nav-link" href="/#local-workshop" onClick={close}>About Us</Link>
        <Link className="nav-link" href="/#book-in" onClick={close}>Contact</Link>
        <BookingButton className="nav-link cta" onOpen={close}><BrandIcon type="calendar" />Request a Booking</BookingButton>
      </nav>
    </div>
  </header>;
}
