import type { Metadata } from "next";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = {
  title: "Make My Marriage — Plan together. Celebrate better.",
};

export default function Home() {
  return <HomePage />;
}
