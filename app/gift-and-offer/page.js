import { Cinzel } from "next/font/google";
import OfferShowcase from "../../components/OfferShowcase";
import "./offers.css";

const royal = Cinzel({
  subsets: ["latin"],
  variable: "--font-royal",
  weight: ["500", "600", "700", "900"],
});

export const metadata = {
  title: "Royal New Year Offers 2027 | STK Coding",
  description:
    "Website design ₹1,999, software development ₹2,999, mobile app development ₹3,999 and service advertisement videos at ₹399 per minute.",
};

export default function GiftAndOfferPage() {
  return (
    <div className={royal.variable}>
      <OfferShowcase />
    </div>
  );
}
