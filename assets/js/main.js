/**
 * Main application logic for DM RESTAURANT
 * Handles UI interactions, navbar, and global state (cart/auth display)
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Logic
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle icon between bars and times (close)
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. Initialize Cart Count from Local Storage
    updateCartCount();
});

/**
 * Updates the cart bubble counter based on localStorage items
 */
function updateCartCount() {
    const cartCountEl = document.getElementById('cart-count');
    if (!cartCountEl) return;

    const cartData = localStorage.getItem('dm_restaurant_cart');
    let count = 0;
    
    if (cartData) {
        try {
            const cart = JSON.parse(cartData);
            // Calculate total quantity of items in cart
            count = cart.reduce((total, item) => total + item.quantity, 0);
        } catch (e) {
            console.error('Error parsing cart data', e);
        }
    }
    
    cartCountEl.textContent = count;
}
