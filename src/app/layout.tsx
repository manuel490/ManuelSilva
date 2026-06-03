import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Manuel Silva | Full Stack Developer",
  description: "Portafolio profesional de Manuel Silva, desarrollador Full Stack especializado en React, Next.js, Node.js y cloud.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${firaCode.variable} scroll-smooth dark`}
    >
      <head>
        {/* FontAwesome for Icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="bg-slate-50 text-slate-800 dark:bg-darkBg dark:text-slate-100 transition-colors duration-500 selection:bg-primary-500 selection:text-white antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
