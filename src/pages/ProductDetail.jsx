import React, { useEffect, useState} from "react";
import { GraphQLClient, gql } from "graphql-request";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { createCartCheckout } from "../features/products/shopifyService";
import {
  ShoppingCart,
  Heart,
  Check,
  Truck,
  Award,
  Star,
  ChevronRight,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify"; 

const client = new GraphQLClient(
  `https://${
    import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
  }/api/2024-07/graphql.json`,
  {
    headers: {
      "X-Shopify-Storefront-Access-Token": import.meta.env
        .VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    },
  }
);

const ProductDetail = () => {
  const { handle } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      if (!handle) return console.error(" No handle found in URL");

      try {
        const query = gql`
          query getProduct($handle: String!) {
            product(handle: $handle) {
              id
              title
              description
              images(first: 3) {
                edges {
                  node {
                    src
                  }
                }
              }
              variants(first: 1) {
                edges {
                  node {
                    id
                    price {
                      amount
                    }
                  }
                }
              }
            }
          }
        `;
        const data = await client.request(query, { handle });
        setProduct(data.product);
      } catch (error) {
        console.error("GraphQL Fetch Error:", error);
      }
    };
    fetchProduct();
  }, [handle]);

 const price = product?.variants?.edges[0]?.node.price.amount;

  const handleBuyNow = async () => {
    try {
      const variantId = product.variants.edges[0].node.id;
      const checkoutUrl = await createCartCheckout([
        { merchandiseId: variantId, quantity },
      ]);
      window.location.href = checkoutUrl;
    } catch (err) {
      console.error("Checkout Error:", err);
    }
  };

  const incrementQuantity = () => setQuantity(quantity + 1);
  const decrementQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  const images = product.images.edges.map((edge) => edge.node.src);

  return (

    <div className="bg-gray-50">
      {/* Navigation */}

      <div className="bg-white py-4 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm text-gray-600">
            <a href="/" className="hover:text-orange-500">
              Home
            </a>
            <ChevronRight className="w-4 h-4 mx-2" />
            <a href="/products" className="hover:text-orange-500">
              Products
            </a>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-gray-800 font-semibold">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Your Product Design Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Product Images */}
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-orange-500 to-orange-300 rounded-2xl h-96 lg:h-[600px] mb-4 overflow-hidden">
                {images[selectedImage] && (
                  <img
                    src={images[selectedImage]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-lg h-24 cursor-pointer overflow-hidden ${
                      selectedImage === index
                        ? "border-2 border-orange-500"
                        : "hover:border-2 hover:border-orange-500"
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:w-1/2">
              <div className="bg-green-600/10 text-green-600 px-3 py-1 rounded-full inline-block text-sm font-semibold mb-4">
                In Stock
              </div>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                {product.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-current" />
                  ))}
                </div>
                <span className="text-gray-700 ml-3 font-semibold">5.0</span>
                <span className="text-gray-500 ml-2">(48 reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl font-bold text-orange-500">
                    ${price}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  Description
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-800 mb-3">
                  Quantity
                </h4>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button
                      onClick={decrementQuantity}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 text-xl font-bold"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      readOnly
                      className="w-20 text-center py-3 border-x-2 border-gray-300 font-semibold text-lg"
                    />
                    <button
                      onClick={incrementQuantity}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => {
                    dispatch(
                      addToCart({
                        id: product.variants.edges[0].node.id,
                        title: product.title,
                        price,
                        quantity,
                         image: product.images.edges[0]?.node.src
                      })
                    );
                    toast.success(`${product.title} added to cart!`); 
                  }}
                  className="flex-1 bg-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition flex items-center justify-center"
                >
                  <ShoppingCart className="w-6 h-6 mr-2" />
                  Add to Cart
                </button>
                <button className="bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition">
                  <Heart className="w-6 h-6" />
                </button>
              </div>

              {/* Buy Now Button */}
              <button
                onClick={handleBuyNow}
                className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition mb-8"
              >
                Buy Now
              </button>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-green-600/10 rounded-xl">
                  <Check className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">
                    Fresh Frozen
                  </p>
                </div>
                <div className="text-center p-4 bg-orange-500/10 rounded-xl">
                  <Truck className="w-8 h-8 text-orange-500 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">
                    Fast Delivery
                  </p>
                </div>
                <div className="text-center p-4 bg-green-600/10 rounded-xl">
                  <Award className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-800">
                    Quality Assured
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
