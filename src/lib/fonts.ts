import { Orbitron } from "next/font/google";

// Google Orbitron has no 300 in next/font; 400 is the lightest bundled weight.
export const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "900"],
  variable: "--font-orbitron",
  display: "swap",
});
