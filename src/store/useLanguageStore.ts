// Công dụng ghi nhớ chọn ngôn ngữ VN hay EN
import { create } from 'zustand';

type Language = 'vi' | 'en';

interface LanguageState {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  lang: 'vi', // Mặc định là tiếng Việt
  setLang: (lang) => set({ lang }),
  toggleLanguage: () => set((state) => ({ 
    lang: state.lang === 'vi' ? 'en' : 'vi' 
  })),
}));