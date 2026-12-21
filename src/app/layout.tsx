import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Geist_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B254E",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://garmino.co"),
  title: {
    default:
      "GARMINO | Sublimación & Estampados Personalizados · Estudio 2D + IA",
    template: "%s | GARMINO Sublimación & Estampados",
  },
  description:
    "Personaliza camisetas estéticas, tote bags de lienzo, busos hoodie cozy, mugs 11 oz asa rosa, termos 20 oz y gorras en el Estudio 2D + IA de Garmino. Preprensa real a 300 DPI y envíos a toda Colombia.",
  keywords: [
    "garmino sublimacion",
    "garmino estampados",
    "camisetas personalizadas mujer bogota",
    "tote bags personalizadas colombia",
    "mugs personalizados asa rosa",
    "busos hoodie personalizados",
    "termos sublimados 20 oz",
    "estampado dtf alta definicion",
    "regalos personalizados bogota",
  ],
  authors: [{ name: "GARMINO Sublimación & Estampados" }],
  icons: {
    icon: "/brand/garmino-icon.png",
    apple: "/brand/garmino-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "GARMINO Sublimación & Estampados",
    title: "GARMINO | Sublimación & Estampados con Estética de Atelier",
    description:
      "Diseña en vivo sobre camisetas, tote bags, busos, mugs asa rosa, termos y gorras con colecciones Florales, Self-Love, Mamá, Anime Coquette y Estudio IA.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GARMINO | Sublimación & Estampados HD",
    description:
      "Estudio 2D interactivo con separación de preprensa 300 DPI y atención directa por WhatsApp 320 854 5981.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "GARMINO — Sublimación & Estampados",
  description:
    "Atelier de sublimación HD y estampados DTF 2D-First en Colombia: camisetas, tote bags, busos hoodie, mugs 11 oz, termos 20 oz y gorras personalizadas.",
  telephone: "+573208545981",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bogotá",
    addressRegion: "Cundinamarca",
    addressCountry: "CO",
  },
  priceRange: "$$",
  currenciesAccepted: "COP",
  paymentAccepted: "Wompi, PSE, Nequi, Daviplata, Tarjeta de Crédito",
  areaServed: "Colombia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CO"
      className={`${jakarta.variable} ${cormorant.variable} ${playfair.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FCF9FA] text-[#0B254E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
