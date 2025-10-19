import React, { useState } from 'react';
import { ShoppingCart, Check, Mail, Phone, Star } from 'lucide-react';

const Home = () => {
  const [email, setEmail] = useState('');

  const categories = [
    {
      title: 'Frozen Vegetables',
      description: 'Fresh frozen vegetables packed with nutrients',
      gradient: 'from-orange-500 to-orange-400'
    },
    {
      title: 'Frozen Fruits',
      description: 'Delicious frozen fruits for smoothies and desserts',
      gradient: 'from-green-600 to-green-500'
    },
    {
      title: 'Ready Meals',
      description: 'Quick and easy frozen meals for busy days',
      gradient: 'from-orange-500 to-green-600'
    }
  ];

  const featuredProducts = [
    { name: 'Mixed Vegetables', size: '1kg Pack', price: 4.99, gradient: 'from-orange-500 to-orange-300' },
    { name: 'Berry Mix', size: '500g Pack', price: 6.99, gradient: 'from-green-600 to-green-400' },
    { name: 'Chicken Nuggets', size: '750g Pack', price: 8.99, gradient: 'from-orange-500 to-green-600' },
    { name: 'Pizza Margherita', size: '400g Pack', price: 5.99, gradient: 'from-green-600 to-orange-500' }
  ];

  const features = [
    'Premium quality products from trusted suppliers',
    'Fast and reliable delivery to your doorstep',
    'Competitive prices and regular discounts'
  ];

  return (
    <div className="bg-gray-50">
      {/* Navigation */}
    

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-green-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <h2 className="text-5xl md:text-6xl font-bold mb-6">Fresh Frozen Foods Delivered to Your Door</h2>
              <p className="text-xl mb-8 text-gray-100">Quality frozen products that preserve freshness and flavor. Shop our wide selection today!</p>
              <a href="/products" className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition inline-block">
                Shop Now
              </a>
            </div>
            <div className="md:w-1/2">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 text-center">
                <svg className="w-64 h-64 mx-auto text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
                  <path d="M7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16" id="categories">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">Shop by Category</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2">
                <div className={`bg-gradient-to-br ${category.gradient} h-48 flex items-center justify-center`}>
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h4 className="text-2xl font-bold mb-2 text-gray-800">{category.title}</h4>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <a href="/products" className="text-orange-500 font-semibold hover:text-orange-600">Explore →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-4xl font-bold text-center mb-12 text-gray-800">Featured Products</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div key={index} className="bg-gray-50 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
                <div className={`bg-gradient-to-br ${product.gradient} h-48`}></div>
                <div className="p-4">
                  <h4 className="font-bold text-lg mb-2">{product.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">{product.size}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-500">${product.price.toFixed(2)}</span>
                    <a href="/products" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                      View
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h3 className="text-4xl font-bold mb-6 text-gray-800">Why Choose Frozo?</h3>
              <p className="text-gray-600 mb-4 text-lg">We provide the highest quality frozen foods, carefully selected and preserved to maintain maximum freshness and nutritional value.</p>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-6 h-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/2">
              <div className="bg-gradient-to-br from-orange-500 to-green-600 rounded-3xl p-12 text-white text-center">
                <h4 className="text-5xl font-bold mb-4">1000+</h4>
                <p className="text-xl mb-6">Happy Customers</p>
                <div className="flex justify-center space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-8 h-8 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-4xl font-bold mb-6 text-gray-800">Get in Touch</h3>
          <p className="text-gray-600 mb-8 text-lg">Have questions? We're here to help!</p>
          <div className="flex flex-col md:flex-row justify-center gap-8">
            <div className="bg-gray-50 p-6 rounded-xl">
              <Mail className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h4 className="font-bold text-lg mb-2">Email</h4>
              <p className="text-gray-600">support@frozo.com</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl">
              <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h4 className="font-bold text-lg mb-2">Phone</h4>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
   
    </div>
  );
};

export default React.memo(Home);