const sideCart = document.getElementById('side-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartBtn = document.getElementById('cart');
const closeCartBtn = document.getElementById('close-cart');

cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    sideCart.classList.add('active');
    cartOverlay.classList.add('active');
});

closeCartBtn.addEventListener('click', () => {
    sideCart.classList.remove('active');
    cartOverlay.classList.remove('active');
});

cartOverlay.addEventListener('click', () => {
    sideCart.classList.remove('active');
    cartOverlay.classList.remove('active');
});