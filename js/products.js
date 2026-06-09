const productList = document.getElementById("productList");

fetch("http://localhost:8080/products")
    .then(response => response.json())
    .then(products => {

        productList.innerHTML = "";

        products.forEach(product => {

            productList.innerHTML += `
            <div class="product-card">

                <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600"
                    class="product-image"
                    alt="Organic Product">

                <div class="product-body">

                    <div class="product-title">
                        ${product.name}
                    </div>

                    <p>Category: ${product.category}</p>

                    <p>Available Quantity: ${product.quantity}</p>

                    <div class="product-price">
                        ₹${product.price}
                    </div>

                    <button
                        class="buy-btn"
                        onclick="window.location.href='order.html?productId=${product.id}'">
                        Buy Now
                    </button>

                </div>

            </div>`;
        });

    })
    .catch(error => {
        console.error("Error loading products:", error);
        productList.innerHTML =
            "<h3>Failed to load products</h3>";
    });