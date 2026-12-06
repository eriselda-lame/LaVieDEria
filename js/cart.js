
 // ===================================
 // LA VIE D'ÈRIA - CART JAVASCRIPT
 // ===================================


// Marrim produktet e ruajtura ne shporte
let cart = JSON.parse(localStorage.getItem("lavieCart")) || [];


// Marrim produktet aktuale nga Admin Panel
const produktetAdmin = JSON.parse(
    localStorage.getItem("lavieAdminProducts")
);


// Produktet e vjetra pa madhesi marrin One Size
cart.forEach(produkti => {
    if (!produkti.size) {
        produkti.size = "One Size";
    }
});


// SINKRONIZIMI ME ADMIN PANEL

function sinkronizoCart() {

    // Kontrollojme nese ekziston lista e produkteve
    if (Array.isArray(produktetAdmin)) {

        cart = cart
            .map(artikulli => {

                const produktiAktual = produktetAdmin.find(
                    produkti => produkti.id === artikulli.id
                );

                // Nese produkti eshte fshire nga Admin Panel
                if (!produktiAktual) {
                    return null;
                }

                // Perditesojme te dhenat, duke ruajtur sasine dhe madhesine
                return {
                    ...artikulli,
                    name: produktiAktual.name,
                    price: Number(produktiAktual.price),
                    image: produktiAktual.image,
                    size: artikulli.size || "One Size"
                };

            })
            .filter(produkti => produkti !== null);

    }

    ruajCart();
}


// RUAJTJA E SHPORTES

function ruajCart() {
    localStorage.setItem("lavieCart", JSON.stringify(cart));
}


// Kontrollojme nese ekziston i njejti produkt dhe madhesi
function gjejProduktin(id, size) {

    return cart.find(produkti =>
        produkti.id === id && produkti.size === size
    );

}


// SHTIMI I PRODUKTEVE NGA SHOP

const butonatCart = document.querySelectorAll(".add-to-cart");

butonatCart.forEach(butoni => {

    butoni.addEventListener("click", function() {

        const karta = this.closest(".product-card");

        const id = karta.dataset.id;
        const madhesia = "One Size";

        const produktiEkzistues = gjejProduktin(id, madhesia);

        if (produktiEkzistues) {

            produktiEkzistues.quantity++;

        } else {

            const produktiRi = {
                id: id,
                name: karta.dataset.name,
                price: Number(karta.dataset.price),
                image: karta.querySelector("img").getAttribute("src"),
                quantity: 1,
                size: madhesia
            };

            cart.push(produktiRi);

        }

        ruajCart();

        this.textContent = "ADDED TO CART";

        setTimeout(() => {
            this.textContent = "ADD TO CART";
        }, 1200);

    });

});


// ELEMENTET E FAQES CART

const cartContainer = document.querySelector("#cart-products");
const cartCount = document.querySelector("#cart-count");
const subtotalElement = document.querySelector("#cart-subtotal");
const shippingElement = document.querySelector("#cart-shipping");
const totalElement = document.querySelector("#cart-total");


// SHFAQJA E PRODUKTEVE NE CART

function shfaqCart() {

    if (!cartContainer) {
        return;
    }

    cartContainer.innerHTML = "";

    let subtotal = 0;
    let sasiaTotale = 0;


    cart.forEach(produkti => {

        const cmimi = Number(produkti.price);
        const sasia = Number(produkti.quantity);

        subtotal += cmimi * sasia;
        sasiaTotale += sasia;

        const karta = document.createElement("article");

        karta.classList.add("cart-item");

        karta.innerHTML = `
            <div class="cart-item-image">
                <img src="${produkti.image}" alt="${produkti.name}">
            </div>

            <div class="cart-item-info">
                <h3>${produkti.name}</h3>

                <p>€${cmimi.toFixed(2)}</p>

                <p class="cart-item-size">
                    Size: ${produkti.size}
                </p>

                <div class="quantity-controls">

                    <button
                        class="decrease-quantity"
                        data-id="${produkti.id}"
                        data-size="${produkti.size}">
                        −
                    </button>

                    <span>${sasia}</span>

                    <button
                        class="increase-quantity"
                        data-id="${produkti.id}"
                        data-size="${produkti.size}">
                        +
                    </button>

                </div>

                <button
                    class="remove-cart-item"
                    data-id="${produkti.id}"
                    data-size="${produkti.size}">
                    REMOVE
                </button>
            </div>

            <div class="cart-item-total">
                €${(cmimi * sasia).toFixed(2)}
            </div>
        `;

        cartContainer.appendChild(karta);

    });


    // Numri total i artikujve
    if (cartCount) {
        cartCount.textContent = sasiaTotale;
    }


    // Llogaritja e transportit
    let shipping = 0;

    if (cart.length > 0 && subtotal < 100) {
        shipping = 5;
    }


    // Llogaritja e totalit
    const total = subtotal + shipping;

    if (subtotalElement) {
        subtotalElement.textContent = "€" + subtotal.toFixed(2);
    }

    if (shippingElement) {
        shippingElement.textContent =
            shipping === 0 && cart.length > 0
                ? "FREE"
                : "€" + shipping.toFixed(2);
    }

    if (totalElement) {
        totalElement.textContent = "€" + total.toFixed(2);
    }


    // Shporta bosh
    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                <span>♧</span>
                <h3>Your shopping bag is empty</h3>
                <p>Discover our collection and find something you love.</p>
                <a href="shop.html" class="continue-shopping">
                    CONTINUE SHOPPING
                </a>
            </div>
        `;

    }


    aktivizoButonatCart();


    // Kontrollojme butonin Checkout
    const checkoutButton = document.querySelector(".checkout-btn");

    if (checkoutButton) {

        checkoutButton.style.pointerEvents =
            cart.length === 0 ? "none" : "auto";

        checkoutButton.style.opacity =
            cart.length === 0 ? "0.5" : "1";

    }

}


// NDRYSHIMI I SASISE DHE HEQJA E PRODUKTEVE

function aktivizoButonatCart() {


    // Rritja e sasise
    document.querySelectorAll(".increase-quantity").forEach(butoni => {

        butoni.addEventListener("click", function() {

            const id = this.dataset.id;
            const madhesia = this.dataset.size;

            const produkti = gjejProduktin(id, madhesia);

            if (produkti) {
                produkti.quantity++;
            }

            ruajCart();
            shfaqCart();

        });

    });


    // Ulja e sasise
    document.querySelectorAll(".decrease-quantity").forEach(butoni => {

        butoni.addEventListener("click", function() {

            const id = this.dataset.id;
            const madhesia = this.dataset.size;

            const produkti = gjejProduktin(id, madhesia);

            if (produkti) {

                produkti.quantity--;

                if (produkti.quantity <= 0) {

                    cart = cart.filter(produkti =>
                        !(produkti.id === id && produkti.size === madhesia)
                    );

                }

            }

            ruajCart();
            shfaqCart();

        });

    });


    // Heqja e produktit
    document.querySelectorAll(".remove-cart-item").forEach(butoni => {

        butoni.addEventListener("click", function() {

            const id = this.dataset.id;
            const madhesia = this.dataset.size;

            cart = cart.filter(produkti =>
                !(produkti.id === id && produkti.size === madhesia)
            );

            ruajCart();
            shfaqCart();

        });

    });

}


// SINKRONIZOJME DHE SHFAQIM SHPORTEN

sinkronizoCart();
shfaqCart();

