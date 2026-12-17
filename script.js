// ================= TAHUN FOOTER =================
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ================= PRELOADER AWAL =================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const fill = preloader.querySelector('.loader-bar-fill');
    const percent = preloader.querySelector('.loader-percent');
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 12 + 3;
      if (progress >= 100) progress = 100;
      fill.style.width = progress + '%';
      percent.textContent = Math.floor(progress) + '%';

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.classList.add('hide');
          animateButtons();
        }, 400);
      }
    }, 180);
  } else {
    animateButtons();
  }

  // ================= ANIMASI TOMBOL =================
  function animateButtons() {
    const buttons = document.querySelectorAll('.link-btn');
    buttons.forEach((btn, i) => {
      btn.style.opacity = '0';
      btn.style.transform = 'translateY(15px)';
      setTimeout(() => {
        btn.style.transition = 'all .5s ease';
        btn.style.opacity = '1';
        btn.style.transform = 'translateY(0)';
      }, 120 * i + 150);
    });
  }

  // ================= LOADING SAAT KLIK TOMBOL =================
  const clickLoader = document.getElementById('clickLoader');
  const clickLoaderText = document.getElementById('clickLoaderText');
  const buttons = document.querySelectorAll('.link-btn');

  buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
      const url = this.getAttribute('href');
      const isExternal = this.getAttribute('target') === '_blank';
      const text = this.getAttribute('data-loader') || 'Mengalihkan...';

      if (!url || url === '#') return;

      if (clickLoader) {
        e.preventDefault();
        clickLoaderText.textContent = text;
        clickLoader.classList.add('show');
        this.style.transform = 'scale(0.96)';

        setTimeout(() => {
          if (isExternal) {
            window.open(url, '_blank');
            setTimeout(() => {
              clickLoader.classList.remove('show');
              this.style.transform = '';
            }, 300);
          } else {
            window.location.href = url;
          }
        }, 1200);
      }
    });
  });
});