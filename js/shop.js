
/* ==========================================
   LA VIE D'ÈRIA - SHOP JAVASCRIPT
========================================== */


// PRODUKTET FILLESTARE

const produktetFillestare = [
    {
        id: "dress-01",
        name: "Midnight Satin Dress",
        price: 59.90,
        category: "dresses",
        image: "images/products/dress-01.jpg",
        description: "Elegant satin dress."
    },
    {
        id: "set-01",
        name: "Élégance Set",
        price: 74.90,
        category: "sets",
        image: "images/products/set-01.jpg",
        description: "Elegant matching set."
    },
    {
        id: "jeans-01",
        name: "Classic Wide Jeans",
        price: 44.90,
        category: "jeans",
        image: "images/products/jeans-01.jpg",
        description: "Classic wide-leg jeans."
    },
    {
        id: "teddy-01",
        name: "Soft Teddy Jacket",
        price: 89.90,
        category: "plush",
        image: "images/products/teddy-01.jpg",
        description: "Soft teddy jacket."
    }
];


// MARRIM PRODUKTET NGA ADMIN PANEL

let produktet = JSON.parse(
    localStorage.getItem("lavieAdminProducts")
);

if (produktet === null) {

    produktet = produktetFillestare;

    localStorage.setItem(
        "lavieAdminProducts",
        JSON.stringify(produktet)
    );

}


// MARRIM FAVORITES

let favorites = JSON.parse(
    localStorage.getItem("lavieFavorites")
) || [];


// ELEMENTET HTML

const konteineriProdukteve = document.querySelector(".shop-products");


// FUNKSION PËR SIGURINË E TEKSTIT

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


// KONTROLLOJMË NËSE ËSHTË FAVORITE

function eshteFavorite(id) {

    return favorites.some(
        produkti => produkti.id === id
    );

}


// KRIJOJMË KARTËN E PRODUKTIT

function krijoKarten(produkti) {

    const id = siguroTekstin(produkti.id);
    const emri = siguroTekstin(produkti.name);
    const kategoria = siguroTekstin(produkti.category);
    const imazhi = siguroTekstin(produkti.image);

    const cmimi = Number(produkti.price).toFixed(2);

    const zemra = eshteFavorite(produkti.id) ? "♥" : "♡";

    const klasaFavorite = eshteFavorite(produkti.id) ? "active" : "";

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


// SHFAQIM TË GJITHA PRODUKTET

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


// SHTOJMË OSE HEQIM FAVORITES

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


// PËRDITËSOJMË ZEMRAT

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


// NISJA E FAQES

shfaqProduktet();

perditesoButonat();

