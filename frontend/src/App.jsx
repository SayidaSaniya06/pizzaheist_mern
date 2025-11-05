import React, { useState, useEffect } from 'react';
import API from './api';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryList from './components/CategoryList';
import ProductGrid from './components/ProductGrid';
import EmptyCart from './components/EmptyCart';
import Footer from './components/Footer';

export default function App() {
  //  State Management
  const [categories, setCategories] = useState([]);         // All product categories
  const [products, setProducts] = useState([]);             // Products based on category or search
  const [selectedCategory, setSelectedCategory] = useState(null); // Currently selected category
  const [searchTerm, setSearchTerm] = useState('');         // Search input

  // Fetch Categories and Products (on Mount)
  useEffect(() => {
    API.get('/category/list')
      .then((r) => setCategories(r.data))
      .catch(console.error);

    API.get('/products/list')
      .then((r) => setProducts(r.data))
      .catch(console.error);
  }, []);

  // Fetch Categories and set Default Selection
  useEffect(() => {
    API.get('/category/list')
      .then((r) => {
        setCategories(r.data);
        if (r.data.length > 0) setSelectedCategory(r.data[0]._id); // Default: select first category
      })
      .catch(console.error);
  }, []);

  // Fetch Products based on Category / Search
    useEffect(() => {
      const params = {};
      if (selectedCategory && selectedCategory !== 'categories' && selectedCategory !== 'products') {
        params.categoryId = selectedCategory;
      }
      if (searchTerm) params.search = searchTerm;

      API.get('/products/list', { params })
        .then((r) => setProducts(r.data))
        .catch(console.error);
    }, [selectedCategory, searchTerm]);

  //  Render UI
  return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <Hero />

        {/* Main Section  */}
        <main className="flex flex-1 container mx-auto px-4 py-6">

          {/* MOBILE VIEW */}
          <div className="md:hidden flex flex-col w-full">
            {/* Tabs for switching between Categories & Products */}
            <div className="flex justify-around mb-3 border-b border-gray-200">
              <button
                onClick={() => setSelectedCategory('categories')}
                className={`flex-1 py-2 text-center font-medium ${
                  selectedCategory === 'categories'
                    ? 'border-b-2 border-orange-500 text-orange-500'
                    : 'text-gray-600'
                }`}
              >
                Categories
              </button>

              <button
                onClick={() => setSelectedCategory('products')}
                className={`flex-1 py-2 text-center font-medium ${
                  selectedCategory === 'products'
                    ? 'border-b-2 border-orange-500 text-orange-500'
                    : 'text-gray-600'
                }`}
              >
                Products
              </button>
            </div>

            {/* Tab Content */}
            <div className="overflow-y-auto flex-1">
              {selectedCategory === 'categories' ? (
                // Category Buttons
                <div className="grid grid-cols-2 gap-3">
                  {categories.map((cat) => (
                    <button
                      key={cat._id}
                      onClick={() => {
                        setSelectedCategory(cat._id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-gray-100 hover:bg-orange-50 rounded-lg p-3 text-center shadow-sm"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              ) : (
                // Product Grid
                <div className="mt-3">
                  <ProductGrid products={products} />
                </div>
              )}
            </div>
          </div>

          {/*  DESKTOP VIEW  */}
          {/* Sidebar - Category List */}
          <aside className="hidden md:block w-64 p-3 border-r border-t">
            <CategoryList
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </aside>

          {/* Product Section */}
          <div className="hidden md:block flex-1 p-3 border-r border-t">
            <h2 className="text-2xl font-semibold mb-4">
              {categories.find((c) => c._id === selectedCategory)?.name || 'Products'}
            </h2>

            <div className="space-y-6 max-h-[calc(3*128px+3*24px)] overflow-y-auto">
              <ProductGrid products={products} />
            </div>
          </div>

          {/* Cart Section */}
          <div className="flex-1 border-t p-3 hidden md:block">
            <EmptyCart />
          </div>
        </main>

        {/*  Footer */}
        <Footer />
      </div>
  );
}
