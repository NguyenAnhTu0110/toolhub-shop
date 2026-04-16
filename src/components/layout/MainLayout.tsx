// Bọc lại Header, Nội dung chính, và Footer của khách hàng.
// src/components/layout/MainLayout.tsx
import React, { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

// Tạm thời comment lại ChatWidget vì chúng ta chưa code file này.
// Khi nào làm xong khối AI Chat, bạn chỉ cần bỏ comment là nó sẽ chạy mượt mà.
// import ChatWidget from '../../features/ai-chat/ChatWidget';

interface MainLayoutProps {
  children: ReactNode; // children chính là nội dung của từng trang (Home, Product, Cart...)
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    // min-h-screen đảm bảo khung web luôn cao ít nhất bằng chiều cao màn hình
    // flex và flex-col để đẩy Footer xuống tận cùng bên dưới
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 relative">
      {/* Phần đỉnh: Thanh điều hướng chung */}
      <Header />

      {/* Phần giữa: Nội dung thay đổi theo từng trang */}
      {/* flex-grow cực kỳ quan trọng: Nó sẽ giãn ra chiếm hết khoảng trống thừa, ép Footer xuống đáy */}
      <main className="flex-grow flex flex-col relative w-full">
        {children}
      </main>

      {/* Phần đáy: Chân trang chung */}
      <Footer />

      {/* 🤖 BONG BÓNG CHAT AI */}
      {/* Nút chat này dùng fixed position, sẽ luôn nổi ở góc dưới bên phải màn hình */}
      {/* <ChatWidget /> */}
    </div>
  );
};

export default MainLayout;
