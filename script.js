// Loader: shows on every load and reload
const loader = document.getElementById('loader');
setTimeout(() => loader.classList.add('done'), 1800);
document.getElementById('reload').onclick = () => location.reload();

// Sections animate when scrolling down and up
const io = new IntersectionObserver(list => list.forEach(e => e.target.classList.toggle('on', e.isIntersecting)));
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// Small car drives across the header as you scroll
const car = document.getElementById('drive');
addEventListener('scroll', () => {
  const p = scrollY / (document.body.scrollHeight - innerHeight);
  car.style.left = p * (innerWidth - 30) + 'px';
}, { passive: true });

// Flip card
const flip = document.getElementById('flip');
flip.onclick = e => { if (!e.target.closest('a')) flip.classList.toggle('turn'); };
flip.onkeydown = e => { if (e.key === 'Enter' && e.target === flip) flip.classList.toggle('turn'); };

// Add REAL customer reviews here, copied from Google, e.g. { name: "Name", text: "Their words" }
const reviews = [
  { name: "Devjitprasad Mishra ★★★★★", text: "Chhotu bhai is one man army about car repairing.he is good behaviour" },
  { name: "Shaikh Ammar ★★★★★", text: "Very helpful macanic for place good" },
  { name: "Rehan Shaikh ★★★★★", text: "Unn patiya best garage and best service center (translated by Google)" }
];
reviews.forEach(r => {
  const card = document.createElement('article'), h = document.createElement('h3'), p = document.createElement('p');
  h.textContent = r.name; p.textContent = r.text;
  card.append(h, p); document.getElementById('list').append(card);
});
