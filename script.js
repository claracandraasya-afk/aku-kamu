/* ============================================================
   WEBSITE HARIBU - "Untuk Ibu, Cinta Sepanjang Masa"
   File: script.js
   ============================================================ */

// ============================================================
// ELEMEN DOM
// ============================================================
const pages = {
  home: document.getElementById('page-home'),
  message: document.getElementById('page-message'),
  memories: document.getElementById('page-memories'),
  final: document.getElementById('page-final')
};

const btnOpen = document.getElementById('btn-open');
const btnToMemories = document.getElementById('btn-to-memories');
const btnToFinal = document.getElementById('btn-to-final');
const btnRestart = document.getElementById('btn-restart');
const btnMusic = document.getElementById('btn-music');

const bgMusic = document.getElementById('bg-music');
const typingOutput = document.getElementById('typing-output');
const fallingContainer = document.getElementById('falling-container');

// ============================================================
// STATE
// ============================================================
let isMusicPlaying = false;
let musicStarted = false;

// ============================================================
// FUNGSI NAVIGASI HALAMAN
// ============================================================
function showPage(pageId) {
  Object.values(pages).forEach(page => {
    page.classList.remove('active');
  });

  if (pages[pageId]) {
    pages[pageId].classList.add('active');

    if (pageId === 'final') {
      startFallingHeartsAndFlowers();
    }

    // Reset album saat membuka halaman memories
    if (pageId === 'memories') {
      currentAlbumPage = 1;
      updateAlbumNavigation();
    }
  }
}

// ============================================================
// TYPING ANIMATION (Halaman Ucapan)
// ============================================================
const messageText =
  "Terima kasih sudah menjadi rumah paling nyaman untukku. Terima kasih untuk setiap doa, pengorbanan, kasih sayang, dan kesabaran yang Ibu berikan. Maaf jika selama ini aku masih sering membuat Ibu kecewa.";

function typeWriter(text, element, speed = 30, callback) {
  let i = 0;
  element.innerHTML = '';
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  element.appendChild(cursor);

  function type() {
    if (i < text.length) {
      const textNode = document.createTextNode(text.charAt(i));
      element.insertBefore(textNode, cursor);
      i++;
      setTimeout(type, speed);
    } else if (callback) {
      callback();
    }
  }
  type();
}

// ============================================================
// MUSIC CONTROL
// ============================================================
function toggleMusic() {
  if (!musicStarted) {
    bgMusic.play().then(() => {
      isMusicPlaying = true;
      musicStarted = true;
      btnMusic.textContent = '🎵 ON';
      btnMusic.classList.remove('muted');
    }).catch(err => {
      console.log('Autoplay blocked:', err);
      isMusicPlaying = true;
      musicStarted = true;
      btnMusic.textContent = '🎵 ON';
      btnMusic.classList.remove('muted');
    });
  } else {
    if (isMusicPlaying) {
      bgMusic.pause();
      btnMusic.textContent = '🎵 OFF';
      btnMusic.classList.add('muted');
    } else {
      bgMusic.play();
      btnMusic.textContent = '🎵 ON';
      btnMusic.classList.remove('muted');
    }
    isMusicPlaying = !isMusicPlaying;
  }
}

btnMusic.addEventListener('click', toggleMusic);

// ============================================================
// EVENT LISTENERS TOMBOL
// ============================================================

btnOpen.addEventListener('click', () => {
  if (!musicStarted) {
    bgMusic.play().then(() => {
      musicStarted = true;
      isMusicPlaying = true;
      btnMusic.textContent = '🎵 ON';
      btnMusic.classList.remove('muted');
    }).catch(() => {
      musicStarted = true;
      isMusicPlaying = true;
      btnMusic.textContent = '🎵 ON';
      btnMusic.classList.remove('muted');
    });
  }

  setTimeout(() => {
    showPage('message');
    setTimeout(() => {
      typeWriter(messageText, typingOutput, 40);
    }, 500);
  }, 600);
});

btnToMemories.addEventListener('click', () => {
  showPage('memories');
});

btnToFinal.addEventListener('click', () => {
  showPage('final');
});

btnRestart.addEventListener('click', () => {
  showPage('home');
  typingOutput.innerHTML = '';
});

// ============================================================
// FALLING HEARTS & FLOWERS (Halaman Pesan Terakhir)
// ============================================================
const heartEmojis = ['❤️', '💖', '💗', '💕', '💝', '🌸', '🌹', '🌺', '💐'];

function createFallingElement() {
  const el = document.createElement('div');
  el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  el.style.position = 'absolute';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.top = '-10vh';
  el.style.fontSize = (Math.random() * 20 + 15) + 'px';
  el.style.pointerEvents = 'none';
  el.style.zIndex = '100';
  el.style.animation = `fall ${Math.random() * 3 + 4}s linear forwards`;

  fallingContainer.appendChild(el);

  setTimeout(() => {
    el.remove();
  }, 8000);
}

function startFallingHeartsAndFlowers() {
  fallingContainer.innerHTML = '';
  const interval = setInterval(createFallingElement, 300);
  setTimeout(() => {
    clearInterval(interval);
  }, 15000);
}

// ============================================================
// DECORATIONS: Hati dan Kupu-kupu melingkar di halaman pembuka
// ============================================================
function createDecorations() {
  const homePage = pages.home;
  const decorationCount = 8;

  for (let i = 0; i < decorationCount; i++) {
    const heart = document.createElement('div');
    heart.textContent = ['❤️', '💖', '💗'][Math.floor(Math.random() * 3)];
    heart.className = 'heart-decoration';
    heart.style.left = Math.random() * 90 + 5 + '%';
    heart.style.top = Math.random() * 90 + 5 + '%';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.animationDelay = (Math.random() * 5) + 's';
    homePage.appendChild(heart);
  }
}

// ============================================================
// PHOTO FRAME CLICK EFFECT
// ============================================================
document.querySelectorAll('.photo-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    const img = frame.querySelector('img');
    if (img && img.style.display !== 'none') {
      img.style.transform = 'scale(1.05)';
      setTimeout(() => img.style.transform = 'scale(1)', 300);
    }
  });
});

// ============================================================
// INISIALISASI
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Pastikan musik tidak autoplay sebelum tombol ditekan
  bgMusic.loop = true;
  bgMusic.pause();
  bgMusic.currentTime = 0;
  
  // Set tombol musik ke keadaan OFF awal
  btnMusic.textContent = '🎵 OFF';
  btnMusic.classList.add('muted');
  isMusicPlaying = false;
  musicStarted = false;

  createDecorations();
  showPage('home');
});

console.log('Website Hari Ibu siap. Selamat Hari Ibu! ❤️');

// ============================================================
// ALBUM SCRAPBOOK NAVIGATION (Halaman Kenangan)
// ============================================================
let currentAlbumPage = 1;
const totalAlbumPages = 2;

const btnAlbumPrev = document.getElementById('album-prev');
const btnAlbumNext = document.getElementById('album-next');
const albumPageIndicator = document.getElementById('album-page-indicator');
const albumPages = document.querySelectorAll('.album-page');

function updateAlbumNavigation() {
  // Update indicator
  albumPageIndicator.textContent = `Lembar ${currentAlbumPage} / ${totalAlbumPages}`;

  // Enable/disable buttons
  btnAlbumPrev.disabled = currentAlbumPage === 1;
  btnAlbumNext.disabled = currentAlbumPage === totalAlbumPages;

  // Show/hide pages with flip animation
  albumPages.forEach((page, index) => {
    const pageNum = index + 1;
    if (pageNum === currentAlbumPage) {
      page.classList.remove('hidden', 'flipped');
      page.classList.add('active-album');
    } else if (pageNum < currentAlbumPage) {
      // Halaman sebelumnya: tampilkan tapi flipped (belakang)
      page.classList.remove('hidden');
      page.classList.add('flipped');
      page.classList.remove('active-album');
    } else {
      // Halaman berikutnya: sembunyikan
      page.classList.add('hidden');
      page.classList.remove('flipped', 'active-album');
    }
  });
}

function flipToPage(pageNum) {
  if (pageNum < 1 || pageNum > totalAlbumPages) return;
  currentAlbumPage = pageNum;
  updateAlbumNavigation();
}

btnAlbumPrev.addEventListener('click', () => {
  flipToPage(currentAlbumPage - 1);
});

btnAlbumNext.addEventListener('click', () => {
  flipToPage(currentAlbumPage + 1);
});

// Inisialisasi album saat halaman memories ditampilkan
// (akan dipanggil dari showPage)