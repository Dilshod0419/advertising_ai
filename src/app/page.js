"use client";
import { useState } from "react";
import Link from "next/link";
import { FaBolt, FaShieldAlt, FaGlobe } from "react-icons/fa";
import { ChevronDown, ArrowRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black transition-colors duration-300">

      {/* 1. Hero Section */}
      <section id="hero" className="w-full py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          {/* ✅ Badge qo'shildi */}
          <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-indigo-100 dark:border-indigo-900">
            <Sparkles size={14} />
            Gemini AI bilan ishlaydi
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-black dark:text-white tracking-tight leading-tight">
            AI yordamida{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              reklama
            </span>{" "}
            yarating
          </h1>

          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            Mahsulotingiz haqida ma'lumot bering — biz soniyalar ichida
            professional reklama matni va bannerini tayyorlab beramiz.
          </p>

          {/* ✅ CTA tugma qo'shildi */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/generator"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg shadow-indigo-200 dark:shadow-indigo-950"
            >
              Boshlash <ArrowRight size={20} />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors"
            >
              Batafsil ko'rish <ChevronDown size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section id="features" className="w-full py-20 bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-black dark:text-white">
            Platformamizning xususiyatlari
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-16 max-w-xl mx-auto">
            Bizning tizim orqali reklamangizni tez, sifatli va professional darajada yarating.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FaBolt className="text-yellow-500" />}
              title="Tezkorlik"
              desc="Bir necha soniyada to'liq tayyor reklama matni va banneri — hech qanday kutish yo'q."
            />
            <FeatureCard
              icon={<FaGlobe className="text-blue-500" />}
              title="Ko'p tillilik"
              desc="O'zbek, Rus va Ingliz tillarida mukammal natija. Har qanday bozor uchun tayyor."
            />
            <FeatureCard
              icon={<FaShieldAlt className="text-green-500" />}
              title="Eng yangi AI"
              desc="Google Gemini AI modellari asosida ishlaydi. Har doim zamonaviy va aniq natija."
            />
          </div>
        </div>
      </section>

      {/* 3. FAQs Section */}
      <section id="faqs" className="w-full py-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4 text-black dark:text-white">
            Ko'p so'raladigan savollar
          </h2>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-16">
            Savolingiz javobini topmasangiz, biz bilan bog'laning.
          </p>
          <div className="space-y-4">
            <FaqItem
              question="Xizmat pullikmi?"
              answer="Hozirda tizim bepul foydalanish uchun ochiq. Kelajakda premium rejalar qo'shilishi mumkin."
            />
            <FaqItem
              question="Qaysi tillar qo'llab-quvvatlanadi?"
              answer="Asosan O'zbek tilida ishlaydi. Gemini AI orqali boshqa tillarni ham qo'llab-quvvatlash rejalashtirilgan."
            />
            <FaqItem
              question="Qanday boshlash kerak?"
              answer="Generator sahifasiga o'ting, mahsulot nomi, brend va tavsifni kiriting, so'ng 'Generate Ad' tugmasini bosing. Shuncha!"
            />
            <FaqItem
              question="Banner rasm qanday yaratiladi?"
              answer="'Banner yaratilsin' checkboxini belgilang. Tizim mahsulot ma'lumotlari asosida AI yordamida professional banner tayyorlaydi."
            />
          </div>
        </div>
      </section>

      {/* 4. Contact / CTA Section */}
      <section id="contact" className="w-full py-24 bg-gradient-to-br from-indigo-600 to-purple-700">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Biznesingizni yangi bosqichga ko'taring
          </h2>
          {/* ✅ Matn rangi tuzatildi — dark/light mode da ham ko'rinadi */}
          <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto">
            Sizning muvaffaqiyatingiz bir qadam narida. Hoziroq boshlang va farqni his qiling!
          </p>
          <Link
            href="/generator"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-indigo-600 px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
          >
            Hozir boshlash <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="mb-4 text-3xl">{icon}</div>
      <h3 className="text-xl font-bold mb-2 text-black dark:text-white">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function FaqItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-100 dark:border-slate-700 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 text-left"
      >
        <h4 className="font-semibold text-black dark:text-white pr-4">{question}</h4>
        <ChevronDown
          size={20}
          className={`text-gray-400 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="px-6 pb-6">
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}
