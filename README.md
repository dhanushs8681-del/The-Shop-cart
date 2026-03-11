# 🛒 ShopCart — Add to Cart Application

A fully functional, beautifully designed **Add to Cart Application** built with **ReactJS**, **Tailwind CSS** and **JavaScript**. Browse products from Fake Store API, add to cart with a sleek modal interface, smart filtering and real-time cart management.

---

## 🌐 Live Demo

🔗 **[View Live App](https://the-shop-cart.netlify.app/)**

---

### 🏠 Home Page

- Premium dark themed UI with glassmorphism navbar
- Animated particle background in hero section
- Staggered fade-in product cards with glow effects
- Skeleton loading animation while fetching data

### 🛒 Cart Modal

- Slide-in panel from the right side
- Individual item display with remove button
- Real-time total price calculation
- Floating empty cart animation

---

## 🎮 How to Use

| Step | Action |
| :--- | :--- |
| 1️⃣ | Browse the **product catalog** on the home page |
| 2️⃣ | Use **filter pills** to view All / Men's / Women's / Jewelery / Electronics |
| 3️⃣ | Click **Add to Cart** on any product to add it |
| 4️⃣ | See the **cart badge bounce** with updated count |
| 5️⃣ | Click the same product again → **Alert**: "Item already added to the cart" |
| 6️⃣ | Click **Cart** button in navbar to open the cart modal |
| 7️⃣ | View all added products with **image, title, price** in the modal |
| 8️⃣ | Click 🗑️ **Remove** button to delete any item from cart |
| 9️⃣ | Use **navbar links** to smooth scroll to Home, Products, About, Contact |

---

## ✨ Features

- 🛍️ **Product Catalog** — 20 real products fetched from Fake Store API.
- 🖼️ **Rich Product Cards** — Image, title, price, category badge, and star rating.
- ➕ **Add to Cart** — One-click add with instant visual feedback.
- ⚠️ **Duplicate Alert** — Prevents adding the same item twice with instant alerts.
- 🛒 **Cart Modal** — Slide-in panel displaying all cart items with details.
- 🗑️ **Remove from Cart** — Delete any item from cart inside the modal.
- 💰 **Price Calculation** — Real-time subtotal and total with free shipping.
- 🔢 **Live Cart Badge** — Live item count with bounce and pulse animations.
- 🔍 **Category Filters** — Filter by All, Men's, Women's, Jewelery or Electronics.
- 💀 **Skeleton Loading** — Animated placeholder cards while API data loads.
- 🔔 **Toast Notifications** — Slide-in success/error notifications for every action.
- 📱 **Fully Responsive** — Optimized for Desktop, Tablet and Mobile.
- 🎯 **Props-Driven Architecture** — Clean data flow from parent to child components.
- 🌌 **Premium UI** — Glassmorphism navbar, gradient borders and shine sweep effects.

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) | UI Library — Components and State Management |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Logic, API fetch and cart operations |
| ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) | Utility-first styling and responsive design |
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | JSX structure and semantics |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Custom animations and glassmorphism effects |

---

## 📁 Project Structure

```text
fake-store-cart/
│
├── public/
│   └── index.html          # Main HTML with Google Fonts
│
├── src/
│   ├── App.js              # Main App logic & Component definitions
│   ├── index.js            # React entry point
│   └── index.css           # Tailwind directives & keyframes
│
├── tailwind.config.js      # Tailwind configuration
└── package.json            # Dependencies and scripts
```
### 🔄 Component Architecture & Props
This project uses a **Parent-to-Child** data flow architecture:

| Component | Props Received | Purpose |
| :--- | :--- | :--- |
| **Navbar** | `cartCount`, `onCartClick` | Navigation & cart trigger |
| **ProductList** | `products`, `onAddToCart` | Renders the product grid |
| **ProductCard** | `product`, `isInCart` | Individual card display |
| **CartModal** | `isOpen`, `cart`, `onRemove` | Cart management interface |
| **Toast** | `message`, `type`, `show` | User feedback alerts |

---

### 📝 Key JavaScript Functions

* **`addToCart()`**: Adds product to cart array; handles duplicate validation.
* **`removeFromCart()`**: Filters out item by ID and updates the total state.
* **`showToast()`**: Triggers the animated slide-in notification system.
* **`triggerBadgeBounce()`**: Manages the CSS animation state for the cart icon.
* **`calculateTotal()`**: Uses `.reduce()` to compute the real-time cart subtotal.
* **`renderStars()`**: Logic to convert numeric API ratings into visual star strings.

---

### 📱 Responsive Breakpoints

| Device | Screen Width | Layout | Status |
| :--- | :--- | :--- | :--- |
| 🖥️ **Desktop** | `> 1280px` | 4-column product grid | ✅ |
| 💻 **Laptop** | `> 1024px` | 3-column product grid | ✅ |
| 📱 **Tablet** | `> 640px` | 2-column product grid | ✅ |
| 📱 **Mobile** | `≤ 640px` | Single column layout | ✅ |

---

### ⚙️ Setup & Installation

1. Clone the repository:
   git clone [https://github.com/dhanushs8681-del/The-Shop-cart.git)](https://github.com/dhanushs8681-del/The-Shop-cart.git)

2. Install dependencies:
   npm install

3. Start the development server:
   npm start
---

### 🚀 Deployment

| Platform | Link🌐 |
| :--- | :--- |
|Live Site | Netlify💻 |
|Source  |  CodeGitHub |

---
### 📄 License
This project is **open-source and available** under the MIT License.
