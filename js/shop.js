
/* ==========================================
   LA VIE D'ÈRIA - SHOP JAVASCRIPT
   Products from MySQL database
========================================== */

// PRODUKTET NGA MYSQL

let produktet = [];


// MARRIM FAVORITES

let favorites = JSON.parse(
    localStorage.getItem("lavieFavorites")
) || [];


// ELEMENTI HTML

const konteineriProdukteve =
    document.querySelector(".shop-products");


// FUNKSION PER SIGURINE E TEKSTIT

function siguroTekstin(vlera) {

    return String(vlera ?? "").replace(/[&<>"']/g, karakteri => {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[karakteri];

    });

}


// RUAJTJA E FAVORITES

function ruajFavorites() {

    localStorage.setItem(
        "lavieFavorites",
        JSON.stringify(favorites)
    );

}


// KONTROLLOJME NËSE PRODUKTI ESHTE FAVORITE

function eshteFavorite(id) {

    return favorites.some(
        produkti => produkti.id === id
    );

}


// KRIJOJME KARTEN E PRODUKTIT

function krijoKarten(produkti) {

    const id = siguroTekstin(produkti.id);
    const emri = siguroTekstin(produkti.name);
    const kategoria = siguroTekstin(produkti.category);
    const imazhi = siguroTekstin(produkti.image);

    const cmimi = Number(produkti.price).toFixed(2);

    const zemra = eshteFavorite(produkti.id) ? "♥" : "♡";

    const klasaFavorite = eshteFavorite(produkti.id)
        ? "active"
        : "";

    let etiketa = "";

    if (produkti.id === "dress-01") {
        etiketa = '<span class="product-label">NEW</span>';
    }

    if (produkti.id === "teddy-01") {
        etiketa = '<span class="product-label">POPULAR</span>';
    }

    return `

        <article class="product-card"

            data-id="${id}"
            data-name="${emri}"
            data-price="${cmimi}"
            data-category="${kategoria}">

            <div class="product-image">

                <img
                    src="${imazhi}"
                    alt="${emri}"
                >

                ${etiketa}

                <button
                    type="button"
                    class="favorite-btn ${klasaFavorite}"
                    aria-label="Add to favorites">

                    ${zemra}

                </button>

            </div>


            <div class="product-info">

                <h3>${emri}</h3>

                <p>€${cmimi}</p>

                <a
                    href="product.html?id=${encodeURIComponent(produkti.id)}"
                    class="view-details">

                    VIEW DETAILS

                </a>

                <button
                    type="button"
                    class="add-to-cart">

                    ADD TO CART

                </button>

            </div>

        </article>

    `;

}


// SHFAQIM PRODUKTET

function shfaqProduktet() {

    konteineriProdukteve.innerHTML = "";

    if (produktet.length === 0) {

        konteineriProdukteve.innerHTML = `
            <p class="empty-products">
                No products available at the moment.
            </p>
        `;

        return;
    }

    produktet.forEach(produkti => {

        konteineriProdukteve.innerHTML +=
            krijoKarten(produkti);

    });

}


// SHTOJME OSE HEQIM FAVORITES

function ndryshoFavorite(karta) {

    const id = karta.dataset.id;

    if (eshteFavorite(id)) {

        favorites = favorites.filter(
            produkti => produkti.id !== id
        );

    } else {

        const produkti = produktet.find(
            elementi => elementi.id === id
        );

        if (!produkti) return;

        favorites.push({

            id: produkti.id,
            name: produkti.name,
            price: Number(produkti.price),
            category: produkti.category,
            image: produkti.image

        });

    }

    ruajFavorites();

    perditesoButonat();

}


// PERDITESOJME ZEMRAT

function perditesoButonat() {

    document.querySelectorAll(".product-card").forEach(karta => {

        const butoni = karta.querySelector(".favorite-btn");

        if (!butoni) return;

        if (eshteFavorite(karta.dataset.id)) {

            butoni.textContent = "♥";

            butoni.classList.add("active");

            butoni.setAttribute(
                "aria-label",
                "Remove from favorites"
            );

        } else {

            butoni.textContent = "♡";

            butoni.classList.remove("active");

            butoni.setAttribute(
                "aria-label",
                "Add to favorites"
            );

        }

    });

}


// KLIKIMI I ZEMRAVE

konteineriProdukteve.addEventListener("click", function(event) {

    const butoni = event.target.closest(".favorite-btn");

    if (!butoni) return;

    const karta = butoni.closest(".product-card");

    if (!karta) return;

    ndryshoFavorite(karta);

});


// MARRIM PRODUKTET NGA BACKEND

async function merrProduktet() {

    try {

        const response = await fetch("api/products.php");

        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        const teDhenat = await response.json();

        if (!Array.isArray(teDhenat)) {
            throw new Error("Invalid products response.");
        }

        produktet = teDhenat;

        shfaqProduktet();

        perditesoButonat();

        // Aktivizojme filtrat pasi produktet jane shfaqur
        if (typeof window.filtroProduktet === "function") {
            window.filtroProduktet();
        }

    } catch (error) {

        console.error("Product loading error:", error);

        konteineriProdukteve.innerHTML = `
            <p class="empty-products">
                Unable to load products. Please try again later.
            </p>
        `;

    }

}


// NISJA E SHOP

merrProduktet();
