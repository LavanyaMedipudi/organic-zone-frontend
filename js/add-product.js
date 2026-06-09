document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("productForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const product = {
      name: document.getElementById("name").value,
      category: document.getElementById("category").value,
      price: Number(document.getElementById("price").value),
      quantity: Number(document.getElementById("quantity").value),
      farmerEmail: document.getElementById("farmerEmail").value
    };

    fetch("http://localhost:8080/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    })
    .then(res => {
      if (!res.ok) throw new Error("Failed");
      return res.json();
    })
    .then(() => {
      alert("Product added successfully");
      window.location.href = "products.html";
    })
    .catch(err => {
      console.error(err);
      alert("Error adding product");
    });
  });
});



