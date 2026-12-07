import { Dot } from "lucide-react";

export default function Service({ text, subText, price, time }) {
  return (
    <div className="py-3 border-b-2 border-card-border">
      <div className="flex items-center">
        <h3 className="w-full">{text}</h3>
        <span className="text-primary font-medium">{time}min</span>
        <Dot />
        <span className="text-primary font-medium">${price}</span>
      </div>
      <p>{subText}</p>
    </div>
  );
}
