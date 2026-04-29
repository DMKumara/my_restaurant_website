/**
 * Logic for the Menu Page
 * Handles rendering, filtering, and cart additions
 */

document.addEventListener('DOMContentLoaded', () => {
    const menuContainer = document.getElementById('menu-container');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Safety check - only run if we are on the menu page
    if (!menuContainer) return;

    // 1. Initial Render
    renderMenuItems(menuData);

    // 2. Filtering Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            e.target.classList.add('active');
            
            const filterValue = e.target.getAttribute('data-filter');
            
            if (filterValue === 'all') {
                renderMenuItems(menuData);
            } else {
                const filteredData = menuData.filter(item => item.category === filterValue);
                renderMenuItems(filteredData);
            }
        });
    });
});

/**
 * Renders the menu items to the DOM
 */
function renderMenuItems(items) {
    const menuContainer = document.getElementById('menu-container');
    menuContainer.innerHTML = ''; // Clear current

    if (items.length === 0) {
        menuContainer.innerHTML = '<p style="text-align:center; width:100%;">No items found in this category.</p>';
        return;
    }

    items.forEach(item => {
        const itemHTML = `
            <div class="menu-item">
                <div class="menu-img-container">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <div class="menu-price">Rs. ${item.price.toLocaleString()}</div>
                </div>
                <div class="menu-details">
                    <h3 class="menu-title">${item.name}</h3>
                    <p class="menu-desc">${item.description}</p>
                    <div class="menu-actions">
                        <a href="food-details.html?id=${item.id}" class="btn-view">View Details</a>
                        <button class="btn-add" onclick="addToCart(${item.id})" aria-label="Add to cart">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        menuContainer.insertAdjacentHTML('beforeend', itemHTML);
    });
}

/**
 * Adds an item to the Local Storage Cart
 */
function addToCart(itemId) {
    const item = menuData.find(i => i.id === itemId);
    if (!item) return;

    // Get current cart from local storage
    let cart = [];
    const existingCart = localStorage.getItem('dm_restaurant_cart');
    
    if (existingCart) {
        try {
            cart = JSON.parse(existingCart);
        } catch (e) {
            cart = [];
        }
    }

    // Check if item already in cart
    const existingItemIndex = cart.findIndex(i => i.id === itemId);
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }

    // Save back to local storage
    localStorage.setItem('dm_restaurant_cart', JSON.stringify(cart));
    
    // Update global cart count
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
    
    // Show Toast Notification
    showToast();
}

/**
 * Shows a temporary toast notification
 */
function showToast() {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.className = 'show';
    setTimeout(() => {
        toast.className = toast.className.replace('show', '');
    }, 3000);
}
