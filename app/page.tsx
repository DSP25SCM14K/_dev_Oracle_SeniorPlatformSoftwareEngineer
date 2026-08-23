import type { Metadata } from "next";
import PlatformPortfolio from "./platform";

export const metadata: Metadata = {
  title: "Dev Kumar — Platform & Distributed Systems Engineer",
  description: "Cloud control planes, Kubernetes infrastructure, distributed systems, and production reliability—engineered with intent.",
};

export default function Home() {
  return <PlatformPortfolio />;
}
