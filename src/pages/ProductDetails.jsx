import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CreateContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm shadow-gray-200 transition-transform hover:-translate-y-1 duration-200 group">
      {/* Entire Card Clickable Except Add-to-Cart */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-72 object-cover rounded-xl"
        />

        <div className="mt-3 space-y-1">
          <h3 className="font-medium text-lg truncate">{product.title}</h3>
          <p className="text-sm text-gray-500">{product.color}</p>

          <div className="flex items-center gap-3">
            <span className="text-[#A67C00] font-semibold text-lg">
              ₹{product.price}
            </span>
            <span className="line-through text-gray-400 text-sm">
              ₹{product.oldprice}
            </span>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button (outside Link) */}
      <button
        onClick={() => addToCart(product)}
        className="mt-3 w-full bg-[#A67C00] hover:brightness-110 text-white py-2 rounded-full text-sm flex items-center justify-center gap-2"
      >
        <ShoppingCart size={16} />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
