// JAVASCRIPT WEBSITE WISATA AIR PANAS SIPOHOLON

// 1. Pesan ketika website dibuka
console.log("Selamat datang di Wisata Air Panas Sipoholon!");

// 2. Pencarian katalog wisata
document.addEventListener("DOMContentLoaded", function () {

    const katalog = document.querySelector(".katalog");
    const container = document.querySelector(".katalog-container");

    if (katalog && container) {

        const pencarian = document.createElement("input");

        pencarian.type = "text";
        pencarian.placeholder = "Cari wisata...";
        pencarian.className = "search-wisata";

        katalog.insertBefore(pencarian, container);

        pencarian.addEventListener("input", function () {

            const kataKunci = pencarian.value.toLowerCase();
            const kartu = container.querySelectorAll(".katalog-card");

            kartu.forEach(function (item) {

                const namaWisata = item.textContent.toLowerCase();

                item.style.display = namaWisata.includes(kataKunci)
                    ? "block"
                    : "none";

            });
        });
    }

    // 3. Efek scroll halus pada navigasi
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const tujuan = document.querySelector(this.getAttribute("href"));

            if (tujuan) {
                event.preventDefault();
                tujuan.scrollIntoView({ behavior: "smooth" });
            }

        });

    });

});