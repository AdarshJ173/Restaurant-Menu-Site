// Interactive Restaurant Menu - Main JavaScript File
// Preserving elegant UI/UX while adding powerful functionality

// Global State Management
const MenuApp = {
    dishes: [],
    cart: [],
    currentCategory: 'all',
    isLoading: true,
    isDragging: false,
    currentDragElement: null,
    touchOffset: { x: 0, y: 0 }
};

// Menu Data - Rich, appetizing dishes
const MENU_DATA = {
    appetizers: [
        {
            id: 'app1',
            name: 'Truffle Arancini',
            description: 'Crispy risotto balls filled with aged parmesan and black truffle, served with saffron aioli',
            price: 18.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23f4a261"/><circle cx="150" cy="100" r="60" fill="%23e76f51" opacity="0.8"/><text x="150" y="105" text-anchor="middle" font-family="Arial" font-size="14" fill="white">🧄 Truffle Arancini</text></svg>',
            category: 'appetizers',
            tags: ['vegetarian', 'gourmet'],
            allergens: ['dairy', 'gluten'],
            calories: 240
        },
        {
            id: 'app2',
            name: 'Tuna Tartare',
            description: 'Fresh yellowfin tuna with avocado, cucumber, and citrus ponzu dressing',
            price: 22.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%232a9d8f"/><rect x="50" y="50" width="200" height="100" fill="%23e76f51" opacity="0.9"/><text x="150" y="105" text-anchor="middle" font-family="Arial" font-size="14" fill="white">🐟 Tuna Tartare</text></svg>',
            category: 'appetizers',
            tags: ['gluten-free', 'fresh'],
            allergens: ['fish'],
            calories: 180
        },
        {
            id: 'app3',
            name: 'Burrata & Prosciutto',
            description: 'Creamy burrata with 24-month aged prosciutto, fresh figs, and honey drizzle',
            price: 19.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23e9c46a"/><circle cx="100" cy="100" r="40" fill="white" opacity="0.9"/><rect x="160" y="70" width="80" height="60" fill="%23d62828" opacity="0.8"/><text x="150" y="170" text-anchor="middle" font-family="Arial" font-size="12" fill="%23264653">🧀 Burrata & Prosciutto</text></svg>',
            category: 'appetizers',
            tags: ['premium'],
            allergens: ['dairy'],
            calories: 320
        }
    ],
    mains: [
        {
            id: 'main1',
            name: 'Wagyu Beef Tenderloin',
            description: 'Grade A5 wagyu with roasted bone marrow, seasonal vegetables, and red wine jus',
            price: 65.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23264653"/><ellipse cx="150" cy="100" rx="80" ry="40" fill="%238b4513" opacity="0.9"/><text x="150" y="105" text-anchor="middle" font-family="Arial" font-size="12" fill="white">🥩 Wagyu Tenderloin</text></svg>',
            category: 'mains',
            tags: ['premium', 'signature'],
            allergens: [],
            calories: 580
        },
        {
            id: 'main2',
            name: 'Pan-Seared Halibut',
            description: 'Wild Alaskan halibut with lemon herb butter, quinoa pilaf, and grilled asparagus',
            price: 38.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%232a9d8f"/><ellipse cx="150" cy="80" rx="90" ry="30" fill="white" opacity="0.95"/><rect x="120" y="120" width="60" height="20" fill="%23e9c46a"/><text x="150" y="170" text-anchor="middle" font-family="Arial" font-size="12" fill="white">🐟 Halibut</text></svg>',
            category: 'mains',
            tags: ['gluten-free', 'healthy'],
            allergens: ['fish'],
            calories: 420
        },
        {
            id: 'main3',
            name: 'Lobster Risotto',
            description: 'Maine lobster with saffron risotto, peas, and microgreens',
            price: 45.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23f4a261"/><circle cx="150" cy="100" r="70" fill="%23ffd60a" opacity="0.8"/><path d="M 120 100 Q 150 80 180 100 Q 150 120 120 100" fill="%23e76f51"/><text x="150" y="170" text-anchor="middle" font-family="Arial" font-size="12" fill="%23264653">🦞 Lobster Risotto</text></svg>',
            category: 'mains',
            tags: ['signature', 'seafood'],
            allergens: ['shellfish', 'dairy'],
            calories: 520
        },
        {
            id: 'main4',
            name: 'Vegetable Wellington',
            description: 'Roasted portobello, butternut squash, and wild rice wrapped in flaky pastry',
            price: 28.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23606c38"/><rect x="75" y="75" width="150" height="50" fill="%23bc6c25" opacity="0.9"/><circle cx="100" cy="100" r="15" fill="%23e76f51"/><circle cx="150" cy="100" r="15" fill="%23e9c46a"/><circle cx="200" cy="100" r="15" fill="%232a9d8f"/><text x="150" y="170" text-anchor="middle" font-family="Arial" font-size="12" fill="white">🥕 Wellington</text></svg>',
            category: 'mains',
            tags: ['vegetarian', 'signature'],
            allergens: ['gluten'],
            calories: 380
        }
    ],
    desserts: [
        {
            id: 'des1',
            name: 'Chocolate Soufflé',
            description: 'Dark chocolate soufflé with vanilla bean ice cream and gold leaf',
            price: 16.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23264653"/><circle cx="150" cy="120" r="50" fill="%233c1810"/><ellipse cx="150" cy="80" rx="30" ry="20" fill="%23d4a574" opacity="0.7"/><text x="150" y="180" text-anchor="middle" font-family="Arial" font-size="12" fill="white">🍫 Chocolate Soufflé</text></svg>',
            category: 'desserts',
            tags: ['signature', 'warm'],
            allergens: ['dairy', 'eggs'],
            calories: 340
        },
        {
            id: 'des2',
            name: 'Tiramisu',
            description: 'Classic Italian tiramisu with espresso-soaked ladyfingers and mascarpone',
            price: 12.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23f4a261"/><rect x="75" y="90" width="150" height="60" fill="%238b4513"/><rect x="75" y="110" width="150" height="20" fill="white" opacity="0.8"/><text x="150" y="180" text-anchor="middle" font-family="Arial" font-size="12" fill="%23264653">☕ Tiramisu</text></svg>',
            category: 'desserts',
            tags: ['classic', 'coffee'],
            allergens: ['dairy', 'eggs', 'gluten'],
            calories: 280
        },
        {
            id: 'des3',
            name: 'Lemon Tart',
            description: 'Zesty lemon curd tart with candied lemon and fresh berries',
            price: 14.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23e9c46a"/><ellipse cx="150" cy="110" rx="70" ry="15" fill="%23bc6c25"/><ellipse cx="150" cy="100" rx="70" ry="30" fill="%23ffd60a"/><circle cx="130" cy="90" r="5" fill="%23e76f51"/><circle cx="170" cy="85" r="5" fill="%232a9d8f"/><text x="150" y="180" text-anchor="middle" font-family="Arial" font-size="12" fill="%23264653">🍋 Lemon Tart</text></svg>',
            category: 'desserts',
            tags: ['fresh', 'citrus'],
            allergens: ['dairy', 'eggs', 'gluten'],
            calories: 220
        }
    ],
    beverages: [
        {
            id: 'bev1',
            name: 'Sommelier Selection',
            description: 'Curated wine pairing selected by our sommelier',
            price: 15.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%234b0082"/><rect x="130" y="60" width="40" height="100" fill="%23800080" opacity="0.3"/><ellipse cx="150" cy="80" rx="25" ry="8" fill="%23722f37"/><text x="150" y="180" text-anchor="middle" font-family="Arial" font-size="12" fill="white">🍷 Wine Selection</text></svg>',
            category: 'beverages',
            tags: ['wine', 'curated'],
            allergens: ['sulfites'],
            calories: 125
        },
        {
            id: 'bev2',
            name: 'Craft Cocktail',
            description: 'House-made cocktail with premium spirits and fresh ingredients',
            price: 18.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23264653"/><polygon points="150,60 120,120 180,120" fill="%232a9d8f" opacity="0.7"/><rect x="145" y="120" width="10" height="40" fill="%23bc6c25"/><circle cx="135" cy="70" r="3" fill="%23e76f51"/><text x="150" y="180" text-anchor="middle" font-family="Arial" font-size="12" fill="white">🍸 Craft Cocktail</text></svg>',
            category: 'beverages',
            tags: ['premium', 'craft'],
            allergens: [],
            calories: 180
        },
        {
            id: 'bev3',
            name: 'Artisan Coffee',
            description: 'Single-origin espresso roasted in-house, served with housemade biscotti',
            price: 8.00,
            image: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%238b4513"/><ellipse cx="150" cy="100" rx="40" ry="50" fill="%23d2691e" opacity="0.8"/><ellipse cx="150" cy="80" rx="35" ry="8" fill="%233c1810"/><path d="M 190 100 Q 210 90 210 110 Q 210 130 190 120" fill="none" stroke="%23d2691e" stroke-width="3"/><text x="150" y="180" text-anchor="middle" font-family="Arial" font-size="12" fill="white">☕ Artisan Coffee</text></svg>',
            category: 'beverages',
            tags: ['coffee', 'artisan'],
            allergens: ['gluten'],
            calories: 45
        }
    ]
};

// DOM Elements
const elements = {
    loadingScreen: null,
    dishServingArea: null,
    orderTray: null,
    trayContent: null,
    categoryBtns: null,
    nav: null,
    modalOverlay: null,
    dishModal: null,
    itemCount: null,
    subtotal: null,
    tax: null,
    total: null,
    checkoutBtn: null
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    loadMenuData();
    setupEventListeners();
    setupIntersectionObserver();
    simulateLoading();
});

// Initialize DOM element references
function initializeElements() {
    elements.loadingScreen = document.getElementById('loading-screen');
    elements.dishServingArea = document.getElementById('dish-serving-area');
    elements.orderTray = document.getElementById('order-tray');
    elements.trayContent = document.getElementById('tray-content');
    elements.categoryBtns = document.querySelectorAll('.category-btn');
    elements.nav = document.getElementById('main-nav');
    elements.modalOverlay = document.getElementById('modal-overlay');
    elements.dishModal = document.getElementById('dish-modal');
    elements.itemCount = document.querySelector('.item-count');
    elements.subtotal = document.getElementById('subtotal');
    elements.tax = document.getElementById('tax');
    elements.total = document.getElementById('total');
    elements.checkoutBtn = document.getElementById('checkout-btn');
}

// Simulate loading with smooth transition
function simulateLoading() {
    setTimeout(() => {
        elements.loadingScreen.classList.add('hidden');
        setTimeout(() => {
            elements.loadingScreen.style.display = 'none';
            MenuApp.isLoading = false;
        }, 600);
    }, 2000);
}

// Load and process menu data
function loadMenuData() {
    MenuApp.dishes = [];
    Object.values(MENU_DATA).forEach(category => {
        MenuApp.dishes.push(...category);
    });
    renderDishes();
}

// Render dishes with smooth animations
function renderDishes(category = 'all') {
    const filteredDishes = category === 'all' 
        ? MenuApp.dishes 
        : MenuApp.dishes.filter(dish => dish.category === category);
    
    elements.dishServingArea.innerHTML = '';
    
    filteredDishes.forEach((dish, index) => {
        const dishCard = createDishCard(dish);
        dishCard.style.animationDelay = `${index * 0.1}s`;
        elements.dishServingArea.appendChild(dishCard);
    });
}

// Get appropriate emoji for dish
function getDishEmoji(dish) {
    const emojiMap = {
        'app1': '🧄', // Truffle Arancini
        'app2': '🐟', // Tuna Tartare
        'app3': '🧀', // Burrata & Prosciutto
        'main1': '🥩', // Wagyu Beef Tenderloin
        'main2': '🐟', // Pan-Seared Halibut
        'main3': '🦞', // Lobster Risotto
        'main4': '🥕', // Vegetable Wellington
        'des1': '🍫', // Chocolate Soufflé
        'des2': '☕', // Tiramisu
        'des3': '🍋', // Lemon Tart
        'bev1': '🍷', // Wine Selection
        'bev2': '🍸', // Craft Cocktail
        'bev3': '☕'  // Artisan Coffee
    };
    return emojiMap[dish.id] || '🍽️';
}

// Create interactive dish card
function createDishCard(dish) {
    const card = document.createElement('div');
    card.className = 'dish-card';
    card.draggable = true;
    card.setAttribute('data-dish-id', dish.id);
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${dish.name} - ${dish.price} dollars - Click to view details or drag to add to order`);
    
    // Create tags HTML
    const tagsHTML = dish.tags.map(tag => {
        const tagClass = ['vegetarian', 'gluten-free'].includes(tag) ? tag : '';
        return `<span class="dish-tag ${tagClass}">${tag}</span>`;
    }).join('');
    
    const allergensHTML = dish.allergens.length > 0 
        ? dish.allergens.map(allergen => `<span class="dish-tag allergen">${allergen}</span>`).join('')
        : '';
    
    card.innerHTML = `
        <div class="dish-image-placeholder">
            <div class="dish-emoji">${getDishEmoji(dish)}</div>
        </div>
        <div class="dish-content">
            <h3 class="dish-name">${dish.name}</h3>
            <p class="dish-description">${dish.description}</p>
            <div class="dish-footer">
                <span class="dish-price">$${dish.price.toFixed(2)}</span>
                <button class="add-to-order-btn" aria-label="Add ${dish.name} to order">
                    Add to Order
                </button>
            </div>
            <div class="dish-tags">
                ${tagsHTML}
                ${allergensHTML}
                <span class="dish-tag">${dish.calories} cal</span>
            </div>
        </div>
    `;
    
    // Add event listeners with smooth interactions
    setupDishCardEvents(card, dish);
    
    return card;
}

// Setup dish card interactions
function setupDishCardEvents(card, dish) {
    // Click to view details (preserve UX elegance)
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('add-to-order-btn')) {
            showDishModal(dish);
        }
    });
    
    // Keyboard navigation
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showDishModal(dish);
        }
    });
    
    // Add to order button
    const addBtn = card.querySelector('.add-to-order-btn');
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(dish);
        animateAddToCart(card);
    });
    
    // Drag and drop events (smooth, elegant)
    setupDragEvents(card, dish);
}

// Setup drag and drop functionality
function setupDragEvents(card, dish) {
    // Mouse events
    card.addEventListener('dragstart', (e) => {
        MenuApp.isDragging = true;
        MenuApp.currentDragElement = card;
        card.classList.add('dragging');
        e.dataTransfer.setData('text/plain', dish.id);
        e.dataTransfer.effectAllowed = 'move';
        
        // Create custom drag image for better UX
        const dragImage = card.cloneNode(true);
        dragImage.style.transform = 'rotate(5deg) scale(0.9)';
        dragImage.style.opacity = '0.8';
        document.body.appendChild(dragImage);
        e.dataTransfer.setDragImage(dragImage, 150, 100);
        setTimeout(() => document.body.removeChild(dragImage), 0);
    });
    
    card.addEventListener('dragend', () => {
        MenuApp.isDragging = false;
        MenuApp.currentDragElement = null;
        card.classList.remove('dragging');
    });
    
    // Touch events for mobile (preserve elegance)
    let touchStartPos = { x: 0, y: 0 };
    let isDragging = false;
    
    card.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        touchStartPos = { x: touch.clientX, y: touch.clientY };
        isDragging = false;
    }, { passive: true });
    
    card.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        const deltaX = touch.clientX - touchStartPos.x;
        const deltaY = touch.clientY - touchStartPos.y;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        if (distance > 10 && !isDragging) {
            isDragging = true;
            card.classList.add('dragging');
            // Provide haptic feedback if available
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        }
        
        if (isDragging) {
            e.preventDefault();
            card.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
        }
    });
    
    card.addEventListener('touchend', (e) => {
        if (isDragging) {
            e.preventDefault();
            card.classList.remove('dragging');
            card.style.transform = '';
            
            // Check if dropped on tray
            const touch = e.changedTouches[0];
            const trayRect = elements.orderTray.getBoundingClientRect();
            if (touch.clientX >= trayRect.left && touch.clientX <= trayRect.right &&
                touch.clientY >= trayRect.top && touch.clientY <= trayRect.bottom) {
                addToCart(dish);
                animateAddToCart(card);
            }
        }
        isDragging = false;
    });
}

// Setup event listeners
function setupEventListeners() {
    // Category filtering with smooth transitions
    elements.categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            if (category === MenuApp.currentCategory) return;
            
            // Update active state
            elements.categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Smooth transition
            elements.dishServingArea.style.opacity = '0';
            elements.dishServingArea.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                MenuApp.currentCategory = category;
                renderDishes(category);
                elements.dishServingArea.style.opacity = '1';
                elements.dishServingArea.style.transform = 'translateY(0)';
            }, 200);
        });
    });
    
    // Order tray drop zone
    elements.orderTray.addEventListener('dragover', (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        elements.orderTray.classList.add('drag-over');
    });
    
    elements.orderTray.addEventListener('dragleave', () => {
        elements.orderTray.classList.remove('drag-over');
    });
    
    elements.orderTray.addEventListener('drop', (e) => {
        e.preventDefault();
        elements.orderTray.classList.remove('drag-over');
        
        const dishId = e.dataTransfer.getData('text/plain');
        const dish = MenuApp.dishes.find(d => d.id === dishId);
        if (dish) {
            addToCart(dish);
            if (MenuApp.currentDragElement) {
                animateAddToCart(MenuApp.currentDragElement);
            }
        }
    });
    
    // Modal close events
    elements.modalOverlay.addEventListener('click', (e) => {
        if (e.target === elements.modalOverlay) {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            if (elements.orderTray.classList.contains('open')) {
                toggleOrderTray();
            }
        }
    });
    
    // Checkout functionality
    elements.checkoutBtn.addEventListener('click', handleCheckout);
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add item to cart with elegant animation
function addToCart(dish) {
    const existingItem = MenuApp.cart.find(item => item.id === dish.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        MenuApp.cart.push({ ...dish, quantity: 1 });
    }
    
    updateCartDisplay();
    updateOrderTray();
    
    // Subtle shake animation for tray
    elements.orderTray.classList.add('tray-shake');
    setTimeout(() => elements.orderTray.classList.remove('tray-shake'), 500);
}

// Animate add to cart action
function animateAddToCart(card) {
    // Create floating price indicator
    const priceFloat = document.createElement('div');
    priceFloat.textContent = '+$' + card.querySelector('.dish-price').textContent.slice(1);
    priceFloat.style.cssText = `
        position: fixed;
        top: ${card.getBoundingClientRect().top + 20}px;
        left: ${card.getBoundingClientRect().right - 50}px;
        background: var(--secondary-orange);
        color: white;
        padding: 0.5rem;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
        z-index: 1500;
        animation: floatUp 1.5s ease-out forwards;
        pointer-events: none;
    `;
    
    document.body.appendChild(priceFloat);
    setTimeout(() => document.body.removeChild(priceFloat), 1500);
    
    // Add CSS for floating animation if not exists
    if (!document.querySelector('#float-animation')) {
        const style = document.createElement('style');
        style.id = 'float-animation';
        style.textContent = `
            @keyframes floatUp {
                0% { opacity: 1; transform: translateY(0) scale(1); }
                100% { opacity: 0; transform: translateY(-100px) scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Update cart display in navigation
function updateCartDisplay() {
    const totalItems = MenuApp.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.itemCount.textContent = totalItems;
    
    // Animate count change
    elements.itemCount.style.transform = 'scale(1.3)';
    setTimeout(() => {
        elements.itemCount.style.transform = 'scale(1)';
    }, 200);
}

// Update order tray content
function updateOrderTray() {
    if (MenuApp.cart.length === 0) {
        elements.trayContent.innerHTML = `
            <div class="empty-tray">
                <div class="empty-icon">🍽️</div>
                <p>Your tray is empty</p>
                <small>Drag items here to add them to your order</small>
            </div>
        `;
        elements.checkoutBtn.disabled = true;
    } else {
        elements.trayContent.innerHTML = MenuApp.cart.map(item => `
            <div class="tray-item" data-item-id="${item.id}">
                <div class="tray-item-info">
                    <div class="tray-item-name">${item.name}</div>
                    <div class="tray-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', -1)" aria-label="Decrease quantity">−</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.id}', 1)" aria-label="Increase quantity">+</button>
                </div>
            </div>
        `).join('');
        elements.checkoutBtn.disabled = false;
    }
    
    updateTotals();
}

// Update quantity with smooth animation
function updateQuantity(dishId, change) {
    const item = MenuApp.cart.find(item => item.id === dishId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        MenuApp.cart = MenuApp.cart.filter(cartItem => cartItem.id !== dishId);
        // Animate item removal
        const itemElement = document.querySelector(`[data-item-id="${dishId}"]`);
        if (itemElement) {
            itemElement.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => updateOrderTray(), 300);
            setTimeout(() => updateCartDisplay(), 300);
            return;
        }
    }
    
    updateOrderTray();
    updateCartDisplay();
}

// Update totals with smooth number animations
function updateTotals() {
    const subtotalAmount = MenuApp.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = subtotalAmount * 0.085; // 8.5% tax
    const totalAmount = subtotalAmount + taxAmount;
    
    // Animate number changes
    animateNumber(elements.subtotal, subtotalAmount);
    animateNumber(elements.tax, taxAmount);
    animateNumber(elements.total, totalAmount);
}

// Animate number changes smoothly
function animateNumber(element, targetValue) {
    const currentValue = parseFloat(element.textContent.replace('$', '')) || 0;
    const difference = targetValue - currentValue;
    const steps = 20;
    const stepValue = difference / steps;
    let currentStep = 0;
    
    const interval = setInterval(() => {
        currentStep++;
        const newValue = currentValue + (stepValue * currentStep);
        element.textContent = '$' + newValue.toFixed(2);
        
        if (currentStep >= steps) {
            clearInterval(interval);
            element.textContent = '$' + targetValue.toFixed(2);
        }
    }, 20);
}

// Toggle order tray with smooth animation
function toggleOrderTray() {
    elements.orderTray.classList.toggle('open');
    
    // Update ARIA attributes for accessibility
    const isOpen = elements.orderTray.classList.contains('open');
    elements.orderTray.setAttribute('aria-hidden', !isOpen);
    
    if (isOpen) {
        // Focus management for accessibility
        elements.orderTray.querySelector('.close-tray').focus();
    }
}

// Show dish modal with elegant transition
function showDishModal(dish) {
    const modalContent = elements.dishModal.querySelector('.modal-content');
    
    modalContent.innerHTML = `
        <div style="width: 100%; height: 250px; background: linear-gradient(135deg, var(--primary-olive), var(--secondary-orange)); display: flex; align-items: center; justify-content: center; border-radius: 10px 10px 0 0;">
            <div style="font-size: 4rem; opacity: 0.8;">${getDishEmoji(dish)}</div>
        </div>
        <div style="padding: 2rem;">
            <h2 style="font-family: var(--font-display); font-size: 2rem; color: var(--primary-olive); margin-bottom: 1rem;">${dish.name}</h2>
            <p style="color: var(--soft-gray); font-size: 1.1rem; line-height: 1.6; margin-bottom: 1.5rem;">${dish.description}</p>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <h3 style="color: var(--primary-olive); margin-bottom: 0.5rem;">Nutritional Info</h3>
                    <p><strong>Calories:</strong> ${dish.calories}</p>
                    ${dish.allergens.length > 0 ? `<p><strong>Allergens:</strong> ${dish.allergens.join(', ')}</p>` : '<p><strong>Allergen-friendly</strong> ✓</p>'}
                </div>
                <div>
                    <h3 style="color: var(--primary-olive); margin-bottom: 0.5rem;">Categories</h3>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${dish.tags.map(tag => `<span class="dish-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; border-top: 1px solid var(--cream-beige);">
                <span style="font-size: 2rem; font-weight: 700; color: var(--secondary-orange); font-family: var(--font-display);">$${dish.price.toFixed(2)}</span>
                <button onclick="addToCart(MenuApp.dishes.find(d => d.id === '${dish.id}')); closeModal(); animateAddToCart(document.querySelector('[data-dish-id=\\'${dish.id}\\']'));" 
                        style="background: var(--secondary-orange); color: white; border: none; padding: 1rem 2rem; border-radius: 25px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: all 0.3s;">
                    Add to Order
                </button>
            </div>
        </div>
    `;
    
    elements.modalOverlay.classList.add('open');
    
    // Focus management for accessibility
    setTimeout(() => {
        elements.dishModal.querySelector('button').focus();
    }, 300);
}

// Close modal with smooth transition
function closeModal() {
    elements.modalOverlay.classList.remove('open');
}

// Handle checkout process
function handleCheckout() {
    if (MenuApp.cart.length === 0) return;
    
    // Simulate order processing with elegant feedback
    elements.checkoutBtn.innerHTML = '<span>Processing...</span> <span class="btn-icon">⏳</span>';
    elements.checkoutBtn.disabled = true;
    
    setTimeout(() => {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 15px;
            box-shadow: var(--shadow-heavy);
            z-index: 4000;
            text-align: center;
            max-width: 400px;
        `;
        
        const totalAmount = MenuApp.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.085;
        
        successMessage.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
            <h3 style="color: var(--primary-olive); font-family: var(--font-display); margin-bottom: 1rem;">Order Confirmed!</h3>
            <p style="color: var(--soft-gray); margin-bottom: 1.5rem;">Your order of $${totalAmount.toFixed(2)} has been placed successfully.</p>
            <p style="font-size: 0.9rem; color: var(--soft-gray);">Estimated delivery: 25-30 minutes</p>
        `;
        
        document.body.appendChild(successMessage);
        
        // Reset cart and close tray
        setTimeout(() => {
            MenuApp.cart = [];
            updateCartDisplay();
            updateOrderTray();
            toggleOrderTray();
            document.body.removeChild(successMessage);
            
            // Reset button
            elements.checkoutBtn.innerHTML = '<span class="btn-text">Place Order</span> <span class="btn-icon">🚀</span>';
        }, 3000);
    }, 2000);
}

// Setup intersection observer for navigation
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.target.id === 'hero') {
                if (entry.isIntersecting) {
                    elements.nav.classList.remove('visible');
                } else {
                    elements.nav.classList.add('visible');
                }
            }
        });
    }, {
        threshold: 0.1
    });
    
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        observer.observe(heroSection);
    }
}

// Smooth scroll to menu function
function scrollToMenu() {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
        menuSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Spin bottle recommendation game
function spinForRecommendation() {
    const spinBtn = document.querySelector('.spin-bottle-btn');
    const bottleIcon = spinBtn.querySelector('.bottle-icon');
    
    spinBtn.classList.add('spinning');
    spinBtn.disabled = true;
    
    setTimeout(() => {
        spinBtn.classList.remove('spinning');
        spinBtn.disabled = false;
        
        // Get random dish
        const randomDish = MenuApp.dishes[Math.floor(Math.random() * MenuApp.dishes.length)];
        
        // Show recommendation with elegant animation
        const recommendationEl = document.createElement('div');
        recommendationEl.style.cssText = `
            position: absolute;
            top: -60px;
            left: 50%;
            transform: translateX(-50%);
            background: white;
            padding: 1rem;
            border-radius: 10px;
            box-shadow: var(--shadow-medium);
            white-space: nowrap;
            animation: fadeInUp 0.5s ease-out;
            z-index: 100;
        `;
        
        recommendationEl.innerHTML = `
            <div style="color: var(--primary-olive); font-weight: 600;">${randomDish.name}</div>
            <div style="color: var(--secondary-orange); font-size: 0.9rem;">$${randomDish.price.toFixed(2)}</div>
        `;
        
        spinBtn.parentElement.style.position = 'relative';
        spinBtn.parentElement.appendChild(recommendationEl);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            if (recommendationEl.parentElement) {
                recommendationEl.style.animation = 'fadeOut 0.5s ease-out forwards';
                setTimeout(() => {
                    if (recommendationEl.parentElement) {
                        recommendationEl.parentElement.removeChild(recommendationEl);
                    }
                }, 500);
            }
        }, 3000);
        
    }, 2000);
}

// Calculate distance (geolocation feature)
function calculateDistance() {
    const distanceText = document.getElementById('distance-text');
    const distanceBtn = document.querySelector('.distance-btn');
    
    if (navigator.geolocation) {
        distanceBtn.textContent = 'Calculating...';
        distanceBtn.disabled = true;
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // Simulate distance calculation (in real app, you'd use proper geocoding)
                const distance = (Math.random() * 10 + 1).toFixed(1);
                distanceText.textContent = `${distance} miles away`;
                distanceBtn.textContent = 'Get Directions';
                distanceBtn.disabled = false;
                
                // Change to directions button
                distanceBtn.onclick = () => {
                    window.open(`https://maps.google.com/maps/dir//${encodeURIComponent('123 Culinary Street, Foodie District, FL 12345')}`, '_blank');
                };
            },
            (error) => {
                distanceText.textContent = 'Location unavailable';
                distanceBtn.textContent = 'Get Directions';
                distanceBtn.disabled = false;
            }
        );
    } else {
        distanceText.textContent = 'Geolocation not supported';
        distanceBtn.textContent = 'Get Directions';
    }
}

// Global functions for inline event handlers
window.scrollToMenu = scrollToMenu;
window.toggleOrderTray = toggleOrderTray;
window.closeModal = closeModal;
window.updateQuantity = updateQuantity;
window.spinForRecommendation = spinForRecommendation;
window.calculateDistance = calculateDistance;

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Add smooth parallax effect to hero section
window.addEventListener('scroll', throttle(() => {
    if (MenuApp.isLoading) return;
    
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
}, 16)); // 60fps

// Add CSS animation for missing animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideOutRight {
        0% { transform: translateX(0); opacity: 1; }
        100% { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .drag-over {
        background-color: rgba(255, 69, 0, 0.1) !important;
        border-left-color: var(--secondary-orange) !important;
    }
    
    .dish-serving-area {
        transition: all 0.3s ease-out;
    }
`;

document.head.appendChild(additionalStyles);

// Cleanup function for performance
window.addEventListener('beforeunload', () => {
    // Clear any running intervals
    // Remove event listeners if needed
    // Clean up any resources
});

console.log('🍽️ Interactive Restaurant Menu Loaded Successfully!');
