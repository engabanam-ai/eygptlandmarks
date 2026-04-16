'use strict';

const overlay = document.querySelector("[data-overlay]");
const navOpenBtn = document.querySelector("[data-nav-open-btn]");
const navbar = document.querySelector("[data-navbar]");
const navCloseBtn = document.querySelector("[data-nav-close-btn]");
const navLinks = document.querySelectorAll("[data-nav-link]");

const navElemArr = [navOpenBtn, navCloseBtn, overlay].filter(Boolean);

const navToggleEvent = function (elem) {
  if (!navbar || !overlay) return;
  for (let i = 0; i < elem.length; i++) {
    const el = elem[i];
    if (!el) continue;
    el.addEventListener("click", function () {
      navbar.classList.toggle("active");
      overlay.classList.toggle("active");
    });
  }
}

navToggleEvent(navElemArr);
if (navLinks && navLinks.length) navToggleEvent(Array.from(navLinks));


const header = document.querySelector("[data-header]");
const goTopBtn = document.querySelector("[data-go-top]");

window.addEventListener("scroll", function () {
  if (!header || !goTopBtn) return;
  if (window.scrollY >= 200) {
    header.classList.add("active");
    goTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    goTopBtn.classList.remove("active");
  }
});

const v = document.getElementById("egyptVideo");
const pBtn = document.getElementById("playBtn");
const sBar = document.getElementById("seekSlider");
const tTxt = document.getElementById("timeText");
const mBtn = document.getElementById("muteBtn");
const fBtn = document.getElementById("fsBtn");

if (v) {
  if (pBtn) {
    pBtn.addEventListener('click', () => {
      if (v.paused) { v.play(); pBtn.innerText = "⏸"; }
      else { v.pause(); pBtn.innerText = "▶"; }
    });
  }

  v.addEventListener('loadedmetadata', () => {
    if (sBar) sBar.value = 0;
  });

  v.addEventListener('timeupdate', () => {
    if (!sBar || !tTxt) return;
    if (v.duration && isFinite(v.duration) && v.duration > 0) {
      sBar.value = (v.currentTime / v.duration) * 100;
    }
    let m = Math.floor(v.currentTime / 60);
    let s = Math.floor(v.currentTime % 60);
    tTxt.innerText = `${m}:${s < 10 ? '0'+s : s}`;
  });

  if (sBar) {
    sBar.addEventListener('input', () => {
      if (v.duration && isFinite(v.duration) && v.duration > 0) {
        v.currentTime = (sBar.value * v.duration) / 100;
      }
    });
  }

  if (mBtn) {
    mBtn.addEventListener('click', () => {
      v.muted = !v.muted;
      mBtn.innerText = v.muted ? "🔇" : "🔊";
    });
  }

  if (fBtn) {
    fBtn.addEventListener('click', () => {
      const requestFull = v.requestFullscreen || v.webkitRequestFullscreen || v.mozRequestFullScreen || v.msRequestFullscreen;
      if (requestFull) {
        try {
          const res = requestFull.call(v);
          if (res && res.catch) res.catch(() => {});
        } catch (e) {}
      }
    });
  }
}

window.addEventListener('load', function(){
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  setTimeout(() => {
    preloader.style.transition = 'opacity 0.5s ease';
    preloader.style.opacity = '0';
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }, 3000);
});

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById('darkModeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      toggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });
  }
});
const heartBtn = document.getElementById('heart-btn');
const heartCount = document.getElementById('heart-count');
const heartSound = document.getElementById('heart-sound');

let count = 0;
const maxCount = 10;

if (heartBtn && heartCount) {
  heartBtn.addEventListener('click', () => {
    if (count < maxCount) {
      count++;
      heartCount.textContent = count;
    }

    if (count === maxCount) {
      heartBtn.classList.add('glow');
      if (heartSound) {
        try {
          heartSound.currentTime = 0;
          const p = heartSound.play();
          if (p && p.catch) p.catch(()=>{});
        } catch (e) {}
      }
      heartBtn.setAttribute('data-tooltip', 'شكراً لدعمك ❤️');
    }
  });
}

// Gallery: show overlay title on hover and toggle description on click/tap
document.addEventListener('DOMContentLoaded', () => {
  const galleryImgs = document.querySelectorAll('.gallery-image img');
  galleryImgs.forEach(img => {
    const figure = img.closest('.gallery-image');
    if (!figure) return;

    // create overlay element (title shown on hover)
    let overlay = figure.querySelector('.img-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'img-overlay';
      overlay.textContent = img.alt || img.dataset.title || 'صورة';
      figure.appendChild(overlay);
    }

    // ensure overlay updates if alt changes
    img.addEventListener('load', () => {
      overlay.textContent = img.alt || img.dataset.title || 'صورة';
    });

    // hover for pointer devices
    figure.addEventListener('mouseenter', () => figure.classList.add('show-overlay'));
    figure.addEventListener('mouseleave', () => figure.classList.remove('show-overlay'));

    // click/tap: toggle description below image
    figure.addEventListener('click', (e) => {
      // avoid handling clicks on controls if nested
      const existing = figure.querySelector('.img-desc');
      if (existing) {
        existing.remove();
        return;
      }
      const descText = img.dataset.description || img.alt || 'الوصف غير متوفر';
      const desc = document.createElement('div');
      desc.className = 'img-desc';
      desc.textContent = descText;
      figure.appendChild(desc);
      // scroll into view on small screens
      if (window.innerWidth < 600) desc.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });
});

// تفاعل مع روابط المقالات
document.querySelectorAll('.article-link').forEach(link => {
  link.addEventListener('click', () => {
    console.log("تم فتح مقال من:", link.href);
  });
});

// تفاعل مع أزرار الرحلات
document.querySelectorAll('.trip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("سيتم تحويلك إلى منصة الحجز!");
  });
});

// تفاعل مع روابط الأخبار
document.querySelectorAll('.news-link').forEach(link => {
  link.addEventListener('click', () => {
    console.log("تم فتح خبر من:", link.href);
  });
});

// فلتر بحث في الأخبار
document.getElementById('newsSearch').addEventListener('input', function() {
  const query = this.value.toLowerCase();
  document.querySelectorAll('.news-card').forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(query) ? 'block' : 'none';
  });
});
// تحميل خريطة مصر
function initMap() {
  const egypt = { lat: 26.8206, lng: 30.8025 }; // إحداثيات مصر
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 6,
    center: egypt,
  });

  const marker = new google.maps.Marker({
    position: egypt,
    map: map,
    title: "مصر",
  });

  // البحث في الخريطة
  const searchBox = document.getElementById("mapSearchInput");
  document.getElementById("mapSearchBtn").addEventListener("click", () => {
    const query = searchBox.value;
    if(query){
      const service = new google.maps.places.PlacesService(map);
      const request = {
        query: query,
        fields: ["name", "geometry"],
      };
      service.findPlaceFromQuery(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results[0]) {
          map.setCenter(results[0].geometry.location);
          new google.maps.Marker({
            map: map,
            position: results[0].geometry.location,
          });
        } else {
          alert("لم يتم العثور على نتائج");
        }
      });
    }
  });
}
