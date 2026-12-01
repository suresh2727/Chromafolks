import type { Metadata } from "next";
import LabClient from "@/components/LabClient";

export const metadata: Metadata = {
  title: "Studio Lab",
  description:
    "Step inside The Chromafolks Lab: explore original studio concepts, play in our interactive 3D Playground, and test brand palettes in the Color Lab.",
};

export default function LabPage() {
  return <LabClient />;
}
