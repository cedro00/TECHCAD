const products = [
    {
        id: '1',
        name: 'iPhone 15 Pro Max',
        slug: 'iphone-15-pro-max',
        brand: 'Apple',
        category: 'mobile',
        subcategory: 'smartphones',
        price: 1199.99,
        originalPrice: 1399.99,
        stock: 25,
        image: 'images/0.jfif',
        featured: true,
        hotDeal: true,
        rating: 4.8,
        reviews: 245,
        description: 'The iPhone 15 Pro Max features a stunning titanium design, A17 Pro chip, and advanced camera system.',
        specs: {
            'Display': '6.7" Super Retina XDR',
            'Processor': 'A17 Pro chip',
            'Camera': '48MP Main, 12MP Ultra Wide',
            'Battery': 'Up to 29 hours video playback',
            'Storage': '256GB, 512GB, 1TB options'
        },
        createdAt: '2024-01-15T10:00:00Z'
    },
    {
        id: '2',
        name: 'Samsung Galaxy S24 Ultra',
        slug: 'samsung-galaxy-s24-ultra',
        brand: 'Samsung',
        category: 'mobile',
        subcategory: 'smartphones',
        price: 1299.99,
        originalPrice: 1499.99,
        stock: 18,
        image: 'images/1.jfif',
        featured: true,
        hotDeal: false,
        rating: 4.7,
        reviews: 189,
        description: 'Galaxy S24 Ultra with S Pen, advanced features, and premium titanium build.',
        specs: {
            'Display': '6.8" Dynamic AMOLED 2X',
            'Processor': 'Snapdragon 8 Gen 3',
            'Camera': '200MP Main, 50MP Periscope',
            'Battery': '5000mAh',
            'Storage': '256GB, 512GB, 1TB options'
        },
        createdAt: '2024-01-20T10:00:00Z'
    },
    {
        id: '3',
        name: 'MacBook Pro 16"',
        slug: 'macbook-pro-16',
        brand: 'Apple',
        category: 'computers',
        subcategory: 'laptops',
        price: 2499.99,
        originalPrice: 2799.99,
        stock: 12,
        image: 'images/2.jfif',
        featured: true,
        hotDeal: true,
        rating: 4.9,
        reviews: 156,
        description: 'MacBook Pro 16" with M3 Pro chip, stunning Liquid Retina XDR display, and all-day battery life.',
        specs: {
            'Display': '16.2" Liquid Retina XDR',
            'Processor': 'M3 Pro chip',
            'Memory': '18GB unified memory',
            'Storage': '512GB SSD',
            'Battery': 'Up to 22 hours'
        },
        createdAt: '2024-01-10T10:00:00Z'
    },
    {
        id: '4',
        name: 'Dell XPS 15',
        slug: 'dell-xps-15',
        brand: 'Dell',
        category: 'computers',
        subcategory: 'laptops',
        price: 1799.99,
        originalPrice: null,
        stock: 20,
        image: 'images/3.jfif',
        featured: false,
        hotDeal: false,
        rating: 4.6,
        reviews: 98,
        description: 'Dell XPS 15 with powerful Intel Core i7 processor and stunning 4K display.',
        specs: {
            'Display': '15.6" 4K OLED',
            'Processor': 'Intel Core i7-13700H',
            'Memory': '16GB DDR5',
            'Storage': '1TB NVMe SSD',
            'Graphics': 'NVIDIA GeForce RTX 4060'
        },
        createdAt: '2024-01-25T10:00:00Z'
    },
    {
        id: '5',
        name: 'PlayStation 5',
        slug: 'playstation-5',
        brand: 'Sony',
        category: 'gaming',
        subcategory: 'consoles',
        price: 499.99,
        originalPrice: null,
        stock: 35,
        image: 'images/7.jfif',
        featured: true,
        hotDeal: false,
        rating: 4.8,
        reviews: 412,
        description: 'PlayStation 5 console with ultra-high speed SSD and stunning graphics.',
        specs: {
            'Processor': 'Custom AMD Zen 2 CPU',
            'Graphics': 'Custom AMD RDNA 2 GPU',
            'Memory': '16GB GDDR6',
            'Storage': '825GB SSD',
            'Resolution': 'Up to 8K'
        },
        createdAt: '2024-01-05T10:00:00Z'
    },
    {
        id: '6',
        name: 'Xbox Series X',
        slug: 'xbox-series-x',
        brand: 'Microsoft',
        category: 'gaming',
        subcategory: 'consoles',
        price: 449.99,
        originalPrice: null,
        stock: 28,
        image: 'images/4.jfif',
        featured: false,
        hotDeal: true,
        rating: 4.7,
        reviews: 324,
        description: 'Xbox Series X with fastest, most powerful Xbox ever.',
        specs: {
            'Processor': 'Custom AMD Zen 2 CPU',
            'Graphics': 'Custom AMD RDNA 2 GPU',
            'Memory': '16GB GDDR6',
            'Storage': '1TB SSD',
            'Resolution': 'Up to 8K'
        },
        createdAt: '2024-01-08T10:00:00Z'
    },
    {
        id: '7',
        name: 'Apple Watch Series 9',
        slug: 'apple-watch-series-9',
        brand: 'Apple',
        category: 'smart-home',
        subcategory: 'wearables',
        price: 399.99,
        originalPrice: 449.99,
        stock: 45,
        image: 'images/5.jfif',
        featured: true,
        hotDeal: false,
        rating: 4.6,
        reviews: 178,
        description: 'Apple Watch Series 9 with advanced health features and powerful S9 chip.',
        specs: {
            'Display': '45mm Always-On Retina LTPO',
            'Processor': 'S9 SiP',
            'Battery': 'Up to 18 hours',
            'Water Resistance': '50m',
            'Health Features': 'Blood oxygen, ECG, Temperature'
        },
        createdAt: '2024-01-12T10:00:00Z'
    },
    {
        id: '8',
        name: 'Samsung Galaxy Watch 6',
        slug: 'samsung-galaxy-watch-6',
        brand: 'Samsung',
        category: 'smart-home',
        subcategory: 'wearables',
        price: 299.99,
        originalPrice: null,
        stock: 38,
        image: 'images/6.jfif',
        featured: false,
        hotDeal: true,
        rating: 4.5,
        reviews: 124,
        description: 'Samsung Galaxy Watch 6 with comprehensive health tracking and sleek design.',
        specs: {
            'Display': '1.3" Super AMOLED',
            'Processor': 'Exynos W920',
            'Battery': 'Up to 40 hours',
            'Water Resistance': '5ATM + IP68',
            'Health Features': 'Body composition, Sleep, Blood pressure'
        },
        createdAt: '2024-01-18T10:00:00Z'
    },
    {
        id: '9',
        name: 'Sony WH-1000XM5',
        slug: 'sony-wh-1000xm5',
        brand: 'Sony',
        category: 'accessories',
        subcategory: 'audio',
        price: 349.99,
        originalPrice: 399.99,
        stock: 52,
        image: 'images/8.jfif',
        featured: false,
        hotDeal: true,
        rating: 4.8,
        reviews: 267,
        description: 'Industry-leading noise canceling headphones with exceptional sound quality.',
        specs: {
            'Driver Size': '30mm',
            'Noise Canceling': 'Industry-leading',
            'Battery': 'Up to 30 hours',
            'Weight': '250g',
            'Connectivity': 'Bluetooth 5.2, LDAC'
        },
        createdAt: '2024-01-22T10:00:00Z'
    },
    {
        id: '10',
        name: 'AirPods Pro 2',
        slug: 'airpods-pro-2',
        brand: 'Apple',
        category: 'accessories',
        subcategory: 'audio',
        price: 249.99,
        originalPrice: null,
        stock: 68,
        image: 'images/9.jfif',
        featured: true,
        hotDeal: false,
        rating: 4.7,
        reviews: 445,
        description: 'AirPods Pro 2 with up to 2x more Active Noise Cancellation.',
        specs: {
            'Driver': 'Custom high-excursion driver',
            'Noise Canceling': 'Up to 2x more ANC',
            'Battery': 'Up to 6 hours listening time',
            'Charging Case': 'MagSafe, Lightning',
            'Features': 'Adaptive Audio, Personalized Volume'
        },
        createdAt: '2024-01-28T10:00:00Z'
    },
    {
        id: '11',
        name: 'iPad Pro 12.9"',
        slug: 'ipad-pro-12-9',
        brand: 'Apple',
        category: 'computers',
        subcategory: 'tablets',
        price: 1099.99,
        originalPrice: 1299.99,
        stock: 22,
        image: 'images/10.jfif',
        featured: true,
        hotDeal: true,
        rating: 4.8,
        reviews: 198,
        description: 'iPad Pro 12.9" with M2 chip and stunning Liquid Retina XDR display.',
        specs: {
            'Display': '12.9" Liquid Retina XDR',
            'Processor': 'M2 chip',
            'Storage': '256GB, 512GB, 1TB, 2TB',
            'Camera': '12MP Wide, 10MP Ultra Wide',
            'Battery': 'Up to 10 hours'
        },
        createdAt: '2024-01-30T10:00:00Z'
    },
    {
        id: '12',
        name: 'Samsung Galaxy Tab S9 Ultra',
        slug: 'samsung-galaxy-tab-s9-ultra',
        brand: 'Samsung',
        category: 'computers',
        subcategory: 'tablets',
        price: 999.99,
        originalPrice: null,
        stock: 18,
        image: 'images/11.jfif',
        featured: false,
        hotDeal: false,
        rating: 4.6,
        reviews: 87,
        description: 'Galaxy Tab S9 Ultra with massive 14.6" display and S Pen included.',
        specs: {
            'Display': '14.6" Dynamic AMOLED 2X',
            'Processor': 'Snapdragon 8 Gen 1 for Galaxy',
            'Storage': '256GB, 512GB, 1TB',
            'Camera': '13MP Wide, 6MP Ultra Wide',
            'Battery': '11200mAh'
        },
        createdAt: '2024-02-01T10:00:00Z'
    },
    {
        id: '13',
        name: 'Amazon Echo Dot (5th Gen)',
        slug: 'amazon-echo-dot-5th-gen',
        brand: 'Amazon',
        category: 'smart-home',
        subcategory: 'speakers',
        price: 49.99,
        originalPrice: null,
        stock: 85,
        image: 'images/12.jfif',
        featured: false,
        hotDeal: true,
        rating: 4.4,
        reviews: 523,
        description: 'Echo Dot with Alexa, most popular smart speaker with ball design.',
        specs: {
            'Audio': '1.73" front-firing speaker',
            'Control': 'Alexa built-in',
            'Connectivity': 'Bluetooth, Wi-Fi',
            'Microphones': 'Array microphones',
            'Smart Home': 'Control compatible devices'
        },
        createdAt: '2024-02-03T10:00:00Z'
    },
    {
        id: '14',
        name: 'Google Nest Hub Max',
        slug: 'google-nest-hub-max',
        brand: 'Google',
        category: 'smart-home',
        subcategory: 'speakers',
        price: 229.99,
        originalPrice: null,
        stock: 32,
        image: 'images/13.jfif',
        featured: false,
        hotDeal: false,
        rating: 4.5,
        reviews: 156,
        description: 'Nest Hub Max with 10" HD screen and Google Assistant integration.',
        specs: {
            'Display': '10" HD touchscreen',
            'Camera': '6.5MP camera with auto-framing',
            'Audio': '30W stereo speaker',
            'Control': 'Google Assistant integration',
            'Video Calling': 'Google Meet, Duo'
        },
        createdAt: '2024-02-05T10:00:00Z'
    },
    {
        id: '15',
        name: 'Nintendo Switch OLED',
        slug: 'nintendo-switch-oled',
        brand: 'Nintendo',
        category: 'gaming',
        subcategory: 'consoles',
        price: 349.99,
        originalPrice: null,
        stock: 41,
        image: 'images/14.jfif',
        featured: true,
        hotDeal: false,
        rating: 4.7,
        reviews: 289,
        description: 'Nintendo Switch OLED Model with vibrant 7-inch OLED screen.',
        specs: {
            'Display': '7" OLED screen',
            'Storage': '64GB internal',
            'Battery': '4.5 - 9 hours',
            'Joy-Con': 'Included',
            'Dock': 'TV mode compatible'
        },
        createdAt: '2024-02-07T10:00:00Z'
    },
    {
        id: '16',
        name: 'Razer Blade 15',
        slug: 'razer-blade-15',
        brand: 'Razer',
        category: 'gaming',
        subcategory: 'laptops',
        price: 2199.99,
        originalPrice: 2499.99,
        stock: 15,
        image: 'images/15.jfif',
        featured: false,
        hotDeal: true,
        rating: 4.6,
        reviews: 94,
        description: 'Razer Blade 15 gaming laptop with powerful performance and premium build.',
        specs: {
            'Display': '15.6" QHD 240Hz',
            'Processor': 'Intel Core i7-13700H',
            'Graphics': 'NVIDIA GeForce RTX 4070',
            'Memory': '16GB DDR5',
            'Storage': '1TB NVMe SSD'
        },
        createdAt: '2024-02-09T10:00:00Z'
    }
];
function initializeDatabase() {
    if (!localStorage.getItem('techcad_products')) {
        localStorage.setItem('techcad_products', JSON.stringify(products));
    }
    
    if (!localStorage.getItem('techcad_users')) {
        const defaultUsers = [
            {
                id: 'admin1',
                name: 'Admin User',
                email: 'admin@techcad.com',
                phone: '+250 788 443 382',
                password: 'admin123',
                role: 'admin',
                createdAt: new Date().toISOString()
            },
            {
                id: 'user1',
                name: 'John Doe',
                email: 'john@example.com',
                phone: '+250 788 123 456',
                password: 'user123',
                role: 'user',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('techcad_users', JSON.stringify(defaultUsers));
    }
    
    if (!localStorage.getItem('techcad_orders')) {
        localStorage.setItem('techcad_orders', JSON.stringify([]));
    }
    
    if (!localStorage.getItem('techcad_categories')) {
        const categories = [
            { id: 'mobile', name: 'Mobile Devices', icon: 'fa-mobile' },
            { id: 'computers', name: 'Computers', icon: 'fa-laptop' },
            { id: 'gaming', name: 'Gaming', icon: 'fa-gamepad' },
            { id: 'smart-home', name: 'Smart Home', icon: 'fa-home' },
            { id: 'accessories', name: 'Accessories', icon: 'fa-headphones' },
            { id: 'audio', name: 'Audio', icon: 'fa-volume-up' }
        ];
        localStorage.setItem('techcad_categories', JSON.stringify(categories));
    }
}
function getProducts() {
    return JSON.parse(localStorage.getItem('techcad_products') || '[]');
}

function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === id);
}

function getProductBySlug(slug) {
    const products = getProducts();
    return products.find(p => p.slug === slug);
}

function getUsers() {
    return JSON.parse(localStorage.getItem('techcad_users') || '[]');
}

function getUserByEmail(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

function getOrders() {
    return JSON.parse(localStorage.getItem('techcad_orders') || '[]');
}

function getCategories() {
    return JSON.parse(localStorage.getItem('techcad_categories') || '[]');
}
function saveProduct(product) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === product.id);
    
    if (index > -1) {
        products[index] = product;
    } else {
        products.push(product);
    }
    
    localStorage.setItem('techcad_products', JSON.stringify(products));
    return product;
}

function deleteProduct(id) {
    const products = getProducts();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem('techcad_products', JSON.stringify(filtered));
    return true;
}

function saveUser(user) {
    const users = getUsers();
    const index = users.findIndex(u => u.id === user.id);
    
    if (index > -1) {
        users[index] = user;
    } else {
        users.push(user);
    }
    
    localStorage.setItem('techcad_users', JSON.stringify(users));
    return user;
}

function deleteUser(id) {
    const users = getUsers();
    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem('techcad_users', JSON.stringify(filtered));
    return true;
}

function saveOrder(order) {
    const orders = getOrders();
    orders.push(order);
    localStorage.setItem('techcad_orders', JSON.stringify(orders));
    return order;
}
function searchProducts(query) {
    const products = getProducts();
    const searchTerm = query.toLowerCase();
    
    return products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
}

function filterProducts(filters) {
    const products = getProducts();
    let filtered = products;
    
    if (filters.category) {
        filtered = filtered.filter(p => p.category === filters.category);
    }
    
    if (filters.brand) {
        filtered = filtered.filter(p => p.brand === filters.brand);
    }
    
    if (filters.minPrice) {
        filtered = filtered.filter(p => p.price >= filters.minPrice);
    }
    
    if (filters.maxPrice) {
        filtered = filtered.filter(p => p.price <= filters.maxPrice);
    }
    
    if (filters.rating) {
        filtered = filtered.filter(p => p.rating >= filters.rating);
    }
    
    if (filters.inStock) {
        filtered = filtered.filter(p => p.stock > 0);
    }
    
    return filtered;
}

function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch (sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'newest':
            return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        case 'rating':
            return sorted.sort((a, b) => b.rating - a.rating);
        case 'popular':
        default:
            return sorted.sort((a, b) => b.reviews - a.reviews);
    }
}
function getProductStats() {
    const products = getProducts();
    
    return {
        total: products.length,
        totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
        outOfStock: products.filter(p => p.stock === 0).length,
        lowStock: products.filter(p => p.stock > 0 && p.stock < 10).length,
        featured: products.filter(p => p.featured).length,
        hotDeals: products.filter(p => p.hotDeal).length
    };
}

function getUserStats() {
    const users = getUsers();
    
    return {
        total: users.length,
        admins: users.filter(u => u.role === 'admin').length,
        regular: users.filter(u => u.role === 'user').length,
        recent: users.filter(u => {
            const joinDate = new Date(u.createdAt);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            return joinDate > thirtyDaysAgo;
        }).length
    };
}

function getOrderStats() {
    const orders = getOrders();
    
    return {
        total: orders.length,
        totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
        pending: orders.filter(o => o.status === 'pending').length,
        processing: orders.filter(o => o.status === 'processing').length,
        completed: orders.filter(o => o.status === 'completed').length,
        recent: orders.filter(o => {
            const orderDate = new Date(o.date);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            return orderDate > thirtyDaysAgo;
        }).length
    };
}
initializeDatabase();
window.db = {
    getProducts,
    getProductById,
    getProductBySlug,
    getUsers,
    getUserByEmail,
    getOrders,
    getCategories,
    saveProduct,
    deleteProduct,
    saveUser,
    deleteUser,
    saveOrder,
    searchProducts,
    filterProducts,
    sortProducts,
    getProductStats,
    getUserStats,
    getOrderStats
};
