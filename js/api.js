const BASE_URL = "http://localhost:8080";

console.log("api.js loaded");

function fetchProducts() {
    fetch(BASE_URL + "/products")
        .then(response => response.json())
        .then(data => {
            console.log("Products received:", data);

            const productList = document.getElementById("productList");
            productList.innerHTML = "";

            data.forEach(product => {
                const div = document.createElement("div");
                div.style.border = "1px solid #ccc";
                div.style.margin = "10px";
                div.style.padding = "10px";
                div.innerHTML = `
                    <h3>${product.name}</h3>
                    <p>Category: ${product.category}</p>
                    <p>Price: ₹${product.price}</p>
                    <p>Quantity: ${product.quantity}</p>
                    <p>Farmer: ${product.farmerEmail}</p>
                `;
                productList.appendChild(div);
            });
        })
        .catch(error => {
            console.error("Error fetching products:", error);
        });
}

