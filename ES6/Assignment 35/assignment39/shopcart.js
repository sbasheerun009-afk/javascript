const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1200 },
    { id: 4, name: "Headphones", price: 2000 }
];

let cart = [];
function displayProducts() {

    let data = "";

    products.forEach(product => {

        data += `
            <p>
                ${product.name} - ₹${product.price}
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </p>
        `;

    });

    document.getElementById("products").innerHTML = data;
}
function addToCart(id) {

    let item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    }
    else {

        let product = products.find(product => product.id === id);

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });

    }

    displayCart();
}
function displayCart() {

    let rows = "";

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {

        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        rows += `
        <tr>

            <td>${item.name}</td>

            <td>₹${item.price}</td>

            <td>
                <button onclick="decrease(${item.id})">-</button>

                ${item.quantity}

                <button onclick="increase(${item.id})">+</button>
            </td>

            <td>₹${item.price * item.quantity}</td>

            <td>
                <button onclick="removeProduct(${item.id})">
                    Remove
                </button>
            </td>

        </tr>
        `;

    });

    document.getElementById("cart").innerHTML = rows;
    document.getElementById("items").textContent = totalItems;
    document.getElementById("price").textContent = totalPrice;
}
function increase(id) {

    let item = cart.find(product => product.id === id);

    item.quantity++;

    displayCart();

}
function decrease(id) {

    let item = cart.find(product => product.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    }
    else {
        removeProduct(id);
    }

    displayCart();

}
function removeProduct(id) {

    cart = cart.filter(product => product.id !== id);

    displayCart();

}

displayProducts();