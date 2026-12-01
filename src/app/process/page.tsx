import type { Metadata } from "next";
import ProcessClient from "@/components/ProcessClient";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How great ideas take flight. Discover, Define, Design, Develop, Deliver — our five-step collaborative creative process.",
};

export default function ProcessPage() {
  return <ProcessClient />;
}
