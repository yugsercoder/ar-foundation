import type { Metadata, Viewport } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f1d36",
};

export const metadata: Metadata = {
  title: "AR Foundation | Where Every Helping Hand Becomes a Home",
  description:
    "AR Foundation walks alongside children and families through everyday nourishment, learning, safe shelter, and uplifting community care.",
  openGraph: {
    title: "AR Foundation | Where Every Helping Hand Becomes a Home",
    description:
      "AR Foundation walks alongside children and families through everyday nourishment, learning, safe shelter, and uplifting community care.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
    >
      <body className="antialiased selection:bg-[#fde68a] selection:text-[#0f1d36]">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: "1rem",
              border: "1px solid #dde8f3",
              background: "#ffffff",
              color: "#0f1d36",
              fontFamily: "var(--font-body), system-ui, sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
