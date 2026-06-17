"use client";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const { darkMode, toggleTheme, mounted } = useContext(ThemeContext);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          AdGen AI
        </Link>

        <nav className="flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link href="/" className="hover:text-indigo-600 transition-colors">Bosh sahifa</Link>
          <Link href="/#features" className="hover:text-indigo-600 transition-colors">Xususiyatlar</Link>
          <Link href="/#faqs" className="hover:text-indigo-600 transition-colors">FAQs</Link>
          <Link href="/#contact" className="hover:text-indigo-600 transition-colors">Bog'lanish</Link>

          {/* ✅ mounted tekshiruvi — hydration xatosini oldini oladi
          {mounted && (
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 cursor-pointer dark:bg-slate-800 transition-colors hover:bg-gray-200 dark:hover:bg-slate-700"
              aria-label="Mavzuni o'zgartirish"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )} */}
        </nav>
      </div>
    </header>
  );
}
