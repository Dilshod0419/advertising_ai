import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { ThemeProvider } from "./context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "AdGen AI — Sun'iy intellekt bilan reklama yarating",
  description: "Sun'iy intellekt yordamida professional reklama matnlari va bannerlari yaratish tizimi",
};

export default function RootLayout({ children }) {
  return (
    // ✅ suppressHydrationWarning — dark mode hydration xatosini oldini oladi
    <html lang="uz" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body
        className="font-sans flex flex-col min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300"
        suppressHydrationWarning  // ✅ body ga ham qo'shildi
      >
        {/* ✅ ThemeProvider body ichida to'g'ri joylashtirildi */}
        <ThemeProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
