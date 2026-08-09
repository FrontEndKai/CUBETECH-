# CUBETECH E-Commerce Website

This is a simple e-commerce website created for the CubeTech Web Development Intern Assessment. The project includes a customer-facing store and an admin dashboard in one React application.

## Project Purpose

This project was built to show a complete online shopping experience, including product browsing, cart management, checkout, and simple admin control. The store shown in the project is named Honokai.

## Main Interfaces

### Customer Website

The customer side allows users to:
- Open the home page
- View products
- Search for products
- Filter by category
- Sort products by price
- Open a product details page
- Add products to the cart
- Update cart quantities
- Remove items from the cart
- Proceed to checkout
- View an order confirmation page
- Use the website on desktop, laptop, tablet, and mobile screens

### Admin Dashboard

The admin side allows users to:
- Log in to the admin area
- Open the dashboard overview
- Manage products
- Add, edit, and delete products
- Manage categories
- View and update orders
- Open order details
- View customer information

## Technologies Used

- React
- JavaScript
- Vite
- CSS
- React Router
- Lucide React
- LocalStorage

## Main Features

### Customer Flow

Home → Products → Product Details → Cart → Checkout → Order Confirmation

### Admin Flow

Login → Dashboard → Products / Categories / Orders / Customers

The app uses browser LocalStorage to keep the data available after refreshing the page. Customer orders are saved and can be viewed from the admin dashboard, and changes made by the admin are reflected in the shared app data.

## Project Structure

```text
src/
├── components/
├── pages/
├── context/
├── layouts/
├── services/
├── data/
├── styles/
├── utils/
├── App.jsx
└── main.jsx
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/FrontEndKai/CUBETECH-.git
```

### 2. Open the project folder

```bash
cd CUBETECH-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Admin Login

Use the following sample admin credentials:

- Email: admin@honokai.com
- Password: admin123

## How to Test the Website

### Customer Testing

1. Open the home page.
2. Go to the products page.
3. Search for a product.
4. Filter by category.
5. Sort products by price.
6. Open a product details page.
7. Add a product to the cart.
8. Change the quantity.
9. Remove a product if needed.
10. Go to checkout.
11. Fill in the customer information.
12. Place the order.
13. Check the order confirmation page.

### Admin Testing

1. Open the admin login page.
2. Sign in with the admin credentials above.
3. Open the dashboard.
4. Check the product list.
5. Add a product.
6. Edit a product.
7. Delete a product.
8. Manage categories.
9. Open the orders page.
10. Open an order created from checkout.
11. Change the order status.
12. Confirm that the changes are saved.

## LocalStorage

This project uses browser LocalStorage for simple data persistence. The following information may be stored locally:

- Products
- Categories
- Cart
- Orders
- Customers
- Admin login/session

This is a simple assessment project and is not intended to be a production-level database system.

## Available Commands

```bash
npm install
```
Installs the project dependencies.

```bash
npm run dev
```
Starts the development server.

```bash
npm run build
```
Creates a production build.

```bash
npm run preview
```
Previews the production build.

```bash
npm run lint
```
Runs the linter for the project.

## Troubleshooting

### If the project does not start

Run:

```bash
npm install
```

Then:

```bash
npm run dev
```

### If the browser shows an old version

Refresh the page. If needed, clear the browser LocalStorage and reload the application.

## Responsive Design

The website is designed to work well on desktop, laptop, tablet, and mobile devices.
