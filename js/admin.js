
// ========================================
// LA VIE D'ÈRIA - ADMIN PANEL JAVASCRIPT
// MySQL + PHP API + IMAGE UPLOAD
// ========================================


// ========================================
// 1. ADRESA E API-SË
// ========================================

const API_PRODUKTEVE = "api/manage-products.php";


// ========================================
// 2. ELEMENTET HTML
// ========================================

const listaProdukteve = document.getElementById("admin-products-list");
const formularProdukti = document.getElementById("admin-product-form");
const formularContainer = document.getElementById("product-form-container");

const butoniShto = document.getElementById("add-product-btn");
const butoniAnulo = document.getElementById("cancel-product-btn");

const fushaEmri = document.getElementById("admin-product-name");
const fushaCmimi = document.getElementById("admin-product-price");
const fushaKategoria = document.getElementById("admin-product-category");
const fushaImazhi = document.getElementById("admin-product-image");
const fushaPershkrimi = document.getElementById("admin-product-description");

const numriProdukteve = document.getElementById("total-products");
const numriPorosive = document.getElementById("total-orders");
const listaPorosive = document.getElementById("admin-orders-list");

let produktet = [];
let idDukeNdryshuar = null;


// ========================================
// 3. FUNKSIONI PËR SIGURINË E TEKSTIT
// ========================================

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


// ========================================
// 4. LEXIMI I PËRGJIGJES NGA API
// ========================================

async function lexoPergjigjen(response) {
    let rezultat;

    try {
        rezultat = await response.json();
    } catch {
        throw new Error("Serveri nuk ktheu një përgjigje JSON të vlefshme.");
    }

    if (!response.ok || rezultat.success === false) {
        throw new Error(
            rezultat.message || `Gabim në server (${response.status}).`
        );
    }

    return rezultat;
}


// ========================================
// 5. MARRJA E PRODUKTEVE NGA MYSQL
// ========================================

async function merrProduktet() {
    try {
        const response = await fetch(API_PRODUKTEVE, {
            method: "GET",
            credentials: "same-origin",
            cache: "no-store"
        });

        const rezultat = await lexoPergjigjen(response);

        produktet = Array.isArray(rezultat.data)
            ? rezultat.data
            : [];

        shfaqProduktet();
        shfaqDashboard();

    } catch (gabimi) {
        console.error("Gabim gjatë marrjes së produkteve:", gabimi);

        if (listaProdukteve) {
            listaProdukteve.innerHTML = `
                <tr>
                    <td colspan="4">
                        Nuk u arrit të merreshin produktet nga databaza.
                        ${siguroTekstin(gabimi.message)}
                    </td>
                </tr>
            `;
        }
    }
}


// ========================================
// 6. SHFAQJA E PRODUKTEVE
// ========================================

function shfaqProduktet() {
    if (!listaProdukteve) return;

    listaProdukteve.innerHTML = "";

    if (produktet.length === 0) {
        listaProdukteve.innerHTML = `
            <tr>
                <td colspan="4">No products available yet.</td>
            </tr>
        `;
    }

    produktet.forEach(produkti => {
        const rreshti = document.createElement("tr");

        rreshti.innerHTML = `
            <td>${siguroTekstin(produkti.name)}</td>
            <td>${siguroTekstin(produkti.category)}</td>
            <td>€${Number(produkti.price).toFixed(2)}</td>
            <td>
                <button
                    type="button"
                    class="edit-product-btn"
                    data-id="${siguroTekstin(produkti.id)}">
                    EDIT
                </button>

                <button
                    type="button"
                    class="delete-product-btn"
                    data-id="${siguroTekstin(produkti.id)}">
                    DELETE
                </button>
            </td>
        `;

        listaProdukteve.appendChild(rreshti);
    });

    if (numriProdukteve) {
        numriProdukteve.textContent = produktet.length;
    }
}


// ========================================
// 7. HAPJA E FORMULARIT PËR PRODUKT TË RI
// ========================================

if (butoniShto) {
    butoniShto.addEventListener("click", function() {
        formularProdukti.reset();

        idDukeNdryshuar = null;

        fushaImazhi.dataset.currentImage = "";

        formularContainer.style.display = "block";

        formularContainer.querySelector("h3").textContent =
            "Add New Product";

        formularContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


// ========================================
// 8. ANULIMI I FORMULARIT
// ========================================

if (butoniAnulo) {
    butoniAnulo.addEventListener("click", function() {
        formularProdukti.reset();

        idDukeNdryshuar = null;
        fushaImazhi.dataset.currentImage = "";

        formularContainer.style.display = "none";

        formularContainer.querySelector("h3").textContent =
            "Add New Product";
    });
}


// ========================================
// 9. SHTIMI DHE EDITIMI I PRODUKTEVE
// ========================================

if (formularProdukti) {
    formularProdukti.addEventListener("submit", async function(event) {
        event.preventDefault();

        const emri = fushaEmri.value.trim();
        const cmimi = Number(fushaCmimi.value);
        const kategoria = fushaKategoria.value;
        const pershkrimi = fushaPershkrimi.value.trim();

        const fotografia = fushaImazhi.files[0];

        if (
            !emri ||
            !Number.isFinite(cmimi) ||
            cmimi <= 0 ||
            !kategoria
        ) {
            alert("Please complete all required fields correctly.");
            return;
        }

        // Për produkt të ri fotografia është e detyrueshme.
        if (!idDukeNdryshuar && !fotografia) {
            alert("Please select a product image.");
            return;
        }

        // Kontrollojmë formatin në anën e shfletuesit.
        if (fotografia) {
            const formatetLejuara = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (!formatetLejuara.includes(fotografia.type)) {
                alert("Only JPG, PNG and WEBP images are allowed.");
                return;
            }

            if (fotografia.size > 5 * 1024 * 1024) {
                alert("Image must be smaller than 5 MB.");
                return;
            }
        }

        // Krijojmë FormData për të dërguar fotografinë.
        const teDhenat = new FormData();

        teDhenat.append(
            "id",
            idDukeNdryshuar || "product-" + Date.now()
        );

        teDhenat.append("name", emri);
        teDhenat.append("price", cmimi);
        teDhenat.append("category", kategoria);
        teDhenat.append("description", pershkrimi);

        // Dërgojmë skedarin vetëm nëse është zgjedhur.
        if (fotografia) {
            teDhenat.append("image", fotografia);
        }

        let metoda = "POST";

        if (idDukeNdryshuar) {
            teDhenat.append("_method", "PUT");
        }

        const butoniRuaj = formularProdukti.querySelector(
            'button[type="submit"]'
        );

        if (butoniRuaj) {
            butoniRuaj.disabled = true;
            butoniRuaj.textContent = "SAVING...";
        }

        try {
            const response = await fetch(API_PRODUKTEVE, {
                method: metoda,
                credentials: "same-origin",
                body: teDhenat
            });

            const rezultat = await lexoPergjigjen(response);

            alert(
                rezultat.message ||
                (metoda === "POST"
                    ? "Product added successfully!"
                    : "Product updated successfully!")
            );

            formularProdukti.reset();

            idDukeNdryshuar = null;
            fushaImazhi.dataset.currentImage = "";

            formularContainer.style.display = "none";

            formularContainer.querySelector("h3").textContent =
                "Add New Product";

            await merrProduktet();

        } catch (gabimi) {
            console.error("Gabim gjatë ruajtjes:", gabimi);

            alert(
                "Product could not be saved.\n\n" +
                gabimi.message
            );

        } finally {
            if (butoniRuaj) {
                butoniRuaj.disabled = false;
                butoniRuaj.textContent = "SAVE PRODUCT";
            }
        }
    });
}


// ========================================
// 10. EDITIMI DHE FSHIRJA E PRODUKTEVE
// ========================================

if (listaProdukteve) {
    listaProdukteve.addEventListener("click", async function(event) {
        const butoni = event.target.closest("button");

        if (!butoni) return;

        const id = butoni.dataset.id;

        if (!id) return;


        // EDIT PRODUCT

        if (butoni.classList.contains("edit-product-btn")) {
            const produkti = produktet.find(
                element => String(element.id) === String(id)
            );

            if (!produkti) return;

            idDukeNdryshuar = produkti.id;

            formularProdukti.reset();

            fushaEmri.value = produkti.name || "";
            fushaCmimi.value = produkti.price || "";
            fushaKategoria.value = produkti.category || "";
            fushaPershkrimi.value = produkti.description || "";

            // Input type="file" nuk pranon vlera të vendosura me JavaScript.
            fushaImazhi.value = "";

            // Ruajmë adresën ekzistuese për rastin kur nuk ngarkohet fotografi e re.
            fushaImazhi.dataset.currentImage = produkti.image || "";

            formularContainer.style.display = "block";

            formularContainer.querySelector("h3").textContent =
                "Edit Product";

            formularContainer.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }


        // DELETE PRODUCT

        if (butoni.classList.contains("delete-product-btn")) {
            const konfirmo = confirm(
                "Are you sure you want to delete this product?"
            );

            if (!konfirmo) return;

            try {
                const response = await fetch(API_PRODUKTEVE, {
                    method: "DELETE",
                    credentials: "same-origin",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ id: id })
                });

                const rezultat = await lexoPergjigjen(response);

                alert(
                    rezultat.message || "Product deleted successfully!"
                );

                await merrProduktet();

            } catch (gabimi) {
                console.error("Gabim gjatë fshirjes:", gabimi);

                alert(
                    "Product could not be deleted.\n\n" +
                    gabimi.message
                );
            }
        }
    });
}


// ========================================
// 11. MENAXHIMI I POROSIVE
// ========================================

let porosite = JSON.parse(
    localStorage.getItem("lavieOrders")
) || [];

const statusetPorosive = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered"
];


// ========================================
// 12. RUAJTJA E POROSIVE
// ========================================

function ruajPorosite() {
    localStorage.setItem(
        "lavieOrders",
        JSON.stringify(porosite)
    );
}


// ========================================
// 13. PLOTËSIMI I POROSIVE TË VJETRA
// ========================================

function perditesoPorositeVjetra() {
    let ndryshoi = false;

    porosite.forEach((porosia, indeksi) => {
        if (!porosia.orderId) {
            porosia.orderId =
                "ORD-" + Date.now() + "-" + (indeksi + 1);

            ndryshoi = true;
        }

        if (!statusetPorosive.includes(porosia.status)) {
            porosia.status = "Pending";
            ndryshoi = true;
        }
    });

    if (ndryshoi) {
        ruajPorosite();
    }
}


// ========================================
// 14. NGJYRAT E STATUSIT
// ========================================

function perditesoNgjyrenStatusit(select) {
    select.classList.remove(
        "status-pending",
        "status-processing",
        "status-shipped",
        "status-delivered"
    );

    select.classList.add(
        "status-" + select.value.toLowerCase()
    );
}


// ========================================
// 15. LLOGARITJA E TOTALIT TË POROSISË
// ========================================

function llogaritPorosine(porosia) {
    const produktetPorosise = Array.isArray(porosia.products)
        ? porosia.products
        : [];

    const subtotal = produktetPorosise.reduce((shuma, produkti) => {
        const cmimi = Number(produkti.price) || 0;
        const sasia = Number(produkti.quantity) || 1;

        return shuma + cmimi * sasia;
    }, 0);

    const shipping = subtotal >= 100 ? 0 : 5;

    return {
        subtotal,
        shipping,
        total: subtotal + shipping
    };
}


// ========================================
// 16. SHFAQJA E POROSIVE
// ========================================

function shfaqPorosite() {
    if (!listaPorosive) return;

    listaPorosive.innerHTML = "";

    if (numriPorosive) {
        numriPorosive.textContent = porosite.length;
    }

    if (porosite.length === 0) {
        listaPorosive.innerHTML = `
            <tr>
                <td colspan="8">No orders available yet.</td>
            </tr>
        `;
        return;
    }

    porosite.forEach(porosia => {
        const emriKlientit =
            `${porosia.firstName || ""} ${porosia.lastName || ""}`.trim();

        const produktetPorosise = (porosia.products || [])
            .map(produkti => {
                return `${siguroTekstin(produkti.name)} (x${Number(produkti.quantity) || 1})`;
            })
            .join(", ");

        const opsionetStatusit = statusetPorosive
            .map(status => `
                <option
                    value="${status}"
                    ${porosia.status === status ? "selected" : ""}>
                    ${status}
                </option>
            `)
            .join("");

        const rreshti = document.createElement("tr");

        rreshti.innerHTML = `
            <td>${siguroTekstin(porosia.orderId)}</td>
            <td>${siguroTekstin(emriKlientit)}</td>
            <td>${siguroTekstin(porosia.email)}</td>
            <td>${produktetPorosise}</td>
            <td>${siguroTekstin(porosia.payment)}</td>
            <td>${siguroTekstin(porosia.date)}</td>

            <td>
                <select
                    class="order-status"
                    data-id="${siguroTekstin(porosia.orderId)}">
                    ${opsionetStatusit}
                </select>
            </td>

            <td class="order-actions">
                <button
                    type="button"
                    class="view-order-btn"
                    data-id="${siguroTekstin(porosia.orderId)}">
                    VIEW DETAILS
                </button>

                <button
                    type="button"
                    class="delete-order-btn"
                    data-id="${siguroTekstin(porosia.orderId)}">
                    DELETE
                </button>
            </td>
        `;

        listaPorosive.appendChild(rreshti);
    });

    document.querySelectorAll(".order-status").forEach(select => {
        perditesoNgjyrenStatusit(select);
    });
}


// ========================================
// 17. NDRYSHIMI I STATUSIT TË POROSISË
// ========================================

if (listaPorosive) {
    listaPorosive.addEventListener("change", function(event) {
        if (!event.target.classList.contains("order-status")) {
            return;
        }

        const id = event.target.dataset.id;
        const statusiRi = event.target.value;

        const porosia = porosite.find(
            element => element.orderId === id
        );

        if (!porosia || !statusetPorosive.includes(statusiRi)) {
            return;
        }

        porosia.status = statusiRi;

        perditesoNgjyrenStatusit(event.target);
        ruajPorosite();

        shfaqDashboard();

        alert("Order status updated successfully!");
    });


    // FSHIRJA E POROSISË

    listaPorosive.addEventListener("click", function(event) {
        const butoni = event.target.closest(".delete-order-btn");

        if (!butoni) return;

        const id = butoni.dataset.id;

        const konfirmo = confirm(
            "Are you sure you want to delete this order?"
        );

        if (!konfirmo) return;

        porosite = porosite.filter(
            porosia => porosia.orderId !== id
        );

        ruajPorosite();
        shfaqPorosite();
        shfaqDashboard();

        alert("Order deleted successfully!");
    });
}


// ========================================
// 18. KRIJIMI I MODALIT TË POROSISË
// ========================================

function krijoDritarenPorosise() {
    if (document.getElementById("admin-order-modal")) {
        return;
    }

    const modal = document.createElement("div");

    modal.id = "admin-order-modal";
    modal.className = "order-modal";

    modal.innerHTML = `
        <div class="order-modal-content">

            <div class="order-modal-header">
                <div>
                    <span class="order-modal-eyebrow">LA VIE D'ÈRIA</span>
                    <h2>Order Details</h2>
                </div>

                <button
                    type="button"
                    class="close-order-modal"
                    aria-label="Close">
                    &times;
                </button>
            </div>

            <div id="order-modal-body"></div>

        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".close-order-modal").addEventListener(
        "click",
        mbyllDritarenPorosise
    );

    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            mbyllDritarenPorosise();
        }
    });
}


// ========================================
// 19. MBYLLJA E MODALIT
// ========================================

function mbyllDritarenPorosise() {
    const modal = document.getElementById("admin-order-modal");

    if (modal) {
        modal.classList.remove("show");
    }
}


// ========================================
// 20. DETAJET E POROSISË
// ========================================

function shfaqDetajetPorosise(id) {
    const porosia = porosite.find(
        element => element.orderId === id
    );

    if (!porosia) return;

    krijoDritarenPorosise();

    const modal = document.getElementById("admin-order-modal");
    const modalBody = document.getElementById("order-modal-body");

    const emriKlientit =
        `${porosia.firstName || ""} ${porosia.lastName || ""}`.trim();

    const adresa = [
        porosia.address,
        porosia.city,
        porosia.postalCode,
        porosia.country
    ].filter(Boolean).join(", ");

    const produktetPorosise = Array.isArray(porosia.products)
        ? porosia.products
        : [];

    const llogaritja = llogaritPorosine(porosia);

    const rreshtatProdukteve = produktetPorosise.map(produkti => {
        const cmimi = Number(produkti.price) || 0;
        const sasia = Number(produkti.quantity) || 1;
        const madhesia = produkti.size || "One Size";

        return `
            <tr>
                <td>
                    <strong>${siguroTekstin(produkti.name)}</strong>
                    <span class="order-detail-size">
                        Size: ${siguroTekstin(madhesia)}
                    </span>
                </td>

                <td>${sasia}</td>
                <td>€${cmimi.toFixed(2)}</td>
                <td>€${(cmimi * sasia).toFixed(2)}</td>
            </tr>
        `;
    }).join("");

    const statusi = porosia.status || "Pending";

    modalBody.innerHTML = `
        <div class="order-detail-top">
            <div>
                <span class="detail-label">ORDER NUMBER</span>
                <h3>${siguroTekstin(porosia.orderId)}</h3>
            </div>

            <span class="detail-status status-${statusi.toLowerCase()}">
                ${siguroTekstin(statusi)}
            </span>
        </div>

        <div class="order-detail-grid">

            <section class="order-detail-section">
                <h3>Customer Information</h3>

                <p>
                    <span>Full Name</span>
                    <strong>${siguroTekstin(emriKlientit || "Not provided")}</strong>
                </p>

                <p>
                    <span>Email</span>
                    <strong>${siguroTekstin(porosia.email || "Not provided")}</strong>
                </p>

                <p>
                    <span>Phone</span>
                    <strong>${siguroTekstin(porosia.phone || "Not provided")}</strong>
                </p>
            </section>

            <section class="order-detail-section">
                <h3>Delivery Information</h3>

                <p>
                    <span>Address</span>
                    <strong>${siguroTekstin(adresa || "Not provided")}</strong>
                </p>

                <p>
                    <span>Postal Code</span>
                    <strong>${siguroTekstin(porosia.postalCode || "Not provided")}</strong>
                </p>

                <p>
                    <span>Order Date</span>
                    <strong>${siguroTekstin(porosia.date || "Not provided")}</strong>
                </p>
            </section>

        </div>

        <section class="order-detail-section order-products-section">
            <h3>Ordered Products</h3>

            <div class="order-detail-table-wrapper">
                <table class="order-detail-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${rreshtatProdukteve || `
                            <tr>
                                <td colspan="4">No products found.</td>
                            </tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>

        <section class="order-detail-bottom">

            <div class="order-payment-info">
                <h3>Payment Information</h3>

                <p>
                    <span>Payment Method</span>
                    <strong>${siguroTekstin(porosia.payment || "Not provided")}</strong>
                </p>

                <p>
                    <span>Customer Notes</span>
                    <strong>${siguroTekstin(porosia.notes || "No notes")}</strong>
                </p>
            </div>

            <div class="order-total-box">
                <p>
                    <span>Subtotal</span>
                    <strong>€${llogaritja.subtotal.toFixed(2)}</strong>
                </p>

                <p>
                    <span>Shipping</span>
                    <strong>
                        ${llogaritja.shipping === 0
                            ? "FREE"
                            : "€" + llogaritja.shipping.toFixed(2)}
                    </strong>
                </p>

                <div class="order-grand-total">
                    <span>Grand Total</span>
                    <strong>€${llogaritja.total.toFixed(2)}</strong>
                </div>
            </div>

        </section>
    `;

    modal.classList.add("show");
}


// ========================================
// 21. BUTONI VIEW DETAILS
// ========================================

if (listaPorosive) {
    listaPorosive.addEventListener("click", function(event) {
        const butoni = event.target.closest(".view-order-btn");

        if (!butoni) return;

        shfaqDetajetPorosise(butoni.dataset.id);
    });
}


// ========================================
// 22. MBYLLJA ME ESCAPE
// ========================================

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        mbyllDritarenPorosise();
    }
});


// ========================================
// 23. STATISTIKAT E DASHBOARD
// ========================================

function shfaqDashboard() {
    const totalProducts = document.getElementById("total-products");
    const totalOrders = document.getElementById("total-orders");
    const totalRevenue = document.getElementById("total-revenue");
    const pendingOrders = document.getElementById("pending-orders");
    const completedOrders = document.getElementById("completed-orders");
    const recentOrdersList = document.getElementById("recent-orders-list");

    if (totalProducts) {
        totalProducts.textContent = produktet.length;
    }

    if (totalOrders) {
        totalOrders.textContent = porosite.length;
    }

    let teArdhurat = 0;

    porosite.forEach(porosia => {
        teArdhurat += llogaritPorosine(porosia).total;
    });

    if (totalRevenue) {
        totalRevenue.textContent = `€${teArdhurat.toFixed(2)}`;
    }

    const nePritje = porosite.filter(porosia =>
        (porosia.status || "Pending").toLowerCase() === "pending"
    ).length;

    const tePerfunduara = porosite.filter(porosia =>
        (porosia.status || "Pending").toLowerCase() === "delivered"
    ).length;

    if (pendingOrders) {
        pendingOrders.textContent = nePritje;
    }

    if (completedOrders) {
        completedOrders.textContent = tePerfunduara;
    }

    if (!recentOrdersList) return;

    recentOrdersList.innerHTML = "";

    if (porosite.length === 0) {
        recentOrdersList.innerHTML = `
            <tr>
                <td colspan="4" class="empty-orders">
                    No orders available yet.
                </td>
            </tr>
        `;
        return;
    }

    const porositeFundit = porosite
        .slice()
        .reverse()
        .slice(0, 5);

    porositeFundit.forEach(porosia => {
        const totali = llogaritPorosine(porosia).total;

        const emriKlientit =
            `${porosia.firstName || ""} ${porosia.lastName || ""}`.trim();

        const statusi = porosia.status || "Pending";

        const rreshti = document.createElement("tr");

        rreshti.innerHTML = `
            <td>${siguroTekstin(porosia.orderId || "N/A")}</td>
            <td>${siguroTekstin(emriKlientit || "Unknown")}</td>
            <td>€${totali.toFixed(2)}</td>
            <td>
                <span class="order-status status-${statusi.toLowerCase()}">
                    ${siguroTekstin(statusi)}
                </span>
            </td>
        `;

        recentOrdersList.appendChild(rreshti);
    });
}


// ========================================
// 24. NISJA E ADMIN PANEL
// ========================================

perditesoPorositeVjetra();

shfaqPorosite();
shfaqDashboard();

merrProduktet();

