// Netlify's invite and password e-mails open the home page: pass their token on to the admin page.
if (/[#&](invite|recovery|confirmation)_token=/.test(location.hash)) location.replace('quan-tri.html' + location.hash);
// Shared by every page: the navigation bar.
const d = document.querySelector('.dau'), nut = d.querySelector('button'); let y0 = scrollY;
nut.addEventListener('click', () => { const m = d.classList.toggle('mo'); nut.setAttribute('aria-expanded', m); nut.textContent = m ? 'Đóng' : 'Mục lục'; });
addEventListener('keydown', e => { if (e.key === 'Escape' && d.classList.contains('mo')) nut.click(); });
const cuon = () => { const y = scrollY; d.classList.toggle('nen', y > innerHeight * .6 && !d.hasAttribute('data-trong')); if (Math.abs(y - y0) > 6) { d.classList.toggle('len', y > y0 && y > 160 && !d.classList.contains('mo') && !d.contains(document.activeElement)); y0 = y; } };
addEventListener('scroll', cuon, { passive: true }); cuon();
