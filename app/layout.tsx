import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#05080f" };
export const metadata: Metadata = {
  metadataBase: new URL("https://derick-williams-portfolio.example.com"),
  title: "Derick Williams | Desenvolvedor Full Stack",
  description: "Portfólio de Derick Williams, desenvolvedor Full Stack especializado em desenvolvimento Web, Mobile, Java, Spring Boot, JavaScript e interfaces responsivas.",
  keywords: ["Derick Williams", "Desenvolvedor Full Stack", "Java", "Spring Boot", "JavaScript", "Mobile", "Portfólio"],
  alternates: { canonical: "/" },
  openGraph: { title: "Derick Williams | Desenvolvedor Full Stack", description: "Transformando ideias em experiências digitais modernas, rápidas e funcionais.", type: "profile", locale: "pt_BR", url: "/" },
  twitter: { card: "summary_large_image", title: "Derick Williams | Desenvolvedor Full Stack", description: "Desenvolvimento Web, Mobile e Backend." },
  icons: { icon: "/favicon.svg", apple: "/favicon.svg" },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = { "@context": "https://schema.org", "@type": "Person", name: "Derick Williams", jobTitle: "Desenvolvedor Full Stack", email: "mailto:derickprogramador@gmail.com", url: "https://derick-williams-portfolio.example.com", sameAs: ["https://github.com/deckwlliams", "https://www.linkedin.com/in/derickwilliams06/"] };
  return <html lang="pt-BR"><body className={`${geist.variable} ${mono.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />{children}</body></html>;
}
