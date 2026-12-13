// Mobil menü
const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuToggle.addEventListener('click',()=>{const open=menuToggle.getAttribute('aria-expanded')==='true';menuToggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));

// Kaydırırken içerikler yumuşakça görünür.
const items=document.querySelectorAll('.reveal');
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reduceMotion){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target);}}),{threshold:.12});items.forEach(item=>observer.observe(item));}
else items.forEach(item=>item.classList.add('visible'));

// Fotoğraflar kaydırma sırasında başlıkların önünden farklı hızlarda akar.
const parallaxPhotos=document.querySelectorAll('[data-parallax]');
let ticking=false;
function updateParallax(){const vh=window.innerHeight;parallaxPhotos.forEach(photo=>{const rect=photo.parentElement.getBoundingClientRect();const progress=(vh-rect.top)/(vh+rect.height);const speed=Number(photo.dataset.parallax||.1);photo.style.translate=`0 ${(progress-.5)*rect.height*speed*2.2}px`;});ticking=false;}
window.addEventListener('scroll',()=>{if(!ticking&&!reduceMotion){requestAnimationFrame(updateParallax);ticking=true;}},{passive:true});
window.addEventListener('resize',()=>{if(!reduceMotion)updateParallax();});if(!reduceMotion)updateParallax();

// Kaydırmada cam efektli menü.
const header=document.querySelector('.site-header');
function updateHeader(){header.classList.toggle('scrolled',window.scrollY>24);}
window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();

// Galeri lightbox: önceki/sonraki, klavye okları ve odak geri dönüşü
const lightbox=document.querySelector('.lightbox'),lightboxImage=lightbox.querySelector('img'),closeButton=lightbox.querySelector('.lightbox-close'),caption=lightbox.querySelector('.lightbox-caption');
const cards=[...document.querySelectorAll('.gallery-card')];
let current=0,lastFocus=null;
function show(i){current=(i+cards.length)%cards.length;const c=cards[current];lightboxImage.src=c.dataset.full;lightboxImage.alt=c.querySelector('img').alt;caption.textContent=c.querySelector('span').textContent;}
function openLightbox(i){lastFocus=document.activeElement;show(i);lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';closeButton.focus();}
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
cards.forEach((card,i)=>card.addEventListener('click',()=>openLightbox(i)));
lightbox.querySelector('.prev').addEventListener('click',()=>show(current-1));
lightbox.querySelector('.next').addEventListener('click',()=>show(current+1));
closeButton.addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1);});
document.querySelector('#year').textContent=new Date().getFullYear();
