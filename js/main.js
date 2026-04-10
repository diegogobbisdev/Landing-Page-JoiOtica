let aberto = null;

function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  const btn = document.querySelector('.nav-hamburger');
  menu.classList.toggle('open');
  overlay.classList.toggle('open');
  btn.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

  function toggleCategoria(id) {
    const painel = document.getElementById('painel-' + id);
    const btns = document.querySelectorAll('.categoria-btn');

    if (aberto === id) {
      fecharPainel(id);
      return;
    }

    if (aberto) {
      document.getElementById('painel-' + aberto).classList.remove('open');
    }

    btns.forEach(b => b.classList.remove('active'));
    const idx = ['solar','grau','relogios','joias'].indexOf(id);
    if (btns[idx]) btns[idx].classList.add('active');

    painel.classList.add('open');
    aberto = id;
    setTimeout(() => painel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  }

  function fecharPainel(id) {
    document.getElementById('painel-' + id).classList.remove('open');
    document.querySelectorAll('.categoria-btn').forEach(b => b.classList.remove('active'));
    aberto = null;
  }

