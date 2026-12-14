"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, slugify } from "@/lib/services";
import { BookingButton } from "./booking";
import { BrandIcon } from "./brand-icon";
import styles from "./mobile-navigation.module.css";

type Screen = "home" | "services" | "locations";
const mainLinks = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Pricing", href: "/#pricing", icon: "clip" },
  { label: "Services", screen: "services", icon: "wrench" },
  { label: "Our Locations", screen: "locations", icon: "pin" },
  { label: "About Us", href: "/#local-workshop", icon: "info" },
  { label: "Contact", href: "/#book-in", icon: "chat" },
] as const;

export function MobileNavigation({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [screen, setScreen] = useState<Screen>("home");
  const [expanded, setExpanded] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = previousOverflow; };
  }, []);

  useEffect(() => {
    content.current?.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [screen]);

  function navigate(next: Screen) {
    setExpanded(null);
    setScreen(next);
  }

  function close() {
    dialog.current?.close();
    onClose();
  }

  return <dialog ref={dialog} className={styles.sheet} aria-label="Kumar Auto Services menu" onCancel={(event) => { event.preventDefault(); close(); }}>
    <div className={styles.brandBar}>
      <Link href="/" onClick={close} aria-label="Kumar Auto Services home"><Image src="/images/reference-logo.png" alt="Kumars Auto Services" width={290} height={46} unoptimized /></Link>
      <button className={styles.close} type="button" aria-label="Close menu" onClick={close}><BrandIcon type="close" /></button>
    </div>
    <nav className={styles.navigation} id="mobile-nav" aria-label="Mobile navigation">
      <div className={styles.content} ref={content}>
        <div className={styles.inner}>
          {screen !== "home" && <button type="button" className={styles.back} aria-label={screen === "services" ? "Close services menu" : "Close locations menu"} onClick={() => navigate("home")}><span><BrandIcon type="arrow" /></span>Main menu</button>}
          <div className={screen === "home" ? styles.visuallyHidden : styles.intro}><h2 ref={heading} tabIndex={-1}>{screen === "home" ? "Main menu" : screen === "services" ? "Our services" : "Our locations"}</h2></div>

          {screen === "home" && <div className={styles.mainLinks} data-mobile-main-links>{mainLinks.map((link) => {
            const label = <><span className={styles.rowIcon}><BrandIcon type={link.icon} /></span><span>{link.label}</span><BrandIcon type="arrow" /></>;
            return "href" in link ? <Link className={styles.mainLink} href={link.href} key={link.label} aria-current={link.href === "/" && pathname === "/" ? "page" : undefined} onClick={close}>{label}</Link> : <button className={styles.mainLink} type="button" key={link.label} onClick={() => navigate(link.screen)}>{label}</button>;
          })}</div>}

          {screen === "services" && <section className={styles.categories} id="mobile-services-panel" aria-label="Service categories">
            {navigation.map((group, index) => <div className={`${styles.category} ${expanded === index ? styles.expanded : ""}`} key={group.name}>
              <button className={styles.categoryButton} type="button" data-mobile-category id={`mobile-category-${index}`} aria-expanded={expanded === index} aria-controls={`mobile-category-panel-${index}`} onClick={() => setExpanded(expanded === index ? null : index)}><span className={styles.categoryIcon}><BrandIcon type={group.name} /></span><span><strong>{group.name === "WoF & COF" ? "WoF & CoF" : group.name}</strong></span><span className={styles.chevron} aria-hidden="true" /></button>
              <section className={styles.categoryPanel} id={`mobile-category-panel-${index}`} aria-labelledby={`mobile-category-${index}`} hidden={expanded !== index}>
                <ul className={styles.services}>{group.services.map((service) => <li key={service.name}><Link className={styles.serviceLink} data-mobile-service-link href={`/services/${slugify(service.name)}`} onClick={close}>{service.name}<BrandIcon type="arrow" /></Link><div className={styles.serviceLocations}>{service.locations.map((location) => <Link href={`/services/${slugify(location)}`} key={location} aria-label={location} onClick={close}><BrandIcon type="pin" />{location.endsWith("Lower Hutt") ? "Lower Hutt" : "Upper Hutt"}</Link>)}</div></li>)}</ul>
              </section>
            </div>)}
            <Link className={styles.allServices} href="/#our-services" onClick={close}>Explore all services<BrandIcon type="arrow" /></Link>
          </section>}

          {screen === "locations" && <div className={styles.workshops} id="mobile-locations-panel">{[{ name: "Lower Hutt", detail: "Fisk Street, Naenae", id: "lower-hutt" }, { name: "Upper Hutt", detail: "Cars and trucks", id: "upper-hutt" }].map((location) => <Link className={styles.workshop} href={`/#${location.id}`} key={location.id} onClick={close}><span className={styles.workshopIcon}><BrandIcon type="pin" /></span><h3>{location.name}</h3><p>{location.detail}</p><span className={styles.workshopAction}>View workshop<BrandIcon type="arrow" /></span></Link>)}</div>}
        </div>
      </div>
      <div className={styles.footer}><div><BookingButton className={styles.booking} onOpen={close}><BrandIcon type="calendar" />Request a Booking<BrandIcon type="arrow" /></BookingButton></div></div>
    </nav>
  </dialog>;
}
