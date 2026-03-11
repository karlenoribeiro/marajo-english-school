// === Navbar: cor suave ao rolar
const navWrapper = document.getElementById('navWrapper');
const onScroll = () => {
  if (window.scrollY > 6) navWrapper.classList.add('is-scrolled');
  else navWrapper.classList.remove('is-scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);

// === Menu mobile
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  const opened = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(opened));
  const icon = navToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Fecha todos os submenus
function closeAllSubmenus() {
  document.querySelectorAll('.has-submenu.open').forEach(x => {
    x.classList.remove('open');
    x.querySelector('.submenu-toggle')?.setAttribute('aria-expanded', 'false');
  });
}

// === Submenus por clique (toggle único)
document.querySelectorAll('.submenu-toggle').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const li = a.closest('.has-submenu');
    const willOpen = !li.classList.contains('open');

    document.querySelectorAll('.has-submenu.open').forEach(x=>{
      if(x!==li){ x.classList.remove('open'); x.querySelector('.submenu-toggle')?.setAttribute('aria-expanded','false'); }
    });

    li.classList.toggle('open', willOpen);
    a.setAttribute('aria-expanded', String(willOpen));
    e.stopPropagation();
  });
});

// === Fechar submenus ao clicar fora
document.addEventListener('click', (e) => {
  if (!e.target.closest('.has-submenu')) {
    closeAllSubmenus();
  }
});

// === “Início” e logo: rolar ao topo e fechar menus
function closeMobileMenuIfOpen() {
  if (navMenu.classList.contains('is-open')) {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    const icon = navToggle.querySelector('i');
    if (icon) { icon.classList.add('fa-bars'); icon.classList.remove('fa-xmark'); }
  }
  closeAllSubmenus();
}

document.querySelectorAll('a[href="#inicio"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenuIfOpen();
    history.replaceState(null, '', '#inicio');
  });
});

// === NOVO: ao redimensionar para desktop, garantir menu fechado
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    closeMobileMenuIfOpen();
  }
});
