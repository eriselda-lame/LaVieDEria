<?php

require_once __DIR__ . "/config/admin-auth.php";

if (!isset($_SESSION["admin_id"])) {
    header("Location: admin-login.html");
    exit;
}

?>
<!DOCTYPE html>
<html lang="sq">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <meta name="description" content="La Vie d’Èria Administration Panel">

    <title>Admin Panel | La Vie d’Èria</title>

    <link rel="stylesheet" href="css/admin.css">

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>

<body>

    <div class="admin-container">

        <!-- SIDEBAR -->
        <aside class="admin-sidebar">

            <div class="admin-logo">
                <h2>LA VIE D’ÈRIA</h2>
                <span>ADMINISTRATION</span>
            </div>

            <nav class="admin-nav">

                <a href="#dashboard" class="admin-link active">
                    <span>01</span> Dashboard
                </a>

                <a href="#products" class="admin-link">
                    <span>02</span> Products
                </a>

                <a href="#orders" class="admin-link">
                    <span>03</span> Orders
                </a>

            </nav>

            <div class="admin-sidebar-bottom">
                <a href="index.html">← Back to Website</a>
            </div>

        </aside>


        <!-- MAIN CONTENT -->
        <main class="admin-main">

            <!-- TOP BAR -->
            <header class="admin-header">

                <div>
                    <p>ADMINISTRATION PANEL</p>
                    <h1>Welcome Back</h1>
                </div>

                <div class="admin-user">
                    <span>ADMIN</span>
                </div>

            </header>


            
<!-- DASHBOARD SECTION -->
<section class="admin-section active" id="dashboard">

    <div class="section-heading">
        <p class="section-subtitle">WELCOME TO LA VIE D'ÈRIA</p>
        <h1>Dashboard</h1>
        <p>Manage your boutique and monitor your business.</p>
    </div>

    <div class="dashboard-cards">

        <div class="dashboard-card">
            <div class="dashboard-card-icon">♧</div>
            <p>Total Products</p>
            <h2 id="total-products">0</h2>
            <span>Products in your boutique</span>
        </div>

        <div class="dashboard-card">
            <div class="dashboard-card-icon">▤</div>
            <p>Total Orders</p>
            <h2 id="total-orders">0</h2>
            <span>All customer orders</span>
        </div>

        <div class="dashboard-card">
            <div class="dashboard-card-icon">€</div>
            <p>Total Revenue</p>
            <h2 id="total-revenue">€0.00</h2>
            <span>Revenue from orders</span>
        </div>

        <div class="dashboard-card">
            <div class="dashboard-card-icon">◷</div>
            <p>Pending Orders</p>
            <h2 id="pending-orders">0</h2>
            <span>Orders awaiting processing</span>
        </div>

        <div class="dashboard-card">
            <div class="dashboard-card-icon">✓</div>
            <p>Completed Orders</p>
            <h2 id="completed-orders">0</h2>
            <span>Successfully delivered orders</span>
        </div>

    </div>

    <div class="recent-orders-section">
        <div class="recent-orders-heading">
            <div>
                <p class="section-subtitle">LATEST ACTIVITY</p>
                <h2>Recent Orders</h2>
            </div>
        </div>

        <div class="table-container">
            <table class="admin-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody id="recent-orders-list"></tbody>
            </table>
        </div>
    </div>

</section>



            <!-- PRODUCTS -->
            <section id="products" class="admin-section">

                <div class="section-heading">

                    <div>
                        <p>INVENTORY MANAGEMENT</p>
                        <h2>Products</h2>
                    </div>

                    <button type="button" id="add-product-btn">
                        + ADD PRODUCT
                    </button>

                </div>


                <!-- ADD PRODUCT FORM -->
                <div class="admin-form-container" id="product-form-container">

                    <h3>Add New Product</h3>

                    <form id="admin-product-form">

                        <div class="admin-form-row">

                            <div class="admin-form-group">
                                <label for="admin-product-name">Product Name</label>
                                <input type="text" id="admin-product-name" required>
                            </div>

                            <div class="admin-form-group">
                                <label for="admin-product-price">Price (€)</label>
                                <input type="number" id="admin-product-price" min="0.01" step="0.01" required>
                            </div>

                        </div>

                        <div class="admin-form-row">

                            <div class="admin-form-group">
                                <label for="admin-product-category">Category</label>

                                <select id="admin-product-category" required>
                                    <option value="">Select Category</option>
                                    <option value="dresses">Dresses</option>
                                    <option value="sets">Sets</option>
                                    <option value="jeans">Jeans</option>
                                    <option value="plush">Plush & Teddy</option>
                                    <option value="tops">Tops</option>
                                    <option value="skirts">Skirts</option>
                                    <option value="jackets">Jackets & Coats</option>
                                    <option value="accessories">Accessories</option>
                                </select>

                            </div>

                            <div class="admin-form-group">
                                <div class="form-group">
    <label for="admin-product-image">Product Image</label>
    <input
        type="file"
        id="admin-product-image"
        accept="image/*"
        required
    >
    <img
        id="image-preview"
        src=""
        alt="Image preview"
        style="display: none; width: 120px; margin-top: 12px;"
    >
</div>
                 
                            </div>

                        </div>

                        <div class="admin-form-group">
                            <label for="admin-product-description">Description</label>
                            <textarea id="admin-product-description" rows="4"></textarea>
                        </div>

                        <div class="admin-form-buttons">

                            <button type="submit" class="save-product-btn">
                                SAVE PRODUCT
                            </button>

                            <button type="button" id="cancel-product-btn">
                                CANCEL
                            </button>

                        </div>

                    </form>

                </div>


                <!-- PRODUCT TABLE -->
                <div class="admin-table-container">

                    <table class="admin-table">

                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody id="admin-products-list">
                            <!-- Products will appear here -->
                        </tbody>

                    </table>

                </div>

            </section>


            <!-- ORDERS -->
            <section id="orders" class="admin-section">

                <div class="section-heading">
                    <div>
                        <p>SALES MANAGEMENT</p>
                        <h2>Orders</h2>
                    </div>
                </div>

                <div class="admin-table-container">

                    <table class="admin-table">

                        <thead>
                            <tr>
    
         <th>Order ID</th>
        <th>Customer</th>
        <th>Email</th>
        <th>Products</th>
        <th>Payment</th>
        <th>Date</th>
        <th>Status</th>
        <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody id="admin-orders-list">
                            <!-- Orders will appear here -->
                        </tbody>

                    </table>

                </div>

            </section>

            <footer class="admin-footer">
                <p>LA VIE D’ÈRIA — ADMINISTRATION PANEL</p>
            </footer>

        </main>

    </div>

    <script src="js/admin-auth.js"></script>
<script src="js/admin.js"></script>

</body>
</html>
