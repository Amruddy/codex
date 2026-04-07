import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Намаз и Сунна",
  description: "Мобильный исламский сайт на Next.js: время намаза, тасбих, аяты и дуа.",
  applicationName: "Намаз и Сунна",
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
