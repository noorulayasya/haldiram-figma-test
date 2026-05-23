import { Customer_Reviews_Data } from "@/data/constants";
import CustomerReviewCard from "./CustomerReviewCard";

export default function CustomerReviewSection() {
  return (
    <section
      className="no-scrollbar h-full overflow-y-auto px-4 sm:px-6"
      aria-label="Customer reviews"
    >
      {Array.from({ length: 4 }).map((_, index) => (
        <CustomerReviewCard key={index} data={Customer_Reviews_Data[0]} />
      ))}
    </section>
  );
}
