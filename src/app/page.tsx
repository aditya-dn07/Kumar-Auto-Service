import Image from "next/image";
import Link from "next/link";
import { BookingButton } from "@/components/booking";
import { BrandIcon } from "@/components/brand-icon";
import { Facts, ServiceCards } from "@/components/home-services";

export default function Home() {
  return <main id="main-content">

  <section className="hero dark" aria-labelledby="hero-title">
    <div className="wrap hero-grid">
      <div>
        <h1 id="hero-title">Certified automotive repair mechanic for cars and trucks in the Hutt Valley</h1>
        <p className="lead">Looking for a reliable mechanic in Lower Hutt or Upper Hutt? Kumar Auto Services offers car servicing, tyre fitting and panel repairs.</p>
        <ul className="ticks">
          <li>Owner-led workshop</li>
          <li>Serving local motorists since 2018</li>
          <li>Petrol, diesel and hybrid servicing</li>
        </ul>
        <div className="cta-row">
          <BookingButton className="btn btn-blue">Request a Booking</BookingButton>
          <Link className="btn btn-ghost" href="/#book-in">Contact Us</Link>
        </div>
      </div>
      <figure className="hero-photo">
        <Image src="/images/reference-workshop.jpg" width={1211} height={852} alt="Front of the Kumars Auto Services workshop with the roller door and reception entrance" priority unoptimized />
        <figcaption><span>Fisk Street, Naenae</span></figcaption>
      </figure>
    </div>
  </section>

  <div className="wrap facts"><Facts /></div>

  <section className="section wrap" id="local-workshop" aria-labelledby="workshop-title">
    <div className="split">
      <div>
        <p className="eyebrow">Local workshop</p>
        <h2 id="workshop-title">Professional car maintenance and repairs in the Hutt Valley</h2>
      </div>
      <div className="prose">
        <p>Kumar Auto Services is an independent automotive workshop with locations in Lower Hutt and Upper Hutt. Our Fisk Street workshop in Naenae is home to mechanics Lower Hutt drivers can book for routine servicing, tyre fitting and mechanical repairs.</p>
        <p>For panel damage, truck repairs or a WoF enquiry, tell us what you drive and what work it needs. If you need mechanics Upper Hutt drivers can speak to about a larger vehicle, include its size so we can confirm which workshop can handle the job.</p>
        <BookingButton className="btn btn-dark">Request a Booking</BookingButton>
      </div>
    </div>
  </section>

  <section className="services dark" id="our-services" aria-labelledby="services-heading">
    <div className="section wrap">
      <div className="head">
        <div>
          <p className="eyebrow">Our services</p>
          <h2 id="services-heading">Automotive services we offer in the Hutt Valley</h2>
          <p className="lead">Find the right service for your car, ute, van or truck at our Lower Hutt and Upper Hutt workshops.</p>
        </div>
        <BookingButton className="btn btn-dark">Request a Booking</BookingButton>
      </div>
      <ServiceCards />
    </div>
  </section>

  <section className="band" id="quote" aria-labelledby="quote-title">
    <div className="wrap band-in">
      <div>
        <p className="eyebrow">Quote enquiry</p>
        <h2 id="quote-title">Get a quote for your vehicle repairs</h2>
        <p className="lead">Tell us your vehicle details and the work required. Share photos of any visible damage to help us assess the repair and provide a quote.</p>
      </div>
      <div className="cta-row"><BookingButton className="btn btn-white">Request a Booking</BookingButton></div>
    </div>
  </section>

  <section className="section wrap" id="why-choose-us" aria-labelledby="why-title">
    <div className="split">
      <div className="why-side">
        <p className="eyebrow">Why choose us</p>
        <h2 id="why-title">Why choose Kumar Auto Services</h2>
        <p className="lead">We explain what needs attention, what affects the quote and which workshop can handle the job.</p>
        <BookingButton className="btn btn-dark">Request a Booking</BookingButton>
      </div>
      <div className="bento">
        <article className="tile t-a"><span className="tag-s">Start here</span><span className="ico"><BrandIcon type="chat" /></span><h3>Talk through the problem.</h3><p>Start with what the vehicle is doing. We can explain which details help us assess it and what needs a closer look.</p></article>
        <article className="tile t-b"><span className="ico"><BrandIcon type="clip" /></span><h3>Understand the work.</h3><p>We explain the proposed repair and the factors that affect the quote, including parts, oil requirements and the time involved.</p><ul className="mini"><li>Parts</li><li>Oil requirements</li><li>Time involved</li></ul></article>
        <article className="tile t-c"><span className="ico"><BrandIcon type="pin" /></span><h3>Put the vehicle in the right workshop.</h3><p>For larger trucks and bodywork, tell us the vehicle size and scope of the job so we can confirm where to bring it.</p><ul className="mini"><li><i><BrandIcon type="pin" /></i>Lower Hutt</li><li><i><BrandIcon type="pin" /></i>Upper Hutt</li></ul></article>
        <article className="tile t-d"><span className="ico"><BrandIcon type="Tyres" /></span><div><h3>Get parts suited to your vehicle.</h3><p>We use your vehicle details to help match tyres, batteries and service products to the right specifications.</p></div><ul className="mini"><li><i><BrandIcon type="Tyres" /></i>Tyres</li><li><i><BrandIcon type="bat" /></i>Batteries</li><li><i><BrandIcon type="wrench" /></i>Service products</li></ul></article>
      </div>
    </div>
  </section>

  <section className="pricing" id="pricing" aria-labelledby="pricing-title">
    <div className="section wrap pgrid">
      <div>
        <p className="eyebrow">Pricing</p>
        <h2 id="pricing-title">Car servicing and repair pricing</h2>
        <div className="cta-row">
          <BookingButton className="btn btn-dark">Request a Booking</BookingButton>
          <Link className="btn btn-line" href="/#pricing">See Pricing</Link>
        </div>
      </div>
      <div>
        <div className="note"><h3>Servicing options</h3><p>Check our <Link href="/#pricing">Pricing page</Link> for servicing options. The right option depends on your vehicle, its service history and guidance for the next service interval. The oil specification and quantity can also affect the quote.</p></div>
        <div className="note"><h3>Bodywork or an unexpected fault</h3><p>Share what happened and any photos you have. We can explain what we can assess from those details and when we need to see the vehicle before pricing the work.</p></div>
      </div>
    </div>
  </section>

  <section className="section wrap" id="our-locations" aria-labelledby="locations-title">
    <p className="eyebrow">Our locations</p>
    <h2 id="locations-title" style={{ maxWidth: "20ch" }}>Our Lower Hutt and Upper Hutt workshops</h2>
    <div className="lgrid">
      <article className="loc" id="lower-hutt">
        <p className="tag">Fisk Street, Naenae</p>
        <h3>Lower Hutt</h3>
        <p>Our workshop is on Fisk Street in Naenae. If you are comparing automotive repairs Lower Hutt workshops offer, tell us what you need and ask which services can be booked at Fisk Street.</p>
        <Link className="more" href="/#lower-hutt">Lower Hutt workshop</Link>
      </article>
      <article className="loc" id="upper-hutt">
        <p className="tag">Cars and trucks</p>
        <h3>Upper Hutt</h3>
        <p>The Upper Hutt workshop is an option for car and truck enquiries, including larger vehicle work. For auto repairs Upper Hutt customers need to arrange, send us the vehicle details so we can confirm the right workshop and availability.</p>
        <Link className="more" href="/#upper-hutt">Upper Hutt workshop</Link>
      </article>
    </div>
    <div className="center"><BookingButton className="btn btn-dark">Request a Booking</BookingButton></div>
  </section>

  <section className="process dark" id="our-process" aria-labelledby="process-title">
    <div className="section wrap">
      <p className="eyebrow">Our process</p>
      <h2 id="process-title">Our car service process</h2>
      <p className="lead">Tell us what work you need, confirm the details with our team and arrange a visit to the right workshop.</p>
      <ol className="steps">
        <li><strong>Send an enquiry</strong><span>Share your vehicle details and the service you need.</span></li>
        <li><strong>Confirm the details</strong><span>We’ll discuss the work required and the next steps.</span></li>
        <li><strong>Arrange your visit</strong><span>Choose the right workshop and confirm your booking.</span></li>
      </ol>
      <div className="center"><BookingButton className="btn btn-blue">Request a Booking</BookingButton></div>
    </div>
  </section>

  <section className="section wrap" id="faqs" aria-labelledby="faq-title">
    <div className="split">
      <div>
        <p className="eyebrow">FAQs</p>
        <h2 id="faq-title">Answers about servicing, repairs and inspections</h2>
        <p className="lead">Find out what you can book, what to send with an enquiry and how our inspection services work.</p>
      </div>
      <div className="faq">
        <details name="faq" open><summary>Can I book petrol, diesel or hybrid servicing?</summary><p>Yes. We service petrol, diesel and hybrid vehicles. Share the make, model and mileage so we can discuss the service that suits your vehicle and its maintenance history.</p></details>
        <details name="faq"><summary>Can I get a panel repair estimate from photos?</summary><p>Photos help us understand the damage and discuss a preliminary estimate. We may need to see the vehicle in person to assess the full scope and confirm the quote.</p></details>
        <details name="faq"><summary>Can I choose between the two workshops?</summary><p>Yes. Let us know which workshop you prefer. If you need mechanics Upper Hutt customers can book for a truck or a specialist job, give us the vehicle size and the work required so we can check suitability.</p></details>
        <details name="faq"><summary>Do you handle both WoF and CoF inspections?</summary><p>Ask us about WoF inspection availability for your vehicle. For truck CoFs, our work covers pre-checks and repairs. An external testing provider carries out the full CoF inspection.</p></details>
        <details name="faq"><summary>Can I ask about tyres and alignment together?</summary><p>Yes. Tell us the tyre size, how you use the vehicle and whether you have noticed uneven wear. We can discuss tyre options and whether to book an alignment at the same time.</p></details>
      </div>
    </div>
  </section>

  <section className="book dark" id="book-in" aria-labelledby="book-title">
    <div className="section wrap">
      <p className="eyebrow">Book in</p>
      <h2 id="book-title">Book your vehicle at the right Hutt Valley workshop</h2>
      <p className="lead">For auto repairs Upper Hutt drivers want to arrange, start with your vehicle details and preferred workshop. If you need mechanics Lower Hutt drivers can speak to about a fault, tell us when it started and what you have noticed.</p>
      <div className="cta-row"><BookingButton className="btn btn-blue">Request a Booking</BookingButton></div>
    </div>
  </section>

  </main>;
}
