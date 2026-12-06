
// ========================================
// LA VIE D'ÈRIA - PRODUCT DETAILS
// ========================================


// MARRIM PRODUKTET NGA ADMIN PANEL

let produktetRuajtura = JSON.parse(
    localStorage.getItem("lavieAdminProducts")
) || [];


// KATEGORITË

const emratKategorive = {
    dresses: "Dresses",
    sets: "Sets",
    jeans: "Jeans",
    plush: "Plush & Teddy",
    tops: "Tops",
    skirts: "Skirts",
    jackets: "Jackets & Coats",
    accessories: "Accessories"
};


// MARRIM ID E PRODUKTIT NGA URL

const parametrat = new URLSearchParams(
    window.location.search
);

const idProduktit = parametrat.get("id");


// GJEJMË PRODUKTIN

const produkti = produktetRuajtura.find(
    elementi => elementi.id === idProduktit
);


// ELEMENTET HTML

const fotografia = document.getElementById("product-image");
const emri = document.getElementById("product-name");
const kategoria = document.getElementById("product-category");
const cmimi = document.getElementById("product-price");
const pershkrimi = document.getElementById("product-description");


// SHFAQIM PRODUKTIN

if (produkti) {

    fotografia.src = produkti.image;
    fotografia.alt = produkti.name;

    emri.textContent = produkti.name;

    kategoria.textContent =
        emratKategorive[produkti.category] || produkti.category;

    cmimi.textContent =
        "€" + Number(produkti.price).toFixed(2);

    pershkrimi.textContent =
        produkti.description ||
        "Discover this elegant piece from La Vie d’Èria.";

    document.title =
        produkti.name + " | La Vie d'Èria";


} else {

    document.querySelector(".product-details-container").innerHTML = `

        <div class="product-not-found">

            <h1>Product Not Found</h1>

            <p>The product you are looking for does not exist.</p>

            <a href="shop.html">Return to Shop</a>

        </div>

    `;

}


// SHTIMI NE SHOPPING CART

const addButton = document.getElementById(
    "add-product-to-cart"
);

if (produkti && addButton) {

    addButton.addEventListener("click", function() {

        const madhesia = document.getElementById(
            "product-size"
        ).value;


        // KONTROLLOJMË MADHËSINË

        if (madhesia === "") {

            alert("Please select a size first!");

            return;

        }


        // MARRIM SHPORTËN

        let shporta = JSON.parse(
            localStorage.getItem("lavieCart")
        ) || [];


        // KONTROLLOJMË NËSE EKZISTON I NJËJTI PRODUKT
        // ME TË NJËJTËN MADHËSI

        const produktNeShporte = shporta.find(

            elementi =>
                elementi.id === produkti.id &&
                elementi.size === madhesia

        );


        if (produktNeShporte) {

            produktNeShporte.quantity++;

        } else {

            shporta.push({

                id: produkti.id,

                name: produkti.name,

                price: Number(produkti.price),

                image: produkti.image,

                quantity: 1,

                size: madhesia

            });

        }


        // RUAJMË SHPORTËN

        localStorage.setItem(
            "lavieCart",
            JSON.stringify(shporta)
        );


        alert("Product added to your cart!");

    });

}


