"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, CheckCheck, Copy, Download, X } from "lucide-react";
import { serviceCategories } from "@/lib/services";

type BookingOptions = { service?: string; location?: string };
const BookingContext = createContext<(options?: BookingOptions) => void>(() => {});

export function BookingProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const [options, setOptions] = useState<BookingOptions>({});
  const [request, setRequest] = useState("");
  const [copied, setCopied] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const open = useCallback((details: BookingOptions = {}) => {
    trigger.current = document.activeElement as HTMLElement;
    setOptions(details);
    setRequest("");
    setCopied(false);
    form.current?.reset();
    dialog.current?.showModal();
  }, []);
  const close = () => dialog.current?.close();

  useEffect(() => {
    if (request) {
      dialog.current?.scrollTo(0, 0);
      dialog.current?.querySelector<HTMLElement>("#booking-title")?.focus();
    }
  }, [request]);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const unlock = () => {
      document.body.style.overflow = "";
      trigger.current?.focus();
    };
    const observer = new MutationObserver(() => {
      document.body.style.overflow = element.open ? "hidden" : "";
    });
    observer.observe(element, { attributes: true, attributeFilter: ["open"] });
    element.addEventListener("close", unlock);
    return () => { observer.disconnect(); element.removeEventListener("close", unlock); document.body.style.overflow = ""; };
  }, []);

  const download = () => {
    const url = URL.createObjectURL(new Blob([request], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "kumar-auto-booking-enquiry.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return <BookingContext.Provider value={open}>
    {children}
    <dialog ref={dialog} className="booking-dialog" aria-labelledby="booking-title" onClick={(event) => { if (event.target === dialog.current) close(); }}>
      <div className="booking-content">
        <button type="button" className="dialog-close" onClick={close} aria-label="Close booking enquiry"><X size={22} /></button>
        <span className="eyebrow">LET’S GET YOU MOVING</span>
        <h2 id="booking-title" tabIndex={-1}>{request ? "YOUR ENQUIRY IS READY." : "TELL US WHAT YOU NEED."}</h2>
        {request && <div className="request-result">
          <div className="result-icon"><CheckCheck size={28} /></div>
          <p>Download or copy your enquiry and share it with the workshop. Our team will need to confirm availability and your booking.</p>
          <pre>{request}</pre>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="button button-blue" onClick={download}>Download enquiry <Download size={17} /></button>
            <button type="button" className="button button-outline" onClick={async () => {
              try { await navigator.clipboard.writeText(request); setCopied(true); } catch { setCopied(false); }
            }}>{copied ? "Copied" : "Copy details"}{copied ? <Check size={17} /> : <Copy size={17} />}</button>
          </div>
          <button type="button" className="text-link mt-5" onClick={() => setRequest("")}>Edit your details</button>
        </div>}
        <div hidden={!!request}>
          <p className="booking-intro">Prepare your booking enquiry. Share your vehicle details and preferred workshop so we can find the right next step.</p>
          <form ref={form} key={`${options.service}-${options.location}`} onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            setRequest(`KUMAR AUTO SERVICES — BOOKING ENQUIRY\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nWorkshop: ${data.get("location")}\nService: ${data.get("service")}\nVehicle: ${data.get("vehicle")}\nPreferred date: ${data.get("date") || "Please advise availability"}\n\nWork required:\n${data.get("message")}\n\nThis is an enquiry. Booking and availability must be confirmed with the workshop.`);
          }}>
            <div className="form-grid">
              <label>Your name<input name="name" autoComplete="name" required placeholder="Full name" maxLength={100} /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" maxLength={200} /></label>
              <label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="Your contact number" maxLength={30} /></label>
              <label>Preferred workshop<select aria-label="Preferred workshop" name="location" defaultValue={options.location || "No preference"}><option>No preference</option><option>Lower Hutt</option><option>Upper Hutt</option></select></label>
              <label>Service<select aria-label="Service" name="service" defaultValue={options.service || "Not sure — please advise"}>{options.service && !serviceCategories.some((service) => service.name === options.service) && <option>{options.service}</option>}{serviceCategories.map((service) => <option key={service.slug}>{service.name}</option>)}<option>Not sure — please advise</option></select></label>
              <label>Preferred date<input name="date" type="date" min={new Date().toLocaleDateString("en-CA", { timeZone: "Pacific/Auckland" })} /></label>
              <label className="form-wide">Vehicle details<input name="vehicle" required placeholder="Make, model, year and registration" maxLength={200} /></label>
              <label className="form-wide">What can we help with?<textarea name="message" required rows={3} placeholder="Tell us what you’ve noticed or what work you need. For trucks, include the vehicle size." maxLength={3000} /></label>
            </div>
            <p className="form-note">This creates a request you can download and share with the workshop. It does not send an enquiry or confirm a booking.</p>
            <button className="button button-blue w-full" type="submit">Prepare booking enquiry <ArrowUpRight size={18} /></button>
          </form>
        </div>
      </div>
    </dialog>
  </BookingContext.Provider>;
}

export function BookingButton({ children = "Request a Booking", className = "btn btn-blue", service, location, withArrow = false, onOpen }: BookingOptions & { children?: ReactNode; className?: string; withArrow?: boolean; onOpen?: () => void }) {
  const open = useContext(BookingContext);
  return <button type="button" className={className} onClick={() => { onOpen?.(); open({ service, location }); }}>{children}{withArrow && <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />}</button>;
}
