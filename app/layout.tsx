import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://dsp25scm14k.github.io/_dev_Oracle_SeniorPlatformSoftwareEngineer/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dev Kumar — Platform & Distributed Systems Engineer",
  description: "Cloud control planes, Kubernetes infrastructure, distributed systems, and production reliability—engineered with intent.",
  icons: { icon: "favicon.svg", shortcut: "favicon.svg" },
  openGraph: {
    title: "Dev Kumar — Platform & Distributed Systems Engineer",
    description: "Build the control plane. Observe the system. Engineer the recovery.",
    url: siteUrl,
    siteName: "Dev Kumar Portfolio",
    images: [{ url: "og.png", width: 1672, height: 941, alt: "Distributed cloud control-plane topology for Dev Kumar" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dev Kumar — Platform & Distributed Systems Engineer",
    description: "Cloud control planes, Kubernetes, and production reliability.",
    images: ["og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
