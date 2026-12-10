import Button from "../components/button";
import Service from "../components/service";

const services = [
  {
    id: 1,
    text: "Signature Dry Cut",
    subText: "Tailored dry-cut geometry and natural-movement blow-dry.",
    time: "60",
    price: "95",
  },
  {
    id: 2,
    text: "Curl Architecture",
    subText: "Curl-by-curl dry shaping, lipid mask, and diffuser set.",
    time: "75",
    price: "115",
  },
  {
    id: 3,
    text: "Dimensional Balayage",
    subText: "Custom clay lightening, root melt, and bond-rebuilding gloss.",
    time: "150",
    price: "220",
  },
  {
    id: 4,
    text: "Botanical Color",
    subText: "Ammonia-free root-to-end formula for rich, even shine.",
    time: "90",
    price: "140",
  },
  {
    id: 5,
    text: "Gloss & Scalp Reset",
    subText: "Amino bond repair, rosemary steam, and silk blowout.",
    time: "45",
    price: "85",
  },
];

export default function Services() {
  return (
    <section id="services" className="mt-8 mb-8">
      <h2>Service ledger</h2>
      <p className="mt-2">
        Includes strand consultation, scalp massage, and custom finish.
      </p>
      <div className="flex gap-2 mt-4">
        <Button text="All" variant="secondary" textColor="white-regular" />
        <Button variant="white" text="Cuts" border={true} />
        <Button variant="white" text="Color" border={true} />
        <Button variant="white" text="Gloss" border={true} />
      </div>
      {services.map((service) => (
        <Service
          key={service.id}
          text={service.text}
          subText={service.subText}
          price={service.price}
          time={service.time}
        />
      ))}
    </section>
  );
}
