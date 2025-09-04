import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CreateContext";

const ProductCard = ({ img, title, rating, color, price, oldprice, id, aosDelay }) => {
  const { addToCart } = useCart();
  const [showMessage, setShowMessage] = useState(false);

  const handleCartClick = (e) => {
    e.stopPropagation(); // Prevent bubbling to Link
    e.preventDefault();  // Stop default navigation
    addToCart({ img, title, rating, color, price, oldprice, id });
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 700);
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden transition-all duration-300 w-full max-w-[300px] group relative shadow-sm hover:shadow-md"
    >
      {/* Wrap image and text in Link */}
      <Link to={`/product/${id}`} className="block z-0 relative">
        <div className="relative">
          {/* Image */}
          <img
            src={img}
            alt={title}
            className="h-[200px] md:h-[220px] xl:h-[250px] w-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.02]"
          />

          {/* Heart Icon */}
          <div className="absolute top-2 right-2 z-10">
            <button
              className="bg-white/80 text-gray-700 hover:text-[#a67c00] rounded-full p-2 transition-colors duration-300"
              onClick={(e) => e.preventDefault()}
            >
              <FaHeart className="text-sm" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-3 space-y-1 font-serif">
          <h3 className="text-gray-900 dark:text-white text-sm md:text-[17px] font-medium leading-tight tracking-tight">
            {title}
          </h3>

          {color && (
            <p className="text-gray-400 dark:text-gray-400 text-xs md:text-sm capitalize">
              {color}
            </p>
          )}

          <div className="flex items-center gap-2">
            <span className="text-[#A67C00] font-semibold text-sm md:text-base">₹{price}</span>
            <span className="line-through text-gray-400 text-xs md:text-sm">₹{oldprice}</span>
          </div>
        </div>
      </Link>

      {/* Add to Cart (desktop only, positioned outside Link) */}
      <div className="hidden md:flex absolute inset-0 justify-center items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button
          onClick={handleCartClick}
          className="w-full py-2 text-sm font-medium tracking-wide bg-gradient-to-r from-[#C5B358] to-[#A67C00] text-white hover:brightness-110"
        >
          Add to Cart
        </button>
      </div>

      {/* Floating Message */}
      {showMessage && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#A67C00] text-white text-xs px-4 py-1 rounded-full z-20">
          Added to Cart
        </div>
      )}
    </div>
  );
};

export default ProductCard;
