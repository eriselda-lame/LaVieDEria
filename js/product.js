
// ========================================
// LA VIE D'ÈRIA - PRODUCT DETAILS
// ========================================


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


// ELEMENTET HTML

const fotografia = document.getElementById("product-image");
const emri = document.getElementById("product-name");
const kategoria = document.getElementById("product-category");
const cmimi = document.getElementById("product-price");
const pershkrimi = document.getElementById("product-description");


// MARRIM PRODUKTET NGA MYSQL

async function merrProduktin() {

    try {

        const pergjigjja = await fetch("api/products.php");

        if (!pergjigjja.ok) {
            throw new Error(
                "Server error: " + pergjigjja.status
            );
        }

        const rezultat = await pergjigjja.json();


        // API KTHEN LISTEN DIREKTE TE PRODUKTEVE

        const produktet = Array.isArray(rezultat)
            ? rezultat
            : (
                Array.isArray(rezultat.data)
                    ? rezultat.data
                    : []
            );


        // GJEJMË PRODUKTIN SIPAS ID-SË

        const produkti = produktet.find(
            elementi =>
                String(elementi.id) === String(idProduktit)
        );


        // NËSE PRODUKTI NUK EKZISTON

        if (!produkti) {

            console.error(
                "Product not found. ID:",
                idProduktit
            );

            shfaqProduktMungon();

            return;

        }


        // SHFAQIM FOTOGRAFINË

        fotografia.src = produkti.image;
        fotografia.alt = produkti.name;


        // SHFAQIM EMRIN

        emri.textContent = produkti.name;


        // SHFAQIM KATEGORINË

        kategoria.textContent =
            emratKategorive[produkti.category] ||
            produkti.category;


        // SHFAQIM ÇMIMIN

        cmimi.textContent =
            "€" + Number(produkti.price).toFixed(2);


        // SHFAQIM PËRSHKRIMIN

        pershkrimi.textContent =
            produkti.description ||
            "Discover this elegant piece from La Vie d’Èria.";


        // NDRYSHOJMË TITULLIN E FAQES

        document.title =
            produkti.name + " | La Vie d'Èria";


        // AKTIVIZOJMË SHOPPING CART

        aktivizoShporten(produkti);


    } catch (gabim) {

        console.error(
            "Product details error:",
            gabim
        );

        shfaqProduktMungon();

    }

}


// PRODUKTI NUK U GJET

function shfaqProduktMungon() {

    const container = document.querySelector(
        ".product-details-container"
    );

    if (container) {

        container.innerHTML = `

            <div class="product-not-found">

                <h1>Product Not Found</h1>

                <p>
                    The product you are looking for does not exist.
                </p>

                <a href="shop.html">
                    Return to Shop
                </a>

            </div>

        `;

    }

}


// SHTIMI NË SHOPPING CART

function aktivizoShporten(produkti) {

    const addButton = document.getElementById(
        "add-product-to-cart"
    );

    if (!addButton) return;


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


        // KONTROLLOJMË NËSE PRODUKTI EKZISTON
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


// NISIM NGARKIMIN E PRODUKTIT

merrProduktin();




