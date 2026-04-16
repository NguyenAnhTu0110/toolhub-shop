//Thẻ sản phẩm (Ảnh, Tên, Giá, Đánh giá, Nút Mua).
import React from "react";
import { ShoppingCart, Star } from "lucide-react";
// Nếu có file types/product.ts rồi thì bạn import vào, tạm thời mình sẽ định nghĩa ngay đây:

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  power: string; // VD: 710W
}

const ProductCard: React.FC<ProductCardProps> = ({
  name,
  price,
  image,
  power,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-slate-100 group">
      {/* Ảnh sản phẩm có hiệu ứng zoom nhẹ khi hover */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 p-4 flex items-center justify-center">
        <img
          src={image}
          alt={name}
          className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        {/* Badge Giảm giá (giả lập) */}
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          -15%
        </span>
      </div>

      <div className="p-4">
        {/* Thông số kỹ thuật nhỏ */}
        <p className="text-xs text-slate-500 font-medium mb-1">
          Công suất: {power}
        </p>

        {/* Tên sản phẩm giới hạn 2 dòng (line-clamp) */}
        <h3 className="text-sm md:text-base font-semibold text-slate-800 line-clamp-2 min-h-[3rem]">
          {name}
        </h3>

        {/* Đánh giá sao */}
        <div className="flex items-center gap-1 mt-2 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400"
            />
          ))}
          <span className="text-xs text-slate-500 ml-1">(24)</span>
        </div>

        {/* Giá và nút Mua */}
        <div className="flex items-end justify-between mt-2">
          <div>
            <p className="text-xs text-slate-400 line-through mb-0.5">
              {(price * 1.15).toLocaleString("vi-VN")}đ
            </p>
            <p className="text-lg font-bold text-primary">
              {price.toLocaleString("vi-VN")}đ
            </p>
          </div>

          <button className="bg-slate-100 hover:bg-primary hover:text-white text-slate-800 p-2 md:p-2.5 rounded-lg transition-colors">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
