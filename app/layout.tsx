import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "BIM Visualizer",
  description: "Next.js 16 + GSAP Premium",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
   
<body className="antialiased bg-black text-white">
  <SmoothScroll>
    <Navbar />  {/* <-- Add this at the top */}
    {children}
  </SmoothScroll>
</body>
    </html>
  );
}