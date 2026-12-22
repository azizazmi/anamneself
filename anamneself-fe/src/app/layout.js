import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata = {
  title: "AnamneSelf — Anamnesis Digital Pra-Konsultasi",
  description:
    "Inovasi Anamnesis Digital Pra-Konsultasi Berbasis Rule-Based Clinical Decision Support untuk Dukungan Diagnosis, Rekomendasi Pemeriksaan, dan Dokumentasi Klinis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
