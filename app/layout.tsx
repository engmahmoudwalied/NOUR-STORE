import type { Metadata } from "next";
import { Cairo, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nour-store-iota.vercel.app"),
  title: "نور أكرم | NOUR AKRAM — أزياء فاخرة وعصرية",
  description:
    "متجر نور أكرم للأزياء العصرية والفاخرة. تشكيلة مختارة من المعاطف، الجواكت، البليزرات، والملابس اليومية بتصاميم راقية.",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  openGraph: {
    type: "website",
    url: "https://nour-store-iota.vercel.app",
    siteName: "نور أكرم | NOUR AKRAM",
    title: "نور أكرم | NOUR AKRAM — أزياء فاخرة وعصرية",
    description:
      "متجر نور أكرم للأزياء العصرية والفاخرة. تشكيلة مختارة من المعاطف، الجواكت، البليزرات، والملابس اليومية بتصاميم راقية.",
    images: [
      {
        url: "/logo.jpg",
        width: 800,
        height: 800,
        alt: "نور أكرم | NOUR AKRAM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "نور أكرم | NOUR AKRAM — أزياء فاخرة وعصرية",
    description:
      "متجر نور أكرم للأزياء العصرية والفاخرة. تشكيلة مختارة من المعاطف، الجواكت، البليزرات، والملابس اليومية بتصاميم راقية.",
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${cormorant.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-[#141413] selection:bg-[#c49a6c]/25 selection:text-[#141413]">
        {children}
      </body>
    </html>
  );
}
