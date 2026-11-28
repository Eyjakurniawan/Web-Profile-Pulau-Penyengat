document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("heroCarousel");
  const track = document.getElementById("heroTrack");
  const slides = Array.from(track.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll("#heroDots .dot"));
  const captionTitle = document.getElementById("heroCaptionTitle");
  const captionDesc = document.getElementById("heroCaptionDesc");

  let currentIndex = 0;
  let autoSlideTimer = null;
  const intervalMs = 4000;

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    const activeSlide = slides[currentIndex];
    captionTitle.textContent = activeSlide.dataset.title;
    captionDesc.textContent = activeSlide.dataset.desc;
  }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, intervalMs);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  // Klik tombol titik indikator
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.dataset.slide);
      goToSlide(targetIndex);
      startAutoSlide();
    });
  });

  // Jeda pergeseran otomatis saat kursor diarahkan ke bingkai foto
  carousel.addEventListener("mouseenter", stopAutoSlide);
  carousel.addEventListener("mouseleave", startAutoSlide);

  startAutoSlide();
});