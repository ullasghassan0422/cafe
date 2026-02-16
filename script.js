let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();

    // Provide tactile feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = '✓';
    btn.style.background = '#2E7D32';

    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = '#4B2C20';
    }, 800);
}

function updateCartUI() {
    const cartElement = document.getElementById('bottom-cart');
    const countElement = document.getElementById('cart-count');
    const totalElement = document.getElementById('cart-total');

    if (cart.length > 0) {
        cartElement.style.display = 'flex';

        let total = 0;
        cart.forEach(item => total += item.price);

        countElement.innerText = `${cart.length} ${cart.length === 1 ? 'Item' : 'Items'}`;
        totalElement.innerText = `Total: ₹${total}`;
    } else {
        cartElement.style.display = 'none';
    }
}

function placeOrder() {
    if (cart.length === 0) return;

    // Save to local storage for the checkout page
    localStorage.setItem('tindi_cart', JSON.stringify(cart));

    // Smooth transition to checkout page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';

    setTimeout(() => {
        window.location.href = 'checkout.html';
    }, 500);
}

function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Ensure cart starts hidden
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
});
