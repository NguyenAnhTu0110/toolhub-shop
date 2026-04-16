// Chân trang web
// src/components/layout/Footer.tsx
import React, { useState } from "react";
import { translations } from "../../locales/translations";
import { useLanguageStore } from "../../store/useLanguageStore";
import {
  Wrench,
  Phone,
  Mail,
  Truck,
  Headphones,
  ShieldCheck,
} from "lucide-react";

type Language = "vi" | "en";

const Footer: React.FC = () => {
  // Tạm thời quản lý ngôn ngữ tại đây (Sau này bạn nên dùng Zustand để đồng bộ với Header)
  const { lang } = useLanguageStore();
  const t = translations[lang];

  return (
    // Nền sáng là xám nhạt, nền tối là xám đen đậm giống hệt trong ảnh
    <footer className="w-full bg-slate-100 dark:bg-[#1f2229] text-slate-700 dark:text-slate-300 font-sans transition-colors duration-300 border-t border-slate-200 dark:border-none">
      {/* ================= 1. KHU VỰC LIÊN KẾT (LINKS GRID) ================= */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Cột 1: Logo & Info */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 cursor-pointer">
              <Wrench className="text-primary w-8 h-8" />
              <span className="text-3xl font-extrabold tracking-tight">
                <span className="text-primary">TOOL</span>
                <span className="text-slate-800 dark:text-white">HUB</span>
              </span>
            </div>
            <ul className="flex flex-col gap-2 text-sm mt-2">
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.about}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.contact}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.privacy}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.terms}
              </li>
            </ul>
          </div>

          {/* Cột 2: Customer Service */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold mb-5 tracking-wide">
              {t.customerService}
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.faq}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.shipping}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.tracking}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.wishlist}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.support}
              </li>
            </ul>
          </div>

          {/* Cột 3: Quick Links */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold mb-5 tracking-wide">
              {t.quickLinks}
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.hotDeals}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.newArrivals}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.bestSellers}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.onSale}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.giftCards}
              </li>
            </ul>
          </div>

          {/* Cột 4: Quick Links (Clone theo hình) */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold mb-5 tracking-wide">
              {t.quickLinks}
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.hotDeals}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.newArrivals}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.bestSellers}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.onSale}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.giftCards}
              </li>
            </ul>
          </div>

          {/* Cột 5: Top Categories */}
          <div>
            <h3 className="text-slate-900 dark:text-white font-bold mb-5 tracking-wide">
              {t.topCategories}
            </h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.powerTools}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.handTools}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.drillDriver}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.sawsBlades}
              </li>
              <li className="hover:text-primary cursor-pointer transition-colors flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                {t.accessories}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ================= 2. KHU VỰC LIÊN HỆ & THANH TOÁN ================= */}
      <div className="border-y border-slate-300 dark:border-slate-700/50">
        <div className="container mx-auto px-4 py-6 flex flex-wrap lg:flex-nowrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-slate-900 dark:text-white">
                +84 123 456 789
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-primary fill-primary text-white dark:text-[#1f2229]" />
              <span className="text-base font-medium">support@toolhub.vn</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Giả lập Icon thanh toán bằng CSS Text */}
            <div className="flex items-center gap-2 text-slate-800 dark:text-white font-bold italic text-xl">
              <span>VISA</span>
              <div className="flex -space-x-2">
                <div className="w-5 h-5 rounded-full bg-red-500 opacity-80 mix-blend-multiply dark:mix-blend-screen"></div>
                <div className="w-5 h-5 rounded-full bg-yellow-500 opacity-80 mix-blend-multiply dark:mix-blend-screen"></div>
              </div>
              <span className="text-blue-500 italic ml-2">PayPal</span>
            </div>

            <div className="bg-slate-200 dark:bg-slate-700 px-3 py-1.5 rounded text-sm font-bold cursor-pointer">
              COD
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3. COPYRIGHT & MINI LINKS ================= */}
      <div className="container mx-auto px-4 py-6 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p>
          &copy; {new Date().getFullYear()} {t.rights}
        </p>

        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-primary transition-colors">
            {t.about}
          </a>
          <span className="w-px h-3 bg-slate-400"></span>
          <a href="#" className="hover:text-primary transition-colors">
            {t.support}
          </a>
          <span className="w-px h-3 bg-slate-400"></span>
          <a href="#" className="hover:text-primary transition-colors">
            {t.privacy}
          </a>
          <span className="w-px h-3 bg-slate-400"></span>
          <a href="#" className="hover:text-primary transition-colors">
            {t.terms}
          </a>
        </div>
      </div>

      {/* ================= 4. KHU VỰC CAM KẾT (FEATURES) ================= */}
      <div className="border-t border-slate-300 dark:border-slate-700/50 bg-slate-200/50 dark:bg-black/20">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <Truck className="w-12 h-12 text-primary" />
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                  {t.freeShip}
                </h4>
                <p className="text-sm">{t.freeShipSub}</p>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4 md:border-l md:border-slate-400/30 md:pl-8">
              <Headphones className="w-12 h-12 text-primary" />
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                  {t.support}
                </h4>
                <p className="text-sm">{t.supportSub}</p>
              </div>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4 md:border-l md:border-slate-400/30 md:pl-8">
              <ShieldCheck className="w-12 h-12 text-primary" />
              <div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wide">
                  {t.refund}
                </h4>
                <p className="text-sm">{t.refundSub}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
