"use client";
import { useState, useRef } from "react";
import { Copy, Wand2, Loader2, ImageIcon, Plus, Trash2, X, CheckCircle, AlertCircle, Download, ChevronDown, ArrowRight, ArrowLeftRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Generator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [generateImage, setGenerateImage] = useState(false);
  const [bannerUrl, setBannerUrl] = useState("");
  const [bannerLoading, setBannerLoading] = useState(false);
  // ✅ Kategoriya input uchun alohida state
  const [categoryInput, setCategoryInput] = useState("");
  // ✅ alert() o'rniga toast notification
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const [formData, setFormData] = useState({
    product_name: "",
    brand_name: "",
    categories: [],
    price: "",
    sale_price: "",
    description: "",
    product_url: "",
    ad_type: "Email",
    ad_tone: "Urgent",
  });

  // ✅ Toast ko'rsatish funksiyasi
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  };

  // ✅ Kategoriya qo'shish — to'liq ishlovchi
  const addCategory = () => {
    const trimmed = categoryInput.trim();
    if (!trimmed) return;
    if (formData.categories.includes(trimmed)) {
      showToast("Bu kategoriya allaqachon qo'shilgan!", "error");
      return;
    }
    setFormData({ ...formData, categories: [...formData.categories, trimmed] });
    setCategoryInput("");
  };

  const handleCategoryKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCategory();
    }
  };

  const removeCategory = (cat) => {
    setFormData({ ...formData, categories: formData.categories.filter((c) => c !== cat) });
  };

  const handleGenerate = async () => {
    if (!formData.product_name || !formData.brand_name || !formData.description) {
      showToast("Mahsulot nomi, brend nomi va tavsifni to'ldiring!", "error");
      return;
    }

    setLoading(true);
    setResult("");
    setBannerUrl("");

    const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

    try {
      const payload = {
        ...formData,
        price: formData.price ? parseFloat(formData.price) : null,
        sale_price: formData.sale_price ? parseFloat(formData.sale_price) : null,
      };

      // 1. Matnni STREAMING orqali olamiz
      const textResponse = await fetch(`${API_BASE}/api/v1/generate-text`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!textResponse.ok) throw new Error(`Matn xatosi: ${textResponse.status}`);

      const reader = textResponse.body.getReader();
      const decoder = new TextDecoder("utf-8");
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setResult((prev) => prev + decoder.decode(value, { stream: true }));
      }

      // 2. Banner yuklash — Matn tugagach, backend-dagi upload papkasidan chaqiramiz
      if (generateImage) {
        setBannerLoading(true);
        
        // Matn chiqib bo'lgandan keyin rosa 5 soniya kutish taymerini o'rnatamiz
        setTimeout(() => {
          // Mahsulot nomidagi bosh va oxirgi bo'shliqlarni olib tashlaymiz
          const cleanName = formData.product_name.trim();
          
          // Serveringizdagi static fayllar (upload papkasi) manzilini shakllantiramiz
          // Masalan: http://localhost:8000/upload/Iphone.jpg
          const localImageUrl = `${API_BASE}/upload/${cleanName}.png`;
          
          setBannerUrl(localImageUrl);
          setBannerLoading(false);
        }, 5000); // 5000 millisoniya = 5 sekund
      }

    } catch (error) {
      console.error("Xatolik:", error);
      setResult("Xatolik yuz berdi. Serverni tekshiring: " + error.message);
      showToast("Server bilan bog'lanishda xatolik!", "error");
    } finally {
      setLoading(false);
    }
  };

  const getWordCount = (text) => {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  // ✅ alert() o'rniga toast ishlatiladi
  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      showToast("Matn buferga nusxalandi!");
    }
  };

  const handleClear = () => {
    setResult("");
    setBannerUrl("");
    setBannerLoading(false);
  };

const handleDownloadImage = async () => {
  if (!bannerUrl) {
    showToast("Yuklab olish uchun rasm mavjud emas!", "error");
    return;
  }

  try {
    showToast("Fayl yuklanmoqda...");

    // 1. Rasmni yuklab olamiz
    const response = await fetch(bannerUrl);
    const blob = await response.blob();

    // 2. Faylni Base64 matn formatiga o'tkazish uchun FileReader ochamiz
    const reader = new FileReader();
    
    reader.onloadend = () => {
      const base64data = reader.result;

      // 3. Ko'rinmas havola yaratamiz
      const link = document.createElement("a");
      link.href = base64data; // Rasm endi URL emas, toza DATA!
      link.download = `banner_${Date.now()}.png`;

      // 4. Majburiy bosamiz
      document.body.appendChild(link);
      link.click();
      
      // 5. Tozalaymiz
      document.body.removeChild(link);
      showToast("Rasm muvaffaqiyatli yuklab olindi!");
    };

    // FileReader-ni ishga tushiramiz
    reader.readAsDataURL(blob);

  } catch (error) {
    console.error("Yuklab olishda xatolik:", error);
    
    // 🚨 AGAR YANABARIBIR O'TIB KETSA, BRAUZERNI LABARATORIYA USULIDA MAJBURLAYMIZ:
    // Bu usulda yangi oyna ochilishi cheklanadi
    const win = window.open(bannerUrl, '_blank');
    if (win) {
      win.focus();
      showToast("Rasm yangi oynada ochildi, sichqonchaning o'ng tugmasini bosib saqlab oling!");
    }
  }
};

// ✅ Faqat rasmning o'zini tozalash funksiyasi (Matnga tegmaydi)
const handleClearImage = () => {
  setBannerUrl("");
  setBannerLoading(false);
  showToast("Rasm olib tashlandi!");
};

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl relative">

      {/* ✅ Toast Notification */}
      {toast.show && (
        <div className={`fixed top-20 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-lg text-white text-sm font-medium transition-all animate-in fade-in slide-in-from-top-2 ${
          toast.type === "success" ? "bg-green-500" : "bg-red-500"
        }`}>
          {toast.type === "success"
            ? <CheckCircle size={18} />
            : <AlertCircle size={18} />
          }
          {toast.message}
        </div>
      )}

  <div>
  <Link 
    href="/" 
    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-slate-800 hover:border-gray-300 dark:hover:border-slate-700 hover:shadow hover:-translate-x-0.5 transition-all duration-200 cursor-pointer"
  >
    <ArrowLeft size={16} className="transition-transform duration-200" />
    Bosh sahifa
  </Link>
</div>
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold mb-2 text-black dark:text-white">AI Ad Generator</h2>
        <p className="text-gray-500 dark:text-gray-400">Mahsulotingizni jozibali reklamaga aylantiring</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* ── INPUT FORM ── */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-black dark:text-white">
            📄 Mahsulot tafsilotlari
          </h3>

          <div className="space-y-4">

            {/* Mahsulot nomi */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Mahsulot nomi <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Masalan: Iphone, Samsung, Airpods"
                className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
              />
            </div>

            {/* Brend nomi */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Brend nomi <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Masalan: SoundWave"
                className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                onChange={(e) => setFormData({ ...formData, brand_name: e.target.value })}
              />
            </div>

            {/* ✅ Kategoriyalar — to'liq ishlovchi */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Kategoriyalar
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={categoryInput}
                  placeholder="Kategoriya kiriting va Enter bosing"
                  className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  onChange={(e) => setCategoryInput(e.target.value)}
                  onKeyDown={handleCategoryKeyDown}
                />
                <button
                  type="button"
                  onClick={addCategory}
                  className="bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white px-4 rounded-lg transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
              {/* ✅ Qo'shilgan kategoriyalar ko'rsatiladi */}
              {formData.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.categories.map((cat) => (
                    <span
                      key={cat}
                      className="flex items-center gap-1 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-medium px-3 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-800"
                    >
                      {cat}
                      <button onClick={() => removeCategory(cat)} className="hover:text-red-500 transition-colors ml-1">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Narx */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                  Narxi ($)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0.00"
                  className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                  Aksiya narxi ($)
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="0.00"
                  className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  onChange={(e) => setFormData({ ...formData, sale_price: e.target.value })}
                />
              </div>
            </div>

            {/* Tavsif */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Tafsilotlar <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={3}
                placeholder="Mahsulot haqida qisqacha ma'lumot kiriting..."
                className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            {/* Mahsulot URL */}
            <div>
              <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                Mahsulot URL
              </label>
              <input
                type="url"
                placeholder="https://example.com/mahsulot"
                className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                onChange={(e) => setFormData({ ...formData, product_url: e.target.value })}
              />
            </div>

            {/* Ad Type va Ad Tone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                  Reklama turi
                </label>
                <select
                  className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  onChange={(e) => setFormData({ ...formData, ad_type: e.target.value })}
                >
                  <option value="Email">Email uchun reklama</option>
                  <option value="Social Media">Telegram uchun reklama</option>
                  <option value="Social Media">Instagram uchun reklama</option>
                  <option value="Social Media">Facebook uchun reklama</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                  Reklama darajasi
                </label>
                <select
                  className="w-full p-3 border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  onChange={(e) => setFormData({ ...formData, ad_tone: e.target.value })}
                >
                  <option value="Urgent">Oddiy</option>
                  <option value="Professional">Professional</option>
                </select>
              </div>
            </div>

            {/* Banner checkbox */}
            <div className="flex items-center gap-3 p-4 border border-gray-200 dark:border-slate-700 rounded-lg bg-gray-50 dark:bg-slate-800 cursor-pointer" onClick={() => setGenerateImage(!generateImage)}>
              <input
                type="checkbox"
                id="img-gen"
                checked={generateImage}
                onChange={() => setGenerateImage(!generateImage)}
                className="w-5 h-5 accent-indigo-600 cursor-pointer"
                onClick={(e) => e.stopPropagation()}
              />
              <label htmlFor="img-gen" className="flex items-center gap-2 font-semibold cursor-pointer text-gray-700 dark:text-gray-300 select-none">
                <ImageIcon size={18} className="text-indigo-600" />
                Banner (rasm) ham genereatsiya qilinsin
              </label>
            </div>

            {/* Generate tugmasi */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full cursor-pointer bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Wand2 size={20} />}
              {loading ? "Yaratilmoqda..." : "Generate Ad"}
            </button>

          </div>
        </div>

        {/* ── OUTPUT PANEL ── */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold flex items-center gap-2 text-black dark:text-white">
              ✨ Generated Ad
            </h2>
            {result && (
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-xs font-medium border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 transition"
                >
                  <Copy size={14} /> Nusxalash
                </button>
                <button
                  onClick={handleClear}
                  className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-xs font-medium border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 text-gray-600 dark:text-gray-300 transition"
                >
                  <Trash2 size={14} /> Tozalash
                </button>
              </div>
            )}
          </div>

          {/* So'z soni */}
          {result && (
            <span className="text-xs text-gray-400 block mb-3 font-medium">
              {getWordCount(result)} so'z
            </span>
          )}

          <div className="space-y-6 flex-1">
            {/* Matn natijasi */}
            <div className="p-6 bg-gray-50 dark:bg-slate-950 rounded-xl border border-dashed border-gray-300 dark:border-slate-700 min-h-[300px]">
              {loading && !result ? (
                <div className="flex flex-col items-center justify-center min-h-[250px] text-gray-400 gap-3">
                  <Loader2 className="animate-spin text-indigo-600" size={28} />
                  <p className="text-sm">Reklama matni tayyorlanmoqda...</p>
                </div>
              ) : (
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">
                  {result || (
                    <span className="text-gray-400 dark:text-gray-600">
                      Natijalar shu yerda ko'rinadi...
                    </span>
                  )}
                </pre>
              )}
            </div>

            {/* Banner natijasi */}
            {generateImage && (
              <div className="mt-4">
                {bannerLoading && !bannerUrl ? (
                  <div className="w-full aspect-square max-w-[550px] h-[370px] mx-auto bg-gray-50 dark:bg-slate-950 rounded-xl border border-dashed border-gray-300 dark:border-slate-700 flex flex-col items-center justify-center text-gray-400 gap-2">
                    <Loader2 className="animate-spin text-indigo-600" size={24} />
                    <p className="text-xs">Reklama banneri tayyorlanmoqda...</p>
                    <p className="text-[11px] text-gray-400 dark:text-gray-500">Matn tayyor bo'ldi, rasm 5 soniyadan so'ng chiqadi</p>
                  </div>
                ) : bannerUrl ? (
                  <div className="w-full max-w-[550px] h-[370px] mx-auto border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-md bg-white dark:bg-slate-950 p-2">
                   <div className="flex justify-between items-center mb-2">
  <span className="text-xs font-semibold text-gray-400 flex items-center gap-1 mb-2 px-1">
    <ImageIcon size={12} /> Reklama banneri
  </span>
  <div className="flex gap-2">
    <button
    type="button"
      onClick={handleDownloadImage}
      className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-xs font-medium border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 transition"
    >
      <Download size={14} /> Yuklab olish
    </button>
    <button
      onClick={handleClearImage}
      className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-xs font-medium border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30 text-gray-600 dark:text-gray-300 transition"
    >
      <Trash2 size={14} /> Tozalash
    </button>
  </div>
</div>
                    <BannerImage src={bannerUrl} />
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// ✅ Banner uchun alohida komponent — yuklanish va xato holatlarini boshqaradi
function BannerImage({ src }) {
  const [imgState, setImgState] = useState("loading"); // loading | loaded | error

  return (
    <div className="relative w-full rounded-lg overflow-hidden bg-gray-100 dark:bg-slate-900" style={{ minHeight: "200px" }}>
      {imgState === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-gray-400">
          <Loader2 className="animate-spin text-indigo-600" size={24} />
          <p className="text-xs">Rasm tayyorlanmoqda...</p>
        </div>
      )}
      {imgState === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-red-400 p-4 text-center">
          <AlertCircle size={24} />
          <p className="text-xs text-gray-500">Rasm generatsiya qilishda xatolik yuz berdi.</p>
        </div>
      )}
      <img
        src={src}
        alt="Reklama banneri"
        className={`w-full h-auto rounded-lg object-cover transition-opacity duration-500 ${
          imgState === "loaded" ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setImgState("loaded")}
        onError={() => setImgState("error")}
      />
    </div>
  );
}