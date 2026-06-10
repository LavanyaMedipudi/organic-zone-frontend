const userEmail =
    localStorage.getItem("userEmail");

const userRole =
    localStorage.getItem("userRole");

if(!userEmail){

    window.location.href = "login.html";

}

if(userRole !== "FARMER"){

    window.location.href = "products.html";

}

document.getElementById("profileEmail")
    .textContent = userEmail;

fetch(
    `http://localhost:8080/products/farmer/${userEmail}`
)

.then(response => response.json())

.then(products => {

    const container =
        document.getElementById("productContainer");

    if(products.length === 0){

        container.innerHTML = `
            <div class="alert alert-info">
                No products added yet.
            </div>
        `;

        return;

    }

    products.forEach(product => {

        container.innerHTML += `

        <div class="product-card">

            <h4>${product.name}</h4>

            <p>
                Category:
                ${product.category}
            </p>

            <p>
                Quantity:
                ${product.quantity}
            </p>

            <p>
                Price:
                ₹${product.price}
            </p>

        </div>

        `;

    });

})

.catch(error => {

    console.error(error);

    document.getElementById("productContainer")
        .innerHTML =
        "<h4>Failed to load products</h4>";

});

function logout(){

    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");

    window.location.href = "login.html";
}