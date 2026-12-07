import Card from "../components/card";

export default function Work() {
  return (
    <>
      <h2 className="mt-8">Signature work & technique</h2>
      <p className="mt-2">
        Every silhouette and color formula is built to grow out cleanly between
        visits, without daily heat styling.
      </p>
      <div className="flex flex-col border-b-2 border-card-border md:flex-row md:gap-4">
        <Card
          src="/french-bob.jpg"
          alt="Structured French Bob"
          text="Structured French Bob"
          subText="Carved dry to follow crown growth and natural density, so the jawline frame holds its shape for ten weeks."
        />
        <Card
          src="/copper-amber.jpg"
          alt="Copper-Amber Melt"
          text="Copper-Amber Melt"
          subText="Hand-painted clay lightener buffered with amino bond-builders for seamless root transitions and mirror shine."
        />
      </div>
    </>
  );
}
