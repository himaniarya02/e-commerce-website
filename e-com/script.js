const products = [
    { id: 1, name: "Red Shoes", price: 1999, img: "https://via.placeholder.com/200x150?text=Red+Shoes" },
    { id: 2, name: "Blue Jacket", price: 2999, img: "https://via.placeholder.com/200x150?text=Blue+Jacket" },
    { id: 3, name: "Smart Watch", price: 4999, img: "https://via.placeholder.com/200x150?text=Smart+Watch" },
    { id: 4, name: "Backpack", price: 999, img: "https://via.placeholder.com/200x150?text=Backpack" },
];

const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");

// Load products
function displayProducts() {
    products.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(productCard);
    });
}

// Add to cart functionality
let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    cartCount.innerText = cart.length;

    // Save cart in localStorage (optional for portfolio demo)
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.name} added to cart!`);
}

// Initialize
displayProducts();
