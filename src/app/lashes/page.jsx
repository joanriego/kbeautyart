
import ServicePage from "@/components/ServicePage";

const lashServices = [
  {
    title: "Classic Lash Extensions",
    description:
      "A natural enhancement for soft, elegant everyday lashes.",
  },
  {
    title: "Hybrid Lash Extensions",
    description:
      "A beautiful combination of natural and fuller lash styles.",
  },
  {
    title: "Volume Lash Extensions",
    description:
      "A fuller, more dramatic look for extra definition.",
  },
  {
    title: "Customized Lash Styling",
    description:
      "A personalized lash look based on your preferred style.",
  },
];

const lashImages = Array.from(
  { length: 10 },
  (_, index) => `/images/lashes/lash-${String(index + 1).padStart(2, "0")}.jpg`
);

export default function LashesPage() {
  return (
    <ServicePage
      category="LASH STUDIO"
      title="Handle with Care."
      subtitle="Beautiful lashes, effortless confidence."
      description="Enhance your eyes with professionally applied eyelash extensions. Explore different lash styles, from naturally soft to beautifully full."
      heroImage="/images/lashes/lash-01.jpg"
      tag="Handle with Care"
      services={lashServices}
      images={lashImages}
    />
  );
}
