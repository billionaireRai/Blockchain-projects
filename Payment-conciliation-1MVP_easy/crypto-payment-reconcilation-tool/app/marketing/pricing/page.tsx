import { Pricing } from "./pricing-ui";
import type { Metadata } from "next" ;

export const metadata: Metadata = {
  title: "Pricing & Plans | Paylume",
  description:
    "Explore Paylume's pricing plans and choose the right solution to automate Ethereum payment reconciliation with transparency, accuracy, and confidence.",
};

export default function page() {
  return (
    <>
     <Pricing />
    </>
  )
}