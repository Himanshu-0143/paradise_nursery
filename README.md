# Paradise Nursery Shopping Application

A React-based e-commerce application for browsing and purchasing houseplants.

## 🌿 Project Overview

Paradise Nursery is a front-end shopping application that allows users to browse a variety of houseplants, add them to a shopping cart, and manage their purchases. The application features three main pages: Landing Page, Product Listing Page, and Shopping Cart Page.

## ✨ Features

### Landing Page
- Beautiful background image with nature theme
- Company information and description
- "Get Started" button to navigate to products

### Product Listing Page
- 12 houseplants organized into 4 categories:
  - **Aromatic Plants**: Lavender, Rosemary, Jasmine
  - **Succulents**: Aloe Vera, Jade Plant, Echeveria
  - **Indoor Plants**: Monstera Deliciosa, Snake Plant, Pothos
  - **Flowering Plants**: Peace Lily, Orchid, African Violet
- Category filtering system
- Each plant displays:
  - Thumbnail image
  - Plant name
  - Price
  - Description
  - "Add to Cart" button

### Shopping Cart Page
- Display all items in cart with thumbnails and details
- Show unit price and subtotal for each item
- Increase/decrease quantity buttons
- Delete button to remove items
- Dynamic cart count in header
- Total number of items
- Total cost calculation
- "Continue Shopping" button
- "Checkout" button

### Header Component
- Responsive navigation
- Shopping cart icon with dynamic item count
- Links to Products and Cart pages

## 🚀 Technologies Used

- **React 19** - UI library
- **React Router DOM** - Page navigation
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern features
- **Context API** - State management for shopping cart

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd final_project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the displayed localhost URL

## 📁 Project Structure

```
final_project/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── ProductCard.jsx
│   │   └── ProductCard.css
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── plantsData.js
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LandingPage.css
│   │   ├── ProductListingPage.jsx
│   │   ├── ProductListingPage.css
│   │   ├── ShoppingCartPage.jsx
│   │   └── ShoppingCartPage.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Key Functionality

### Cart Management
- Add plants to cart
- Increase/decrease item quantities
- Remove items from cart
- Real-time total calculation
- Persistent cart state across pages

### Navigation
- React Router for seamless page transitions
- Dynamic header that adapts to current page
- Responsive design for all devices

## 🎨 Design Features

- Modern, clean UI with green nature theme
- Responsive design for mobile, tablet, and desktop
- Smooth transitions and hover effects
- Card-based layout for products
- Professional color scheme

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Future Enhancements

- Backend integration for checkout
- User authentication
- Order history
- Payment processing
- Product search functionality
- Wishlist feature
- Product reviews and ratings

## 👨‍💻 Author

Created as part of a React development course final project.

## 📄 License

This project is open source and available for educational purposes.
