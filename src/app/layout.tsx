import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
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
