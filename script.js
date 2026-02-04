// Main application script
let cart = [];
let currentLanguage = 'en';

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadCurrentLanguage();
    populateRecipes();
    populateCategories();
    populateCuisines();
    populateOrderItems();
    setupEventListeners();
}

function loadCurrentLanguage() {
    currentLanguage = localStorage.getItem('language') || 'en';
}

// Populate Recipes Grid
function populateRecipes() {
    const recipesGrid = document.getElementById('recipesGrid');
    recipesGrid.innerHTML = '';
    
    recipesData.slice(0, 12).forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesGrid.appendChild(recipeCard);
    });
}

function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `
        <div class="recipe-image">${recipe.emoji}</div>
        <div class="recipe-content">
            <h3>${recipe.name}</h3>
            <p>${recipe.description}</p>
            <div class="recipe-tags">
                <span class="recipe-tag">${recipe.cuisine}</span>
                <span class="recipe-tag">${recipe.category}</span>
            </div>
            <p class="recipe-price">$${recipe.price.toFixed(2)}</p>
            <button class="add-to-cart-btn" onclick="addToCart('${recipe.name}', ${recipe.price})">
                🛒 Add to Cart
            </button>
        </div>
    `;
    return card;
}

// Populate Categories Grid
function populateCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    categoriesGrid.innerHTML = '';
    
    categoriesData.forEach(category => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <div class="category-icon">${category.emoji}</div>
            <h3>${getTranslatedCategoryName(category.name)}</h3>
            <p>${category.count} recipes</p>
        `;
        card.addEventListener('click', () => filterByCategory(category.name));
        categoriesGrid.appendChild(card);
    });
}

// Populate Cuisines Grid
function populateCuisines() {
    const cuisinesGrid = document.getElementById('cuisinesGrid');
    cuisinesGrid.innerHTML = '';
    
    cuisinesData.forEach(cuisine => {
        const card = document.createElement('div');
        card.className = 'cuisine-card';
        card.innerHTML = `
            <h3>${cuisine.emoji} ${cuisine.name}</h3>
            <p>${cuisine.count} ${currentLanguage === 'fr' ? 'recettes' : currentLanguage === 'es' ? 'recetas' : 'recipes'}</p>
        `;
        card.addEventListener('click', () => filterByCuisine(cuisine.name));
        cuisinesGrid.appendChild(card);
    });
}

// Populate Order Items
function populateOrderItems() {
    const select = document.getElementById('orderItems');
    select.innerHTML = '';
    
    recipesData.forEach(recipe => {
        const option = document.createElement('option');
        option.value = recipe.name;
        option.textContent = `${recipe.emoji} ${recipe.name} - $${recipe.price.toFixed(2)}`;
        select.appendChild(option);
    });
}

// Add to Cart Function
function addToCart(itemName, price) {
    const existingItem = cart.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: itemName,
            price: price,
            quantity: 1
        });
    }
    
    showNotification(`${itemName} added to cart!`);
    updateOrderSummary();
}

// Remove from Cart
function removeFromCart(itemName) {
    cart = cart.filter(item => item.name !== itemName);
    updateOrderSummary();
}

// Update Order Summary
function updateOrderSummary() {
    const summaryContent = document.getElementById('summaryContent');
    const totalAmount = document.getElementById('totalAmount');
    
    let total = 0;
    let html = '<ul>';
    
    if (cart.length === 0) {
        html += '<li>No items selected</li>';
    } else {
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            html += `<li>${item.name} x${item.quantity} - $${itemTotal.toFixed(2)} 
                    <button onclick="removeFromCart('${item.name}')">Remove</button></li>`;
        });
    }
    
    html += '</ul>';
    summaryContent.innerHTML = html;
    totalAmount.textContent = `$${total.toFixed(2)}`;
}

// Filter by Category
function filterByCategory(category) {
    const filtered = recipesData.filter(recipe => recipe.category === category);
    const recipesGrid = document.getElementById('recipesGrid');
    recipesGrid.innerHTML = '';
    
    filtered.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesGrid.appendChild(recipeCard);
    });
    
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

// Filter by Cuisine
function filterByCuisine(cuisine) {
    const filtered = recipesData.filter(recipe => recipe.cuisine === cuisine);
    const recipesGrid = document.getElementById('recipesGrid');
    recipesGrid.innerHTML = '';
    
    filtered.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipesGrid.appendChild(recipeCard);
    });
    
    document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
}

// Get translated category name
function getTranslatedCategoryName(category) {
    const categoryTranslations = {
        en: {
            'Entrées': 'Appetizers',
            'Plats': 'Main Courses',
            'Pains': 'Breads',
            'Desserts': 'Desserts',
            'Sauces': 'Sauces',
            'Boissons': 'Beverages'
        },
        fr: {
            'Entrées': 'Entrées',
            'Plats': 'Plats',
            'Pains': 'Pains',
            'Desserts': 'Desserts',
            'Sauces': 'Sauces',
            'Boissons': 'Boissons'
        },
        es: {
            'Entrées': 'Aperitivos',
            'Plats': 'Platos Principales',
            'Pains': 'Panes',
            'Desserts': 'Postres',
            'Sauces': 'Salsas',
            'Boissons': 'Bebidas'
        },
        ar: {
            'Entrées': 'المقبلات',
            'Plats': 'الأطباق الرئيسية',
            'Pains': 'الخبز',
            'Desserts': 'الحلويات',
            'Sauces': 'الصلصات',
            'Boissons': 'المشروبات'
        }
    };
    
    return categoryTranslations[currentLanguage]?.[category] || category;
}

// Setup Event Listeners
function setupEventListeners() {
    // Order form submission
    document.getElementById('proceedPayment').addEventListener('click', function() {
        const form = document.getElementById('orderForm');
        if (form.checkValidity() && cart.length > 0) {
            document.getElementById('orderForm').style.display = 'none';
            document.getElementById('paymentContainer').style.display = 'block';
        } else if (cart.length === 0) {
            showNotification('Please select at least one dish!');
        }
    });

    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(btn => {
        btn.addEventListener('click', function() {
            selectPaymentMethod(this.getAttribute('data-method'));
        });
    });

    // Back buttons
    document.getElementById('backToOrder').addEventListener('click', backToOrderForm);
    document.getElementById('backToOrderBank').addEventListener('click', backToOrderForm);
    document.getElementById('backToOrderMobile').addEventListener('click', backToOrderForm);

    // Card payment form
    document.getElementById('cardPaymentForm').addEventListener('submit', processCardPayment);

    // Mobile payment form
    document.getElementById('submitMobilePayment').addEventListener('click', processMobilePayment);

    // Card input formatting
    document.getElementById('cardNumber').addEventListener('input', formatCardNumber);
    document.getElementById('expDate').addEventListener('input', formatExpDate);

    // Modal close
    document.querySelector('.close').addEventListener('click', closeModal);
    document.querySelector('.close-modal-btn').addEventListener('click', closeModal);
}

// Select Payment Method
function selectPaymentMethod(method) {
    // Update button states
    document.querySelectorAll('.payment-method').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-method="${method}"]`).classList.add('active');

    // Hide all forms
    document.getElementById('cardPaymentForm').style.display = 'none';
    document.getElementById('bankPaymentForm').style.display = 'none';
    document.getElementById('mobilePaymentForm').style.display = 'none';

    // Show selected form
    switch(method) {
        case 'card':
            document.getElementById('cardPaymentForm').style.display = 'block';
            break;
        case 'bank':
            document.getElementById('bankPaymentForm').style.display = 'block';
            generateBankReference();
            break;
        case 'mobile':
            document.getElementById('mobilePaymentForm').style.display = 'block';
            break;
    }
}

// Generate Bank Reference
function generateBankReference() {
    const refNumber = 'AFR' + Date.now();
    document.getElementById('refNumber').textContent = refNumber;
}

// Back to Order Form
function backToOrderForm() {
    document.getElementById('orderForm').style.display = 'block';
    document.getElementById('paymentContainer').style.display = 'none';
    resetPaymentForms();
}

// Reset Payment Forms
function resetPaymentForms() {
    document.getElementById('cardPaymentForm').reset();
    document.getElementById('cardPaymentForm').style.display = 'none';
    document.getElementById('bankPaymentForm').style.display = 'none';
    document.getElementById('mobilePaymentForm').style.display = 'none';
    selectPaymentMethod('card');
}

// Format Card Number
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = '';
    
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) {
            formattedValue += ' ';
        }
        formattedValue += value[i];
    }
    
    e.target.value = formattedValue;
}

// Format Expiry Date
function formatExpDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    e.target.value = value;
}

// Process Card Payment
function processCardPayment(e) {
    e.preventDefault();
    
    // Validation
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s+/g, '');
    const expDate = document.getElementById('expDate').value;
    const cvv = document.getElementById('cvv').value;
    
    if (cardNumber.length !== 16) {
        showNotification('Invalid card number!');
        return;
    }
    
    if (!/^\d{2}\/\d{2}$/.test(expDate)) {
        showNotification('Invalid expiry date!');
        return;
    }
    
    if (cvv.length !== 3) {
        showNotification('Invalid CVV!');
        return;
    }
    
    processPayment('Card Payment');
}

// Process Mobile Payment
function processMobilePayment(e) {
    e.preventDefault();
    const mobileNumber = document.getElementById('mobileNumber').value;
    const provider = document.getElementById('mobileProvider').value;
    
    if (!mobileNumber || !provider) {
        showNotification('Please fill in all fields!');
        return;
    }
    
    processPayment(`Mobile Payment (${provider})`);
}

// Process Payment (Generic)
function processPayment(paymentMethod) {
    // Simulate payment processing
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const customerAddress = document.getElementById('customerAddress').value;
    const orderNotes = document.getElementById('orderNotes').value;

    // Create order object
    const order = {
        orderNumber: 'ORD' + Date.now(),
        customerName: customerName,
        customerEmail: customerEmail,
        customerPhone: customerPhone,
        address: customerAddress,
        items: cart,
        totalAmount: totalAmount,
        paymentMethod: paymentMethod,
        specialNotes: orderNotes,
        timestamp: new Date().toLocaleString()
    };

    // Store order (in real app, would send to backend)
    localStorage.setItem('lastOrder', JSON.stringify(order));

    // Show success message
    showSuccessModal(order);

    // Reset forms
    resetAllForms();
}

// Reset All Forms
function resetAllForms() {
    document.getElementById('orderForm').reset();
    document.getElementById('cardPaymentForm').reset();
    document.getElementById('orderForm').style.display = 'block';
    document.getElementById('paymentContainer').style.display = 'none';
    cart = [];
    updateOrderSummary();
}

// Show Success Modal
function showSuccessModal(order) {
    const modal = document.getElementById('successModal');
    const message = `
        <p><strong>Order Number:</strong> ${order.orderNumber}</p>
        <p><strong>Customer:</strong> ${order.customerName}</p>
        <p><strong>Total Amount:</strong> $${order.totalAmount.toFixed(2)}</p>
        <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
        <p><strong>Delivery Address:</strong> ${order.address}</p>
        <p>Thank you for your order!</p>
    `;
    document.getElementById('successMessage').innerHTML = message;
    modal.style.display = 'block';
}

// Close Modal
function closeModal() {
    document.getElementById('successModal').style.display = 'none';
}

// Show Notification
function showNotification(message) {
    alert(message); // In production, use a proper toast notification library
}

// Smooth scroll on CTA button click
document.addEventListener('DOMContentLoaded', function() {
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function() {
            document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

// Add custom styling for add-to-cart buttons
const style = document.createElement('style');
style.textContent = `
    .add-to-cart-btn {
        background-color: var(--primary-color);
        color: white;
        padding: 0.6rem 1rem;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
        transition: var(--transition);
        width: 100%;
        margin-top: 0.5rem;
    }

    .add-to-cart-btn:hover {
        background-color: var(--secondary-color);
        transform: translateY(-2px);
    }

    .order-summary ul {
        list-style: none;
        padding: 0;
    }

    .order-summary li {
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .order-summary button {
        background-color: #e74c3c;
        color: white;
        padding: 0.3rem 0.6rem;
        border: none;
        border-radius: 3px;
        cursor: pointer;
        font-size: 0.8rem;
    }

    .order-summary button:hover {
        background-color: #c0392b;
    }
`;
document.head.appendChild(style);
