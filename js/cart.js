
// ===================================
// LA VIE D'ÈRIA - CART JAVASCRIPT
// ===================================

// MARRIM PRODUKTET NGA LOCAL STORAGE
let cart = JSON.parse(localStorage.getItem("lavieCart")) || [];

// ===================================
// RUAJTJA E SHPORTES
// ===================================

function ruajCart() {
    localStorage.setItem("lavieCart", JSON.stringify(cart));
}

// ===================================
// GJEJME PRODUKTIN
// ===================================

function gjejProduktin(id, size) {
    return cart.find(produkti =>
        String(produkti.id) === String(id) &&
        produkti.size === size
    );
}

// ===================================
// SIGURIA E TEKSTIT
// ===================================

function siguroTekstin(vlera) {
    return String(vlera ?? "").replace(/[&<>"']/g, karakteri => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[karakteri]);
}

// ===================================
// SHTIMI I PRODUKTEVE NGA SHOP
// ===================================

document.addEventListener("click", function(event) {

    const butoni = event.target.closest(".add-to-cart");

    if (!butoni) return;

    const karta = butoni.closest(".product-card");

    if (!karta) return;

    const id = karta.dataset.id;
    const madhesia = "One Size";

    const ekzistues = gjejProduktin(id, madhesia);

    if (ekzistues) {

        ekzistues.quantity =
            Number(ekzistues.quantity || 0) + 1;

    } else {

        const imazhi = karta.querySelector("img");

        cart.push({
            id: id,
            name: karta.dataset.name,
            price: Number(karta.dataset.price),
            image: imazhi ? imazhi.getAttribute("src") : "",
            quantity: 1,
            size: madhesia
        });
    }

    ruajCart();

    butoni.textContent = "ADDED TO CART";

    setTimeout(() => {
        butoni.textContent = "ADD TO CART";
    }, 1200);

});

// ===================================
// SHFAQJA E PRODUKTEVE NE CART
// ===================================

function shfaqCart() {

    // Marrim elementin direkt nga faqja
    const cartContainer = document.querySelector("#cart-products");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    let subtotal = 0;
    let sasiaTotale = 0;

    cart.forEach(produkti => {

        const cmimi = Number(produkti.price) || 0;
        const sasia = Number(produkti.quantity) || 1;

        subtotal += cmimi * sasia;
        sasiaTotale += sasia;

        const karta = document.createElement("article");

        karta.classList.add("cart-item");

        karta.innerHTML = `
            <div class="cart-item-image">
                <img
                    src="${siguroTekstin(produkti.image)}"
                    alt="${siguroTekstin(produkti.name)}"
                >
            </div>

            <div class="cart-item-info">

                <h3>${siguroTekstin(produkti.name)}</h3>

                <p>€${cmimi.toFixed(2)}</p>

                <p class="cart-item-size">
                    Size: ${siguroTekstin(produkti.size || "One Size")}
                </p>

                <div class="quantity-controls">

                    <button
                        class="decrease-quantity"
                        data-id="${siguroTekstin(produkti.id)}"
                        data-size="${siguroTekstin(produkti.size)}">
                        −
                    </button>

                    <span>${sasia}</span>

                    <button
                        class="increase-quantity"
                        data-id="${siguroTekstin(produkti.id)}"
                        data-size="${siguroTekstin(produkti.size)}">
                        +
                    </button>

                </div>

                <button
                    class="remove-cart-item"
                    data-id="${siguroTekstin(produkti.id)}"
                    data-size="${siguroTekstin(produkti.size)}">
                    REMOVE
                </button>

            </div>

            <div class="cart-item-total">
                €${(cmimi * sasia).toFixed(2)}
            </div>
        `;

        cartContainer.appendChild(karta);

    });

    // NUMRI I PRODUKTEVE
    const cartCount = document.querySelector("#cart-count");

    if (cartCount) {
        cartCount.textContent = sasiaTotale;
    }

    // LLOGARITJET
    const shipping = cart.length > 0 && subtotal < 100 ? 5 : 0;
    const total = subtotal + shipping;

    const subtotalElement = document.querySelector("#cart-subtotal");
    const shippingElement = document.querySelector("#cart-shipping");
    const totalElement = document.querySelector("#cart-total");

    if (subtotalElement) {
        subtotalElement.textContent =
            "€" + subtotal.toFixed(2);
    }

    if (shippingElement) {
        shippingElement.textContent =
            cart.length > 0 && shipping === 0
                ? "FREE"
                : "€" + shipping.toFixed(2);
    }

    if (totalElement) {
        totalElement.textContent =
            "€" + total.toFixed(2);
    }

    // SHPORTË BOSH
    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">

                <span>♧</span>

                <h3>Your shopping bag is empty</h3>

                <p>
                    Discover our collection and find something you love.
                </p>

                <a href="shop.html" class="continue-shopping">
                    CONTINUE SHOPPING
                </a>

            </div>
        `;
    }

    // AKTIVIZIMI I BUTONAVE
    aktivizoButonatCart();

    // BUTONI CHECKOUT
    const checkoutButton = document.querySelector(".checkout-btn");

    if (checkoutButton) {

        checkoutButton.style.pointerEvents =
            cart.length === 0 ? "none" : "auto";

        checkoutButton.style.opacity =
            cart.length === 0 ? "0.5" : "1";
    }

}

// ===================================
// BUTONAT E SASISE DHE HEQJES
// ===================================

function aktivizoButonatCart() {

    // RRITJA E SASISE
    document.querySelectorAll(".increase-quantity").forEach(butoni => {

        butoni.onclick = function() {

            const produkti = gjejProduktin(
                this.dataset.id,
                this.dataset.size
            );

            if (produkti) {
                produkti.quantity =
                    Number(produkti.quantity) + 1;
            }

            ruajCart();
            shfaqCart();

        };

    });

    // ULJA E SASISE
    document.querySelectorAll(".decrease-quantity").forEach(butoni => {

        butoni.onclick = function() {

            const id = this.dataset.id;
            const size = this.dataset.size;

            const produkti = gjejProduktin(id, size);

            if (produkti) {

                produkti.quantity--;

                if (produkti.quantity <= 0) {

                    cart = cart.filter(elementi =>
                        !(String(elementi.id) === String(id) &&
                          elementi.size === size)
                    );

                }

            }

            ruajCart();
            shfaqCart();

        };

    });

    // HEQJA E PRODUKTIT
    document.querySelectorAll(".remove-cart-item").forEach(butoni => {

        butoni.onclick = function() {

            const id = this.dataset.id;
            const size = this.dataset.size;

            cart = cart.filter(elementi =>
                !(String(elementi.id) === String(id) &&
                  elementi.size === size)
            );

            ruajCart();
            shfaqCart();

        };

    });

}

// ===================================
// NISJA E CART
// ===================================

function nisCart() {

    cart = JSON.parse(localStorage.getItem("lavieCart")) || [];

    shfaqCart();

}

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", nisCart);

} else {

    nisCart();

}
