document.addEventListener("DOMContentLoaded", () => {
    

    const modal = document.createElement("div");
    modal.id = "lightbox-modal";
    modal.innerHTML = `
        <span class="close-modal">&times;</span>
        <button id="prev-btn" class="lightbox-btn">&#10094;</button>
        <img class="modal-content" id="modal-img" src="" alt="Büyük Görsel">
        <button id="next-btn" class="lightbox-btn">&#10095;</button>
    `;
    document.body.appendChild(modal);

    const modalImg = document.getElementById("modal-img");
    const closeBtn = document.querySelector(".close-modal");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    let mevcutGaleriResimleri = [];
    let aktifResimIndex = 0;

    const ornekBloklari = document.querySelectorAll(".ornek-resimler");
    
    // Eğer sayfada .ornek-resimler sınıfı varsa çalış, yoksa index.html'i bozma!
    if (ornekBloklari.length > 0) {
        ornekBloklari.forEach(blok => {
            const tumLinkler = blok.querySelectorAll("a");
            
            tumLinkler.forEach((link, index) => {
                link.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    mevcutGaleriResimleri = Array.from(tumLinkler).map(l => l.getAttribute("href"));
                    aktifResimIndex = index;

                    modalImg.src = mevcutGaleriResimleri[aktifResimIndex];
                    modal.style.display = "flex";
                });
            });
        });
    }

    const galeriGruplari = document.querySelectorAll(".galeri-grubu");
    
 
    if (galeriGruplari.length > 0) {
        galeriGruplari.forEach(grup => {
            const tumLinkler = grup.querySelectorAll("a");
            const grupResimAdresleri = Array.from(tumLinkler).map(link => link.getAttribute("href"));

            tumLinkler.forEach((link, index) => {
                link.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    mevcutGaleriResimleri = grupResimAdresleri;
                    aktifResimIndex = index;

                    modalImg.src = mevcutGaleriResimleri[aktifResimIndex];
                    modal.style.display = "flex";
                });
            });
        });
    }

    function sonrakiResim() {
        if (mevcutGaleriResimleri.length <= 1) return;
        aktifResimIndex = (aktifResimIndex + 1) % mevcutGaleriResimleri.length;
        modalImg.src = mevcutGaleriResimleri[aktifResimIndex];
    }

    function oncekiResim() {
        if (mevcutGaleriResimleri.length <= 1) return;
        aktifResimIndex = (aktifResimIndex - 1 + mevcutGaleriResimleri.length) % mevcutGaleriResimleri.length;
        modalImg.src = mevcutGaleriResimleri[aktifResimIndex];
    }

    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); sonrakiResim(); });
    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); oncekiResim(); });
    
    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            modal.style.display = "none";
        });
    }
    
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    document.addEventListener("keydown", (e) => {
        if (modal.style.display === "flex") {
            if (e.key === "ArrowRight") sonrakiResim();
            if (e.key === "ArrowLeft") oncekiResim();
            if (e.key === "Escape") modal.style.display = "none";
        }
    });

    const hobiKartlari = document.querySelectorAll(".sound-hover");
    let aktifSes = null;

    if (hobiKartlari.length > 0) {
        hobiKartlari.forEach(kart => {
            kart.addEventListener("mouseenter", () => {
                const sesDosyasi = kart.getAttribute("data-sound");
                if (sesDosyasi) {
                    if (aktifSes) {
                        aktifSes.pause();
                        aktifSes.currentTime = 0;
                    }
                    aktifSes = new Audio(sesDosyasi);
                    aktifSes.play().catch(hata => console.log("Ses aktifleşme durumu"));
                }
            });
            kart.addEventListener("mouseleave", () => {
                if (aktifSes) {
                    aktifSes.pause();
                    aktifSes.currentTime = 0;
                }
            });
        });
    }
});

    const modButonu = document.createElement("button");
    modButonu.id = "karanlik-mod-btn";
    modButonu.innerHTML = "🌙"; // İlk başta Ay simgesi
    modButonu.title = "Işıkları Kapat/Aç";
    document.body.appendChild(modButonu);

    if (localStorage.getItem("gece-modu") === "aktif") {
        document.body.classList.add("gece-eskizi");
        modButonu.innerHTML = "☀️"; 
    }

    modButonu.addEventListener("click", () => {
        document.body.classList.toggle("gece-eskizi");
        
        if (document.body.classList.contains("gece-eskizi")) {
            localStorage.setItem("gece-modu", "aktif");
            modButonu.innerHTML = "☀️";
            console.log("📐 Gece çizim modu aktif! Çizim masası ışıkları açıldı.");
        } else {
            localStorage.setItem("gece-modu", "pasif");
            modButonu.innerHTML = "🌙";
        }
    });