"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { navigation, slugify } from "@/lib/services";
import { BrandIcon } from "./brand-icon";
import { BookingButton } from "./booking";
import { MobileNavigation } from "./mobile-navigation";
import styles from "./header.module.css";

type Panel = "services" | "locations" | null;

function hasDesktopHover() {
  return window.matchMedia("(min-width: 1101px) and (hover: hover) and (pointer: fine)").matches;
}

export function Header() {
  const [panel, setPanel] = useState<Panel>(null);
  const [mobile, setMobile] = useState(false);
  const [category, setCategory] = useState<number | null>(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);
  const locationsButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  function cancelHoverClose() {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
  }
  const close = () => { cancelHoverClose(); setPanel(null); setMobile(false); };

  function openPanel(target: Exclude<Panel, null>) {
    cancelHoverClose();
    if (target === "services" && panel !== "services") setCategory(0);
    setPanel(target);
  }

  function enterDropdown(event: PointerEvent<HTMLDivElement>, target: Exclude<Panel, null>) {
    if (event.pointerType === "mouse" && hasDesktopHover()) openPanel(target);
  }

  function leaveDropdown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !hasDesktopHover()) return;
    cancelHoverClose();
    // Allow the pointer to cross the small gap between the trigger and panel.
    closeTimer.current = setTimeout(() => setPanel(null), 220);
  }

  useEffect(() => {
    function outside(event: globalThis.PointerEvent) {
      if (!header.current?.contains(event.target as Node)) { cancelHoverClose(); setPanel(null); setMobile(false); }
    }
    function keyboard(event: globalThis.KeyboardEvent) {
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      cancelHoverClose();
      if (panel) {
        (panel === "services" ? servicesButton : locationsButton).current?.focus();
        setPanel(null);
      } else if (mobile) { setMobile(false); mobileButton.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keyboard);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", keyboard); };
  }, [panel, mobile]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1101px)");
    const reset = () => { cancelHoverClose(); setPanel(null); setMobile(false); };
    breakpoint.addEventListener("change", reset);
    return () => { breakpoint.removeEventListener("change", reset); cancelHoverClose(); };
  }, []);

  function showPanel(target: Exclude<Panel, null>) {
    cancelHoverClose();
    if (target === "services" && panel !== "services") setCategory(0);
    setPanel(panel === target ? null : target);
  }

  function openWithKeyboard(event: KeyboardEvent<HTMLButtonElement>, target: Exclude<Panel, null>) {
    if (event.key !== "ArrowDown") return;
    event.preventDefault();
    cancelHoverClose();
    if (target === "services") setCategory(0);
    setPanel(target);
    requestAnimationFrame(() => header.current?.querySelector<HTMLElement>(target === "services" ? "[data-category-button]" : "#loc-panel a")?.focus());
  }

  function moveCategory(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? navigation.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + navigation.length) % navigation.length;
    setCategory(next);
    header.current?.querySelectorAll<HTMLButtonElement>("[data-category-button]")[next]?.focus();
  }

  return <header className={`site-header ${styles.header}`} ref={header} onBlurCapture={(event) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) close();
  }}>
    <div className={`wrap ${styles.bar}`}>
      <Link href="/" onClick={close} aria-label="Kumar Auto Services home" className={styles.brand}><Image className={styles.logo} src="/images/reference-logo.png" alt="Kumars Auto Services" width={290} height={46} priority unoptimized /></Link>
      <button ref={mobileButton} className={styles.mobileToggle} id="menu-btn" type="button" aria-expanded={mobile} aria-controls="mobile-nav" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => { setMobile(!mobile); setPanel(null); }}><span className={`${styles.burger} ${mobile ? styles.burgerOpen : ""}`} aria-hidden="true"><i /><i /><i /></span></button>
      <nav className={styles.nav} id="nav" aria-label="Main navigation">
        <Link className={styles.navLink} href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={close}>Home</Link>
        <Link className={styles.navLink} href="/#pricing" onClick={close}>Pricing</Link>
        <div className={styles.servicesItem} onPointerEnter={(event) => enterDropdown(event, "services")} onPointerLeave={leaveDropdown}>
        <button ref={servicesButton} className={styles.navLink} id="svc-btn" type="button" aria-expanded={panel === "services"} aria-controls="svc-panel" onClick={(event) => event.detail > 0 && hasDesktopHover() ? openPanel("services") : showPanel("services")} onKeyDown={(event) => openWithKeyboard(event, "services")}>Services <span className={styles.chevron} aria-hidden="true" /></button>
        <section className={styles.servicesDropdown} id="svc-panel" aria-labelledby="svc-title" hidden={panel !== "services"}>
          <div className={styles.menuHeader}><h2 id="svc-title" className={styles.menuTitle}>Our services</h2><button className={styles.closeButton} type="button" aria-label="Close services menu" onClick={() => { cancelHoverClose(); setPanel(null); servicesButton.current?.focus(); }}><BrandIcon type="close" /></button></div>
          <div className={styles.serviceLayout}>{navigation.map((group, index) => <div className={styles.category} key={group.name}>
            <button className={styles.categoryButton} data-category-button type="button" id={`svc-category-button-${index}`} style={{ gridRow: index + 1 }} aria-expanded={category === index} aria-controls={`svc-category-${index}`} onPointerEnter={(event) => { if (event.pointerType === "mouse" && hasDesktopHover()) setCategory(index); }} onClick={() => setCategory(category === index && window.matchMedia("(max-width: 1100px)").matches ? null : index)} onKeyDown={(event) => moveCategory(event, index)}><span className={styles.categoryIcon}><BrandIcon type={group.name} /></span>{group.name === "WoF & COF" ? "WoF & CoF" : group.name}<span className={styles.categoryArrow}><BrandIcon type="arrow" /></span></button>
            <section className={styles.categoryPanel} id={`svc-category-${index}`} aria-labelledby={`svc-category-button-${index}`} hidden={category !== index}>
              <p className={styles.categoryTitle}>{group.name === "WoF & COF" ? "WoF & CoF" : group.name}</p>
              <ul className={styles.serviceList}>{group.services.map((service) => <li key={service.name}><Link data-service-link href={`/services/${slugify(service.name)}`} onClick={close}><span>{service.name}</span><BrandIcon type="arrow" /></Link><div className={styles.serviceLocations} data-service-locations>{service.locations.map((location) => <Link href={`/services/${slugify(location)}`} key={location} aria-label={location} onClick={close}>{location.endsWith("Lower Hutt") ? "Lower Hutt" : "Upper Hutt"}</Link>)}</div></li>)}</ul>
            </section>
          </div>)}</div>
          <div className={styles.menuFooter}><Link href="/#our-services" onClick={close}>Explore all services <BrandIcon type="arrow" /></Link></div>
        </section>
        </div>
        <div className={styles.locationItem} onPointerEnter={(event) => enterDropdown(event, "locations")} onPointerLeave={leaveDropdown}>
          <button ref={locationsButton} className={styles.navLink} id="loc-btn" type="button" aria-expanded={panel === "locations"} aria-controls="loc-panel" onClick={(event) => event.detail > 0 && hasDesktopHover() ? openPanel("locations") : showPanel("locations")} onKeyDown={(event) => openWithKeyboard(event, "locations")}>Our Locations <span className={styles.chevron} aria-hidden="true" /></button>
          <div className={styles.locationsDropdown} id="loc-panel" aria-labelledby="loc-title" hidden={panel !== "locations"}>
            <div className={styles.menuHeader}><h2 className={styles.menuTitle} id="loc-title">Our locations</h2><button className={styles.closeButton} type="button" aria-label="Close locations menu" onClick={() => { cancelHoverClose(); setPanel(null); locationsButton.current?.focus(); }}><BrandIcon type="close" /></button></div>
            <div className={styles.locationList}>{[{ name: "Lower Hutt", detail: "Fisk Street, Naenae", id: "lower-hutt" }, { name: "Upper Hutt", detail: "Cars and trucks", id: "upper-hutt" }].map((location) => <Link className={styles.locationLink} href={`/#${location.id}`} key={location.id} onClick={close}><span className={styles.locationIcon}><BrandIcon type="pin" /></span><span><strong>{location.name}</strong><small>{location.detail}</small></span><BrandIcon type="arrow" /></Link>)}</div>
          </div>
        </div>
        <Link className={styles.navLink} href="/#local-workshop" onClick={close}>About Us</Link>
        <Link className={styles.navLink} href="/#book-in" onClick={close}>Contact</Link>
        <BookingButton className={styles.bookingButton} onOpen={close}><BrandIcon type="calendar" />Request a Booking</BookingButton>
      </nav>
    </div>
    {mobile && <MobileNavigation onClose={close} />}
  </header>;
}
