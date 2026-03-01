/**
 * Threadx - Shopping Cart Logic
 */

let cart = JSON.parse(localStorage.getItem('threadx_cart')) || [];

function addToCart(product, name, price, image) {
    let productObj;

    // Support both addToCart({obj}) and addToCart(id, name, price, image)
    if (typeof product === 'object' && product !== null) {
        productObj = product;
    } else {
        productObj = {
            id: product,
            name: name,
            price: price,
            image: image
        };
    }

    const existingProductIndex = cart.findIndex(item => item.id === productObj.id);

    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += 1;
    } else {
        cart.push({
            ...productObj,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showToast(`${productObj.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart(); // Re-render if we are on the cart page
}

function updateQuantity(productId, delta) {
    const index = cart.findIndex(item => item.id === productId);
    if (index > -1) {
        cart[index].quantity += delta;
        if (cart[index].quantity < 1) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartCount();
            renderCart();
        }
    }
}

function saveCart() {
    localStorage.setItem('threadx_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countDisplay = document.getElementById('cart-count-display');
    if (countDisplay) {
        countDisplay.innerText = totalCount;
    }
}

function showToast(message) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.innerText = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Initial count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    if (window.location.pathname === '/cart') {
        renderCart();
    }

    // Global listener for data-attribute based add to cart
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-to-cart-handle');
        if (btn) {
            const id = parseInt(btn.getAttribute('data-id'));
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            const image = btn.getAttribute('data-image');

            if (id && name && price && image) {
                addToCart(id, name, price, image);
            }
        }
    });
});

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    const totalDisplay = document.getElementById('cart-total-display');
    const subtotalDisplay = document.getElementById('cart-subtotal');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 0;">
                <i class="fa-solid fa-basket-shopping" style="font-size: 4rem; color: #eee; margin-bottom: 20px;"></i>
                <p style="font-size: 1.25rem; color: var(--text-muted);">Your cart is feeling light.</p>
                <a href="/shop" class="btn btn-primary" style="margin-top: 25px;">Return to Shop</a>
            </div>
        `;
        if (totalDisplay) totalDisplay.innerText = "$0.00";
        if (subtotalDisplay) subtotalDisplay.innerText = "$0.00";
        return;
    }

    let cartHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="quantity-control">
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span style="font-weight: 700;">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        <button onclick="removeFromCart(${index})" style="margin-left: auto; background: none; border: none; color: #e74c3c; cursor: pointer; font-size: 0.9rem; font-weight: 600;">
                            <i class="fa-solid fa-trash-can"></i> Remove
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = cartHTML;
    if (totalDisplay) totalDisplay.innerText = `$${total.toFixed(2)}`;
    if (subtotalDisplay) subtotalDisplay.innerText = `$${total.toFixed(2)}`;
}
