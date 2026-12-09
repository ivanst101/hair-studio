import Button from "../components/button";
import AnimatedHeaeding from "../components/animatedHeading";

export default function Hero() {
  return (
    <div className="mt-8">
      <AnimatedHeaeding text="Cut to your natural fall, formulated to last" />
      <p className="md:mt-4 font-body">
        We believe that beautiful hair starts with understanding your individual
        style.
      </p>
      <div className="flex gap-4 mt-5">
        <Button variant="primary" text="Book a chair" />
        <Button variant="white" text="View portfolio" border={true} />
      </div>
    </div>
  );
}
