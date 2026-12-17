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

/* Photobooth Natal: dua pilihan warna frame, tiga foto, countdown 3 detik */
(() => {
  const modal = document.getElementById('digitalPhotobooth');
  if (!modal) return;
  const el = id => document.getElementById(id);
  const openButton = el('digitalPhotoboothOpen'), closeButton = el('photoboothClose');
  const video = el('photoboothVideo'), stage = el('photoboothStage'), result = el('photoboothResult');
  const startButton = el('photoboothStart'), switchButton = el('photoboothSwitch');
  const captureButton = el('photoboothCapture'), retakeButton = el('photoboothRetake');
  const downloadButton = el('photoboothDownload'), errorBox = el('photoboothError');
  const countdown = el('photoboothCountdown'), picker = el('photoboothFramePicker');
  const progress = el('photoboothProgress'), progressText = el('photoboothProgressText');
  const progressBar = el('photoboothProgressBar');
  let stream = null, facingMode = 'user', selectedFrame = 'white', shots = [];
  let timer = null, capturedUrl = null, busy = false;

  const palettes = {
    white: { bg:'#ffffff', ink:'#24445a', accent:'#a9d9e8' },
    blue: { bg:'#ccebf6', ink:'#174765', accent:'#ffffff' }
  };
  function stopCamera() {
    if (stream) stream.getTracks().forEach(track => track.stop());
    stream = null; video.srcObject = null; stage.classList.remove('is-live');
    startButton.disabled = false; switchButton.disabled = true; captureButton.disabled = true;
  }
  function clearResult() {
    if (capturedUrl) URL.revokeObjectURL(capturedUrl);
    capturedUrl = null; result.removeAttribute('src'); result.style.display = 'none'; stage.classList.remove('has-result');
    downloadButton.hidden = true; retakeButton.hidden = true;
  }
  function resetSession() {
    clearTimeout(timer); countdown.textContent = ''; shots = []; busy = false;
    progress.hidden = true; progressText.textContent = 'Foto 0 dari 3'; progressBar.style.width = '0%';
    captureButton.textContent = 'Mulai 3 Foto'; captureButton.hidden = false;
    captureButton.disabled = !stream; picker.hidden = false;
    startButton.hidden = false; switchButton.hidden = false; clearResult();
  }
  function closeModal() {
    stopCamera(); resetSession(); modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; errorBox.textContent = '';
  }
  async function startCamera() {
    errorBox.textContent = '';
    if (!navigator.mediaDevices?.getUserMedia) {
      errorBox.textContent = 'Kamera membutuhkan HTTPS atau localhost. Buka website melalui koneksi aman.'; return;
    }
    stopCamera();
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facingMode},width:{ideal:1280},height:{ideal:720}}});
      video.srcObject = stream; await video.play(); stage.classList.add('is-live');
      startButton.hidden = true; switchButton.disabled = false; captureButton.disabled = false;
      picker.hidden = true; stage.dataset.frame = selectedFrame;
    } catch (err) {
      console.error(err); errorBox.textContent = 'Kamera tidak dapat diakses. Periksa izin kamera pada browser.';
      stopCamera();
    }
  }
  function selectFrame(name) {
    selectedFrame = name; stage.dataset.frame = name;
    modal.querySelectorAll('.frame-choice').forEach(btn => {
      const active = btn.dataset.frame === name;
      btn.classList.toggle('is-selected',active); btn.setAttribute('aria-pressed',String(active));
    });
  }
  function takeSnapshot() {
    const w=900,h=1200,canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
    const ctx=canvas.getContext('2d'), target=w/h, ratio=video.videoWidth/video.videoHeight;
    let sw,sh,sx,sy;
    if (ratio>target) { sh=video.videoHeight; sw=sh*target; sx=(video.videoWidth-sw)/2; sy=0; }
    else { sw=video.videoWidth; sh=sw/target; sx=0; sy=(video.videoHeight-sh)/2; }
    if (facingMode==='user') { ctx.save(); ctx.translate(w,0); ctx.scale(-1,1); ctx.drawImage(video,sx,sy,sw,sh,0,0,w,h); ctx.restore(); }
    else ctx.drawImage(video,sx,sy,sw,sh,0,0,w,h);
    return canvas;
  }
  const wait = ms => new Promise(resolve => { timer=setTimeout(resolve,ms); });

  async function takeThreePhotos() {
    if (busy || !stream) return;
    busy=true; clearResult(); shots=[]; captureButton.disabled=true; switchButton.disabled=true;
    startButton.hidden=true; progress.hidden=false;
    for (let i=0;i<3;i++) {
      progressText.textContent=`Bersiap · Foto ${i+1} dari 3`;
      for (let n=3;n>=1;n--) {
        countdown.textContent=String(n); countdown.classList.remove('count-pop');
        void countdown.offsetWidth; countdown.classList.add('count-pop'); await wait(1000);
      }
      countdown.textContent='CHEESE!'; await wait(250);
      shots.push(takeSnapshot()); countdown.textContent='';
      progressBar.style.width=`${(i+1)/3*100}%`;
      progressText.textContent=`Foto ${i+1} dari 3 berhasil`;
      if (i<2) await wait(650);
    }
    createStrip();
  }
  function createStrip() {
    const p=palettes[selectedFrame], width=1200, margin=58, gap=26, photoW=width-margin*2;
    const photoH=650, headerH=235, footerH=245;
    const height=margin+headerH+gap+photoH*3+gap*2+footerH+margin;
    const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=height;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle=p.bg; ctx.fillRect(0,0,width,height);
    ctx.strokeStyle=p.ink; ctx.lineWidth=5; ctx.strokeRect(22,22,width-44,height-44);
    ctx.strokeStyle=p.accent; ctx.lineWidth=3; ctx.strokeRect(36,36,width-72,height-72);
    ctx.textAlign='center'; ctx.fillStyle=p.ink; ctx.font='700 64px Georgia,serif';
    ctx.fillText('MERRY CHRISTMAS',width/2,margin+82);
    ctx.font='600 32px Arial,sans-serif'; ctx.fillText('NHKBP PURWAKARTA 2026',width/2,margin+142);
    ctx.fillStyle=p.accent; ctx.fillRect(width/2-100,margin+170,200,5);
    let y=margin+headerH;
    shots.forEach(shot=>{
      ctx.save(); ctx.shadowColor='rgba(20,55,75,.16)'; ctx.shadowBlur=18; ctx.fillStyle='#fff';
      ctx.fillRect(margin-8,y-8,photoW+16,photoH+16); ctx.restore();
      ctx.drawImage(shot,margin,y,photoW,photoH);
      ctx.strokeStyle=p.ink; ctx.lineWidth=4; ctx.strokeRect(margin,y,photoW,photoH);
      y+=photoH+gap;
    });
    ctx.textAlign='center'; ctx.fillStyle=p.ink; ctx.font='700 30px Arial,sans-serif';
    ctx.fillText('TERANG DI TENGAH KEGELAPAN',width/2,y+72);
    ctx.font='italic 28px Georgia,serif'; ctx.fillText('Yohanes 1:5',width/2,y+118);
    ctx.font='600 22px Arial,sans-serif'; ctx.fillText('NATAL NHKBP PURWAKARTA · 2026',width/2,y+165);
    canvas.toBlob(blob=>{
      if(!blob){errorBox.textContent='Hasil foto gagal dibuat. Silakan coba kembali.';busy=false;captureButton.disabled=false;return;}
      clearResult(); capturedUrl=URL.createObjectURL(blob); result.src=capturedUrl;
      stage.classList.add('has-result'); downloadButton.href=capturedUrl; downloadButton.hidden=false;
      retakeButton.hidden=false; captureButton.hidden=true; switchButton.hidden=true;
      progressText.textContent='Selesai · 3 foto berhasil digabung'; countdown.textContent=''; busy=false;
    },'image/png');
  }
  openButton?.addEventListener('click',e=>{e.preventDefault();modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';});
  closeButton.addEventListener('click',closeModal);
  modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open'))closeModal();});
  modal.querySelectorAll('.frame-choice').forEach(btn=>btn.addEventListener('click',()=>selectFrame(btn.dataset.frame)));
  startButton.addEventListener('click',startCamera);
  switchButton.addEventListener('click',async()=>{facingMode=facingMode==='user'?'environment':'user';await startCamera();});
  captureButton.addEventListener('click',takeThreePhotos);
  retakeButton.addEventListener('click',()=>{resetSession();stage.dataset.frame=selectedFrame;startCamera();});
  downloadButton.addEventListener('click',()=>{downloadButton.download=`Photobooth-NHKBPPurwakarta-2026-${selectedFrame}.png`;});
  selectFrame('white');
})();
