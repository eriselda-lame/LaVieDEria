
// ========================================
// LA VIE D'ÈRIA - ADMIN PANEL JAVASCRIPT
// ========================================


// ========================================
// 1. PRODUKTET FILLESTARE
// ========================================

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


// ========================================
// 2. MARRJA E PRODUKTEVE
// ========================================

let produktet = JSON.parse(
    localStorage.getItem("lavieAdminProducts")
);

if (!produktet) {
    produktet = produktetFillestare;
    ruajProduktet();
}


// ========================================
// 3. ELEMENTET HTML
// ========================================

const listaProdukteve = document.getElementById("admin-products-list");
const formularProdukti = document.getElementById("admin-product-form");
const formularContainer = document.getElementById("product-form-container");

const butoniShto = document.getElementById("add-product-btn");
const butoniAnulo = document.getElementById("cancel-product-btn");

const numriProdukteve = document.getElementById("total-products");
const numriPorosive = document.getElementById("total-orders");

const listaPorosive = document.getElementById("admin-orders-list");

let idDukeNdryshuar = null;


// ========================================
// 4. RUAJTJA E PRODUKTEVE
// ========================================

function ruajProduktet() {
    localStorage.setItem(
        "lavieAdminProducts",
        JSON.stringify(produktet)
    );
}


// ========================================
// 5. MBROJTJA E TEKSTIT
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
// 6. SHFAQJA E PRODUKTEVE
// ========================================

function shfaqProduktet() {
    listaProdukteve.innerHTML = "";

    produktet.forEach(produkti => {
        listaProdukteve.innerHTML += `
            <tr>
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
            </tr>
        `;
    });

    numriProdukteve.textContent = produktet.length;
}


// ========================================
// 7. HAPJA E FORMULARIT
// ========================================

butoniShto.addEventListener("click", function() {
    formularProdukti.reset();
    idDukeNdryshuar = null;

    formularContainer.style.display = "block";

    formularContainer.querySelector("h3").textContent = "Add New Product";

    formularContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});


// ========================================
// 8. MBYLLJA E FORMULARIT
// ========================================

butoniAnulo.addEventListener("click", function() {
    formularProdukti.reset();
    idDukeNdryshuar = null;

    formularContainer.style.display = "none";
});


// ========================================
// 9. SHTIMI DHE NDRYSHIMI I PRODUKTEVE
// ========================================

formularProdukti.addEventListener("submit", function(event) {
    event.preventDefault();

    const emri = document.getElementById("admin-product-name").value.trim();
    const cmimi = Number(document.getElementById("admin-product-price").value);
    const kategoria = document.getElementById("admin-product-category").value;
    const imazhi = document.getElementById("admin-product-image").value.trim();
    const pershkrimi = document.getElementById("admin-product-description").value.trim();

    if (!emri || !Number.isFinite(cmimi) || cmimi <= 0 || !kategoria || !imazhi) {
        alert("Please complete all required fields correctly.");
        return;
    }

    if (idDukeNdryshuar) {
        const indeksi = produktet.findIndex(
            produkti => produkti.id === idDukeNdryshuar
        );

        if (indeksi !== -1) {
            produktet[indeksi].name = emri;
            produktet[indeksi].price = cmimi;
            produktet[indeksi].category = kategoria;
            produktet[indeksi].image = imazhi;
            produktet[indeksi].description = pershkrimi;
        }

        alert("Product updated successfully!");
    } else {
        produktet.push({
            id: "product-" + Date.now(),
            name: emri,
            price: cmimi,
            category: kategoria,
            image: imazhi,
            description: pershkrimi
        });

        alert("Product added successfully!");
    }

    ruajProduktet();
    shfaqProduktet();

    formularProdukti.reset();
    idDukeNdryshuar = null;

    formularContainer.style.display = "none";
    formularContainer.querySelector("h3").textContent = "Add New Product";
});


// ========================================
// 10. EDIT DHE DELETE PRODUKTET
// ========================================

listaProdukteve.addEventListener("click", function(event) {
    const id = event.target.dataset.id;

    if (!id) return;

    if (event.target.classList.contains("edit-product-btn")) {
        const produkti = produktet.find(
            element => element.id === id
        );

        if (!produkti) return;

        idDukeNdryshuar = id;

        document.getElementById("admin-product-name").value = produkti.name;
        document.getElementById("admin-product-price").value = produkti.price;
        document.getElementById("admin-product-category").value = produkti.category;
        document.getElementById("admin-product-image").value = produkti.image;
        document.getElementById("admin-product-description").value = produkti.description || "";

        formularContainer.style.display = "block";
        formularContainer.querySelector("h3").textContent = "Edit Product";

        formularContainer.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    if (event.target.classList.contains("delete-product-btn")) {
        const konfirmo = confirm(
            "Are you sure you want to delete this product?"
        );

        if (!konfirmo) return;

        produktet = produktet.filter(
            produkti => produkti.id !== id
        );

        ruajProduktet();
        shfaqProduktet();

        alert("Product deleted successfully!");
    }
});


// ========================================
// 11. MARRJA E POROSIVE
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
// 12. PLOTESIMI I POROSIVE TE VJETRA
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
// 13. RUAJTJA E POROSIVE
// ========================================

function ruajPorosite() {
    localStorage.setItem(
        "lavieOrders",
        JSON.stringify(porosite)
    );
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
// 15. LLOGARITJA E TOTALIT TE POROSISE
// ========================================

function llogaritPorosine(porosia) {
    const produktetPorosise = Array.isArray(porosia.products)
        ? porosia.products
        : [];

    const subtotal = produktetPorosise.reduce((shuma, produkti) => {
        const cmimi = Number(produkti.price) || 0;
        const sasia = Number(produkti.quantity) || 1;

        return shuma + (cmimi * sasia);
    }, 0);

    const shipping = subtotal >= 100 ? 0 : 5;
    const total = subtotal + shipping;

    return {
        subtotal,
        shipping,
        total
    };
}


// ========================================
// 16. SHFAQJA E POROSIVE
// ========================================

function shfaqPorosite() {
    listaPorosive.innerHTML = "";
    numriPorosive.textContent = porosite.length;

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

        listaPorosive.innerHTML += `
            <tr>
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
            </tr>
        `;
    });

    document.querySelectorAll(".order-status").forEach(select => {
        perditesoNgjyrenStatusit(select);
    });
}


// ========================================
// 17. NDRYSHIMI I STATUSIT
// ========================================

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

    alert("Order status updated successfully!");
});


// ========================================
// 18. FSHIRJA E POROSISE
// ========================================

listaPorosive.addEventListener("click", function(event) {
    if (!event.target.classList.contains("delete-order-btn")) {
        return;
    }

    const id = event.target.dataset.id;

    const konfirmo = confirm(
        "Are you sure you want to delete this order?"
    );

    if (!konfirmo) return;

    porosite = porosite.filter(
        porosia => porosia.orderId !== id
    );

    ruajPorosite();
    shfaqPorosite();

    alert("Order deleted successfully!");
});


// ========================================
// 19. KRIJIMI I DRITARES VIEW DETAILS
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
// 20. MBYLLJA E DRITARES
// ========================================

function mbyllDritarenPorosise() {
    const modal = document.getElementById("admin-order-modal");

    if (modal) {
        modal.classList.remove("show");
    }
}


// ========================================
// 21. SHFAQJA E DETAJEVE TE POROSISE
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
// 22. BUTONI VIEW DETAILS
// ========================================

listaPorosive.addEventListener("click", function(event) {
    if (!event.target.classList.contains("view-order-btn")) {
        return;
    }

    const id = event.target.dataset.id;

    shfaqDetajetPorosise(id);
});


// ========================================
// 23. MBYLLJA ME TASTEN ESCAPE
// ========================================

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        mbyllDritarenPorosise();
    }
});


// ========================================
// 24. AKTIVIZIMI I FUNKSIONEVE
// ========================================

perditesoPorositeVjetra();

shfaqProduktet();

shfaqPorosite();

// ========================================
// LA VIE D'ÈRIA - DASHBOARD STATISTICS
// ========================================

function shfaqDashboard() {

    // Marrim produktet dhe porosite nga localStorage
    const produktetDashboard =
        JSON.parse(localStorage.getItem("lavieAdminProducts")) || [];

    const porositeDashboard =
        JSON.parse(localStorage.getItem("lavieOrders")) || [];

    // Elementet HTML
    const totalProducts = document.getElementById("total-products");
    const totalOrders = document.getElementById("total-orders");
    const totalRevenue = document.getElementById("total-revenue");
    const pendingOrders = document.getElementById("pending-orders");
    const completedOrders = document.getElementById("completed-orders");
    const recentOrdersList = document.getElementById("recent-orders-list");

    // Numri i produkteve dhe porosive
    if (totalProducts) {
        totalProducts.textContent = produktetDashboard.length;
    }

    if (totalOrders) {
        totalOrders.textContent = porositeDashboard.length;
    }

    // Llogarisim te ardhurat
    let teArdhurat = 0;

    porositeDashboard.forEach(porosia => {

        let nenTotali = 0;

        (porosia.products || []).forEach(produkti => {
            nenTotali +=
                Number(produkti.price) * Number(produkti.quantity);
        });

        const transporti = nenTotali >= 100 ? 0 : 5;

        teArdhurat += nenTotali + transporti;
    });

    if (totalRevenue) {
        totalRevenue.textContent = `€${teArdhurat.toFixed(2)}`;
    }

    // Llogarisim porosite sipas statusit
    const nePritje = porositeDashboard.filter(porosia =>
        (porosia.status || "Pending").toLowerCase() === "pending"
    ).length;

    const tePerfunduara = porositeDashboard.filter(porosia =>
        (porosia.status || "Pending").toLowerCase() === "delivered"
    ).length;

    if (pendingOrders) {
        pendingOrders.textContent = nePritje;
    }

    if (completedOrders) {
        completedOrders.textContent = tePerfunduara;
    }

    // Shfaqim 5 porosite e fundit
    if (recentOrdersList) {

        recentOrdersList.innerHTML = "";

        if (porositeDashboard.length === 0) {

            recentOrdersList.innerHTML = `
                <tr>
                    <td colspan="4" class="empty-orders">
                        No orders available yet.
                    </td>
                </tr>
            `;

            return;
        }

        const porositeFundit = porositeDashboard
            .slice()
            .reverse()
            .slice(0, 5);

        porositeFundit.forEach(porosia => {

            let nenTotali = 0;

            (porosia.products || []).forEach(produkti => {
                nenTotali +=
                    Number(produkti.price) * Number(produkti.quantity);
            });

            const transporti = nenTotali >= 100 ? 0 : 5;
            const totali = nenTotali + transporti;

            const emriKlientit =
                `${porosia.firstName || ""} ${porosia.lastName || ""}`.trim();

            const statusi = porosia.status || "Pending";
            const statusiClass = statusi.toLowerCase();

            const rreshti = document.createElement("tr");

            rreshti.innerHTML = `
                <td>${siguroTekstin(porosia.orderId || "N/A")}</td>

                <td>${siguroTekstin(emriKlientit || "Unknown")}</td>

                <td>€${totali.toFixed(2)}</td>

                <td>
                    <span class="order-status status-${statusiClass}">
                        ${siguroTekstin(statusi)}
                    </span>
                </td>
            `;

            recentOrdersList.appendChild(rreshti);
        });
    }
}

// Përditësojmë Dashboard-in
shfaqDashboard();

