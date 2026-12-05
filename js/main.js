// ========================================
// ECOBYTE STUDIOS - JavaScript Principal
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initActiveLink();
  initBackToTop();
  initFormHandling();
  initGameCards();
});

// --- Menu Mobile ---
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', function() {
    const isActive = nav.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isActive);
  });

  // Fecha o menu ao clicar em um link
  const links = nav.querySelectorAll('a');
  links.forEach(function(link) {
    link.addEventListener('click', function() {
      nav.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Acessibilidade: tecla ESC fecha o menu
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      nav.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// --- Link ativo no menu ---
function initActiveLink() {
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('nav a');

  links.forEach(function(link) {
    const linkPath = new URL(link.href, window.location.origin).pathname;
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });
}

// --- Botão "Voltar ao topo" ---
function initBackToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '↑';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 50px;
    height: 50px;
    background: var(--primary);
    color: #000;
    border: none;
    border-radius: 50%;
    font-size: 1.5rem;
    font-weight: bold;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 100;
    transition: all 0.3s ease;
    box-shadow: var(--glow);
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
      btn.style.display = 'flex';
    } else {
      btn.style.display = 'none';
    }
  });

  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- Manipulação do formulário de contato ---
function initFormHandling() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    btn.textContent = 'Enviando...';
    btn.disabled = true;

    setTimeout(function() {
      alert('Obrigado pela sua mensagem! Esta é uma demonstração institucional. Em um ambiente real, sua mensagem seria enviada para nossa equipe.');
      form.reset();
      btn.textContent = originalText;
      btn.disabled = false;
    }, 1200);
  });
}

// --- Efeito nos cartões de jogo ---
function initGameCards() {
  const cards = document.querySelectorAll('.game-card');
  cards.forEach(function(card) {
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const link = card.querySelector('a');
        if (link) link.click();
      }
    });
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', card.querySelector('h3').textContent + '. Pressione Enter para ver detalhes.');
  });
}