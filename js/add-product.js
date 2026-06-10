document.addEventListener("DOMContentLoaded", () => {

    const userEmail =
        localStorage.getItem("userEmail");

    const userRole =
        localStorage.getItem("userRole");

    if(!userEmail){
        window.location.href = "login.html";
        return;
    }

    if(userRole !== "FARMER"){
        window.location.href = "products.html";
        return;
    }

    const profileEmail =
        document.getElementById("profileEmail");

    if(profileEmail){
        profileEmail.textContent = userEmail;
    }

    const form =
        document.getElementById("productForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const product = {
            name: document.getElementById("name").value,
            category: document.getElementById("category").value,
            price: Number(document.getElementById("price").value),
            quantity: Number(document.getElementById("quantity").value),
            imageUrl: document.getElementById("imageUrl").value,
            farmerEmail: localStorage.getItem("userEmail")
        };

        fetch("http://localhost:8080/products", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(product)

        })

        .then(res => {

            if (!res.ok)
                throw new Error("Failed");

            return res.json();

        })

        .then(() => {

            alert("Product added successfully");

            window.location.href = "my-products.html";

        })

        .catch(err => {

            console.error(err);

            alert("Error adding product");

        });

    });

});

function logout(){

    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");

    window.location.href = "login.html";
}