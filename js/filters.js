
/* ==========================================
   LA VIE D'ÈRIA - SEARCH & PRODUCT FILTER
========================================== */


const kategorite = document.querySelectorAll(".category-filter");

const numriProdukteve =
    document.querySelector(".products-count");

const searchInput =
    document.querySelector("#search-input");

const priceSelect =
    document.querySelector("#price-select");


let kategoriaAktuale = "all";


// FUNKSIONI I FILTRIMIT

function filtroProduktet() {

    // Marrim kartat ne momentin e filtrimit
    const produktetFilter =
        document.querySelectorAll(".product-card");

    const kerkimi = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const cmimiZgjedhur = priceSelect
        ? priceSelect.value
        : "all";

    let numer = 0;


    produktetFilter.forEach(produkti => {

        const kategoria = produkti.dataset.category;

        const emri = produkti.dataset.name.toLowerCase();

        const cmimi = Number(produkti.dataset.price);


        // KONTROLLI I KATEGORISE

        const perputhjeKategoria =
            kategoriaAktuale === "all" ||
            kategoria === kategoriaAktuale;


        // KONTROLLI I KERKIMIT

        const perputhjeKerkimi =
            emri.includes(kerkimi);


        // KONTROLLI I CMIMIT

        let perputhjeCmimi = true;


        if (cmimiZgjedhur === "0-50") {

            perputhjeCmimi = cmimi < 50;

        }

        else if (cmimiZgjedhur === "50-100") {

            perputhjeCmimi =
                cmimi >= 50 && cmimi <= 100;

        }

        else if (cmimiZgjedhur === "100-150") {

            perputhjeCmimi =
                cmimi > 100 && cmimi <= 150;

        }

        else if (cmimiZgjedhur === "150+") {

            perputhjeCmimi = cmimi > 150;

        }


        // SHFAQJA E PRODUKTEVE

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


    // NUMRI I PRODUKTEVE

    if (numriProdukteve) {

        numriProdukteve.textContent =
            `Showing ${numer} products`;

    }

}


// E BEJME FUNKSIONIN TE AKSESUESHEM NGA SHOP.JS

window.filtroProduktet = filtroProduktet;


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

    searchInput.addEventListener(
        "input",
        filtroProduktet
    );

}


// PRICE FILTER

if (priceSelect) {

    priceSelect.addEventListener(
        "change",
        filtroProduktet
    );

}


// SHFAQJA FILLESTARE

filtroProduktet();
