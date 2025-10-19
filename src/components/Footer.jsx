import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-orange-500 mb-4">Frozo</h3>
              <p className="text-gray-400">Your trusted source for premium frozen foods.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="/" className="text-gray-400 hover:text-orange-500 transition">Home</a></li>
                <li><a href="/products" className="text-gray-400 hover:text-orange-500 transition">Products</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-500 transition">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-orange-500 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Categories</h4>
              <ul className="space-y-2">
                <li><a href="/products" className="text-gray-400 hover:text-orange-500 transition">Vegetables</a></li>
                <li><a href="/products" className="text-gray-400 hover:text-orange-500 transition">Fruits</a></li>
                <li><a href="/products" className="text-gray-400 hover:text-orange-500 transition">Ready Meals</a></li>
                <li><a href="/products" className="text-gray-400 hover:text-orange-500 transition">Snacks</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">Subscribe for updates and offers</p>
              <input
                type="email"
              
                placeholder="Your email"
                className="w-full px-4 py-2 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Frozo. All rights reserved.</p>
          </div>
        </div>
      </footer>
  );
};

export default React.memo(Footer);
