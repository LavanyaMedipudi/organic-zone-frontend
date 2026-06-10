const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();

        if(text.includes(value)){
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

const productList = document.getElementById("productList");

fetch("http://localhost:8080/products")

    .then(response => response.json())

    .then(products => {

        productList.innerHTML = "";

        products.forEach(product => {

            productList.innerHTML += `

            <div class="product-card">

                <img
                    src="${product.imageUrl}"
                    class="product-image"
                    alt="${product.name}">

                <div class="product-body">

                    <div class="product-title">
                        ${product.name}
                    </div>

                    <p>
                        Category: ${product.category}
                    </p>

                    <p>
                        Sold By:
                        ${product.farmerEmail}
                    </p>

                    <p>
                        Available Quantity: ${product.quantity}
                    </p>

                    <div class="product-price">
                        ₹${product.price}
                    </div>

                    ${product.quantity > 0 ?
`
                    <div class="d-flex gap-2 mt-3">

                        <button
                            class="btn btn-success w-50"
                            onclick="addToCart(${product.id})">

                            Add To Cart

                        </button>

                        <button
                            class="btn btn-warning w-50"
                            onclick="buyNow(${product.id})">

                            Buy Now

                        </button>

                    </div>
                    `
                    :
                    `
                    <button
                        class="btn btn-secondary w-100"
                        disabled>

                        Out Of Stock

                    </button>
                    `
                    }

                </div>

            </div>

            `;

        });

    })

    .catch(error => {

        console.error("Error loading products:", error);

        productList.innerHTML =
            "<h3>Failed to load products</h3>";

    });

function addToCart(productId){

    const userEmail =
        localStorage.getItem("userEmail");

    if(!userEmail){

        alert("Please login first");
        return;

    }

    const quantity =
        prompt("Enter quantity:");

    if(
        quantity === null ||
        quantity === "" ||
        Number(quantity) <= 0
    ){
        return;
    }

    const cartKey =
        "cart_" + userEmail;

    let cart =
        JSON.parse(localStorage.getItem(cartKey)) || [];

    fetch(`http://localhost:8080/products/${productId}`)
    .then(res => res.json())
    .then(product => {

        if(Number(quantity) > product.quantity){

            alert(
                "Only " +
                product.quantity +
                " items available"
            );

            return;
        }

        product.cartQuantity =
            Number(quantity);

        cart.push(product);

        localStorage.setItem(
            cartKey,
            JSON.stringify(cart)
        );

        alert(
            quantity +
            " item(s) added to cart"
        );

    });

}

function buyNow(productId){

    window.location.href =
        `order.html?productId=${productId}`;

}

const userEmail =
    localStorage.getItem("userEmail");

const userRole =
    localStorage.getItem("userRole");

if(!userEmail){
    window.location.href =
        "login.html";
}

const profileEmail =
    document.getElementById("profileEmail");

if(profileEmail){

    profileEmail.textContent =
        userEmail;

}

if(
    userRole &&
    userRole.toUpperCase() === "FARMER"
){

    const farmerNav =
        document.getElementById("farmerNav");

    if(farmerNav){

        farmerNav.style.display =
            "block";

    }

}else{

    const buyerNav =
        document.getElementById("buyerNav");

    if(buyerNav){

        buyerNav.style.display =
            "block";

    }

}

const cartKey =
    "cart_" + userEmail;

const cart =
    JSON.parse(localStorage.getItem(cartKey)) || [];

const cartCount =
    document.getElementById("cartCount");

if(cartCount){

    cartCount.textContent =
        cart.length;

}