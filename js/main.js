// Main JS: smooth interactions, mobile nav, reveal on scroll
document.addEventListener('DOMContentLoaded',function(){
  // Set current year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Lazy load hero background
  const hero = document.querySelector('.hero');
  if(hero && hero.dataset.hero){
    const img = new Image();
    img.src = hero.dataset.hero;
    img.onload = ()=>{
      hero.style.backgroundImage = `url('${hero.dataset.hero}')`;
      hero.style.backgroundSize = 'cover';
      hero.style.backgroundPosition = 'center';
    }
  }

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  navToggle && navToggle.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.style.display = expanded ? 'none' : 'block';
  });

  // Smooth scroll for internal anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
      }
    })
  })

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('active');
      }
    })
  },{threshold:0.12});
  reveals.forEach(r=>io.observe(r));

  // Micro-interaction for primary CTAs
  document.querySelectorAll('.btn-primary').forEach(btn=>{
    btn.addEventListener('mouseenter', ()=>btn.animate([{transform:'translateY(0)'},{transform:'translateY(-4px)'}],{duration:180,fill:'forwards'}));
    btn.addEventListener('mouseleave', ()=>btn.animate([{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:180,fill:'forwards'}));
  });

});