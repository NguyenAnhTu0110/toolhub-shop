import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import Layout và Pages
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/customer/Home";

// Tạm thời comment các trang chưa tạo để tránh báo lỗi
// import ProductDetail from './pages/customer/ProductDetail';
// import Cart from './pages/customer/Cart';
// import AdminDashboard from './pages/admin/Dashboard';

const App: React.FC = () => {
  return (
    // BrowserRouter bao bọc toàn bộ App để kích hoạt tính năng chuyển trang
    <BrowserRouter>
      {/* Thẻ div gốc này cực kỳ quan trọng cho Dark Mode. 
        Nó đảm bảo toàn bộ nền của trang web sẽ đổi màu mượt mà.
      */}
      <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 min-h-screen font-sans">
        <Routes>
          {/* ================= NHÁNH KHÁCH HÀNG (Dùng MainLayout) ================= */}
          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />

          {/* Các trang sau này bạn tạo sẽ được thêm vào đây */}
          {/* <Route 
            path="/san-pham/:id" 
            element={<MainLayout><ProductDetail /></MainLayout>} 
          />
          <Route 
            path="/gio-hang" 
            element={<MainLayout><Cart /></MainLayout>} 
          /> 
          */}

          {/* ================= NHÁNH ADMIN (KHÔNG dùng MainLayout của khách) ================= */}
          {/* <Route 
            path="/admin" 
            element={<AdminDashboard />} // (Sau này bọc trong AdminLayout)
          /> 
          */}

          {/* ================= TRANG 404 LỖI ================= */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
