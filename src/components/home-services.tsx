import Link from "next/link";
import { BrandIcon } from "./brand-icon";
import { navigation, slugify } from "@/lib/services";

const descriptions: Record<string, string> = {
  "Tyres": "We supply and fit tyres for cars, SUVs, utes, vans and trucks. Ask about wheel alignment, balancing and mag wheel options to suit your vehicle.",
  "Panel & Paint": "We repair dents, scratches and collision damage, with car painting, colour matching and refinishing. Send photos of the damage to help us assess the repair.",
  "Car Services": "Book petrol, diesel or hybrid servicing or ask about automotive repairs Lower Hutt drivers can arrange between services. We also source conventional car and truck batteries.",
  "Truck Services": "Arrange scheduled servicing and mechanical repairs for light and heavy trucks. We can source truck batteries and assess truck and commercial bodywork at our Upper Hutt workshop.",
  "WoF & COF": "Book a WoF inspection or arrange pre-CoF checks and repairs for your truck. After we address any faults, an external testing provider carries out the full CoF inspection.",
};

export function ServiceCards() {
  return <div className="cards" id="cards">{navigation.map((group) => <article className="card" key={group.name}>
    <span className="ico"><BrandIcon type={group.name} /></span>
    <h3>{group.name === "WoF & COF" ? "WoF & CoF" : group.name}</h3>
    <p>{descriptions[group.name]}</p>
    <ul className="pills">{group.services.map((service) => <li key={service.name}><Link className="pill" href={`/services/${slugify(service.name)}`}>{service.name}</Link></li>)}</ul>
  </article>)}</div>;
}

export function Facts() {
  return <div className="facts-in" id="facts">{[
    ["wrench", "Since 2018", "Serving local motorists"],
    ["pin", "2 workshops", "Lower Hutt and Upper Hutt"],
    ["Car Services", "Cars and trucks", "Petrol, diesel and hybrid"],
    ["WoF & COF", "WoF and pre-CoF", "Inspections and checks"],
  ].map(([icon, title, detail]) => <div className="fact" key={title}><span className="ico"><BrandIcon type={icon} /></span><div><strong>{title}</strong><span>{detail}</span></div></div>)}</div>;
}
