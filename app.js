// --- 1. Authentication Check & Greeting ---
const savedUser = JSON.parse(localStorage.getItem('foodieUser'));

if (!savedUser) {
    window.location.href = 'login.html';
} else {
    const greetingElement = document.getElementById('user-greeting');
    if (greetingElement) {
        const firstName = savedUser.name.split(' ')[0]; 
        greetingElement.innerText = '👋 Hi, ' + firstName;
    }
}
// The Menu Data
const menuItems = [
    { id: 1, name: "Double Beef Burger", price: 9.67, image: "images/burger.png" },
    { id: 2, name: "Veggie Pizza", price: 10.99, image: "images/pizza.png" },
    { id: 3, name: "Crispy Fried Chicken", price: 13.45, image: "images/fried-chicken.png" },
    { id: 4, name: "Chicken Roll", price: 7.50, image: "images/chicken-roll.png" },
    { id: 5, name: "Classic Lasagna", price: 14.20, image: "images/lasagna.png" },
    { id: 6, name: "Club Sandwich", price: 6.50, image: "images/sandwich.png" },
    { id: 7, name: "Italian Spaghetti", price: 12.00, image: "images/spaghetti.png" },
    { id: 8, name: "Crispy Spring Roll", price: 5.99, image: "images/spring-roll.png" }
];

let cart = [];

// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartIcon = document.getElementById('cart-icon');
const closeCartBtn = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartCountElements = document.querySelectorAll('.cart-count');

// 1. Render Menu Items to the Screen
function renderMenu() {
    menuItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>$${item.price.toFixed(2)}</p>
            <button onclick="addToCart(${item.id})">Add to Cart</button>
        `;
        menuGrid.appendChild(card);
    });
}

// 2. Add Item to Cart
window.addToCart = function(id) {
    const item = menuItems.find(i => i.id === id);
    const existingItem = cart.find(i => i.id === id);
    
    if(existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCart();
    cartSidebar.classList.add('active'); // Pop open the cart
    overlay.classList.add('active');
}

// 3. Update Cart UI and Total
function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });

    cartTotalElement.innerText = total.toFixed(2);
    cartCountElements.forEach(el => el.innerText = count);
}

// 4. Open/Close Cart Sidebar
cartIcon.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    overlay.classList.add('active');
});

closeCartBtn.addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);

function closeCart() {
    cartSidebar.classList.remove('active');
    overlay.classList.remove('active');
}

renderMenu();