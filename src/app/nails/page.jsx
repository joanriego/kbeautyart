
import ServicePage from "@/components/ServicePage";

const nailServices = [
  {
    title: "Classic Manicure",
    description:
      "A clean, polished look with beautifully groomed nails.",
  },
  {
    title: "Gel Polish",
    description:
      "Glossy, long-lasting color for a flawless finish.",
  },
  {
    title: "Nail Art & Designs",
    description:
      "Creative details, patterns, and personalized nail designs.",
  },
  {
    title: "Custom Nail Looks",
    description:
      "Choose your favorite colors, style, and inspiration.",
  },
];

const nailImages = Array.from(
  { length: 10 },
  (_, index) => `/images/nails/nail-${String(index + 1).padStart(2, "0")}.jpg`
);

export default function NailsPage() {
  return (
    <ServicePage
      category="NAIL ARTISTRY"
      title="Cute Nails, Your Color."
      subtitle="A little color. A lot of personality."
      description="From soft and simple to bold and playful, discover nail designs that express your own style. Every set is an opportunity to create something beautiful."
      heroImage="/images/nails/nail-01.jpg"
      tag="Cute Nails, Your Color"
      services={nailServices}
      images={nailImages}
    />
  );
}
