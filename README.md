# BATTECHNO Store - Frontend

## Project Description
A responsive e-commerce frontend application built for BATMAN TECHNOLOGY. This project provides a complete shopping experience including product browsing, filtering, a shopping cart, checkout simulation, user profile, and an admin dashboard. 

**Important Note:** This project currently utilizes **Mock Data** (local arrays and Local Storage) for all operations. It will be fully integrated with the Node.js/Express REST API and Neon database in the upcoming development phase.

## Technologies & Tools
*   **React:** UI library for building components.
*   **Vite:** Build tool and development server.
*   **React Router Dom:** For client-side routing and navigation.
*   **CSS / CSS Modules:** Custom Design System using CSS Variables.

## Prerequisites
*   Node.js installed on your machine.
*   npm (Node Package Manager).

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install


   ecommerce-frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/       (e.g., Navbar)
│   │   └── products/     (e.g., ProductCard)
│   ├── context/          (CartContext)
│   ├── data/             (Mock data for products and orders)
│   ├── pages/            (Home, Products, Cart, Checkout, Login, Admin, etc.)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css         (Design System Variables)
├── package.json
└── README.md