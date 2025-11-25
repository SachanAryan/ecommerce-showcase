// E-commerce Showcase - Interactive Shopping Features

// Shopping cart functionality
let cartCount = 3; // Initial cart count
const cartBtn = document.querySelector('.cart-btn');
const cartCountElement = document.querySelector('.cart-count');

// Add to cart functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Increment cart count
        cartCount++;
        cartCountElement.textContent = cartCount;
        
        // Add animation to cart button
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartBtn.style.transform = '';
        }, 200);
        
        // Change button text temporarily
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.style.background = 'var(--secondary)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 1500);
        
        // Show notification
        showNotification('Product added to cart!');
    });
});

// Filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.textContent.trim();
        
        // Filter products (simple animation)
        productCards.forEach(card => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 150);
        });
    });
});

// Sort functionality
const sortSelect = document.querySelector('.sort-select');
sortSelect.addEventListener('change', (e) => {
    const sortValue = e.target.value;
    
    // Animate products
    productCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                card.style.transform = '';
            }, 200);
        }, index * 50);
    });
    
    console.log(`Sorting by: ${sortValue}`);
});

// Search bar functionality
const searchInput = document.querySelector('.search-bar input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        console.log(`Searching for: ${searchTerm}`);
        
        // Simple search animation
        productCards.forEach(card => {
            const productName = card.querySelector('.product-name').textContent.toLowerCase();
            if (productName.includes(searchTerm) || searchTerm === '') {
                card.style.display = '';
                card.style.animation = 'fadeIn 0.3s ease';
            } else {
                card.style.opacity = '0.3';
            }
        });
    });
}

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        
        showNotification(`Thanks for subscribing with ${email}!`);
        newsletterForm.querySelector('input').value = '';
    });
}

// Product card hover effects
productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.3s ease';
    });
});

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);

// Console message
console.log('🛍️ ShopHub - E-commerce Platform');
console.log('Shopping features loaded successfully!');
console.log(`Current cart items: ${cartCount}`);
