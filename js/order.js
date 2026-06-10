const userEmail =
    localStorage.getItem("userEmail");

const userRole =
    localStorage.getItem("userRole");

if(!userEmail){

    window.location.href =
        "login.html";

}

if(userRole === "FARMER"){

    window.location.href =
        "my-products.html";

}

document.addEventListener("DOMContentLoaded", () => {

    const profileEmail =
        document.getElementById("profileEmail");

    if(profileEmail){

        profileEmail.textContent =
            userEmail;

    }

});

document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("productId");

    if (!productId) {
        alert("Invalid product selected");
        return;
    }

    const quantityInput = document.getElementById("quantity");
    const totalPriceInput = document.getElementById("totalPrice");
    const orderBtn = document.querySelector("button[type='submit']");

    let productPrice = 0;
    let availableStock = 0;

    //  Hide button initially
    orderBtn.style.display = "none";

    //  Fetch product details
    fetch(`http://localhost:8080/products/${productId}`)
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(product => {
            productPrice = product.price;
            availableStock = product.quantity;
        })
        .catch(() => {
            alert("Failed to load product");
        });

    //  Quantity validation
    quantityInput.addEventListener("input", () => {
        const qty = Number(quantityInput.value);

        if (qty > 0 && qty <= availableStock) {
            totalPriceInput.value = qty * productPrice;
            orderBtn.style.display = "block";   // ✅ SHOW
        } else {
            totalPriceInput.value = "";
            orderBtn.style.display = "none";    // ❌ HIDE
        }
    });

    //  Submit order
    document.getElementById("orderForm").addEventListener("submit", e => {
        e.preventDefault();

        const order = {
            productId: productId,
            buyerEmail: localStorage.getItem("userEmail"),
            quantity: Number(quantityInput.value)
        };

        fetch("http://localhost:8080/orders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(order)
        })
        .then(res => {
            if (!res.ok) throw new Error();
            alert("Order placed successfully");
            window.location.href = "products.html";
        })
        .catch(() => alert("Order failed"));
    });

});

function logout(){

    localStorage.removeItem("userEmail");

    localStorage.removeItem("userRole");

    window.location.href =
        "login.html";

}

