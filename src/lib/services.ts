import menuData from "./navigation.json";

export const navigation = menuData;

export const serviceCategories = [
  { name: "Tyres", slug: "tyres", number: "01", icon: "tyre", description: "The right grip for every journey.", detail: "We supply and fit tyres for cars, SUVs, utes, vans and trucks. Ask about wheel alignment, balancing and mag wheel options to suit your vehicle.", tags: ["Tyre fitting", "Wheel alignment", "Mag wheels"] },
  { name: "Panel & Paint", slug: "panel-and-paint", number: "02", icon: "paint", description: "Bring your vehicle back to its best.", detail: "We repair dents, scratches and collision damage, with car painting, colour matching and refinishing. Send photos of the damage to help us assess the repair.", tags: ["Collision repairs", "Colour matching", "Refinishing"] },
  { name: "Car Services", slug: "car-services", number: "03", icon: "car", description: "Keep your everyday running smoothly.", detail: "Book petrol, diesel or hybrid servicing or ask about automotive repairs between services. We also source conventional car and truck batteries.", tags: ["Servicing & repairs", "Hybrid servicing", "Batteries"] },
  { name: "Truck Services", slug: "truck-services", number: "04", icon: "truck", description: "Big on keeping your business moving.", detail: "Arrange scheduled servicing and mechanical repairs for light and heavy trucks. We can source truck batteries and assess truck and commercial bodywork at our Upper Hutt workshop.", tags: ["Truck servicing", "Mechanical repairs", "Bodywork"] },
  { name: "WoF & CoF", slug: "wof-and-cof", number: "05", icon: "inspection", description: "Your next inspection starts here.", detail: "Ask about WoF inspection availability or arrange pre-CoF checks and repairs for your truck. An external testing provider carries out the full CoF inspection.", tags: ["WoF enquiries", "Pre-CoF checks", "Fault repairs"] },
] as const;

export function slugify(value: string) {
  return value.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function getServicePages() {
  const pages = new Map<string, { name: string; category: typeof serviceCategories[number]; location?: string }>();
  navigation.forEach((group, index) => {
    group.services.forEach((service) => {
      pages.set(slugify(service.name), { name: service.name, category: serviceCategories[index] });
      service.locations.forEach((locationName) => {
        pages.set(slugify(locationName), {
          name: service.name,
          category: serviceCategories[index],
          location: locationName.endsWith("Lower Hutt") ? "Lower Hutt" : "Upper Hutt",
        });
      });
    });
  });
  return pages;
}

export const faqs = [
  { question: "Can I book petrol, diesel or hybrid servicing?", answer: "Yes. We service petrol, diesel and hybrid vehicles. Share the make, model and mileage so we can discuss the service that suits your vehicle and its maintenance history." },
  { question: "Can I get a panel repair estimate from photos?", answer: "Photos help us understand the damage and discuss a preliminary estimate. We may need to see the vehicle in person to assess the full scope and confirm the quote." },
  { question: "Can I choose between the two workshops?", answer: "Yes. Let us know which workshop you prefer. For a truck or specialist job, give us the vehicle size and the work required so we can check workshop suitability." },
  { question: "Do you handle both WoF and CoF inspections?", answer: "Ask us about WoF inspection availability for your vehicle. For truck CoFs, our work covers pre-checks and repairs. An external testing provider carries out the full CoF inspection." },
  { question: "Can I ask about tyres and alignment together?", answer: "Yes. Tell us the tyre size, how you use the vehicle and whether you have noticed uneven wear. We can discuss tyre options and whether to book an alignment at the same time." },
];
