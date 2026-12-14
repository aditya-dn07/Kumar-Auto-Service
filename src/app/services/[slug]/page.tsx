import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { BookingButton } from "@/components/booking";
import { ServiceIcon } from "@/components/service-icon";
import { getServicePages, navigation, serviceCategories, slugify } from "@/lib/services";

export function generateStaticParams() {
  return Array.from(getServicePages().keys()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePages().get(slug);
  if (!service) return {};
  return { title: `${service.name}${service.location ? ` ${service.location}` : " in the Hutt Valley"}`, description: service.category.detail };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServicePages().get(slug);
  if (!service) notFound();
  const group = navigation[serviceCategories.findIndex((item) => item.slug === service.category.slug)];
  return <main id="main-content">
    <section className="service-detail-hero"><div className="container"><Link href="/#our-services" className="text-link"><ArrowLeft size={16} /> Back to all services</Link><div className="service-detail-grid"><div><span className="eyebrow"> {service.category.name.toUpperCase()}</span><h1>{service.name.toUpperCase()}<span>{service.location ? service.location.toUpperCase() : "HUTT VALLEY."}</span></h1><p>{service.category.detail}</p><BookingButton service={service.name} location={service.location} /><span className="detail-location"><MapPin size={15} /> {service.location || "Lower Hutt & Upper Hutt"}</span></div><div className="service-detail-photo"><Image src="/images/reference-workshop.jpg" alt="Kumar Auto Services workshop" fill sizes="(max-width: 760px) 100vw, 45vw" className="object-cover" /><span><ServiceIcon type={service.category.icon} size={36} /></span></div></div></div></section>
    <section className="section"><div className="container service-information"><div><span className="eyebrow"> LET’S CONFIRM THE DETAILS</span><h2>THE RIGHT CARE.<br /><span className="muted-heading">THE RIGHT WORKSHOP.</span></h2><p>Share your vehicle’s make, model, year and the work required. For trucks or commercial bodywork, include the vehicle size so our team can confirm which workshop can handle the job.</p><p>Availability, the scope of work and your booking need to be confirmed with the workshop. For panel damage, photos help us discuss an initial estimate; an in-person assessment may still be needed.</p>{service.category.slug === "wof-and-cof" && <p className="inspection-note">For truck CoFs, our work covers pre-checks and repairs. An external testing provider carries out the full CoF inspection.</p>}<BookingButton service={service.name} location={service.location} /></div><aside><h3>MORE IN {service.category.name.toUpperCase()}</h3>{group.services.map((item) => <Link href={`/services/${slugify(item.name)}`} key={item.name}>{item.name}<ArrowUpRight size={17} /></Link>)}<div className="detail-workshops"><h3>CHOOSE YOUR WORKSHOP</h3>{["Lower Hutt", "Upper Hutt"].map((location) => <Link href={`/services/${slugify(`${service.name} ${location}`)}`} key={location}><MapPin size={16} />{location}<ArrowUpRight size={16} /></Link>)}</div></aside></div></section>
  </main>;
}
