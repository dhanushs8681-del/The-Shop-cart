import React, { useState, useEffect } from "react";

/**
 * ============================================================
 * SHOPCART - ADD TO CART APPLICATION
 * ============================================================
 * 
 * Architecture: Component-based with Props-driven data flow
 * 
 * All state is managed in the parent App component and passed
 * down to child components via props. No global state library used.
 * 
 * COMPONENT HIERARCHY & PROPS FLOW:
 * 
 * App (Parent Component - manages all state)
 * │
 * ├── Toast Component
 * │   Props: toast {show, message, type}, onClose()
 * │
 * ├── Navbar Component
 * │   Props: cartCount, onCartClick(), badgeBounce
 * │
 * ├── SkeletonGrid Component (no props - loading placeholder)
 * │
 * ├── ProductList Component
 * │   Props: products[], onAddToCart(), cart[]
 * │   │
 * │   └── ProductCard Component (child of ProductList)
 * │       Props: product{}, onAddToCart(), isInCart
 * │
 * └── CartModal Component
 *     Props: isOpen, onClose(), cart[], onRemoveFromCart()
 *     │
 *     └── CartItem Component (child of CartModal)
 *         Props: item{}, onRemove()
 * 
 * STATE MANAGED IN APP:
 * - products[]     → fetched from Fake Store API
 * - cart[]         → items added to cart
 * - isModalOpen    → cart modal visibility
 * - loading        → API fetch loading state
 * - error          → API fetch error state
 * - toast{}        → notification state
 * - badgeBounce    → cart badge animation trigger
 * - selectedCategory → product filter state
 * 
 * ============================================================
 */

/**
 * Toast Component - Shows success/error notifications
 * @param {Object} props.toast - Toast state {show, message, type}
 * @param {Function} props.onClose - Handler to close toast
 */
function Toast(props) {
  if (!props.toast.show) return null;

  return (
    <div className="fixed top-6 right-6 z-[100] toast-slide-in">
      <div
        className={
          "flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-medium text-sm border " +
          (props.toast.type === "error"
            ? "bg-red-600 border-red-500/30 shadow-red-500/20"
            : "bg-emerald-600 border-emerald-500/30 shadow-emerald-500/20")
        }
      >
        <span className="text-xl flex-shrink-0">
          {props.toast.type === "error" ? "⚠️" : "🎉"}
        </span>
        <p className="max-w-xs">{props.toast.message}</p>
        <button
          onClick={props.onClose}
          className="ml-3 flex-shrink-0 hover:bg-white/20 rounded-full p-1 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/**
 * SkeletonGrid Component - Loading placeholder while API fetches
 * No props needed - standalone component
 */
function SkeletonGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map(function (i) {
        return (
          <div key={i} className="bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-700/50">
            <div className="h-64 skeleton"></div>
            <div className="p-5 space-y-3">
              <div className="w-24 h-5 skeleton rounded-full"></div>
              <div className="w-full h-4 skeleton"></div>
              <div className="w-3/4 h-4 skeleton"></div>
              <div className="w-32 h-4 skeleton"></div>
              <div className="flex justify-between items-center pt-3">
                <div className="w-24 h-8 skeleton rounded-lg"></div>
                <div className="w-32 h-11 skeleton rounded-xl"></div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Navbar Component - Sticky nav with logo, links, and cart button
 * @param {Number} props.cartCount - Number of items in cart
 * @param {Function} props.onCartClick - Handler to open cart modal
 * @param {Boolean} props.badgeBounce - Triggers bounce animation on badge
 */
function Navbar(props) {
  var scrollTo = function (id) {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="glass-dark sticky top-0 z-40" id="home">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-18 py-3">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold">
              <span className="text-white">Shop</span>
              <span className="text-blue-400">Cart</span>
            </h1>
          </div>

          {/* Nav Links - Desktop only */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={function () { scrollTo("home"); }} className="nav-link text-slate-300 hover:text-white text-sm font-medium">Home</button>
            <button onClick={function () { scrollTo("products"); }} className="nav-link text-slate-300 hover:text-white text-sm font-medium">Products</button>
            <button onClick={function () { scrollTo("about"); }} className="nav-link text-slate-300 hover:text-white text-sm font-medium">About</button>
            <button onClick={function () { scrollTo("contact"); }} className="nav-link text-slate-300 hover:text-white text-sm font-medium">Contact</button>
          </div>

          {/* Cart Button */}
          <button
            onClick={props.onCartClick}
            className="relative flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 md:px-6 md:py-2.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 active:scale-95 font-semibold text-sm btn-shine"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            <span
              className={
                "ml-1 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center " +
                (props.cartCount > 0 ? "bg-red-500 text-white pulse-ring " : "bg-white/20 text-white ") +
                (props.badgeBounce ? "badge-bounce" : "")
              }
            >
              {props.cartCount}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}

/**
 * ProductCard Component - Displays individual product
 * @param {Object} props.product - Product data from API
 * @param {Function} props.onAddToCart - Handler to add product to cart
 * @param {Boolean} props.isInCart - Whether product is already in cart
 */
function ProductCard(props) {
  var product = props.product;

  var handleAddToCart = function () {
    props.onAddToCart(product);
  };

  var renderStars = function (rate) {
    var rounded = Math.round(rate);
    return [1, 2, 3, 4, 5].map(function (i) {
      if (i <= rounded) return "★";
      return "☆";
    }).join("");
  };

  return (
    <div className="gradient-border card-glow shine-sweep neon-border rounded-2xl overflow-hidden flex flex-col group h-full">

      {/* Image Section - Fixed Height */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 h-64 flex-shrink-0">
        <span className="absolute top-3 left-3 z-10 bg-slate-900/80 backdrop-blur-sm text-slate-300 text-xs font-semibold px-3 py-1.5 rounded-full capitalize border border-slate-700/50">
          {product.category}
        </span>
        <div className="h-full flex items-center justify-center p-8 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain img-zoom drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Details Section - Flex grow to fill remaining space */}
      <div className="p-5 flex flex-col flex-grow bg-slate-800/80">

        {/* Title - Fixed 2 lines height */}
        <h3
          className="text-sm font-bold text-slate-200 mb-2 line-clamp-2 leading-relaxed group-hover:text-blue-300 transition-colors duration-300 h-10 overflow-hidden"
          title={product.title}
        >
          {product.title}
        </h3>

        {/* Rating - Fixed height */}
        <div className="flex items-center gap-2 mb-4 h-5 flex-shrink-0">
          <span className="text-amber-400 text-sm star-glow tracking-wider">
            {renderStars(product.rating.rate)}
          </span>
          <span className="text-xs text-slate-400 font-medium">{product.rating.rate}</span>
          <span className="text-slate-600">•</span>
          <span className="text-xs text-slate-500">{product.rating.count} reviews</span>
        </div>

        {/* Price + Button - Pushed to bottom */}
        <div className="mt-auto flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex flex-col min-w-0">
            <span className="text-xs text-slate-500 font-medium">Price</span>
            <span className={
              "font-extrabold text-white whitespace-nowrap " +
              (product.price >= 100 ? "text-lg" : "text-2xl")
            }>
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className={
              "relative px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 active:scale-90 flex-shrink-0 " +
              (props.isInCart
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25"
                : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/25 btn-shine")
            }
          >
            {props.isInCart ? (
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Added
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add to Cart
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * ProductList Component - Responsive grid of ProductCards
 * @param {Array} props.products - Array of product objects
 * @param {Function} props.onAddToCart - Add to cart handler passed to each card
 * @param {Array} props.cart - Current cart to check if product already added
 */
function ProductList(props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {props.products.map(function (product, index) {
        return (
          <div key={product.id} className="fade-in-up" style={{ animationDelay: index * 0.08 + "s" }}>
            <ProductCard
              product={product}
              onAddToCart={props.onAddToCart}
              isInCart={props.cart.some(function (item) { return item.id === product.id; })}
            />
          </div>
        );
      })}
    </div>
  );
}

/**
 * CartItem Component - Single item inside cart modal
 * @param {Object} props.item - Product object in cart
 * @param {Function} props.onRemove - Handler to remove this item
 */
function CartItem(props) {
  var item = props.item;

  return (
    <div className="flex items-center gap-4 bg-slate-800/80 rounded-2xl p-3 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 group">
      <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0 bg-slate-700/50 rounded-xl p-2 overflow-hidden">
        <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-slate-200 truncate">{item.title}</h4>
        <p className="text-xs text-slate-500 capitalize mt-0.5 font-medium">{item.category}</p>
        <p className="text-base font-extrabold text-blue-400 mt-1">${item.price.toFixed(2)}</p>
      </div>
      <button
        onClick={function () { props.onRemove(item.id); }}
        className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white transition-all duration-300 active:scale-75 shake border border-red-500/20 hover:border-red-500"
        title="Remove from cart"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}

/**
 * CartModal Component - Slide-in panel showing all cart items
 * @param {Boolean} props.isOpen - Modal visibility
 * @param {Function} props.onClose - Close modal handler
 * @param {Array} props.cart - Cart items array
 * @param {Function} props.onRemoveFromCart - Remove item handler passed to CartItem
 */
function CartModal(props) {
  if (!props.isOpen) return null;

  var total = props.cart.reduce(function (sum, item) { return sum + item.price; }, 0).toFixed(2);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end overlay-fade-in"
      onClick={function (e) { if (e.target === e.currentTarget) props.onClose(); }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md"></div>

      <div className="relative w-full max-w-md h-full bg-slate-900 shadow-2xl flex flex-col modal-slide-in border-l border-slate-700/50">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
              <span className="text-white text-xl">🛒</span>
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">Shopping Cart</h2>
              <p className="text-xs text-slate-400">{props.cart.length} {props.cart.length === 1 ? "item" : "items"} added</p>
            </div>
          </div>
          <button
            onClick={props.onClose}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-all duration-300 hover:rotate-90 border border-slate-700/50"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 cart-scroll">
          {props.cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full">
              <div className="float"><span className="text-8xl block mb-6">🛒</span></div>
              <h3 className="text-xl font-bold text-white mb-2">Cart is Empty</h3>
              <p className="text-slate-400 text-sm text-center mb-8 max-w-xs">Start adding some amazing products to your cart!</p>
              <button onClick={props.onClose} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-600/25 transition-all btn-shine text-sm">
                ← Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {props.cart.map(function (item, index) {
                return (
                  <div key={item.id} className="fade-in-up" style={{ animationDelay: index * 0.06 + "s" }}>
                    <CartItem item={item} onRemove={props.onRemoveFromCart} />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer with Total */}
        {props.cart.length > 0 && (
          <div className="border-t border-slate-800 p-6 bg-slate-900/95">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Subtotal</span>
              <span className="text-sm font-medium text-slate-300">${total}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">Shipping</span>
              <span className="text-sm font-bold text-emerald-400">Free ✨</span>
            </div>
            <div className="h-px bg-slate-700 my-4"></div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-base font-bold text-white">Total</span>
              <span className="text-2xl font-extrabold text-blue-400">${total}</span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold transition-all duration-300 hover:shadow-lg hover:shadow-blue-600/25 active:scale-[0.98] btn-shine text-base">
              Checkout Now →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * App Component - Main Parent Component
 * Manages all state: products, cart, modal, loading, error, toast
 * Passes data down to child components via props
 */
export default function App() {
  var productsState = useState([]);
  var products = productsState[0];
  var setProducts = productsState[1];

  var cartState = useState([]);
  var cart = cartState[0];
  var setCart = cartState[1];

  var modalState = useState(false);
  var isModalOpen = modalState[0];
  var setIsModalOpen = modalState[1];

  var loadingState = useState(true);
  var loading = loadingState[0];
  var setLoading = loadingState[1];

  var errorState = useState(null);
  var error = errorState[0];
  var setError = errorState[1];

  var toastState = useState({ show: false, message: "", type: "" });
  var toast = toastState[0];
  var setToast = toastState[1];

  var bounceState = useState(false);
  var badgeBounce = bounceState[0];
  var setBadgeBounce = bounceState[1];
    /* Selected category filter */
  var categoryState = useState("all");
  var selectedCategory = categoryState[0];
  var setSelectedCategory = categoryState[1];

    /**
   * Get unique categories from products array
   * Adds "all" as the first option
   */
  var categories = ["all"].concat(
    products.reduce(function (acc, product) {
      if (acc.indexOf(product.category) === -1) {
        acc.push(product.category);
      }
      return acc;
    }, [])
  );

  /**
   * Filter products based on selected category
   * If "all" is selected, show all products
   */
  var filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(function (product) {
        return product.category === selectedCategory;
      });

  /* Fetch products from Fake Store API on mount */
  useEffect(function () {
    fetch("https://fakestoreapi.com/products")
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then(function (data) { setProducts(data); setLoading(false); })
      .catch(function (err) { setError(err.message); setLoading(false); });
  // eslint-disable-next-line
  }, []);

  /* Show toast notification */
  var showToast = function (message, type) {
    setToast({ show: true, message: message, type: type });
    setTimeout(function () { setToast({ show: false, message: "", type: "" }); }, 3000);
  };

  /* Trigger badge bounce */
  var triggerBadgeBounce = function () {
    setBadgeBounce(true);
    setTimeout(function () { setBadgeBounce(false); }, 600);
  };

  /**
   * Add product to cart
   * Shows browser alert() if item already exists (as per requirement)
   */
  var addToCart = function (product) {
    var exists = cart.find(function (item) { return item.id === product.id; });
    if (exists) {
      alert("Item already added to the cart");
      showToast("Item already added to the cart", "error");
      return;
    }
    setCart(function (prev) { return prev.concat([product]); });
    showToast(product.title.substring(0, 25) + "... added to cart!", "success");
    triggerBadgeBounce();
  };

  /* Remove product from cart */
  var removeFromCart = function (productId) {
    setCart(function (prev) { return prev.filter(function (item) { return item.id !== productId; }); });
    triggerBadgeBounce();
  };

  return (
    <div className="min-h-screen bg-slate-950 font-poppins">

      {/* Toast - receives toast state and close handler as props */}
      <Toast toast={toast} onClose={function () { setToast({ show: false, message: "", type: "" }); }} />

      {/* Navbar - receives cartCount, click handler, bounce state as props */}
      <Navbar cartCount={cart.length} onCartClick={function () { setIsModalOpen(true); }} badgeBounce={badgeBounce} />

      {/* Hero Section */}
      <div className="relative overflow-hidden border-b border-slate-800/50" id="hero">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 relative z-10">
          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
              <span className="text-blue-400 text-sm font-medium">✨ Premium Quality Products</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
              <span className="text-white">Discover Our</span><br />
              <span className="gradient-text-warm">Premium Collection</span>
            </h2>
            <p className="text-slate-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Explore 20+ handpicked products from top brands. Quality meets affordability.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="inline-flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full text-sm font-medium text-slate-300 border border-slate-700/50">🚚 Free Shipping</span>
              <span className="inline-flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full text-sm font-medium text-slate-300 border border-slate-700/50">⭐ Top Rated</span>
              <span className="inline-flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full text-sm font-medium text-slate-300 border border-slate-700/50">🔒 Secure Pay</span>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="products">
                {/* Section Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white">Product Categories</h3>
              <p className="text-slate-500 text-sm mt-1">
                {filteredProducts.length > 0
                  ? filteredProducts.length + " of " + products.length + " products"
                  : "Loading..."}
              </p>
            </div>
          </div>

          {/* Category Filter Buttons */}
          {!loading && !error && products.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {categories.map(function (category) {
                var isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={function () { setSelectedCategory(category); }}
                    className={
                      "px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 capitalize border " +
                      (isActive
                        ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/25"
                        : "bg-slate-800/50 text-slate-400 border-slate-700/50 hover:text-white hover:border-blue-500/50")
                    }
                  >
                    {category === "all" ? (
                      <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        All Products
                      </span>
                    ) : (
                      category
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading && <SkeletonGrid />}

        {error && (
          <div className="flex flex-col items-center justify-center py-20 fade-in-up">
            <div className="bg-slate-800/80 rounded-2xl p-10 shadow-lg text-center border border-slate-700/50">
              <span className="text-6xl block mb-4">😕</span>
              <h3 className="text-xl font-bold text-white mb-2">Something went wrong</h3>
              <p className="text-slate-400 mb-6">{error}</p>
              <button onClick={function () { window.location.reload(); }} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold btn-shine">Try Again</button>
            </div>
          </div>
        )}

        {/* ProductList - receives products, addToCart handler, and cart as props */}
        {!loading && !error && (
                              <ProductList key={selectedCategory} products={filteredProducts} onAddToCart={addToCart} cart={cart} />
        )}
      </main>

      {/* About Section */}
      <section className="border-t border-slate-800/50 bg-slate-900/30" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
              Why Choose <span className="text-blue-400">ShopCart</span>?
            </h3>
            <p className="text-slate-400 max-w-xl mx-auto text-sm">We bring you the best online shopping experience</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 text-center hover:border-blue-500/30 transition-all duration-300">
              <span className="text-4xl block mb-4">🚀</span>
              <h4 className="text-white font-bold text-lg mb-2">Fast Delivery</h4>
              <p className="text-slate-400 text-sm">Free shipping on all orders. Get your products delivered within 2-3 business days.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 text-center hover:border-blue-500/30 transition-all duration-300">
              <span className="text-4xl block mb-4">🛡️</span>
              <h4 className="text-white font-bold text-lg mb-2">Secure Payment</h4>
              <p className="text-slate-400 text-sm">100% secure checkout. Your payment information is encrypted and safe.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 text-center hover:border-blue-500/30 transition-all duration-300">
              <span className="text-4xl block mb-4">💎</span>
              <h4 className="text-white font-bold text-lg mb-2">Premium Quality</h4>
              <p className="text-slate-400 text-sm">All products are verified for quality. 30-day money back guarantee included.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 bg-slate-900/50" id="contact">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

            {/* Brand Column */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </div>
                <span className="text-xl font-extrabold text-white">Shop<span className="text-blue-400">Cart</span></span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your one-stop shop for premium products.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Quality guaranteed with free shipping on all orders.
              </p>
            </div>

            {/* Social Links Column */}
            <div>
              <h4 className="text-white font-bold mb-4">Stay Connected</h4>
              <p className="text-slate-400 text-sm mb-4">Follow us for latest updates and deals.</p>
              <div className="flex gap-3">
                {/* Twitter */}
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 cursor-pointer transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                </div>
                {/* Instagram */}
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-pink-400 hover:border-pink-500/50 cursor-pointer transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </div>
                {/* LinkedIn */}
                <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-500/50 cursor-pointer transition-all">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">© 2024 ShopCart. Built with React & Tailwind CSS.</p>
            <div className="flex gap-6">
              <span className="text-slate-500 text-sm hover:text-slate-300 cursor-pointer transition-colors">Privacy</span>
              <span className="text-slate-500 text-sm hover:text-slate-300 cursor-pointer transition-colors">Terms</span>
              <span className="text-slate-500 text-sm hover:text-slate-300 cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </div>
      </footer>

      {/* CartModal - receives isOpen, close handler, cart, and remove handler as props */}
      <CartModal isOpen={isModalOpen} onClose={function () { setIsModalOpen(false); }} cart={cart} onRemoveFromCart={removeFromCart} />
    </div>
  );
}