// ================== PENGATURAN LINK ==================
const LINKS = {
    softfilePhotobooth: "https://drive.google.com/drive/folders/1aZO2Gs-plfKAIguS0CuxaiqUNmgA2jlR",
    instagram: "https://www.instagram.com/nhkbp.purwakarta/",
    tiktok: "https://www.tiktok.com/@nhkbp.purwakarta"
};

// ================== FOTO KUNJUNGAN KASIH ==================
// Letakkan 10 foto bernama foto-01.jpg sampai foto-10.jpg di folder assets/foto-kunjungan.
const visitPhotos = Array.from({ length: 10 }, (_, i) => ({
    src: `assets/foto-kunjungan/foto-${String(i + 1).padStart(2, "0")}.jpeg`,
    label: `Momen Kunjungan Kasih ${String(i + 1).padStart(2, "0")}`
}));

// ================== SUSUNAN PANITIA RESMI ==================
const committees = [{
        division: "Pengurus Inti",
        coordinator: "",
        members: [
            "Ketua Pelaksana — Ricard Sigalingging",
            "Sekretaris — Vina Sitorus",
            "Bendahara — Ester Sidabutar"
        ]
    },
    {
        division: "Seksi Acara",
        coordinator: "Esra Siagian",
        members: ["Andre Sihotang", "Jessica Rajagukguk", "Putri S. Simanjuntak", "Yuliawati Banjarnahor", "Della Sihaloho"]
    },
    {
        division: "Seksi Humas dan PDD",
        coordinator: "Roy Rajagukguk",
        members: ["Pandapotan Sitorus", "Lidia Sitohang", "Devi Sianipar", "Shinta Pasaribu", "Daniel Nainggolan", "Michael Purba", "Lugayani Silaban"]
    },
    {
        division: "Seksi Konsumsi dan Kewirausahaan",
        coordinator: "Jessica Sitorus",
        members: ["Arga Sitorus", "Esra Silaban", "Melenia Marpaung", "Nirin Nadeak","Roganda Sitohang"]
    },
    {
        division: "Seksi Logistik & Akomodasi",
        coordinator: "Richard Silaban",
        members: ["Agung Sihotang", "Daniel Silaban", "Doni Tobing", "Laurensius Sianipar", "Simon Trido"]
    }
];

// Softfile Photobooth
const photoboothLink = document.getElementById("photoboothLink");
photoboothLink.href = LINKS.softfilePhotobooth;
photoboothLink.target = "_blank";
photoboothLink.rel = "noopener";
photoboothLink.addEventListener("click", event => {
    if (LINKS.softfilePhotobooth === "#") {
        event.preventDefault();
        alert("Link Softfile Photobooth belum diisi. Tempel tautannya pada LINKS.softfilePhotobooth di script.js.");
    }
});

// Galeri: satu kartu besar, autoplay 3 detik, swipe dan tombol panah.
const gallery = document.getElementById("visitGallery");
const dotsWrap = document.getElementById("photoDots");
const counter = document.getElementById("photoCounter");
let activePhoto = 0;
let autoSlide;
let touchStartX = 0;

visitPhotos.forEach((photo, index) => {
    const slide = document.createElement("figure");
    slide.className = "visit-slide";
    slide.setAttribute("aria-label", `Foto ${index + 1} dari ${visitPhotos.length}`);
    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.label;
    img.loading = index === 0 ? "eager" : "lazy";
    img.onerror = () => {
        img.style.display = "none";
        slide.classList.add("empty-slide");
        const placeholder = document.createElement("div");
        placeholder.className = "slide-placeholder";
        placeholder.innerHTML = '<span>✧</span><b>FOTO KUNJUNGAN KASIH</b><small>Letakkan foto pada folder assets/foto-kunjungan</small>';
        slide.appendChild(placeholder);
    };
    slide.appendChild(img);
    const caption = document.createElement("figcaption");
    caption.innerHTML = `<span>KENANGAN KUNJUNGAN KASIH</span><b>${photo.label}</b>`;
    slide.appendChild(caption);
    gallery.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Tampilkan foto ${index + 1}`);
    dot.addEventListener("click", () => { showPhoto(index);
        restartAutoSlide(); });
    dotsWrap.appendChild(dot);
});

function showPhoto(index) {
    activePhoto = (index + visitPhotos.length) % visitPhotos.length;
    gallery.style.transform = `translateX(-${activePhoto * 100}%)`;
    counter.textContent = `${String(activePhoto + 1).padStart(2, "0")} / ${String(visitPhotos.length).padStart(2, "0")}`;
    dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, i) => dot.classList.toggle("active", i === activePhoto));
}

function restartAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => showPhoto(activePhoto + 1), 3000);
}
document.getElementById("photoPrev").addEventListener("click", () => { showPhoto(activePhoto - 1);
    restartAutoSlide(); });
document.getElementById("photoNext").addEventListener("click", () => { showPhoto(activePhoto + 1);
    restartAutoSlide(); });
const carousel = document.getElementById("visitCarousel");
carousel.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
carousel.addEventListener("touchend", e => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 45) {
        showPhoto(activePhoto + (delta < 0 ? 1 : -1));
        restartAutoSlide();
    }
}, { passive: true });
carousel.addEventListener("mouseenter", () => clearInterval(autoSlide));
carousel.addEventListener("mouseleave", restartAutoSlide);
showPhoto(0);
restartAutoSlide();


// Susunan panitia
const committeeGrid = document.getElementById("committeeGrid");

committees.forEach((division, index) => {
    const card = document.createElement("article");
    card.className = "division-card";

    // Pengurus Inti: satu kolom, tiga baris
    if (division.division === "Pengurus Inti") {
        const members = division.members.map(name => {
            const [position, person] = name.split(" — ");

            return `
                <li class="core-member">
                    <span class="core-position">${position}</span>
                    <b class="core-name">${person}</b>
                </li>
            `;
        }).join("");

        card.classList.add("core-card");
        card.innerHTML = `
            <span class="division-icon">✧</span>
            <p class="division-number">DIVISI ${String(index + 1).padStart(2, "0")}</p>
            <h3>${division.division}</h3>
            <ul class="core-member-list">${members}</ul>
        `;
    } else {
        const coordinator = division.coordinator ?
            `<p class="coordinator-label">KOORDINATOR</p>
             <p class="coordinator-name">${division.coordinator}</p>` : "";

        const members = division.members.map(name => `<li>${name}</li>`).join("");

        card.innerHTML = `
            <span class="division-icon">✧</span>
            <p class="division-number">DIVISI ${String(index + 1).padStart(2, "0")}</p>
            <h3>${division.division}</h3>
            ${coordinator}
            <p class="member-label">ANGGOTA</p>
            <ul>${members}</ul>
        `;
    }

    committeeGrid.appendChild(card);
});


// Video placeholder otomatis hilang jika video berhasil dimuat.
document.querySelectorAll(".video-shell video").forEach(video => {
    video.addEventListener("loadeddata", () => video.closest(".video-shell").classList.add("has-video"));
});

// Hamburger adalah satu-satunya navigasi; tidak ada bottom navigation tambahan.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.setAttribute("aria-label", opened ? "Tutup navigasi" : "Buka navigasi");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
}));

// Intro loader berlogo: tampil sebentar sebelum halaman utama.
window.addEventListener("load", () => {
    const loader = document.getElementById("siteLoader");
    setTimeout(() => {
        loader.classList.add("loader-hidden");
        setTimeout(() => loader.remove(), 700);
    }, 1400);
});

/* Photobooth Digital - kamera dan komposisi frame */
(() => {
 const modal=document.getElementById('digitalPhotobooth'); if(!modal)return;
 const el=id=>document.getElementById(id);
 const openButton=el('digitalPhotoboothOpen'),closeButton=el('photoboothClose'),video=el('photoboothVideo'),frame=el('photoboothFrame'),result=el('photoboothResult'),stage=el('photoboothStage'),startButton=el('photoboothStart'),switchButton=el('photoboothSwitch'),captureButton=el('photoboothCapture'),retakeButton=el('photoboothRetake'),downloadButton=el('photoboothDownload'),errorBox=el('photoboothError');
 let stream=null,facingMode='user',capturedUrl=null;
 function stopCamera(){if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;stage.classList.remove('is-live');startButton.disabled=false;captureButton.disabled=true;switchButton.disabled=true;}
 async function startCamera(){errorBox.textContent='';if(!navigator.mediaDevices?.getUserMedia){errorBox.textContent='Browser tidak mendukung kamera. Buka website melalui HTTPS atau localhost.';return;}stopCamera();try{stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facingMode},width:{ideal:1080},height:{ideal:1920}}});video.srcObject=stream;await video.play();stage.classList.add('is-live');startButton.disabled=true;captureButton.disabled=false;switchButton.disabled=false;}catch(err){console.error('Akses kamera gagal:',err);errorBox.textContent=err.name==='NotAllowedError'?'Izin kamera ditolak. Izinkan akses kamera melalui pengaturan browser.':'Kamera tidak dapat dibuka. Pastikan kamera tidak sedang digunakan aplikasi lain.';}}
 function openModal(e){e?.preventDefault();modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
 function closeModal(){stopCamera();modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';if(capturedUrl)URL.revokeObjectURL(capturedUrl);capturedUrl=null;result.removeAttribute('src');stage.classList.remove('has-result');retakeButton.hidden=true;downloadButton.hidden=true;startButton.hidden=false;startButton.disabled=false;errorBox.textContent='';}
 openButton.addEventListener('click',openModal);closeButton.addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open'))closeModal();});startButton.addEventListener('click',startCamera);switchButton.addEventListener('click',async()=>{facingMode=facingMode==='user'?'environment':'user';await startCamera();});
 captureButton.addEventListener('click',async()=>{if(!video.videoWidth||!video.videoHeight)return;errorBox.textContent='';const width=1152,height=2048,canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d'),sourceRatio=video.videoWidth/video.videoHeight,targetRatio=width/height;let sx=0,sy=0,sw=video.videoWidth,sh=video.videoHeight;if(sourceRatio>targetRatio){sw=video.videoHeight*targetRatio;sx=(video.videoWidth-sw)/2;}else{sh=video.videoWidth/targetRatio;sy=(video.videoHeight-sh)/2;}ctx.save();if(facingMode==='user'){ctx.translate(width,0);ctx.scale(-1,1);}ctx.drawImage(video,sx,sy,sw,sh,0,0,width,height);ctx.restore();try{if(!frame.complete)await new Promise((resolve,reject)=>{frame.onload=resolve;frame.onerror=reject;});ctx.drawImage(frame,0,0,width,height);canvas.toBlob(blob=>{if(!blob){errorBox.textContent='Foto gagal diproses. Silakan coba lagi.';return;}if(capturedUrl)URL.revokeObjectURL(capturedUrl);capturedUrl=URL.createObjectURL(blob);result.src=capturedUrl;stage.classList.add('has-result');captureButton.disabled=true;retakeButton.hidden=false;downloadButton.href=capturedUrl;downloadButton.hidden=false;startButton.hidden=true;},'image/png');}catch(err){console.error(err);errorBox.textContent='Frame gagal dimuat. Pastikan file frame ada di folder assets.';}});
 retakeButton.addEventListener('click',()=>{stage.classList.remove('has-result');captureButton.disabled=false;retakeButton.hidden=true;downloadButton.hidden=true;startButton.hidden=true;if(capturedUrl)URL.revokeObjectURL(capturedUrl);capturedUrl=null;});
})();
