# Project Problem Statements & Solutions

This document outlines the main technical challenges faced during the development of the DM RESTAURANT Website and the strategies used to resolve them.

## Problem 1: State Management Across Multiple Pages
**Problem:** The project required maintaining a shopping cart and user login session across different HTML pages without the use of a backend database or a framework like React (which has built-in state context). When navigating from `menu.html` to `index.html`, the cart count would reset.

**Solution:** We utilized the browser's `localStorage` API. 
* For the cart, we created a `dm_restaurant_cart` array that stores product objects (ID, name, price, quantity).
* We wrote a global `updateCartCount()` function in `main.js` that runs on `DOMContentLoaded` on every page, reading from `localStorage` to ensure the cart icon always displays the correct total.
* For authentication, we created `dm_restaurant_users` (for registered accounts) and `dm_restaurant_session` (for active login state).

## Problem 2: Filtering Menu Items Dynamically
**Problem:** The Menu page needed to display all products initially, but also allow users to filter by categories (Starters, Mains, Desserts, Drinks) without reloading the page or creating separate HTML files for each category.

**Solution:** We centralized our product data into a JavaScript array inside `data.js`. On `menu.html`, we built a JavaScript rendering function `renderMenuItems(items)` in `menu.js`. When a filter button is clicked, we use the `.filter()` array method to create a subset of the `menuData` array matching the selected category, and pass that subset back into the render function to dynamically rebuild the DOM.

## Problem 3: Passing Data to the Single Food Page
**Problem:** We needed a way to click on a specific food item in the menu and open a new page (`food-details.html`) that displays the unique details of that exact item, rather than hardcoding 20 different HTML files.

**Solution:** We used URL Query Parameters. 
* When generating the menu grid, the "View Details" button is assigned an `href` like `food-details.html?id=1`. 
* On the `food-details.html` page, a script uses `new URLSearchParams(window.location.search)` to extract the `id`. 
* It then searches the `menuData` array for the matching ID and dynamically injects the correct image, title, price, and ingredients into the HTML structure.

## Problem 4: Responsive Navigation Menu
**Problem:** The standard horizontal navigation bar looked cramped and broke the layout on mobile devices.

**Solution:** We implemented a CSS media query that hides the standard navigation links and displays a "hamburger" menu icon on screens smaller than 768px. Using JavaScript, clicking the icon toggles an `active` class on the navigation links container, which uses CSS transforms and `clip-path` to smoothly slide the menu down into view.
