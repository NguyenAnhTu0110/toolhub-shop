// Home.tsx - Trang chủ dành cho khách hàng, hiển thị sản phẩm nổi bật và khuyến mãi
import React from "react";
import { translations } from "../../locales/translations";
import {
  Star,
  Clock,
  ShoppingCart,
  Truck,
  Headphones,
  ShieldCheck,
  ChevronRight,
  Mail,
} from "lucide-react";
import { useLanguageStore } from "../../store/useLanguageStore"; // Import store trung tâm

// ================= DỮ LIỆU GIẢ (GIỮ NGUYÊN) =================
const MOCK_CATEGORIES = [
  {
    id: 1,
    name: "Power Tools",
    img: "https://placehold.co/150x150/f8fafc/64748b?text=Drill",
  },
  {
    id: 2,
    name: "Hand Tools",
    img: "https://placehold.co/150x150/f8fafc/64748b?text=Wrench",
  },
  {
    id: 3,
    name: "Drill & Driver",
    img: "https://placehold.co/150x150/f8fafc/64748b?text=Driver",
  },
  {
    id: 4,
    name: "Saws & Blades",
    img: "https://placehold.co/150x150/f8fafc/64748b?text=Saw",
  },
  {
    id: 5,
    name: "Grinders",
    img: "https://placehold.co/150x150/f8fafc/64748b?text=Grinder",
  },
  {
    id: 6,
    name: "Tool Sets",
    img: "https://placehold.co/150x150/f8fafc/64748b?text=Set",
  },
];

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Cordless Power Drill 20V MAX",
    price: "1,250k",
    oldPrice: "1,490k",
    discount: "16%",
    rating: 5,
    sold: 125,
  },
  {
    id: 2,
    name: "Heavy Duty Electric Impact Drill",
    price: "890k",
    oldPrice: "1,100k",
    discount: "20%",
    rating: 4,
    sold: 89,
  },
  {
    id: 3,
    name: "Portable Electric Screwdriver Set",
    price: "1,600k",
    oldPrice: "2,000k",
    discount: "20%",
    rating: 5,
    sold: 230,
  },
  {
    id: 4,
    name: "Compact Cordless Circular Saw",
    price: "970k",
    oldPrice: "1,200k",
    discount: "19%",
    rating: 4,
    sold: 56,
  },
];

const MOCK_FLASH_SALE = [
  {
    id: 101,
    name: "Wrench & Socket Tool Set: 46 Pieces",
    price: "519k",
    oldPrice: "890k",
    discount: "40%",
    soldPercent: 65,
    soldText: "47/100",
  },
  {
    id: 102,
    name: "High Power Cordless Impact Wrench",
    price: "890k",
    oldPrice: "1,200k",
    discount: "25%",
    soldPercent: 85,
    soldText: "85/100",
  },
];

const Home: React.FC = () => {
  const { lang } = useLanguageStore(); // Lắng nghe ngôn ngữ từ Store
  const t = translations[lang]; // Lấy bản dịch tương ứng

  return (
    <div className="w-full bg-slate-50 dark:bg-slate-900 pb-12 transition-colors duration-300">
      {/* 1. HERO BANNER */}
      <section className="w-full bg-slate-800 dark:bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-500 to-transparent"></div>
        <div className="container mx-auto px-4 py-12 lg:py-20 flex flex-col lg:flex-row items-center relative z-10">
          <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-2 uppercase">
              {t.heroTitle} <span className="text-primary">{t.heroSale}</span>
            </h1>
            <div className="inline-block bg-primary text-white text-2xl lg:text-4xl font-black px-6 py-2 transform -skew-x-12 mb-6">
              {t.heroDiscount}
            </div>
            <p className="text-slate-300 text-lg max-w-md mx-auto lg:mx-0">
              {t.heroSub}
            </p>
          </div>
          <div className="lg:w-1/2 relative flex justify-center">
            <img
              src="https://placehold.co/500x300/transparent/f97316?text=Hero+Tools"
              alt="Hero"
              className="relative z-10 drop-shadow-2xl"
            />
            <div className="absolute top-0 right-10 bg-yellow-400 text-slate-900 font-black p-4 rounded-full w-24 h-24 flex items-center justify-center text-center leading-tight shadow-xl rotate-12">
              {t.specialOffer}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURE BAR */}
      <section className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-300 dark:divide-slate-600">
            <div className="flex items-center justify-center gap-4 pt-4 md:pt-0">
              <Truck className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white uppercase">
                  {t.freeShip}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.freeShipSub}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 pt-4 md:pt-0">
              <Headphones className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white uppercase">
                  {t.support}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.supportSub}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 pt-4 md:pt-0">
              <ShieldCheck className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white uppercase">
                  {t.refund}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.refundSub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CATEGORIES & FLASH SALE */}
      <section className="container mx-auto px-4 py-10">
        <div className="flex flex-col xl:flex-row gap-8">
          <div className="xl:w-3/4 flex flex-col gap-10">
            <div>
              <div className="flex justify-between items-end mb-6">
                <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
                  {t.catTitle}{" "}
                  <span className="text-slate-400 font-light">{t.catSub}</span>
                </h2>
                <a
                  href="#"
                  className="text-sm font-semibold text-primary hover:underline flex items-center"
                >
                  {t.viewAll} <ChevronRight className="w-4 h-4" />
                </a>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {MOCK_CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-primary transition-colors cursor-pointer group flex flex-col items-center"
                  >
                    <h3 className="font-bold text-slate-800 dark:text-white mb-2">
                      {cat.name}
                    </h3>
                    <img
                      src={cat.img}
                      alt={cat.name}
                      className="w-32 h-32 object-contain group-hover:scale-110 transition-transform"
                    />
                    <span className="text-xs text-slate-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {t.explore}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase">
                    {t.newArrivals}{" "}
                    <span className="text-slate-400 font-light">Arrivals</span>
                  </h2>
                  <a
                    href="#"
                    className="text-sm font-semibold text-slate-500 hover:text-primary"
                  >
                    {t.viewAll}
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {MOCK_PRODUCTS.slice(0, 2).map((prod) => (
                    <ProductCard key={prod.id} product={prod} t={t} />
                  ))}
                </div>
              </div>
              <div>
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase">
                    {t.bestSellers}{" "}
                    <span className="text-slate-400 font-light">Sellers</span>
                  </h2>
                  <a
                    href="#"
                    className="text-sm font-semibold text-slate-500 hover:text-primary"
                  >
                    {t.viewAll}
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {MOCK_PRODUCTS.slice(2, 4).map((prod) => (
                    <ProductCard key={prod.id} product={prod} t={t} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="xl:w-1/4">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-rose-100 dark:border-slate-700 shadow-sm overflow-hidden sticky top-4">
              <div className="bg-rose-500 text-white p-4 text-center">
                <h2 className="text-2xl font-black uppercase tracking-wider mb-2">
                  {t.flashSale}
                </h2>
                <div className="flex items-center justify-center gap-2 text-sm font-semibold bg-rose-600/50 py-1.5 rounded-lg w-max mx-auto px-4">
                  <span>{t.endsIn}</span>
                  <div className="flex items-center gap-1 font-mono text-yellow-300">
                    <Clock className="w-4 h-4" /> 09:47:34
                  </div>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-6">
                {MOCK_FLASH_SALE.map((item) => (
                  <div key={item.id} className="group">
                    <div className="aspect-square bg-slate-50 dark:bg-slate-700 rounded-lg p-4 mb-3 relative flex items-center justify-center">
                      <span className="absolute top-2 left-2 bg-yellow-400 text-slate-900 text-xs font-black px-2 py-1 rounded shadow-sm">
                        -{item.discount}
                      </span>
                      <img
                        src={`https://placehold.co/200x200/transparent/475569?text=Flash+${item.id}`}
                        alt={item.name}
                        className="group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100 line-clamp-2 mb-2">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xl font-black text-rose-500">
                        {item.price}
                      </div>
                      <div className="text-xs text-slate-400 line-through">
                        {item.oldPrice}
                      </div>
                    </div>
                    <div className="mb-3">
                      <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-orange-400 to-rose-500 h-full rounded-full"
                          style={{ width: `${item.soldPercent}%` }}
                        ></div>
                      </div>
                      <div className="text-[10px] text-slate-500 text-right mt-1 font-medium">
                        {t.sold} {item.soldText}
                      </div>
                    </div>
                    <button className="w-full bg-rose-50 hover:bg-rose-500 text-rose-600 hover:text-white font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" /> {t.add} to Cart
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUPER DISCOUNT BANNER */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-slate-800 dark:bg-black rounded-2xl overflow-hidden flex flex-col md:flex-row items-center justify-between p-8 relative shadow-lg">
          <div className="relative z-10 mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
              {t.superDiscount}{" "}
              <span className="text-primary">{t.onPowerTools}</span>
            </h2>
            <div className="inline-block bg-white text-slate-900 font-bold px-4 py-1 text-xl rounded">
              {t.upTo30}
            </div>
          </div>
          <div className="relative z-10 flex w-full md:w-auto">
            <div className="flex w-full max-w-md bg-white rounded-lg overflow-hidden shadow-md">
              <input
                type="email"
                placeholder={t.subscribePlaceholder}
                className="w-full py-3 px-4 focus:outline-none text-slate-700"
              />
              <button className="bg-primary hover:bg-orange-600 text-white font-bold px-6 transition-colors">
                {t.subscribeBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOT DEALS */}
      <section className="container mx-auto px-4 py-10">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-black text-slate-800 dark:text-white uppercase tracking-tight">
            {t.hotDeals}{" "}
            <span className="text-slate-400 font-light">{t.hotDealsSub}</span>
          </h2>
          <a
            href="#"
            className="text-sm font-semibold text-slate-500 hover:text-primary"
          >
            {t.viewAll}
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {MOCK_PRODUCTS.map((prod) => (
            <ProductCard key={`hot-${prod.id}`} product={prod} t={t} />
          ))}
          <ProductCard product={MOCK_PRODUCTS[0]} t={t} />
        </div>
      </section>
    </div>
  );
};

// Component thẻ sản phẩm nhỏ
const ProductCard = ({ product, t }: { product: any; t: any }) => (
  <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow group">
    <div className="relative aspect-square mb-4 bg-slate-50 dark:bg-slate-700 rounded-lg p-4 flex items-center justify-center overflow-hidden">
      <span className="absolute top-2 left-2 bg-orange-100 text-orange-600 text-xs font-bold px-2 py-1 rounded">
        -{product.discount}
      </span>
      <img
        src={`https://placehold.co/200x200/e2e8f0/475569?text=Tool+${product.id}`}
        alt={product.name}
        className="object-contain group-hover:scale-105 transition-transform"
      />
    </div>
    <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100 line-clamp-2 min-h-[40px] mb-2">
      {product.name}
    </h3>
    <div className="flex items-center gap-1 mb-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${star <= product.rating ? "fill-orange-400 text-orange-400" : "text-slate-300"}`}
        />
      ))}
      <span className="text-xs text-slate-500 ml-1">({product.sold})</span>
    </div>
    <div className="flex items-center justify-between mt-3">
      <div>
        <div className="text-lg font-bold text-orange-600">{product.price}</div>
        <div className="text-xs text-slate-400 line-through">
          {product.oldPrice}
        </div>
      </div>
      <button className="bg-orange-50 hover:bg-orange-500 text-orange-600 hover:text-white p-2 rounded-lg transition-colors flex items-center gap-1">
        <ShoppingCart className="w-4 h-4" />
        <span className="text-xs font-bold hidden sm:inline">{t.add}</span>
      </button>
    </div>
  </div>
);

export default Home;
