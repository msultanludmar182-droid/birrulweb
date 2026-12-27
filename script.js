/* ==========================
   BIRRUL TOP UP
   JAVASCRIPT
========================== */

// DATA GAME DAN PRODUK
const games = {
    ml: {
        name: "Mobile Legends",
        products: [
            { name: "86 Diamonds", price: 20000 },
            { name: "172 Diamonds", price: 39000 },
            { name: "257 Diamonds", price: 58000 },
            { name: "344 Diamonds", price: 77000 },
            { name: "514 Diamonds", price: 114000 },
            { name: "706 Diamonds", price: 155000 }
        ]
    },

    ff: {
        name: "Free Fire",
        products: [
            { name: "70 Diamonds", price: 10000 },
            { name: "140 Diamonds", price: 20000 },
            { name: "355 Diamonds", price: 49000 },
            { name: "720 Diamonds", price: 97000 },
            { name: "1450 Diamonds", price: 194000 },
            { name: "2180 Diamonds", price: 289000 }
        ]
    },

    pubg: {
        name: "PUBG Mobile",
        products: [
            { name: "60 UC", price: 16000 },
            { name: "325 UC", price: 79000 },
            { name: "660 UC", price: 159000 },
            { name: "1800 UC", price: 399000 },
            { name: "3850 UC", price: 799000 },
            { name: "8100 UC", price: 1599000 }
        ]
    },

    genshin: {
        name: "Genshin Impact",
        products: [
            { name: "60 Genesis Crystal", price: 16000 },
            { name: "300 + 30 Genesis Crystal", price: 79000 },
            { name: "980 + 110 Genesis Crystal", price: 239000 },
            { name: "1980 + 260 Genesis Crystal", price: 479000 },
            { name: "3280 + 600 Genesis Crystal", price: 799000 },
            { name: "6480 + 1600 Genesis Crystal", price: 1599000 }
        ]
    }
};

// DATA PESANAN
let selectedGame = "ml";
let selectedProduct = null;
let selectedPayment = "QRIS";

// FORMAT RUPIAH
function rupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// MENAMPILKAN PRODUK
function tampilkanProduk() {
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    games[selectedGame].products.forEach((product, index) => {
        const button = document.createElement("button");

        button.className = "product-item";

        button.innerHTML = `
            <h3>${product.name}</h3>
            <p>${rupiah(product.price)}</p>
        `;

        button.addEventListener("click", () => {
            pilihProduk(index);
        });

        productList.appendChild(button);
    });
}

// PILIH GAME
document.querySelectorAll(".game-item").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".game-item").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedGame = button.dataset.game;
        selectedProduct = null;

        document.getElementById("summaryGame").textContent =
            games[selectedGame].name;

        tampilkanProduk();
        updateRingkasan();
    });
});

// PILIH PRODUK
function pilihProduk(index) {
    selectedProduct = games[selectedGame].products[index];

    document.querySelectorAll(".product-item").forEach((item, i) => {
        item.classList.toggle("active", i === index);
    });

    updateRingkasan();
}

// PILIH PEMBAYARAN
document.querySelectorAll(".payment-item").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".payment-item").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedPayment = button.dataset.payment;

        updateRingkasan();
    });
});

// UPDATE RINGKASAN
function updateRingkasan() {

    const userId = document.getElementById("userId").value;

    document.getElementById("summaryGame").textContent =
        games[selectedGame].name;

    document.getElementById("summaryUser").textContent =
        userId || "-";

    document.getElementById("summaryPayment").textContent =
        selectedPayment;

    document.getElementById("summaryProduct").textContent =
        selectedProduct ? selectedProduct.name : "Belum dipilih";

    document.getElementById("summaryTotal").textContent =
        selectedProduct ? rupiah(selectedProduct.price) : rupiah(0);
}

// UPDATE SAAT USER ID DIKETIK
document.getElementById("userId").addEventListener("input", updateRingkasan);

// CHECKOUT
document.getElementById("checkoutButton").addEventListener("click", () => {

    const userId = document.getElementById("userId").value.trim();
    const serverId = document.getElementById("serverId").value.trim();

    if (!userId) {
        alert("Silakan masukkan User ID terlebih dahulu!");
        return;
    }

    if (!selectedProduct) {
        alert("Silakan pilih nominal top up!");
        return;
    }

    const pesan = `
KONFIRMASI PESANAN

Game: ${games[selectedGame].name}
User ID: ${userId}
Server ID: ${serverId || "-"}
Produk: ${selectedProduct.name}
Pembayaran: ${selectedPayment}
Total: ${rupiah(selectedProduct.price)}

Ini masih merupakan simulasi.
Pembayaran belum diproses.
    `;

    alert(pesan);
});

// JALANKAN SAAT HALAMAN DIBUKA
tampilkanProduk();
updateRingkasan();
