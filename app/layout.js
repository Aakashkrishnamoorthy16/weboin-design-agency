import "./globals.css";

export const metadata = {
  title: "PixelCraft Studio — Design Agency",
  description:
    "PixelCraft Studio is a design agency crafting brands, websites and digital experiences that people remember.",
  keywords: ["design agency", "UI/UX", "web development", "branding", "Chennai"],
  openGraph: {
    title: "PixelCraft Studio — Design Agency",
    description: "We design brands and websites people remember.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
