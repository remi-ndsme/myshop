"use client";

import { useState } from "react";

export default function Items() {
  const [showAll, setShowAll] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("Black");

  const items = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    title: "Makanan & Minuman",
    price: 12000,
    priceFormatted: "12k",
    img: "https://i.pinimg.com/1200x/ef/a7/27/efa727a3e6cd732e81084406ea7e7e71.jpg",
    description: "Produk berkualitas premium dengan rasa yang lezat dan segar. Cocok untuk dinikmati bersama keluarga dan teman-teman.",
    rating: 4.8,
    reviews: 245,
  }));

  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const colors = ["Black", "White", "Gray", "Navy"];

  const displayedItems = showAll ? items : items.slice(0, 4);
  const hasMore = items.length > 4;

  const handleDetailsClick = (item) => {
    setSelectedItem(item);
    setQuantity(1);
    setSelectedSize("M");
    setSelectedColor("Black");
  };

  const handleAddToCart = () => {
    if (selectedItem) {
      alert(`Added ${quantity}x ${selectedItem.title} to cart!\nSize: ${selectedSize}, Color: ${selectedColor}`);
      setSelectedItem(null);
    }
  };

  return (
    <>
      <div className="mt-4 grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {displayedItems.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200"
          >
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.img}
                alt={`${item.title} - ${item.priceFormatted}`}
                loading="lazy"
                className="w-full h-56 sm:h-64 md:h-48 lg:h-56 object-cover"
              />
              <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                {item.priceFormatted}
              </span>
            </div>

            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-sm font-medium text-gray-800">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500">
                Enak dan segar, siap dinikmati.
              </p>

              <div className="mt-3 flex flex-col md:flex-row items-center justify-between gap-2">
                <button
                  type="button"
                  className="bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                >
                  BUY
                </button>
                <button
                  type="button"
                  onClick={() => handleDetailsClick(item)}
                  className="text-indigo-600 text-sm font-medium hover:underline"
                >
                  Details
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {hasMore && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            type="button"
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200"
          >
            {showAll ? "Sembunyikan" : "Selengkapnya"}
          </button>
        </div>
      )}

      {/* Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center overflow-y-auto">
          <div className="relative bg-white lg:rounded-2xl shadow-2xl max-w-4xl p-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-2 lg:p-4 max-h-[90vh] overflow-y-auto">
              {/* Left: Product Image */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-2 right-2 rounded-full py-1 px-2 text-gray-700 hover:text-red-800 transition-colors"
                >
                  <i className="fas fa-times text-lg sm:text-xl text-center" aria-hidden="true"></i>
                </button>
                <div className=" bg-gray-100 rounded-xl sm:rounded-2xl overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedItem.img}
                    alt={selectedItem.title}
                    className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                  />
                </div>

                {/* Thumbnail Indicators - Hidden on mobile */}
                <div className="hidden sm:flex gap-2 sm:gap-3">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-indigo-100 rounded-lg cursor-pointer hover:bg-indigo-200 transition-colors"></div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"></div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors"></div>
                </div>
              </div>

              {/* Right: Product Details */}
              <div className="flex flex-col gap-4">
                {/* Title & Rating */}
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                    {selectedItem.title}
                  </h2>
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="flex text-yellow-400 text-sm sm:text-base">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`fas fa-star ${i < Math.floor(selectedItem.rating)
                            ? "text-yellow-400"
                            : "text-gray-300"
                            }`}
                          aria-hidden="true"
                        ></i>
                      ))}
                    </div>
                    <span className="text-xs sm:text-sm text-gray-600">
                      {selectedItem.rating} ({selectedItem.reviews} reviews)
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div>
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-indigo-600">
                    Rp {selectedItem.price.toLocaleString("id-ID")}
                  </p>
                </div>

                {/* Description */}
                <div>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                {/* Size Selection */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">
                    <i className="fas fa-ruler mr-2 text-indigo-600" aria-hidden="true"></i>
                    Pilih Ukuran
                  </label>
                  <div className="flex gap-2 flex-wrap">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-8 h-8 sm:w-10 sm:h-10 text-xs sm:text-sm rounded-lg font-semibold transition-all ${selectedSize === size
                          ? "bg-indigo-600 text-white ring-2 ring-indigo-400"
                          : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                          }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Selection */}
                <div>
                  <label className="block text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">
                    <i className="fas fa-palette mr-2 text-indigo-600" aria-hidden="true"></i>
                    Pilih Warna
                  </label>
                  <div className="flex gap-2 sm:gap-3 flex-wrap">
                    {colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg font-semibold transition-all ${selectedColor === color
                          ? "bg-indigo-600 text-white ring-2 ring-indigo-400"
                          : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                          }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex gap-2 sm:gap-4 ">
                  <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors text-sm sm:text-base"
                    >
                      <i className="fas fa-minus" aria-hidden="true"></i>
                    </button>
                    <span className="px-3 sm:px-6 py-2 font-semibold text-gray-900 text-sm sm:text-base">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 transition-colors text-sm sm:text-base"
                    >
                      <i className="fas fa-plus" aria-hidden="true"></i>
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-indigo-600 text-white py-2 sm:py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 text-xs sm:text-sm"
                  >
                    <i className="fas fa-shopping-cart" aria-hidden="true"></i>
                    <span className="hidden sm:inline">Masukkan</span> Keranjang
                  </button>
                </div>

                {/* Wishlist & Share */}
                <div className="flex gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-gray-200 ">
                  <button className="flex-1 border-2 border-gray-300 text-gray-900 py-2 sm:py-2.5 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors text-xs sm:text-sm flex items-center justify-center gap-2">
                    <i className="fas fa-heart" aria-hidden="true"></i>
                    <span className="hidden sm:inline">Wishlist</span>
                  </button>
                  <button className="flex-1 border-2 border-gray-300 text-gray-900 py-2 sm:py-2.5 rounded-lg font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-colors text-xs sm:text-sm flex items-center justify-center gap-2">
                    <i className="fas fa-share" aria-hidden="true"></i>
                    <span className="hidden sm:inline">Bagikan</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
