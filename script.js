let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productName, price) {
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    saveCart();
    updateCart();
    alert(`${productName} added to cart!`);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCart();
}

function updateCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountElement = document.querySelector('.cart-count');
    const totalPriceElement = document.getElementById('total-price');
    
    // Update cart count on all pages
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = `(${totalItems})`;
    }
    
    // Only update cart items if on cart page
    if (!cartItemsContainer || !totalPriceElement) {
        return;
    }
    
    // Update cart items display
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty!</p>
                <p class="empty-cart-message">Start ordering to add items to your cart</p>
                <button class="cta-button" onclick="window.location.href='product.html'">Continue Ordering</button>
            </div>
        `;
        totalPriceElement.textContent = '0';
        return;
    }
    
    let cartHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <br>
                    $${item.price} x ${item.quantity}
                </div>
                <div>
                    <strong>$${itemTotal}</strong>
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
    });
    
    cartItemsContainer.innerHTML = cartHTML;
    totalPriceElement.textContent = total;
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    // Show success message
    cartItemsContainer.innerHTML = `
        <div class="checkout-success">
            <div class="success-icon">✓</div>
            <h2>Thank You for Shopping!</h2>
            <p class="success-message">Your order has been placed successfully!</p>
            <p class="order-total">Order Total: $${total}</p>
            <p class="order-details">We appreciate your business and hope to see you again soon!</p>
            <button class="cta-button" onclick="window.location.href='products.html'">Continue Shopping</button>
        </div>
    `;
    totalPriceElement.textContent = '0';

    cart = [];
    saveCart();
    updateCart();
}

// Contact form submission
function submitForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    alert(`Thank you ${name}! Your message has been sent. We'll get back to you at ${email} soon!`);
    
    // Reset form
    event.target.reset();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCart();
});