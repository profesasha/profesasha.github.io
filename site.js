const menu = document.querySelector('.page-header__menu-pre-wrapper');
const menuToggle = document.querySelector('.page-header__toggle-menu-button');
const contact = document.querySelector('#contact');

function setMenu(open) {
  menu.classList.toggle('page-header__menu-pre-wrapper--hide', !open);
  menuToggle.classList.toggle('page-header__toggle-menu-button--open-menu', !open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.inert = !open;
}

setMenu(false);
menuToggle.addEventListener('click', () => setMenu(menu.inert));

document.querySelectorAll('.js-appointment-button').forEach(button => {
  button.addEventListener('click', () => contact.showModal());
});

const down = document.querySelector('.page-down-button');
down?.addEventListener('click', () => {
  const content = document.querySelector('.about-me, #pricing');
  content?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

const emailToggle = document.querySelector('.mail-display__popup-button');
const emailPopup = document.querySelector('.mail-display__popup');
emailToggle.setAttribute('aria-expanded', 'false');
emailToggle.setAttribute('aria-label', 'Показать адрес электронной почты');
emailToggle.addEventListener('click', () => {
  const opened = emailPopup.classList.toggle('mail-display__popup--opened');
  emailToggle.setAttribute('aria-expanded', String(opened));
});

const copyButton = document.querySelector('.mail-display__copy-button');
const emailLink = document.querySelector('.mail-display__value');
const copyStatus = document.createElement('span');
copyStatus.className = 'visually-hidden';
copyStatus.setAttribute('role', 'status');
emailPopup.append(copyStatus);
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    copyStatus.textContent = 'Адрес скопирован';
    copyButton.title = 'Адрес скопирован';
  } catch {
    copyStatus.textContent = 'Выделите и скопируйте адрес вручную';
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || contact.open) return;
  if (!menu.inert) {
    setMenu(false);
    menuToggle.focus();
  }
  if (emailPopup.classList.contains('mail-display__popup--opened')) {
    emailToggle.click();
    emailToggle.focus();
  }
});

const reviewLink = menu.querySelector('a[href="/#reviews"]');
reviewLink?.addEventListener('click', () => setMenu(false));
const track = document.querySelector('.review-track');
if (track) {
  const slides = [...track.children];
  const current = () => Math.round(track.scrollLeft / track.clientWidth);
  function move(step) {
    const index = (current() + step + slides.length) % slides.length;
    track.scrollTo({left:index * track.clientWidth});
  }
  document.querySelector('#prev-review').addEventListener('click', () => move(-1));
  document.querySelector('#next-review').addEventListener('click', () => move(1));
}
