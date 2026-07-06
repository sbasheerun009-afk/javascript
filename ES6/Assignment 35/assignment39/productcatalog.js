// const products = [
//     {
//     id : 1,
//     name:"Laptop",
//     category : "Electronics",
//     price : 50000 },
//     {
//     id : 2,
//     name : "smartTV",
//     category :"Electronics",
//     price : 30000},
//     {
//     id : 3,
//     name : "Notebook",
//     category : "Stationery",
//     price : 30
//     },
//     {
//     id : 4,
//     name: "watch",
//     category : "Accessories",
//     price : 1000,
//     },
//     {
//     id : 5,
//     name : "Mobilephone",
//     category : "Electronics",
//     price : 2000,
//     },
// {
//     id : 6,
//     name : "pen",
//     category : "Stationery",
//     price : 10,
// },
//     {
//     id : 7,
//     name : "School bag",
//     category : "Accessories",
//     price : 500
// }]
// products.forEach((product)=>{
//     const card = document.createElement("div")
//     card.className = "card";
//     const productContainer = document.getElementById("products");
//     card.innerHTML = `
//         <h3>${product.name}</h3>
//         <p><strong>ID:</strong> ${product.id}</p>
//         <p><strong>Category:</strong> ${product.category}</p>
//         <p><strong>Price:</strong> ₹${product.price}</p>
//     `;

//     productContainer.appendChild(card);


// })

const products = [
    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 50000
    },
    {
        id: 2,
        name: "Smart TV",
        category: "Electronics",
        price: 30000
    },
    {
        id: 3,
        name: "Notebook",
        category: "Stationery",
        price: 30
    },
    {
        id: 4,
        name: "Watch",
        category: "Accessories",
        price: 1000
    },
    {
        id: 5,
        name: "Mobile Phone",
        category: "Electronics",
        price: 20000
    },
    {
        id: 6,
        name: "Pen",
        category: "Stationery",
        price: 10
    },
    {
        id: 7,
        name: "School Bag",
        category: "Accessories",
        price: 500
    },
    {
        id: 8,
        name: "Mouse",
        category: "Electronics",
        price: 700
    },
    {
        id: 9,
        name: "Keyboard",
        category: "Electronics",
        price: 1200
    },
    {
        id: 10,
        name: "Calculator",
        category: "Stationery",
        price: 800
    }
];
// Select HTML Elements
const productContainer = document.getElementById("products");
const searchBox = document.getElementById("search");

const allBtn = document.getElementById("all");
const electronicsBtn = document.getElementById("electronics");
const stationeryBtn = document.getElementById("stationery");
const accessoriesBtn = document.getElementById("accessories");

// Function to Display Products
function displayProducts(productList) {

    // Clear old cards
    productContainer.innerHTML = "";

    // Create cards
    productList.forEach((product) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h2>${product.name}</h2>
            <p><strong>ID:</strong> ${product.id}</p>
            <p><strong>Category:</strong> ${product.category}</p>
            <p><strong>Price:</strong> ₹${product.price}</p>
        `;

        productContainer.appendChild(card);

    });

}

// Display All Products
displayProducts(products);

// Search Products
searchBox.addEventListener("input", function () {

    const searchText = searchBox.value.toLowerCase();

    const filteredProducts = products.filter((product) => {
        return product.name.toLowerCase().includes(searchText);
    });

    displayProducts(filteredProducts);

});

// All Button
allBtn.addEventListener("click", function () {
    displayProducts(products);
});

// Electronics Button
electronicsBtn.addEventListener("click", function () {

    const electronics = products.filter((product) => {
        return product.category === "Electronics";
    });

    displayProducts(electronics);

});

// Stationery Button
stationeryBtn.addEventListener("click", function () {

    const stationery = products.filter((product) => {
        return product.category === "Stationery";
    });

    displayProducts(stationery);

});

// Accessories Button
accessoriesBtn.addEventListener("click", function () {

    const accessories = products.filter((product) => {
        return product.category === "Accessories";
    });

    displayProducts(accessories);

});