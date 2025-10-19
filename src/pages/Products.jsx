import React, { useEffect, useState, useMemo } from "react";
import {
  fetchProducts,
  createCartCheckout,
} from "../features/products/shopifyService";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Star } from "lucide-react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState("Featured");
  const [priceRange, setPriceRange] = useState("all");
  const dispatch = useDispatch();

  useEffect(() => {
    const load = async () => setProducts(await fetchProducts());
    load();
  }, []);

  const handleBuyNow = async (variantId) => {
    const checkoutUrl = await createCartCheckout([
      { merchandiseId: variantId, quantity: 1 },
    ]);
    window.location.href = checkoutUrl;
  };

  // Filtered and Sorted Products
  const displayedProducts = useMemo(() => {
    let filtered = [...products];

    // Price Range Filter
    if (priceRange !== "all") {
      filtered = filtered.filter((p) => {
        const price = parseFloat(p.variants.edges[0].node.price.amount);
        if (priceRange === "under5") return price < 5;
        if (priceRange === "5-10") return price >= 5 && price <= 10;
        if (priceRange === "over10") return price > 10;
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      const priceA = parseFloat(a.variants.edges[0].node.price.amount);
      const priceB = parseFloat(b.variants.edges[0].node.price.amount);
      if (sortBy === "Price: Low to High") return priceA - priceB;
      if (sortBy === "Price: High to Low") return priceB - priceA;
      if (sortBy === "Name: A to Z") return a.title.localeCompare(b.title);
      return 0; // Featured: no sorting
    });

    return filtered;
  }, [products, priceRange, sortBy]);

  return (
    <div className="bg-gray-50">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-orange-500 to-green-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h2>
          <p className="text-xl text-gray-100">
            Discover our wide range of premium frozen foods
          </p>
        </div>
      </section>

      {/* Filters and Products */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="md:w-1/4">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h3 className="text-2xl font-bold mb-6 text-gray-800">
                  Filters
                </h3>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-gray-700">
                    Price Range
                  </h4>
                  <div className="space-y-2">
                    {[
                      { value: "all", label: "All Prices" },
                      { value: "under5", label: "Under $5" },
                      { value: "5-10", label: "$5 - $10" },
                      { value: "over10", label: "Over $10" },
                    ].map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="price"
                          checked={priceRange === option.value}
                          onChange={() => setPriceRange(option.value)}
                          className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                        />
                        <span className="ml-2 text-gray-600">
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Sort By */}
                <div>
                  <h4 className="font-semibold mb-3 text-gray-700">Sort By</h4>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-orange-500"
                  >
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Name: A to Z</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <main className="md:w-3/4">
              {displayedProducts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto mb-4"></div>
                  <p className="text-gray-600 text-lg">Loading products...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
                    >
                      <div className="h-56 overflow-hidden bg-gradient-to-br from-orange-500 to-orange-300">
                        {p.images.edges[0]?.node.src && (
                          <img
                            src={p.images.edges[0].node.src}
                            alt={p.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-xl mb-2 text-gray-800">
                          {p.title}
                        </h3>
                        <p className="text-gray-500 text-sm mb-4">
                          {p.description.slice(0, 60)}...
                        </p>
                        <div className="flex items-center mb-4">
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-5 h-5 fill-current" />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600 ml-2">
                            (48)
                          </span>
                        </div>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-3xl font-bold text-orange-500">
                            ${p.variants.edges[0].node.price.amount}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              dispatch(
                                addToCart({
                                  id: p.variants.edges[0].node.id,
                                  title: p.title,
                                  price: p.variants.edges[0].node.price.amount,
                                  quantity: 1,
                                   image: p.images.edges[0]?.node.src
                                })
                              );
                              toast.success(`${p.title} added to cart!`); // ✅ Notification
                            }}
                            className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition font-semibold"
                          >
                            Add to Cart
                          </button>
                          <button
                            onClick={() =>
                              handleBuyNow(p.variants.edges[0].node.id)
                            }
                            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
                          >
                            Buy Now
                          </button>
                        </div>
                        <a
                          href={`/product/${p.handle}`}
                          className="text-orange-500 text-sm mt-3 inline-block hover:text-orange-600 font-semibold"
                        >
                          View Details →
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
