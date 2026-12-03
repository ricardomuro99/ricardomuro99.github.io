const menu=document.querySelector('.menu');const nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');}
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Cerrar menú':'Abrir menú');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

// Portafolio: agrega proyectos reales a esta lista.
const proyectos=[]; // {titulo:'Nombre',categoria:'Residencial',imagen:'assets/proyectos/foto.webp'}
const projectList=document.querySelector('#project-list');
const placeholder=['Residencial','Comercial','Remodelación'];
const sketch='<svg viewBox="0 0 320 200" fill="none" aria-hidden="true"><g stroke="#82796e" stroke-width="1.2"><path d="M35 150 145 90 285 140 170 195Z M35 150V70L145 10 285 60V140 M145 10V90 M35 70 170 120 285 60 M170 120V195 M80 170V90L190 30 M230 160V80"/><path stroke-dasharray="4 5" opacity=".5" d="M10 150H310 M145 0V200 M35 0V200"/></g></svg>';
(proyectos.length?proyectos:placeholder.map(c=>({titulo:c,categoria:'Próximamente'}))).forEach(p=>{const tile=document.createElement('article');tile.className='project-tile';const visual=document.createElement('div');visual.className='project-visual';if(p.imagen){const img=document.createElement('img');img.src=p.imagen;img.alt=p.titulo;img.loading='lazy';visual.append(img)}else{visual.innerHTML=sketch}const caption=document.createElement('div');caption.className='project-caption';const title=document.createElement('h3');title.textContent=p.titulo;const label=document.createElement('p');label.className='muted';label.textContent=p.categoria;caption.append(title,label);tile.append(visual,caption);projectList.append(tile)});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.hero');
const replay=document.querySelector('.replay-motion');
replay.addEventListener('click',()=>{hero.classList.remove('play-motion');void hero.offsetWidth;hero.classList.add('play-motion');});
hero.classList.add('play-motion');
if('IntersectionObserver' in window&&!reduced.matches){
 const items=document.querySelectorAll('.section h2,.section .eyebrow,.section p:not(.eyebrow):not(#form-status),.contact form,.service,.project-tile,.empty,.plan-card,.filters');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px -60px 0px'});
 document.documentElement.classList.add('motion');
 items.forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*110+'ms';observer.observe(el)});
 const planList=document.querySelector('#plan-list');
 new MutationObserver(()=>{planList.querySelectorAll('.plan-card:not(.reveal)').forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%3)*110+'ms';observer.observe(el)})}).observe(planList,{childList:true});
}

// V2.2: solicitud de cotización sin servidor.
const quote=document.querySelector('#quote');
quote.addEventListener('submit',async e=>{
 e.preventDefault();
 const d=new FormData(quote);
 const body=`Solicitud de cotización — Naffarrate Architecture\nNombre: ${d.get('nombre')}\nCorreo: ${d.get('correo')}\nTipo de proyecto: ${d.get('tipo')}\nDetalles: ${d.get('detalles')}`;
 const status=document.querySelector('#form-status');
 if(e.submitter?.value==='descargar'){
  try {
   const pdf=await generarSolicitudPDF(d);
   const url=URL.createObjectURL(pdf);
   const a=document.createElement('a');a.href=url;a.download='solicitud-naffarrate.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
   status.textContent='PDF preparado para descargar. No se ha enviado.';
  } catch(error) { console.error(error); status.textContent='No fue posible generar el PDF. Intenta nuevamente.'; }
 }else{
  const a=document.createElement('a');a.href='https://wa.me/524494951312?text='+encodeURIComponent(body);a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();
  status.textContent='Revisa y envía tu solicitud en WhatsApp. No se envía automáticamente.';
 }
});
