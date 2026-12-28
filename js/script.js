const todos=s=>document.querySelectorAll(s);
const marcar=(grupo,b)=>todos(grupo+' button').forEach(x=>x.setAttribute('aria-pressed',x===b));
todos('.pasos:not(.objetivos) button').forEach(b=>b.onclick=()=>{marcar('.pasos:not(.objetivos)',b);document.getElementById('paso').textContent=b.dataset.t;const p=document.getElementById('paso');p.style.animation='none';void p.offsetWidth;p.style.animation=''});
todos('.filtros button').forEach(b=>b.onclick=()=>{marcar('.filtros',b);todos('details').forEach(d=>d.hidden=b.dataset.f!==''&&d.dataset.c!==b.dataset.f)});
todos('.galeria').forEach(g=>g.dataset.imgs.split(',').forEach(n=>{
const i=new Image();i.loading='lazy';i.alt='Pieza del proyecto';
i.src='assets/proyectos/'+g.dataset.base+n+'.jpg';g.append(i)}));
let elegido=0;
const res=document.getElementById('res');
todos('.objetivos button').forEach(b=>b.onclick=()=>{marcar('.objetivos',b);elegido=+b.dataset.p;res.querySelector('p').textContent=b.dataset.t;res.hidden=true;void res.offsetWidth;res.hidden=false});
document.getElementById('ver').onclick=()=>{document.querySelector('.filtros button').click();const d=todos('details')[elegido];d.open=true;d.scrollIntoView()};
