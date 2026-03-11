const catalogProduse = {
    "shortRound": {
        name: "Short Round Nails",
        price: 15.99,
        imagini: [
            "https://doobysnails.com/cdn/shop/files/baby-pink-gloss-short-almondshort-almond-948435.jpg?v=1749891728",
            "https://www.gosupps.com/media/catalog/product/6/1/61f8zL8ZhXL.jpg"
        ]
    },
    "leopard": {
        name: "Leopard Print Nails",
        price: 18.99,
        imagini: [
            "https://i.etsystatic.com/41301643/r/il/a8df49/6336405131/il_500x500.6336405131_cdo7.jpg",
            "https://i.pinimg.com/736x/81/7e/b0/817eb07ca781b90c1c2ddf248e1d831b.jpg"
        ]
    },
    "milky": {
        name: "Milky White Nails",
        price: 14.99,
        imagini: [
            "https://shangmengnails.com/cdn/shop/files/Milky_White_Almond_Press_on_Nails_Medium_175c06e2-3bf4-4608-9fcf-cb4ab7deb147.jpg?v=1752486532",
            "https://greenweddingshoes.com/wp-content/uploads/2024/03/simple-almond-shaped-milky-nails-with-white-polish-color-thumb.jpg"
        ]
    },
    "pink": {
        name: "Pink Nails",
        price: 14.99,
        imagini: [
            "https://www.glamnetic.com/cdn/shop/files/2024_02_SpringBloomUGC_ThinkPink.jpg?v=1762201312&width=2048",
            "https://www.iwdecor.com/wp-content/uploads/2026/02/5.webp"
        ]
    },
    "nude": {
        name: "Nude Nails",
        price: 15.99,
        imagini: [
            "https://m.media-amazon.com/images/I/61RIEzyn2cL._AC_UF1000,1000_QL80_.jpg",
            "https://img.kwcdn.com/product/fancy/01aa2d8d-1809-45b9-bc17-300028107689.jpg?imageMogr2/auto-orient|imageView2/2/w/800/q/70/format/webp"
        ]
    },
    "red": {
        name: "Red Nails",
        price: 13.99,
        imagini: [
            "https://www.gosupps.com/media/catalog/product/6/1/61xEx_8U9sL.jpg",
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl_2mX2CPCAi8LZgJtSdDKPVnSRyA8xDmTtBCBXYzBLH7m6ddB"
        ]
    }
};

let cart = [];
let indexCurent = 0;

const sideCart = document.getElementById('side-cart');
const cartOverlay = document.getElementById('cart-overlay');
const cartBtn = document.getElementById('cart');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-item'); 
const cartTotalElement = document.getElementById('cart-total');
const quantityInput = document.getElementById('quantity');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const track = document.getElementById('product-images-track');


const params = new URLSearchParams(window.location.search);
const produsId = params.get('produs');
const currentProduct = catalogProduse[produsId];

if (currentProduct) {
    document.getElementById('product-name').textContent = currentProduct.name;
    document.getElementById('product-price').textContent = `${currentProduct.price.toFixed(2)} USD`;

    track.innerHTML = "";
    currentProduct.imagini.forEach((link) => {
        const slide = document.createElement('div');
        slide.className = 'prod-card';
        const img = document.createElement('img');
        img.src = link;
        slide.appendChild(img);
        track.appendChild(slide);
    });
}

document.querySelector('.next-btn').addEventListener('click', () => {
    if (currentProduct && indexCurent < currentProduct.imagini.length - 1) {
        indexCurent++;
        track.style.transform = `translateX(-${indexCurent * 100}%)`;
    }
});

document.querySelector('.prev-btn').addEventListener('click', () => {
    if (indexCurent > 0) {
        indexCurent--;
        track.style.transform = `translateX(-${indexCurent * 100}%)`;
    }
});

const tabs = document.querySelectorAll('.tab-btn');
const panes = document.querySelectorAll('.tab-pane');

tabs.forEach(button => {
    button.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));
        button.classList.add('active');
        document.getElementById(button.dataset.target).classList.add('active');
    });
});

function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-items'; 
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width:70px; height:70px; object-fit:cover;">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>${item.price.toFixed(2)} USD</p>
                <div class="item-quantity-display">Qty: ${item.quantity}</div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });
    cartTotalElement.textContent = `${total.toFixed(2)} USD`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

addToCartBtn.addEventListener('click', () => {
    
    const qty = parseInt(quantityInput.value);
    let existing = cart.find(item => item.name === currentProduct.name);

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({
            name: currentProduct.name,
            price: currentProduct.price,
            image: currentProduct.imagini[0],
            quantity: qty
        });
    }

    updateCartUI();
    sideCart.classList.add('active');
    cartOverlay.classList.add('active');
});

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