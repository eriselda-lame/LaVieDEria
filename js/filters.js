
// LA VIE D'ÈRIA - SEARCH & PRODUCT FILTER

const produktetFilter = document.querySelectorAll(".product-card");
const kategorite = document.querySelectorAll(".category-filter");
const numriProdukteve = document.querySelector(".products-count");

const searchInput = document.querySelector("#search-input");
const priceSelect = document.querySelector("#price-select");

let kategoriaAktuale = "all";

function filtroProduktet() {

    const kerkimi = searchInput.value.toLowerCase().trim();
    const cmimiZgjedhur = priceSelect.value;

    let numer = 0;

    produktetFilter.forEach(produkti => {

        const kategoria = produkti.dataset.category;
        const emri = produkti.dataset.name.toLowerCase();
        const cmimi = Number(produkti.dataset.price);

        // Kontrolli i kategorise
        const perputhjeKategoria =
            kategoriaAktuale === "all" ||
            kategoria === kategoriaAktuale;

        // Kontrolli i kerkimit
        const perputhjeKerkimi =
            emri.includes(kerkimi);

        // Kontrolli i cmimit
        let perputhjeCmimi = true;

        if (cmimiZgjedhur === "0-50") {
            perputhjeCmimi = cmimi < 50;
        }
        else if (cmimiZgjedhur === "50-100") {
            perputhjeCmimi = cmimi >= 50 && cmimi <= 100;
        }
        else if (cmimiZgjedhur === "100-150") {
            perputhjeCmimi = cmimi > 100 && cmimi <= 150;
        }
        else if (cmimiZgjedhur === "150+") {
            perputhjeCmimi = cmimi > 150;
        }

        // Shfaqja e produkteve
        if (
            perputhjeKategoria &&
            perputhjeKerkimi &&
            perputhjeCmimi
        ) {
            produkti.style.display = "";
            numer++;
        } else {
            produkti.style.display = "none";
        }

    });

    if (numriProdukteve) {
        numriProdukteve.textContent =
            `Showing ${numer} products`;
    }
}

// FILTRIMI SIPAS KATEGORISE

kategorite.forEach(butoni => {

    butoni.addEventListener("click", function() {

        kategoriaAktuale = this.dataset.category;

        kategorite.forEach(element => {
            element.classList.remove("active");
        });

        this.classList.add("active");

        filtroProduktet();
    });

});

// SEARCH

if (searchInput) {
    searchInput.addEventListener("input", filtroProduktet);
}

// PRICE FILTER

if (priceSelect) {
    priceSelect.addEventListener("change", filtroProduktet);
}

// SHFAQJA FILLESTARE

filtroProduktet();

