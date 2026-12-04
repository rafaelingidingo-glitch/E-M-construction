import type { Metadata } from "next";
import { Manrope, Inter, Anton, Archivo } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], weight: ["500", "600", "700", "800", "900"] });

export const metadata: Metadata = {
  title: "SEDEC BUILDERS LTD | Quality. On Time. Trusted.",
  description: "Sedec Builders Ltd is a Civil & Building Contractor (Class 4), delivering house plans, construction works, interior and exterior design, landscaping, renovation and remodeling for government and private projects.",
  keywords: ["Sedec Builders Ltd", "Class 4 contractor Tanzania", "civil contractor", "building contractor", "house plans", "architectural drawings", "construction", "interior design", "landscaping", "renovation"],
  icons: { icon: "/favicon-em.png" },
  openGraph: {
    title: "SEDEC BUILDERS LTD | Quality. On Time. Trusted.",
    description: "Civil & Building Contractor (Class 4) for government and private projects.",
    siteName: "SEDEC BUILDERS LTD",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${inter.variable} ${anton.variable} ${archivo.variable} antialiased bg-background text-foreground`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
