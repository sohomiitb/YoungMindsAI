document.documentElement.classList.add('js');
const btn = document.querySelector('.menu'), nav = document.getElementById('nav');
const setMenu = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
document.getElementById('year').textContent = new Date().getFullYear();
