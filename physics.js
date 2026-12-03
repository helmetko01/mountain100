/**
 * 스크롤 기반 패럴랙스 & 카드 부유(Anti-gravity Floating) 인터랙션 모듈
 */

export function initParallax() {
  const layers = document.querySelectorAll('[data-parallax-speed]');
  const navbar = document.getElementById('navbar');
  let ticking = false;

  const update = () => {
    const scrollY = window.scrollY;

    // Navbar glass state
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 40);
    }

    // Multi-layer hero parallax (only compute while hero is near viewport)
    if (scrollY < window.innerHeight * 1.4) {
      layers.forEach((el) => {
        const speed = parseFloat(el.dataset.parallaxSpeed || '0');
        el.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
      });
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();
}

/**
 * 카드 호버 시 미세한 3D 틸트 + 부유(Anti-gravity) 물리 효과 바인딩
 */
export function attachFloatingCards(container) {
  if (!container) return;

  const cards = container.querySelectorAll('.mountain-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateX = (-y * 6).toFixed(2);
      const rotateY = (x * 6).toFixed(2);
      card.style.transform = `perspective(900px) translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
