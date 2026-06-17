const menuToggle = document.getElementById('menuToggle');
const mainMenu = document.getElementById('mainMenu');

if (menuToggle && mainMenu) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    mainMenu.classList.toggle('is-open');
  });

  mainMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainMenu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const buyers = [
  'Mariana, de Campinas/SP',
  'Juliana, de Duque de Caxias/RJ',
  'Carla, de Belo Horizonte/MG',
  'Patrícia, de Vitória/ES',
  'Fernanda, de São Paulo/SP',
  'Aline, de Niterói/RJ',
  'Luciana, de Curitiba/PR',
  'Renata, de Salvador/BA',
  'Bianca, de Brasília/DF',
  'Camila, de Recife/PE',
  'Vanessa, de Goiânia/GO',
  'Rosana, de Campo Grande/RJ'
];

const toast = document.getElementById('purchaseToast');
const toastName = document.getElementById('toastName');
const toastBar = document.getElementById('toastProgress');
let toastIndex = 0;
let toastTimer;

function showToast() {
  if (!toast || !toastName) return;

  toast.classList.remove('is-visible');
  if (toastBar) {
    toastBar.style.animation = 'none';
    // força reflow para reiniciar a animação da barra
    void toastBar.offsetWidth;
    toastBar.style.animation = '';
  }

  setTimeout(() => {
    toastName.textContent = buyers[toastIndex];
    toast.classList.add('is-visible');
    toastIndex = (toastIndex + 1) % buyers.length;
  }, 120);

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 4200);
}

setTimeout(showToast, 1300);
setInterval(showToast, 6000);

window.addEventListener('resize', () => {
  if (window.innerWidth > 940 && mainMenu) {
    mainMenu.classList.remove('is-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }
});
