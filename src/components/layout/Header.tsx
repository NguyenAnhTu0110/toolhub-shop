import React, { useState, useEffect } from "react";
import {
  Truck,
  ChevronDown,
  Search,
  Heart,
  User,
  ShoppingCart,
  Wrench,
  Sun,
  Moon,
} from "lucide-react";
import { useLanguageStore } from "../../store/useLanguageStore";
import { translations } from "../../locales/translations"; // Lấy từ điển dùng chung

const Header: React.FC = () => {
  const { lang, setLang } = useLanguageStore();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => {
      // Top Bar cao 40px, nên khi cuộn qua 40px thì kích hoạt
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    // 🌟 ĐIỂM FIX LỖI: Dùng transition `-top-10` để trượt toàn bộ Header lên trên 40px
    <header
      className={`w-full sticky z-50 bg-white dark:bg-slate-900 shadow-md flex flex-col font-sans transition-all duration-300 ${isScrolled ? "-top-10" : "top-0"}`}
    >
      {/* ================= 1. TOP BAR ================= */}
      {/* Đã gỡ bỏ overflow-hidden để menu dropdown không bị cắt mất */}
      <div className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 hidden lg:block h-10">
        <div className="container mx-auto px-4 h-full flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4" />
            <span>{t.shipping}</span>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-primary transition-colors">
              {t.hotDeals}
            </a>
            <span className="w-[3px] h-[3px] bg-slate-300 dark:bg-slate-600 rounded-full"></span>
            <a href="#" className="hover:text-primary transition-colors">
              {t.support}
            </a>
            <span className="w-[3px] h-[3px] bg-slate-300 dark:bg-slate-600 rounded-full"></span>
            <a href="#" className="hover:text-primary transition-colors">
              {t.tracking}
            </a>
          </div>

          <div className="flex items-center gap-3 relative">
            <div className="w-px h-3 bg-slate-300 dark:bg-slate-700"></div>

            {/* Menu Chọn Ngôn Ngữ */}
            <div
              className="relative"
              onMouseLeave={() => setIsLangMenuOpen(false)}
            >
              <div
                className="flex items-center gap-1 cursor-pointer select-none group py-2"
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
              >
                <span className="text-primary font-bold">
                  {lang === "vi" ? "VN" : "EN"}
                </span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-200 ${isLangMenuOpen ? "rotate-180 text-primary" : "text-slate-600"}`}
                />
              </div>

              {/* Dropdown Box - Giờ đã có thể hiển thị thoải mái */}
              {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-0 w-32 bg-white dark:bg-slate-800 rounded-md shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden z-50 animate-fade-in-down">
                  <button
                    onClick={() => {
                      setLang("vi");
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-between ${lang === "vi" ? "text-primary font-bold bg-orange-50/50 dark:bg-slate-700/50" : "text-slate-700 dark:text-slate-300"}`}
                  >
                    Tiếng Việt {lang === "vi" && "✓"}
                  </button>
                  <button
                    onClick={() => {
                      setLang("en");
                      setIsLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center justify-between ${lang === "en" ? "text-primary font-bold bg-orange-50/50 dark:bg-slate-700/50" : "text-slate-700 dark:text-slate-300"}`}
                  >
                    English {lang === "en" && "✓"}
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`relative inline-flex h-6 w-14 items-center rounded-full transition-colors duration-300 ml-2 focus:outline-none shadow-inner ${isDarkMode ? "bg-slate-700" : "bg-sky-200"}`}
            >
              <Sun
                className={`absolute left-1.5 w-3.5 h-3.5 text-amber-500 transition-opacity duration-300 ${isDarkMode ? "opacity-0" : "opacity-100"}`}
              />
              <Moon
                className={`absolute right-1.5 w-3.5 h-3.5 text-slate-300 transition-opacity duration-300 ${isDarkMode ? "opacity-100" : "opacity-0"}`}
              />
              <span
                className={`inline-flex items-center justify-center h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${isDarkMode ? "translate-x-8" : "translate-x-0.5"}`}
              >
                {isDarkMode ? (
                  <Moon
                    className="h-3.5 w-3.5 text-slate-700"
                    fill="currentColor"
                  />
                ) : (
                  <Sun
                    className="h-3.5 w-3.5 text-amber-500"
                    fill="currentColor"
                  />
                )}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ================= 2. MIDDLE BAR ================= */}
      <div
        className={`container mx-auto px-4 flex flex-wrap lg:flex-nowrap items-center justify-between gap-6 transition-all duration-300 ${isScrolled ? "py-3" : "py-5"}`}
      >
        <div className="flex items-center gap-2 cursor-pointer shrink-0">
          <Wrench className="text-primary w-8 h-8" />
          <span className="text-3xl font-extrabold tracking-tight">
            <span className="text-primary">TOOL</span>
            <span className="text-slate-800 dark:text-white transition-colors duration-300">
              HUB
            </span>
          </span>
        </div>

        <div className="flex-1 max-w-2xl min-w-[280px] order-3 lg:order-none w-full relative group">
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            className="w-full pl-5 pr-12 py-2.5 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-primary dark:focus:border-primary transition-colors"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className="flex flex-col items-center cursor-pointer hover:text-primary text-slate-600 dark:text-slate-400 transition-colors">
            <Heart className="w-6 h-6 mb-1 text-rose-500 fill-rose-500" />
            <span className="text-[11px] font-medium">{t.wishlist}</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-primary text-slate-600 dark:text-slate-400 transition-colors">
            <User className="w-6 h-6 mb-1" />
            <span className="text-[11px] font-medium">{t.account}</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-primary text-slate-600 dark:text-slate-400 transition-colors relative">
            <ShoppingCart className="w-7 h-7 mb-1" />
            <span className="text-[11px] font-medium">{t.cart}</span>
            <span className="absolute -top-1 -right-2 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full shadow-sm">
              3
            </span>
          </div>
        </div>
      </div>

      {/* ================= 3. BOTTOM NAV ================= */}
      <div className="border-t border-slate-100 dark:border-slate-800 hidden md:block transition-colors duration-300">
        <div
          className={`container mx-auto px-4 relative flex items-center justify-center transition-all duration-300 ${isScrolled ? "h-[46px]" : "h-[56px]"}`}
        >
          <ul className="flex items-center gap-8 text-[15px] font-semibold text-slate-700 dark:text-slate-300 mx-auto h-full">
            <li className="cursor-pointer hover:text-primary flex items-center border-b-2 border-primary text-primary transition-colors h-full">
              {t.home}
            </li>
            <li className="cursor-pointer hover:text-primary flex items-center border-b-2 border-transparent transition-colors h-full">
              {t.categories}
            </li>
            <li className="cursor-pointer hover:text-primary flex items-center border-b-2 border-transparent transition-colors h-full">
              {t.newArrivals}
            </li>
            <li className="cursor-pointer hover:text-primary flex items-center border-b-2 border-transparent transition-colors h-full">
              {t.bestSellers}
            </li>
            <li className="cursor-pointer text-primary flex items-center border-b-2 border-transparent h-full">
              {t.sale}
            </li>
            <li className="cursor-pointer hover:text-primary flex items-center border-b-2 border-transparent transition-colors h-full">
              {t.contact}
            </li>
          </ul>
          <div className="absolute right-4">
            <button
              className={`bg-primary hover:bg-orange-600 text-white font-bold rounded shadow-md text-sm transition-all transform hover:-translate-y-0.5 ${isScrolled ? "py-1.5 px-5" : "py-2 px-6"}`}
            >
              {t.flashSale}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
