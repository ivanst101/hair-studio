import Card from "../components/card";

export default function Cards() {
  return (
    <div className="flex flex-col mt-8 md:flex-row md:gap-4">
      <Card
        src="/dry-cut-geometry.png"
        alt="Precision textured bob haircut in warm daylight"
        text="Dry-Cut Geometry"
        subText="Shaped to natural fall with clean air-dry"
      />
      <Card
        src="/amber-bond-gloss.png"
        alt="Dimensional warm amber balayage hair with glossy shine"
        text="Amber Bond Gloss"
        subText="Lived-in hand painting with amino bond protection."
      />
      <Card
        src="/curl-architecture.png"
        alt="Defined natural curls shaped by dry-cutting"
        text="Curl Architecture"
        subText="Curl-by-curl carving and hydration reset."
      />
    </div>
  );
}
