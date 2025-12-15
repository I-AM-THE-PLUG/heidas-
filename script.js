// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.querySelector('i').classList.add('fa-bars');
            menuToggle.querySelector('i').classList.remove('fa-times');
        });
    });
}

// Portfolio Data
const portfolioItems = [
    { id: 1, category: 'suits', title: 'Bespoke Navy Suit', desc: 'Wool suit with peak lapels, hand-stitched details' },
    { id: 2, category: 'suits', title: 'Charcoal Tweed', desc: 'Three-piece tweed suit for winter elegance' },
    { id: 3, category: 'shirts', title: 'French Cuff Shirt', desc: 'White cotton with mother of pearl buttons' },
    { id: 4, category: 'shirts', title: 'Denim Work Shirt', desc: 'Custom fit denim with reinforced stitching' },
    { id: 5, category: 'alterations', title: 'Slim Fit Alteration', desc: 'Jacket waist suppression for modern fit' },
    { id: 6, category: 'alterations', title: 'Trouser Hemming', desc: 'Professional hem adjustment with original finish' },
];

// Display Portfolio Items
function displayPortfolioItems(filter = 'all') {
    const portfolioGrid = document.getElementById('portfolioGrid');
    if (!portfolioGrid) return;
    
    portfolioGrid.innerHTML = '';
    
    const filteredItems = filter === 'all' 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === filter);
    
    filteredItems.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.innerHTML = `
            <div class="portfolio-img">
                <i class="fas fa-${item.category === 'suits' ? 'vest' : item.category === 'shirts' ? 'tshirt' : 'ruler-combined'}"></i>
            </div>
            <div class="portfolio-info">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Portfolio Filter
const filterButtons = document.querySelectorAll('.filter-btn');
if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filter = button.getAttribute('data-filter');
            displayPortfolioItems(filter);
        });
    });
    
    // Initialize portfolio
    displayPortfolioItems();
}

// Featured Products Data
const featuredProducts = [
    {
        id: 1,
        name: 'Silk Pocket Square',
        price: 45.00,
        originalPrice: 55.00,
        description: 'Hand-rolled silk pocket square in various patterns',
        badge: 'BEST SELLER',
        category: 'accessories'
    },
    {
        id: 2,
        name: 'Leather Belt',
        price: 85.00,
        description: 'Full-grain leather, brass buckle, adjustable',
        badge: 'NEW',
        category: 'accessories'
    },
    {
        id: 3,
        name: 'Tie Bar Set',
        price: 65.00,
        description: 'Set of 3 tie bars in gold, silver, and gunmetal finishes',
        badge: 'LIMITED',
        category: 'accessories'
    },
    {
        id: 4,
        name: 'Tailoring Gift Certificate',
        price: 100.00,
        description: 'Redeemable for any tailoring service or product',
        badge: 'POPULAR',
        category: 'gifts'
    }
];

// Display Featured Products
function displayFeaturedProducts() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = '';
    
    featuredProducts.forEach(product => {
        const featuredItem = document.createElement('div');
        featuredItem.className = 'featured-item';
        featuredItem.innerHTML = `
            ${product.badge ? `<div class="featured-badge">${product.badge}</div>` : ''}
            <div class="featured-img">
                <i class="fas fa-gift"></i>
            </div>
            <div class="featured-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="featured-price">
                    GHS ${product.price.toFixed(2)}
                    ${product.originalPrice ? `<span class="original-price">GHS ${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <div class="featured-buttons">
                    <button class="btn-primary" onclick="addToCartFromHomepage(${product.id})">Add to Cart</button>
                    <a href="shop.html" class="btn-secondary">View Details</a>
                </div>
            </div>
        `;
        featuredGrid.appendChild(featuredItem);
    });
}

// Initialize featured products
if (document.getElementById('featuredGrid')) {
    displayFeaturedProducts();
}

// Add to Cart from Homepage
function addToCartFromHomepage(productId) {
    const product = featuredProducts.find(p => p.id === productId);
    if (!product) return;
    
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
    
    // Redirect to shop page
    setTimeout(() => {
        window.location.href = 'shop.html';
    }, 1500);
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (!cartCount) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--primary);
        color: white;
        padding: 15px 25px;
        border-radius: 2px;
        z-index: 1002;
        animation: slideIn 0.3s ease;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = contactForm.querySelector('input[type="text"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const service = contactForm.querySelector('select').value;
        
        if (!name || !phone || !service) {
            alert('Please fill in all required fields marked with *');
            return;
        }
        
        // Create WhatsApp message
        const message = `Hello! My name is ${name}. I'm interested in: ${service}. My phone number is: ${phone}.`;
        const whatsappUrl = `https://wa.me/233201276381?text=${encodeURIComponent(message)}`;
        
        // Show success message
        showNotification('Message prepared! Opening WhatsApp...');
        
        // Open WhatsApp after a short delay
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
        }, 1000);
        
        // Reset form
        contactForm.reset();
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') === '#') return;
        
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});