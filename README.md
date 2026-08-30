# Crave — Food Ordering Web App

Crave is a modern, responsive food-ordering web application built with React and JavaScript. Users can browse meals, search for food, filter meals by category, add items to a shopping cart, and complete a simulated checkout process.

The project was created as a portfolio project to demonstrate frontend development, API integration, state management, and responsive UI design.

## Features

* Browse meals from a food API
* Search for meals
* Filter meals by category
* Add and remove items from the cart
* Increase and decrease item quantities
* Automatic subtotal and total calculation
* R25 delivery fee
* Checkout form with delivery details
* Order confirmation screen
* Cart persistence using Local Storage
* Responsive design for desktop, tablet and mobile
* Loading, empty-state and error handling

## Technologies Used

* React
* JavaScript (ES6+)
* HTML5
* CSS3
* Vite
* TheMealDB API
* Browser Local Storage
* Git & GitHub

## API

Meal information is provided by TheMealDB API.

The application uses the API to retrieve meal information, images and categories.

Prices, cart functionality, delivery fees and the checkout experience are handled within the application.

## Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* Git

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/CraveWebApp.git
```

Navigate into the project:

```bash
cd CraveWebApp
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
CraveWebApp/
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Application Flow

```text
Browse Menu
     ↓
Search / Filter Meals
     ↓
Add Items to Cart
     ↓
Review Cart
     ↓
Calculate Subtotal + Delivery
     ↓
Enter Delivery Details
     ↓
Place Order
     ↓
Order Confirmation
```

## Project Purpose

This project was developed as a portfolio application to demonstrate practical frontend development skills, including working with external APIs, React state management, form handling, local storage and responsive web design.

## Future Improvements

Potential future improvements include:

* User authentication
* Backend order management
* Real payment integration
* Restaurant accounts
* Order tracking
* Delivery address validation
* Order history
* Database integration
* Real-time order status updates

## Author

**Thobile Maphanga**

Built with React and JavaScript.
