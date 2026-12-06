
// ===================================
// LA VIE D'ÈRIA - FAVORITES JAVASCRIPT
// ===================================


// Marrim produktet e preferuara
let favorites = JSON.parse(localStorage.getItem("lavieFavorites")) || [];


// Marrim produktet aktuale nga Admin Panel
let produktetAdmin = JSON.parse(
    localStorage.getItem("lavieAdminProducts")
) || [];


// Marrim elementet HTML
const favoritesContainer = document.querySelector(".favorites-container");
const favoritesCount = document.querySelector("#favorites-count");


// Sinkronizojme te dhenat e produkteve
function sinkronizoFavorites() {

    favorites = favorites
        .map(favorite => {

            const produktiAktual = produktetAdmin.find(
                produkti => produkti.id === favorite.id
            );

            if (!produktiAktual) {
                return null;
            }

            return {
                ...favorite,
                name: produktiAktual.name,
                price: Number(produktiAktual.price),
                image: produktiAktual.image,
                category: produktiAktual.category
            };

        })
        .filter(produkti => produkti !== null);

    ruajFavorites();
}


// Ruajme ndryshimet
function ruajFavorites() {

    localStorage.setItem(
        "lavieFavorites",
        JSON.stringify(favorites)
    );

}


// Perditesojme numrin e produkteve
function perditesoNumrin() {

    favoritesCount.textContent = favorites.length;

}


// Shfaqim produktet e preferuara
function shfaqFavorites() {

    favoritesContainer.innerHTML = "";

    perditesoNumrin();


    // Nese nuk ka produkte
    if (favorites.length === 0) {

        favoritesContainer.innerHTML = `
            <div class="empty-favorites">
                <span>♡</span>
                <h3>Your wishlist is waiting</h3>
                <p>You haven't added any products to your favorites yet.</p>
                <a href="shop.html" class="favorites-button">
                    DISCOVER PRODUCTS
                </a>
            </div>
        `;

        return;

    }


    // Shfaqim cdo produkt
    favorites.forEach(produkti => {

        const karta = document.createElement("article");

        karta.classList.add("favorite-card");

        karta.innerHTML = `
            <div class="favorite-image">
                <img src="${produkti.image}" alt="${produkti.name}">
            </div>

            <div class="favorite-info">
                <h3>${produkti.name}</h3>
                <p>€${Number(produkti.price).toFixed(2)}</p>

                <button class="remove-favorite" data-id="${produkti.id}">
                    REMOVE
                </button>
            </div>
        `;

        favoritesContainer.appendChild(karta);

    });


    // Aktivizojme butonat REMOVE
    const removeButtons = document.querySelectorAll(".remove-favorite");

    removeButtons.forEach(butoni => {

        butoni.addEventListener("click", function() {

            const id = this.dataset.id;

            favorites = favorites.filter(
                produkti => produkti.id !== id
            );

            ruajFavorites();

            shfaqFavorites();

        });

    });

}


// Sinkronizojme dhe shfaqim produktet
sinkronizoFavorites();
shfaqFavorites();
