const CONFIG = {
    currencies: {
        USD: { symbol: '$', rate: 1 },
        EUR: { symbol: '€', rate: 0.92 },
        RWF: { symbol: 'Frw', rate: 1320 }
    },
    languages: {
        en: { name: 'English', code: 'en' },
        rw: { name: 'Kinyarwanda', code: 'rw' },
        fr: { name: 'Français', code: 'fr' }
    },
    heroSlideInterval: 5000,
    notificationDuration: 3000
};

let state = {
    currentCurrency: localStorage.getItem('techcad_currency') || 'USD',
    currentLanguage: localStorage.getItem('techcad_language') || 'en',
    cart: JSON.parse(localStorage.getItem('techcad_cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('techcad_wishlist') || '[]'),
    user: null,
    compareList: JSON.parse(localStorage.getItem('techcad_compare') || '[]'),
    recentlyViewed: JSON.parse(localStorage.getItem('techcad_recently_viewed') || '[]'),
    currentSlide: 0,
    mobileMenuOpen: false
};

// Initialize user from localStorage
try {
    const savedUser = localStorage.getItem('techcad_current_user');
    if (savedUser) {
        state.user = JSON.parse(savedUser);
    }
} catch (e) {
    console.error('Error parsing saved user:', e);
    localStorage.removeItem('techcad_current_user');
}

// Helper function to get products from localStorage
function getProducts() {
    return JSON.parse(localStorage.getItem('techcad_products') || '[]');
}

function formatPrice(price, currency = state.currentCurrency) {
    const curr = CONFIG.currencies[currency] || CONFIG.currencies.USD;
    const convertedPrice = price * curr.rate;
    const result = curr.symbol + convertedPrice.toFixed(2);
    console.log(`formatPrice: ${price} ${currency} -> ${result}`);
    return result;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt star"></i>';
        } else {
            stars += '<i class="far fa-star star empty"></i>';
        }
    }
    return stars;
}

function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type} show`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle';
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fas ${icon}"></i>
        </div>
        <div class="toast-message">${message}</div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, CONFIG.notificationDuration);
}

function changeCurrency(currency) {
    console.log('changeCurrency called with:', currency);
    state.currentCurrency = currency;
    saveState();
    
    const symbolEl = document.getElementById('currentCurrencySymbol');
    if (symbolEl) {
        symbolEl.textContent = CONFIG.currencies[currency].symbol;
        console.log('Symbol updated to:', CONFIG.currencies[currency].symbol);
    }
    
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        currencySelect.value = currency;
    }
    
    updateAllPrices();
    console.log('updateAllPrices called');
}

function updateAllPrices() {
    const priceElements = document.querySelectorAll('[data-base-price]');
    console.log('Found price elements:', priceElements.length);
    console.log('Current currency:', state.currentCurrency);
    
    priceElements.forEach((el, index) => {
        const basePrice = parseFloat(el.dataset.basePrice);
        const newPrice = formatPrice(basePrice, state.currentCurrency);
        console.log(`Element ${index}: base=${basePrice}, new=${newPrice}`);
        el.textContent = newPrice;
    });
}

function saveState() {
    localStorage.setItem('techcad_currency', state.currentCurrency);
    localStorage.setItem('techcad_language', state.currentLanguage);
    localStorage.setItem('techcad_cart', JSON.stringify(state.cart));
    localStorage.setItem('techcad_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('techcad_compare', JSON.stringify(state.compareList));
    localStorage.setItem('techcad_recently_viewed', JSON.stringify(state.recentlyViewed));
}

function toggleMobileMenu() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    const mobileMenu = document.getElementById('mobileMenu');
    const overlay = document.getElementById('mobileMenuOverlay');
    
    if (mobileMenu && overlay) {
        mobileMenu.classList.toggle('active', state.mobileMenuOpen);
        overlay.classList.toggle('active', state.mobileMenuOpen);
    }
}

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicator');
    
    if (slides.length === 0) return;
    
    setInterval(() => {
        changeSlide((state.currentSlide + 1) % slides.length);
    }, CONFIG.heroSlideInterval);
}

function changeSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicator');
    
    if (slides.length === 0) return;
    
    slides[state.currentSlide].classList.remove('active');
    if (indicators[state.currentSlide]) {
        indicators[state.currentSlide].classList.remove('active');
    }
    
    state.currentSlide = index;
    slides[state.currentSlide].classList.add('active');
    if (indicators[state.currentSlide]) {
        indicators[state.currentSlide].classList.add('active');
    }
}

function updateCartCount() {
    const count = state.cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        el.textContent = count;
    });
}

function addToCart(productId, quantity = 1) {
    const products = getProducts();
    const product = getProducts().find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        state.cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            image: product.image
        });
    }
    
    saveState();
    updateCartCount();
    showToast(`${product.name} added to cart`);
    
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
}

function openProduct(productId) {
    const product = getProducts().find(p => p.id === productId || p.slug === productId);
    const slug = product ? product.slug : productId;
    window.location.href = `product.html?slug=${encodeURIComponent(slug)}`;
}

function quickView(productId) {
    const product = getProducts().find(p => p.id === productId);
    if (!product) return;
    
    showToast(`Quick view: ${product.name}`);
}


function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.id !== productId);
    saveState();
    updateCartCount();
    displayCartItems();
    showToast('Product removed from cart');
}

function updateCartQuantity(productId, quantity) {
    const item = state.cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveState();
        displayCartItems();
        updateCartSummary();
    }
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        state.cart = [];
        saveState();
        updateCartCount();
        displayCartItems();
        showToast('Cart cleared');
    }
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartItemCount = document.getElementById('cartItemCount');
    
    if (!cartItemsContainer) return;
    
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = '';
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartItemCount) cartItemCount.textContent = '0';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartItemCount) cartItemCount.textContent = state.cart.length;
    
    let html = '';
    state.cart.forEach(item => {
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p>SKU: ${item.id}</p>
                    <div class="cart-item-price" data-base-price="${item.price}">${formatPrice(item.price)}</div>
                    <div class="quantity-selector">
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" value="${item.quantity}" min="1" max="10" readonly>
                        <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-total" data-base-price="${item.price * item.quantity}">${formatPrice(item.price * item.quantity)}</div>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                        <i class="fas fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = html;
    updateCartSummary();
}

function updateCartSummary() {
    const subtotal = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
    if (taxEl) taxEl.textContent = formatPrice(tax);
    if (totalEl) totalEl.textContent = formatPrice(total);
}

function updateWishlistCount() {
    const wishlistCountElements = document.querySelectorAll('#wishlistCount');
    wishlistCountElements.forEach(el => {
        el.textContent = state.wishlist.length;
    });
}

function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    
    if (index > -1) {
        state.wishlist.splice(index, 1);
        showToast('Removed from wishlist');
    } else {
        state.wishlist.push(productId);
        showToast('Added to wishlist');
    }
    
    saveState();
    updateWishlistCount();
    const wishlistIcon = document.getElementById('wishlistIcon');
    if (wishlistIcon) {
        wishlistIcon.className = index > -1 ? 'far fa-heart' : 'fas fa-heart';
    }
    
    if (window.location.pathname.includes('wishlist.html')) {
        displayWishlist();
    }
}

function displayWishlist() {
    const wishlistGrid = document.getElementById('wishlistGrid');
    const emptyWishlist = document.getElementById('emptyWishlist');
    const wishlistItemCount = document.getElementById('wishlistItemCount');
    
    if (!wishlistGrid) return;
    
    if (state.wishlist.length === 0) {
        wishlistGrid.innerHTML = '';
        if (emptyWishlist) emptyWishlist.style.display = 'block';
        if (wishlistItemCount) wishlistItemCount.textContent = '0';
        return;
    }
    
    if (emptyWishlist) emptyWishlist.style.display = 'none';
    if (wishlistItemCount) wishlistItemCount.textContent = state.wishlist.length;
    
    let html = '';
    state.wishlist.forEach(productId => {
        const product = getProducts().find(p => p.id === productId);
        if (product) {
            html += createProductCard(product);
        }
    });
    
    wishlistGrid.innerHTML = html;
}

function clearWishlist() {
    if (confirm('Are you sure you want to clear your wishlist?')) {
        state.wishlist = [];
        saveState();
        updateWishlistCount();
        displayWishlist();
        showToast('Wishlist cleared');
    }
}

function addAllToCart() {
    state.wishlist.forEach(productId => {
        addToCart(productId, 1);
    });
    showToast('All items added to cart');
}

function createProductCard(product) {
    const isInWishlist = state.wishlist.includes(product.id);
    const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
    
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-badges">
                    ${product.featured ? '<span class="product-badge new">New</span>' : ''}
                    ${discount > 0 ? `<span class="product-badge sale">${discount}% OFF</span>` : ''}
                    ${product.hotDeal ? '<span class="product-badge hot">Hot</span>' : ''}
                </div>
                <div class="product-actions">
                    <button class="action-btn" onclick="toggleWishlist('${product.id}')" title="Add to Wishlist">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="action-btn" onclick="quickView('${product.id}')" title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <a href="product.html?slug=${product.slug}" class="product-name">${product.name}</a>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price-current" data-base-price="${product.price}">${formatPrice(product.price)}</span>
                    ${product.originalPrice ? `<span class="price-original" data-base-price="${product.originalPrice}">${formatPrice(product.originalPrice)}</span>` : ''}
                    ${discount > 0 ? `<span class="price-discount">${discount}% OFF</span>` : ''}
                </div>
                <button class="btn-add-cart" onclick="addToCart('${product.id}')">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

function displayProducts(productsToShow = products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
                <button class="btn btn-primary" onclick="clearFilters()">Clear Filters</button>
            </div>
        `;
        return;
    }
    
    let html = '';
    productsToShow.forEach(product => {
        html += createProductCard(product);
    });
    
    productsGrid.innerHTML = html;
}

function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    if (!searchTerm) {
        window.location.href = 'products.html';
        return;
    }
    
    const filtered = getProducts().filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    if (window.location.pathname.includes('products.html')) {
        displayProducts(filtered);
        updateResultCount(filtered.length);
    } else {
        window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

function applyFilters() {
    const category = document.getElementById('categoryFilter').value;
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const rating = parseFloat(document.getElementById('ratingFilter').value) || 0;
    const inStockOnly = document.getElementById('inStock').checked;
    
    let filtered = getProducts();
    
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    
    filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);
    filtered = filtered.filter(p => p.rating >= rating);
    
    if (inStockOnly) {
        filtered = filtered.filter(p => p.stock > 0);
    }
    
    displayProducts(filtered);
    updateResultCount(filtered.length);
}

function clearFilters() {
    document.getElementById('categoryFilter').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('ratingFilter').value = '0';
    document.getElementById('inStock').checked = false;
    
    displayProducts();
    updateResultCount(getProducts().length);
}

function sortProducts() {
    const sortBy = document.getElementById('sortSelect').value;
    let sorted = [...products];
    
    switch (sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
        default:
            sorted.sort((a, b) => b.reviews - a.reviews);
            break;
    }
    
    displayProducts(sorted);
}

function updateResultCount(count) {
    const resultCount = document.getElementById('resultCount');
    if (resultCount) {
        resultCount.textContent = `Showing ${count} products`;
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validate required fields
    if (!email || !password) {
        showToast('Please enter email and password', 'error');
        return;
    }
    
    // Get users from database
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    
    // Find user by email or username
    const user = users.find(u => 
        (u.email === email || u.name === email) && u.password === password
    );
    
    if (user) {
        // Set user session
        state.user = user;
        localStorage.setItem('techcad_current_user', JSON.stringify(user));
        
        // Handle remember me
        if (rememberMe) {
            localStorage.setItem('techcad_remember', 'true');
        } else {
            localStorage.removeItem('techcad_remember');
        }
        
        showToast('Login successful!');
        
        // Redirect based on user role
        setTimeout(() => {
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        }, 1000);
    } else {
        showToast('Invalid email/username or password', 'error');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validate required fields
    if (!name || !email || !password) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Validate password match
    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    // Validate password strength
    if (password.length < 6) {
        showToast('Password must be at least 6 characters long', 'error');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showToast('Email already exists', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        phone: phone || '',
        password: password,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    
    // Save user to database
    users.push(newUser);
    localStorage.setItem('techcad_users', JSON.stringify(users));
    
    showToast('Registration successful! Please login.');
    
    // Redirect to login page after a short delay
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
}

function handleQuickRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('quickName').value;
    const email = document.getElementById('quickEmail').value;
    const password = document.getElementById('quickPassword').value;
    const phone = document.getElementById('quickPhone').value;
    
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showToast('Email already exists', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        phone: phone,
        password: password,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('techcad_users', JSON.stringify(users));
    
    showToast('Registration successful! Please login.');
    window.location.href = 'login.html';
}

function handleForgotPassword(event) {
    event.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    showToast(`Password reset link sent to ${email}`, 'success');
    
    setTimeout(() => {
        switchTab('login');
    }, 2000);
}

function logout() {
    state.user = null;
    localStorage.removeItem('techcad_current_user');
    showToast('Logged out successfully');
    window.location.href = 'index.html';
}

function toggleAuthModal() {
    const modal = document.getElementById('authModal');
    if (modal) {
        modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    }
}

function switchAuthTab(tabName) {
    // Auth modal (used on index/product/wishlist pages)
    const tabLoginBtn = document.getElementById('tabLogin');
    const tabSignupBtn = document.getElementById('tabSignup');
    const loginTab = document.getElementById('loginTab');
    const signupTab = document.getElementById('signupTab');

    const isLogin = tabName === 'login';

    if (tabLoginBtn) tabLoginBtn.classList.toggle('active', isLogin);
    if (tabSignupBtn) tabSignupBtn.classList.toggle('active', !isLogin);

    if (loginTab) loginTab.style.display = isLogin ? 'block' : 'none';
    if (signupTab) signupTab.style.display = isLogin ? 'none' : 'block';
}

function modalLogin() {
    const email = (document.getElementById('modalEmail')?.value || '').trim();
    const password = document.getElementById('modalPassword')?.value || '';

    if (!email || !password) {
        showToast('Please enter email and password', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        state.user = user;
        localStorage.setItem('techcad_current_user', JSON.stringify(user));
        updateUserUI();
        showToast('Login successful!');
        toggleAuthModal();
        
        if (user.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    } else {
        showToast('Invalid email or password', 'error');
    }
}

function modalSignup() {
    const name = (document.getElementById('modalName')?.value || '').trim();
    const email = (document.getElementById('modalSignupEmail')?.value || '').trim();
    const password = document.getElementById('modalSignupPassword')?.value || '';

    if (!name || !email || !password) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    
    if (users.find(u => u.email === email)) {
        showToast('Email already exists', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        role: 'user',
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('techcad_users', JSON.stringify(users));
    showToast('Registration successful! Please login.');
    switchAuthTab('login');
}

function updateUserUI() {
    console.log('updateUserUI called');
    console.log('state.user:', state.user);
    
    const authSection = document.getElementById('authSection');
    console.log('authSection element:', authSection);
    
    const userBtn = document.getElementById('userBtn');
    const loginLinks = document.querySelectorAll('.login-link');
    const userLinks = document.querySelectorAll('.user-link');

    if (authSection) {
        console.log('authSection found, updating...');
        if (state.user) {
            console.log('User is logged in, showing user info');
            // Show user is logged in - display name and logout button directly
            authSection.innerHTML = `
                <div class="logged-in">
                    <span class="user-name">${state.user.name}</span>
                    <button class="logout-btn" onclick="logout()">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
            `;

            // Show Products View menu item for logged-in users
            const productsViewMenuItem = document.getElementById('productsViewMenuItem');
            if (productsViewMenuItem) {
                productsViewMenuItem.style.display = 'block';
            }
        } else {
            console.log('User is logged out, showing login link');
            // Show user is logged out
            authSection.innerHTML = `
                <div class="logged-out">
                    <a href="login.html" class="nav-link" title="Login">
                        <i class="fas fa-user"></i>
                    </a>
                </div>
            `;

            // Hide Add Product menu item for logged-out users
            const addProductMenuItem = document.getElementById('addProductMenuItem');
            if (addProductMenuItem) {
                addProductMenuItem.style.display = 'none';
            }
        }
    } else {
        console.error('authSection element not found!');
    }

    // Handle other user button elements if they exist
    if (userBtn) {
        if (state.user) {
            userBtn.innerHTML = '<i class="fas fa-user"></i>';
            userBtn.title = state.user.name;
            userBtn.href = '#';
            userBtn.onclick = () => {
                if (confirm('Logout?')) {
                    logout();
                }
            };
        } else {
            userBtn.innerHTML = '<i class="fas fa-user"></i>';
            userBtn.title = 'Login';
            userBtn.href = 'login.html';
            userBtn.onclick = null;
        }
    }
    
    // Handle login/user links
    loginLinks.forEach(link => link.style.display = state.user ? 'none' : 'block');
    userLinks.forEach(link => link.style.display = state.user ? 'block' : 'none');
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

function showAddProductModal() {
    const modal = document.getElementById('addProductModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeAddProductModal() {
    const modal = document.getElementById('addProductModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function handleAddProduct(event) {
    event.preventDefault();
    
    const name = document.getElementById('productName').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const category = document.getElementById('productCategory').value;
    const description = document.getElementById('productDescription').value;
    const image = document.getElementById('productImage').value;
    const stock = parseInt(document.getElementById('productStock').value);
    
    if (!name || !price || !category) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    const newProduct = {
        id: Date.now().toString(),
        name: name,
        price: price,
        category: category,
        description: description,
        image: image || 'https://picsum.photos/seed/techcad/400/300.jpg',
        stock: stock || 0,
        featured: false,
        hotDeal: false,
        rating: 0,
        reviews: 0,
        createdAt: new Date().toISOString(),
        addedBy: state.user ? state.user.email : 'anonymous'
    };
    
    const products = getProducts();
    products.push(newProduct);
    localStorage.setItem('techcad_products', JSON.stringify(products));
    
    showToast('Product added successfully!', 'success');
    closeAddProductModal();
    
    // Reset form
    document.getElementById('addProductForm').reset();
}

// Receipt System Functions
function generateReceipt(orderId) {
    const orders = JSON.parse(localStorage.getItem('techcad_orders') || '[]');
    const order = orders.find(o => o.id === orderId);
    
    if (!order) {
        showToast('Order not found', 'error');
        return;
    }
    
    const receipt = {
        id: `RCP-${Date.now()}`,
        orderId: orderId,
        date: new Date().toISOString(),
        customer: {
            name: state.user ? state.user.name : 'Guest',
            email: state.user ? state.user.email : 'guest@example.com'
        },
        items: order.items.map(item => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            total: item.price * item.quantity
        })),
        subtotal: order.subtotal,
        tax: order.subtotal * 0.15, // 15% tax
        total: order.total,
        paymentMethod: order.paymentMethod || 'Cash',
        status: 'Paid'
    };
    
    const receipts = JSON.parse(localStorage.getItem('techcad_receipts') || '[]');
    receipts.push(receipt);
    localStorage.setItem('techcad_receipts', JSON.stringify(receipts));
    
    return receipt;
}

function viewReceipt(receiptId) {
    const receipts = JSON.parse(localStorage.getItem('techcad_receipts') || '[]');
    const receipt = receipts.find(r => r.id === receiptId);
    
    if (!receipt) {
        showToast('Receipt not found', 'error');
        return;
    }
    
    displayReceipt(receipt);
}

function displayReceipt(receipt) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Receipt #${receipt.id}</h3>
                <button class="modal-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="receipt-info">
                    <div class="receipt-header">
                        <h4>TECHCAD STORE</h4>
                        <p>Official Receipt</p>
                        <p><strong>Date:</strong> ${new Date(receipt.date).toLocaleDateString()}</p>
                        <p><strong>Receipt ID:</strong> ${receipt.id}</p>
                    </div>
                    <div class="customer-info">
                        <h5>Customer Information</h5>
                        <p><strong>Name:</strong> ${receipt.customer.name}</p>
                        <p><strong>Email:</strong> ${receipt.customer.email}</p>
                    </div>
                    <div class="items-info">
                        <h5>Order Items</h5>
                        <table class="receipt-table">
                            <thead>
                                <tr>
                                    <th>Item</th>
                                    <th>Price</th>
                                    <th>Qty</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${receipt.items.map(item => `
                                    <tr>
                                        <td>${item.name}</td>
                                        <td>$${item.price.toFixed(2)}</td>
                                        <td>${item.quantity}</td>
                                        <td>$${item.total.toFixed(2)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    <div class="totals-info">
                        <h5>Order Summary</h5>
                        <div class="totals">
                            <div class="total-row">
                                <span>Subtotal:</span>
                                <span>$${receipt.subtotal.toFixed(2)}</span>
                            </div>
                            <div class="total-row">
                                <span>Tax (15%):</span>
                                <span>$${receipt.tax.toFixed(2)}</span>
                            </div>
                            <div class="total-row grand-total">
                                <span>Total:</span>
                                <span>$${receipt.total.toFixed(2)}</span>
                            </div>
                        </div>
                        <div class="payment-info">
                            <p><strong>Payment Method:</strong> ${receipt.paymentMethod}</p>
                            <p><strong>Status:</strong> <span class="status-paid">${receipt.status}</span></p>
                        </div>
                    </div>
                    <div class="receipt-actions">
                        <button class="btn btn-primary" onclick="printReceipt('${receipt.id}')">
                            <i class="fas fa-print"></i> Print Receipt
                        </button>
                        <button class="btn btn-outline" onclick="this.parentElement.parentElement.remove()">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function printReceipt(receiptId) {
    const receipts = JSON.parse(localStorage.getItem('techcad_receipts') || '[]');
    const receipt = receipts.find(r => r.id === receiptId);
    
    if (!receipt) {
        showToast('Receipt not found', 'error');
        return;
    }
    
    // Create printable version
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Receipt #${receipt.id}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .info { margin-bottom: 20px; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                th { background-color: #f5f5f5; }
                .total { font-weight: bold; }
                .footer { text-align: center; margin-top: 30px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h2>TECHCAD STORE</h2>
                <h3>OFFICIAL RECEIPT</h3>
                <p>Receipt ID: ${receipt.id}</p>
                <p>Date: ${new Date(receipt.date).toLocaleDateString()}</p>
            </div>
            
            <div class="info">
                <h4>Customer Information</h4>
                <p><strong>Name:</strong> ${receipt.customer.name}</p>
                <p><strong>Email:</strong> ${receipt.customer.email}</p>
            </div>
            
            <div class="info">
                <h4>Order Items</h4>
                <table>
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${receipt.items.map(item => `
                            <tr>
                                <td>${item.name}</td>
                                <td>$${item.price.toFixed(2)}</td>
                                <td>${item.quantity}</td>
                                <td class="total">$${item.total.toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <div class="info">
                <h4>Order Summary</h4>
                <p>Subtotal: $${receipt.subtotal.toFixed(2)}</p>
                <p>Tax (15%): $${receipt.tax.toFixed(2)}</p>
                <p><strong>Total: $${receipt.total.toFixed(2)}</strong></p>
                <p>Payment Method: ${receipt.paymentMethod}</p>
                <p>Status: ${receipt.status}</p>
            </div>
            
            <div class="footer">
                <p>Thank you for shopping at TECHCAD!</p>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('userDropdown');
    const userMenuBtn = document.querySelector('.user-menu-btn');
    
    if (dropdown && !dropdown.contains(event.target) && (!userMenuBtn || !userMenuBtn.contains(event.target))) {
        dropdown.classList.remove('show');
    }
});

function initializeAuth() {
    // Update UI based on authentication state
    updateUserUI();
    
    // Auto-redirect if already logged in and on auth pages
    if (state.user && (window.location.pathname.includes('login.html') || window.location.pathname.includes('signup.html'))) {
        if (state.user.role === 'admin') {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    }
}

function switchTab(tabName) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form-content');
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.textContent.toLowerCase().includes(tabName) || 
            (tabName === 'login' && tab.textContent === 'Sign In') ||
            (tabName === 'register' && tab.textContent === 'Sign Up')) {
            tab.classList.add('active');
        }
    });
    
    forms.forEach(form => {
        form.classList.remove('active');
        if (form.id === `${tabName}Form`) {
            form.classList.add('active');
        }
    });
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function checkPasswordStrength(password) {
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    if (!strengthBar || !strengthText) return;
    
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[^a-zA-Z0-9]/)) strength++;
    
    const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['#dc2626', '#f59e0b', '#eab308', '#84cc16', '#10b981'];
    
    strengthBar.style.width = `${(strength / 5) * 100}%`;
    strengthBar.style.backgroundColor = strengthColors[strength - 1] || '#dc2626';
    strengthText.textContent = `Password strength: ${strengthLevels[strength - 1] || 'Very Weak'}`;
}

function checkPasswordMatch() {
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const passwordMatch = document.getElementById('passwordMatch');
    
    if (!passwordMatch) return;
    
    if (password === confirmPassword && password !== '') {
        passwordMatch.innerHTML = '<i class="fas fa-check"></i> Passwords match';
        passwordMatch.style.color = '#10b981';
        return true;
    } else {
        passwordMatch.innerHTML = '<i class="fas fa-times"></i> Passwords do not match';
        passwordMatch.style.color = '#dc2626';
        return false;
    }
}

function checkAdmin() {
    if (!state.user || state.user.role !== 'admin') {
        showToast('Admin access required', 'error');
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.admin-section');
    const navLinks = document.querySelectorAll('.admin-nav-link');
    const sectionTitle = document.getElementById('sectionTitle');
    
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.id === `${sectionName}Section`) {
            section.classList.add('active');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionName}`) {
            link.classList.add('active');
        }
    });
    
    if (sectionTitle) {
        sectionTitle.textContent = sectionName.charAt(0).toUpperCase() + sectionName.slice(1);
    }
    
    switch (sectionName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'products':
            renderProductsTable();
            break;
        case 'users':
            renderUsersTable();
            break;
        case 'orders':
            renderOrdersTable();
            break;
    }
}

function loadDashboardData() {
    document.getElementById('totalProducts').textContent = getProducts().length;
    
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalRevenue').textContent = formatPrice(users.reduce((total, user) => total + user.total, 0));
    
    loadRecentActivity();
}

function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    const activities = [
        { icon: 'fa-shopping-cart', text: 'New order received', time: '2 minutes ago' },
        { icon: 'fa-user-plus', text: 'New user registered', time: '15 minutes ago' },
        { icon: 'fa-box', text: 'Product added to inventory', time: '1 hour ago' },
        { icon: 'fa-star', text: 'New product review', time: '2 hours ago' }
    ];
    
    let html = '';
    activities.forEach(activity => {
        html += `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p>${activity.text}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `;
    });
    
    activityList.innerHTML = html;
}

function renderProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    
    let html = '';
    getProducts().forEach(product => {
        html += `
            <tr>
                <td><img src="${product.image}" alt="${product.name}" class="table-thumb"></td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>${formatPrice(product.price)}</td>
                <td>${product.stock}</td>
                <td>
                    <span class="badge ${product.stock > 0 ? 'badge-success' : 'badge-danger'}">
                        ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                </td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="editProduct('${product.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteProduct('${product.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    const users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    
    let html = '';
    users.forEach(user => {
        html += `
            <tr>
                <td>
                    <div class="user-info">
                        <img src="images/users/default.jpg" alt="${user.name}" class="user-avatar">
                        <span>${user.name}</span>
                    </div>
                </td>
                <td>${user.email}</td>
                <td>${user.phone || 'N/A'}</td>
                <td>
                    <span class="badge ${user.role === 'admin' ? 'badge-admin' : 'badge-user'}">
                        ${user.role}
                    </span>
                </td>
                <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-danger" onclick="deleteUser('${user.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

function renderOrdersTable() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;
    
    const orders = JSON.parse(localStorage.getItem('techcad_orders') || '[]');
    
    let html = '';
    orders.forEach(order => {
        html += `
            <tr>
                <td>#${order.id}</td>
                <td>${order.customerName}</td>
                <td>${new Date(order.date).toLocaleDateString()}</td>
                <td>${formatPrice(order.total)}</td>
                <td>
                    <span class="badge badge-${order.status}">${order.status}</span>
                </td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="viewOrder('${order.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

function showProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    
    if (productId) {
        const product = getProducts().find(p => p.id === productId);
        if (product) {
            modalTitle.textContent = 'Edit Product';
            document.getElementById('productId').value = product.id;
            document.getElementById('pName').value = product.name;
            document.getElementById('pBrand').value = product.brand;
            document.getElementById('pDescription').value = product.description;
            document.getElementById('pCategory').value = product.category;
            document.getElementById('pSubcategory').value = product.subcategory || '';
            document.getElementById('pPrice').value = product.price;
            document.getElementById('pOriginalPrice').value = product.originalPrice || '';
            document.getElementById('pStock').value = product.stock;
            document.getElementById('pImageUrl').value = product.image;
            document.getElementById('pFeatured').checked = product.featured;
            document.getElementById('pHotDeal').checked = product.hotDeal;
        }
    } else {
        modalTitle.textContent = 'Add Product';
        document.getElementById('productId').value = '';
        document.getElementById('productForm').reset();
    }
    
    modal.style.display = 'flex';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function saveProduct(event) {
    event.preventDefault();
    
    const id = document.getElementById('productId').value;
    const productData = {
        id: id || Date.now().toString(),
        name: document.getElementById('pName').value,
        slug: document.getElementById('pName').value.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 80),
        brand: document.getElementById('pBrand').value,
        description: document.getElementById('pDescription').value,
        category: document.getElementById('pCategory').value,
        subcategory: document.getElementById('pSubcategory').value,
        price: parseFloat(document.getElementById('pPrice').value),
        originalPrice: parseFloat(document.getElementById('pOriginalPrice').value) || null,
        stock: parseInt(document.getElementById('pStock').value),
        image: document.getElementById('pImageUrl').value || 'images/products/default.jpg',
        featured: document.getElementById('pFeatured').checked,
        hotDeal: document.getElementById('pHotDeal').checked,
        rating: 0,
        reviews: 0,
        createdAt: new Date().toISOString()
    };
    
    if (id) {
        const index = products.findIndex(p => p.id === id);
        if (index > -1) {
            products[index] = { ...products[index], ...productData };
        }
    } else {
        products.push(productData);
    }
    
    localStorage.setItem('techcad_products', JSON.stringify(products));
    renderProductsTable();
    closeProductModal();
    showToast(id ? 'Product updated successfully' : 'Product added successfully');
}

function editProduct(id) {
    showProductModal(id);
}

function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    
    const currentProducts = JSON.parse(localStorage.getItem('techcad_products') || '[]');
    const updatedProducts = currentProducts.filter(p => p.id !== id);
    localStorage.setItem('techcad_products', JSON.stringify(updatedProducts));
    renderProductsTable();
    showToast('Product deleted successfully');
}

function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) return;
    
    let users = JSON.parse(localStorage.getItem('techcad_users') || '[]');
    users = users.filter(u => u.id !== id);
    localStorage.setItem('techcad_users', JSON.stringify(users));
    renderUsersTable();
    showToast('User deleted successfully');
}

function subscribeNewsletter(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    showToast(`Successfully subscribed with ${email}`, 'success');
    event.target.reset();
}

function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug');
    
    if (!slug) return;
    
    const product = products.find(p => p.slug === slug);
    if (!product) {
        showToast('Product not found', 'error');
        window.location.href = 'products.html';
        return;
    }
    const productName = document.getElementById('productName');
    if (productName) productName.textContent = product.name;
    
    const productBrand = document.getElementById('productBrand');
    if (productBrand) productBrand.textContent = product.brand;
    
    const productCategory = document.getElementById('productCategory');
    if (productCategory) productCategory.textContent = product.category;
    
    const productDescription = document.getElementById('productDescription');
    if (productDescription) productDescription.textContent = product.description;
    const currentPrice = document.getElementById('currentPrice');
    const originalPrice = document.getElementById('originalPrice');
    const discountBadge = document.getElementById('discountBadge');
    
    if (currentPrice) {
        currentPrice.textContent = formatPrice(product.price);
        currentPrice.dataset.basePrice = product.price;
    }
    
    if (originalPrice) {
        originalPrice.textContent = formatPrice(product.originalPrice);
        originalPrice.dataset.basePrice = product.originalPrice;
        originalPrice.style.display = 'inline';
        
        const discount = Math.round((1 - product.price / product.originalPrice) * 100);
        if (discountBadge) {
            discountBadge.textContent = `-${discount}%`;
            discountBadge.style.display = 'inline';
        }
    }
    const ratingEl = document.getElementById('productRating');
    if (ratingEl) {
        ratingEl.innerHTML = `
            <div class="stars">${generateStars(product.rating)}</div>
            <span>${product.rating}</span>
            <span class="rating-count">(${product.reviews} reviews)</span>
        `;
    }
    const breadcrumbCategory = document.getElementById('breadcrumbCategory');
    if (breadcrumbCategory) {
        breadcrumbCategory.textContent = product.name;
    }
    displayRelatedProducts(product);
    state.recentlyViewed = state.recentlyViewed.filter(id => id !== product.id);
    state.recentlyViewed.unshift(product.id);
    state.recentlyViewed = state.recentlyViewed.slice(0, 5);
    saveState();
    const wishlistIcon = document.getElementById('wishlistIcon');
    if (wishlistIcon) {
        wishlistIcon.className = state.wishlist.includes(product.id) ? 'fas fa-heart' : 'far fa-heart';
    }
}

function displayRelatedProducts(currentProduct) {
    const relatedGrid = document.getElementById('relatedProducts');
    if (!relatedGrid) return;
    const related = products.filter(p => 
        p.category === currentProduct.category && 
        p.id !== currentProduct.id
    ).slice(0, 4);
    
    let html = '';
    related.forEach(product => {
        html += createProductCard(product);
    });
    
    relatedGrid.innerHTML = html;
}

function changeMainImage(src) {
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
        mainImage.src = src;
    }
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    const currentQuantity = parseInt(quantityInput.value);
    const newQuantity = Math.max(1, currentQuantity + change);
    quantityInput.value = newQuantity;
}

function buyNow() {
    const quantity = parseInt(document.getElementById('quantity').value);
    addToCart(getCurrentProductId(), quantity);
    window.location.href = 'cart.html';
}

function getCurrentProductId() {
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug');
    const product = products.find(p => p.slug === slug);
    return product ? product.id : null;
}

function shareProduct() {
    const url = window.location.href;
    if (navigator.share) {
        navigator.share({
            title: 'Check out this product on TECHCAD',
            url: url
        });
    } else {
        navigator.clipboard.writeText(url);
        showToast('Product link copied to clipboard!');
    }
}

function showTab(tabName) {
    const tabs = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');
    
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.textContent.toLowerCase() === tabName) {
            tab.classList.add('active');
        }
    });
    
    panes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `${tabName}Tab`) {
            pane.classList.add('active');
        }
    });
}

function toggleZoom() {
    const modal = document.getElementById('zoomModal');
    const mainImage = document.getElementById('mainImage');
    const zoomImage = document.getElementById('zoomImage');
    
    if (modal && mainImage && zoomImage) {
        zoomImage.src = mainImage.src;
        modal.style.display = 'flex';
    }
}

function closeZoom() {
    const modal = document.getElementById('zoomModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function proceedToCheckout() {
    if (state.cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }
    
    if (!state.user) {
        showToast('Please login to proceed to checkout', 'warning');
        window.location.href = 'login.html';
        return;
    }
    
    // Create order
    const order = {
        id: Date.now().toString(),
        items: state.cart,
        subtotal: state.cart.reduce((total, item) => total + (item.price * item.quantity), 0),
        total: state.cart.reduce((total, item) => total + (item.price * item.quantity), 0) * 1.15, // Including 15% tax
        paymentMethod: 'Cash',
        date: new Date().toISOString(),
        status: 'Completed'
    };
    
    // Save order
    const orders = JSON.parse(localStorage.getItem('techcad_orders') || '[]');
    orders.push(order);
    localStorage.setItem('techcad_orders', JSON.stringify(orders));
    
    // Generate and save receipt
    const receipt = generateReceipt(order.id);
    
    // Clear cart
    state.cart = [];
    saveState();
    updateCartCount();
    
    showToast('Order completed! Receipt generated.', 'success');
    
    // Redirect to receipt page immediately
    window.location.href = `receipt.html?id=${receipt.id}`;
}

function applyPromoCode(){
    const promoCode = document.getElementById('promoCode').value;
    const promoMessage = document.getElementById('promoMessage');
    
    if (!promoCode) {
        showToast('Please enter a promo code', 'error');
        return;
    }
    
    if (promoCode.toUpperCase() === 'TECHCAD10') {
        showToast('Promo code applied! 10% discount', 'success');
        if (promoMessage) {
            promoMessage.innerHTML = '<span style="color: var(--success);">Promo code applied: 10% off</span>';
        }
    } else {
        showToast('Invalid promo code', 'error');
        if (promoMessage) {
            promoMessage.innerHTML = '<span style="color: var(--danger);">Invalid promo code</span>';
        }
    }
}

function initializePage() {
    initializeAuth();
    
    const symbolEl = document.getElementById('currentCurrencySymbol');
    if (symbolEl) {
        symbolEl.textContent = CONFIG.currencies[state.currentCurrency].symbol;
    }
    
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        currencySelect.value = state.currentCurrency;
    }
    
    updateCartCount();
    updateWishlistCount();
    
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        loadHomepageData();
    }
    
    if (window.location.pathname.includes('product.html')) {
        loadProductDetails();
    }
    
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
    
    if (window.location.pathname.includes('wishlist.html')) {
        displayWishlist();
    }
    
    if (window.location.pathname.includes('products.html')) {
        loadProductsPage();
    }
    
    if (window.location.pathname.includes('admin.html')) {
        if (checkAdmin()) {
            loadDashboardData();
        }
    }
    
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    passwordInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            checkPasswordStrength(e.target.value);
        });
    });
    
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchProducts();
            }
        });
    }
    
    document.addEventListener('click', (e) => {
        const currencyDropdown = document.getElementById('currencyDropdown');
        if (currencyDropdown && !e.target.closest('.currency-selector')) {
            currencyDropdown.classList.remove('show');
        }
    });
}

function loadHomepageData() {
    displayCategories();
    
    const allProducts = JSON.parse(localStorage.getItem('techcad_products') || '[]');
    const featuredProducts = allProducts.filter(p => p.featured).slice(0, 8);
    const featuredGrid = document.getElementById('featuredProducts');
    if (featuredGrid) {
        let html = '';
        featuredProducts.forEach(product => {
            html += createProductCard(product);
        });
        featuredGrid.innerHTML = html;
    }
    
    const hotDeals = allProducts.filter(p => p.hotDeal).slice(0, 8);
    const hotDealsGrid = document.getElementById('hotDeals');
    if (hotDealsGrid) {
        let html = '';
        hotDeals.forEach(product => {
            html += createProductCard(product);
        });
        hotDealsGrid.innerHTML = html;
    }
    
    loadSectionProducts('trendingProducts', 'trending');
    loadSectionProducts('smartphones', 'mobile');
    loadSectionProducts('laptops', 'computers');
    loadSectionProducts('gamingAccessories', 'gaming');
    loadSectionProducts('smartWatches', 'smart-home');
    loadSectionProducts('bestSellers', 'bestseller');
    loadSectionProducts('newArrivals', 'new');
}

function displayCategories() {
    const categories = [
        { id: 'mobile', name: 'Mobile Devices', icon: 'fa-mobile', href: 'products.html?category=mobile' },
        { id: 'computers', name: 'Computers', icon: 'fa-laptop', href: 'products.html?category=computers' },
        { id: 'gaming', name: 'Gaming', icon: 'fa-gamepad', href: 'products.html?category=gaming' },
        { id: 'smart-home', name: 'Smart Home', icon: 'fa-home', href: 'products.html?category=smart-home' },
        { id: 'accessories', name: 'Accessories', icon: 'fa-headphones', href: 'products.html?category=accessories' },
        { id: 'audio', name: 'Audio', icon: 'fa-headphones', href: 'products.html?category=audio' }
    ];
    
    const categoryGrid = document.getElementById('categoryGrid');
    if (!categoryGrid) return;
    
    let html = '';
    categories.forEach(category => {
        html += `
            <a href="${category.href}" class="category-card">
                <div class="category-image">
                    <i class="fas ${category.icon}" style="font-size: 3rem; color: var(--primary-blue);"></i>
                </div>
                <div class="category-info">
                    <h3>${category.name}</h3>
                </div>
            </a>
        `;
    });
    
    categoryGrid.innerHTML = html;
}

function loadSectionProducts(elementId, filter) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let filtered = getProducts();
    
    switch (filter) {
        case 'trending':
            filtered = getProducts().filter(p => p.rating >= 4).slice(0, 8);
            break;
        case 'mobile':
            filtered = getProducts().filter(p => p.category === 'mobile').slice(0, 8);
            break;
        case 'computers':
            filtered = getProducts().filter(p => p.category === 'computers').slice(0, 8);
            break;
        case 'gaming':
            filtered = getProducts().filter(p => p.category === 'gaming').slice(0, 8);
            break;
        case 'smart-home':
            filtered = getProducts().filter(p => p.category === 'smart-home').slice(0, 8);
            break;
        case 'bestseller':
            filtered = getProducts().filter(p => p.reviews > 50).slice(0, 8);
            break;
        case 'new':
            filtered = getProducts().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);
            break;
    }
    
    let html = '';
    filtered.forEach(product => {
        html += createProductCard(product);
    });
    
    element.innerHTML = html;
}

function loadProductsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const subcategory = urlParams.get('subcategory');
    const deals = urlParams.get('deals');
    const search = urlParams.get('search');
    
    let filtered = getProducts();
    let pageTitle = 'All Products';
    let pageDescription = 'Browse our complete collection of premium electronics';
    
    if (category) {
        filtered = getProducts().filter(p => p.category === category);
        pageTitle = category.charAt(0).toUpperCase() + category.slice(1) + ' Products';
        pageDescription = `Browse our ${category} collection`;
    }
    
    if (subcategory) {
        filtered = filtered.filter(p => p.subcategory === subcategory);
        pageTitle = subcategory.charAt(0).toUpperCase() + subcategory.slice(1);
        pageDescription = `Browse our ${subcategory} collection`;
    }
    
    if (deals === 'true') {
        filtered = getProducts().filter(p => p.hotDeal);
        pageTitle = 'Hot Deals';
        pageDescription = 'Limited time offers on premium products';
    }
    
    if (search) {
        const searchTerm = search.toLowerCase();
        filtered = getProducts().filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm)
        );
        pageTitle = 'Search Results';
        pageDescription = `Results for "${search}"`;
    }
    
    const titleElement = document.getElementById('pageTitle');
    const descElement = document.getElementById('pageDescription');
    
    if (titleElement) titleElement.textContent = pageTitle;
    if (descElement) descElement.textContent = pageDescription;
    
    displayProducts(filtered);
    updateResultCount(filtered.length);
    
    displayBrands();
}

function displayBrands() {
    const brands = [...new Set(products.map(p => p.brand))];
    const brandFilters = document.getElementById('brandFilters');
    if (!brandFilters) return;
    
    let html = '';
    brands.forEach(brand => {
        html += `
            <div class="checkbox-group">
                <input type="checkbox" id="brand-${brand}" value="${brand}" onchange="applyFilters()">
                <label for="brand-${brand}">${brand}</label>
            </div>
        `;
    });
    
    brandFilters.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', initializePage);

document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
    }
});

document.addEventListener('click', (e) => {
    if (state.mobileMenuOpen && !e.target.closest('.mobile-menu') && !e.target.closest('.mobile-menu-toggle')) {
        toggleMobileMenu();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {

        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        
    
        if (state.mobileMenuOpen) {
            toggleMobileMenu();
        }
    }
});
