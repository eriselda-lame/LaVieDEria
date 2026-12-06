

// ===================================
// LA VIE D'ÈRIA - FAVORITES JAVASCRIPT
// ===================================


// MARRIM PRODUKTET E PREFERUARA

let favorites = JSON.parse(
    localStorage.getItem("lavieFavorites")
) || [];


// MARRIM ELEMENTET HTML

const favoritesContainer = document.querySelector(
    ".favorites-container"
);

const favoritesCount = document.querySelector(
    "#favorites-count"
);


// RUAJMË FAVORITES

function ruajFavorites() {

    localStorage.setItem(
        "lavieFavorites",
        JSON.stringify(favorites)
    );

}


// PËRDITËSOJMË NUMRIN E PRODUKTEVE

function perditesoNumrin() {

    if (favoritesCount) {
        favoritesCount.textContent = favorites.length;
    }

}


// SHFAQIM PRODUKTET E PREFERUARA

function shfaqFavorites() {

    if (!favoritesContainer) return;

    favoritesContainer.innerHTML = "";

    perditesoNumrin();


    // NËSE NUK KA PRODUKTE

    if (favorites.length === 0) {

        favoritesContainer.innerHTML = `
            <div class="empty-favorites">

                <span>♡</span>

                <h3>Your wishlist is waiting</h3>

                <p>
                    You haven't added any products to your favorites yet.
                </p>

                <a href="shop.html" class="favorites-button">
                    DISCOVER PRODUCTS
                </a>

            </div>
        `;

        return;

    }


    // SHFAQIM ÇDO PRODUKT

    favorites.forEach(produkti => {

        const karta = document.createElement("article");

        karta.classList.add("favorite-card");

        karta.innerHTML = `

            <div class="favorite-image">

                <img
                    src="${siguroTekstin(produkti.image)}"
                    alt="${siguroTekstin(produkti.name)}"
                >

            </div>

            <div class="favorite-info">

                <h3>${siguroTekstin(produkti.name)}</h3>

                <p>
                    €${Number(produkti.price).toFixed(2)}
                </p>

                <a
                    href="product.html?id=${encodeURIComponent(produkti.id)}"
                    class="view-details">

                    VIEW DETAILS

                </a>

                <button
                    type="button"
                    class="remove-favorite"
                    data-id="${siguroTekstin(produkti.id)}">

                    REMOVE

                </button>

            </div>

        `;

        favoritesContainer.appendChild(karta);

    });


    // AKTIVIZOJMË BUTONAT REMOVE

    const removeButtons = document.querySelectorAll(
        ".remove-favorite"
    );

    removeButtons.forEach(butoni => {

        butoni.addEventListener("click", function() {

            const id = this.dataset.id;

            favorites = favorites.filter(
                produkti => String(produkti.id) !== String(id)
            );

            ruajFavorites();

            shfaqFavorites();

        });

    });

}


// SIGURIA E TEKSTIT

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


// NISIM FAQEN

shfaqFavorites();
