import Button from "../components/button";

export default function Hero() {
  return (
    <div className="mt-8">
      <h1>Cut to your natural fall, formulated to last.</h1>
      <p className="mt-1.5 md:mt-4 font-body">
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
