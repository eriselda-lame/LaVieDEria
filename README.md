# La Vie d’Èria

### A Fashion Boutique E-Commerce Website

La Vie d’Èria is a full-stack fashion boutique e-commerce website developed as a personal portfolio project. It provides an elegant online shopping experience with a modern design inspired by luxury fashion boutiques.

The project combines front-end technologies with PHP and MySQL to create a dynamic shopping platform with product management and administrative functionality.

---

## Features

- **Homepage** – Elegant landing page introducing the boutique.
- **Product Catalog** – Dynamically displays products from the database.
- **Product Details** – Individual product pages with product information.
- **Shopping Cart** – Add, remove, and update product quantities.
- **Favorites** – Save favorite products.
- **Product Filtering** – Browse and filter available products.
- **Checkout** – Shopping checkout interface.
- **Admin Dashboard** – Administrative access to manage products.
- **Product Management** – Add, edit, and delete products.
- **Image Upload** – Upload product images through the admin panel.
- **Database Integration** – Store and retrieve product information using MySQL.
- **Responsive Design** – Designed for a smooth experience across different screen sizes.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive functionality |
| PHP | Backend development |
| MySQL | Database management |
| PDO | Database connectivity |
| XAMPP | Local development environment |
| Git & GitHub | Version control and project hosting |

---

## Project Structure

```text
LaVieDEria/
│
├── api/
│   └── Product and application APIs
│
├── config/
│   ├── database.example.php
│   └── admin-auth.php
│
├── css/
│   └── Stylesheets
│
├── js/
│   └── JavaScript files
│
├── uploads/
│   └── Product images
│
├── index.html
├── shop.html
├── product.html
├── favorites.html
├── cart.html
├── checkout.html
├── about.html
├── contact.html
├── admin.php
├── admin-login.html
├── .gitignore
└── README.md
```

---

## Installation and Setup

To run this project locally, follow these steps:

### 1. Install XAMPP

Download and install [XAMPP](https://www.apachefriends.org/).

Start the following services:
- Apache
- MySQL

### 2. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 3. Move the Project

Place the project folder inside:

```text
C:\xampp\htdocs\
```

### 4. Create the Database

1. Open phpMyAdmin at `http://localhost/phpmyadmin`.
2. Create a database named `laviederia`.
3. Import the project's SQL database file, if provided.

### 5. Configure the Database

Copy `config/database.example.php` and create a local `config/database.php` file.

Update the database credentials according to your local MySQL configuration.

### 6. Run the Website

Open your browser and visit:

```text
http://localhost/LaVieDEria/
```

---

## Project Goals

This project was developed to strengthen practical skills in:

- Full-stack web development
- Front-end design and development
- PHP backend programming
- MySQL database integration
- CRUD operations
- JavaScript DOM manipulation
- E-commerce functionality
- Git and GitHub version control

---

## Author

**Eriselda Lame**

Informatics Student | Aspiring Full-Stack Web Developer

---

## License

This project was created for educational and portfolio purposes.
