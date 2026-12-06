
// ===================================
// LA VIE D'ÈRIA - CHECKOUT JAVASCRIPT
// ===================================


// Marrim produktet nga shporta
let cart = JSON.parse(localStorage.getItem("lavieCart")) || [];

// Nëse shporta është bosh, kthehemi te Cart
if (cart.length === 0) {
    alert("Your shopping bag is empty!");
    window.location.href = "cart.html";
}


// Marrim elementet HTML
const checkoutProducts = document.getElementById("checkout-products");
const subtotalElement = document.getElementById("checkout-subtotal");
const shippingElement = document.getElementById("checkout-shipping");
const totalElement = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");


// Shfaqim produktet e porosisë
function shfaqProduktetCheckout() {

    if (cart.length === 0) {

        checkoutProducts.innerHTML = `
            <p class="empty-checkout">
                Your shopping bag is empty.
                <a href="shop.html">Continue Shopping</a>
            </p>
        `;

        subtotalElement.textContent = "€0.00";
        shippingElement.textContent = "€0.00";
        totalElement.textContent = "€0.00";

        return;
    }

    let subtotal = 0;

    checkoutProducts.innerHTML = "";

    cart.forEach(produkti => {

        const cmimiTotal = Number(produkti.price) * Number(produkti.quantity);

        subtotal += cmimiTotal;

        checkoutProducts.innerHTML += `

            <div class="checkout-product">

                <div class="checkout-product-info">

                    <span class="checkout-product-name">
                        ${produkti.name} × ${produkti.quantity}
                    </span>

                    <span class="checkout-product-size">
                        Size: ${produkti.size || "One Size"}
                    </span>

                </div>

                <span class="checkout-product-price">
                    €${cmimiTotal.toFixed(2)}
                </span>

            </div>

        `;
    });


    // Llogarisim transportin
    let shipping = subtotal >= 100 ? 0 : 5;

    // Llogarisim totalin
    let total = subtotal + shipping;


    // Shfaqim çmimet
    subtotalElement.textContent = `€${subtotal.toFixed(2)}`;

    shippingElement.textContent =
        shipping === 0 ? "FREE" : `€${shipping.toFixed(2)}`;

    totalElement.textContent = `€${total.toFixed(2)}`;

}


// Përpunimi i formularit
checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");

        return;
    }


    // Marrim të dhënat e klientes
    const porosia = {

        firstName: document.getElementById("first-name").value,
        lastName: document.getElementById("last-name").value,

        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,

        address: document.getElementById("address").value,
        city: document.getElementById("city").value,

        postalCode: document.getElementById("postal-code").value,
        country: document.getElementById("country").value,

        notes: document.getElementById("notes").value,

        payment: document.querySelector(
            'input[name="payment"]:checked'
        ).value,

        products: cart,

        date: new Date().toLocaleString()
    };


    // Ruajmë porosinë në localStorage
    let porosite = JSON.parse(localStorage.getItem("lavieOrders")) || [];

    porosite.push(porosia);

    localStorage.setItem("lavieOrders", JSON.stringify(porosite));


    // Pastrojmë shportën
    localStorage.removeItem("lavieCart");

    alert("Thank you! Your order has been placed successfully.");


    // Kthehemi te faqja kryesore
    window.location.href = "index.html";

});


// Ekzekutojmë funksionin
shfaqProduktetCheckout();
