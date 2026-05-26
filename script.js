/* ==========================================================================
   ARTO LANDING PAGE INTERACTIVE BEHAVIOR - JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. EFEITO DE SCROLL NA NAVBAR
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. CONTROLE DO MENU MOBILE (HAMBÚRGUER)
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const toggleIcon = mobileToggle.querySelector('i');

  mobileToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    
    // Troca o ícone de bars (hambúrguer) para xmark (fechar)
    if (mobileMenu.classList.contains('open')) {
      toggleIcon.classList.remove('fa-bars');
      toggleIcon.classList.add('fa-xmark');
    } else {
      toggleIcon.classList.remove('fa-xmark');
      toggleIcon.classList.add('fa-bars');
    }
  });

  // Fechar o menu mobile ao clicar em qualquer link
  const mobileLinks = document.querySelectorAll('.mobile-link');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      toggleIcon.classList.remove('fa-xmark');
      toggleIcon.classList.add('fa-bars');
    });
  });

  // 3. ANIMAÇÕES DE REVEAL AO ROLAR (INTERSECTION OBSERVER COM CLASSES CSS)
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12, // Revela ao entrar 12% do card no viewport
    rootMargin: '0px 0px -30px 0px'
  });

  document.querySelectorAll('.reveal-item').forEach(el => {
    revealObserver.observe(el);
  });

  // Revela instantaneamente a Hero Section ao carregar a página
  window.addEventListener('load', () => {
    document.querySelectorAll('.reveal-on-load').forEach(el => {
      el.classList.add('revealed');
    });
  });

  // 4. MICRO-INTERAÇÃO DE GLOW QUE SEGUE O CURSOR (OPCIONAL/PREMIUM)
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // coordenada X relativa ao card
      const y = e.clientY - rect.top;  // coordenada Y relativa ao card

      // Injeta variáveis CSS diretamente no card
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});
