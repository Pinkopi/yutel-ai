{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// zaglavlje i meni
const z=$('.z');addEventListener('scroll',()=>z.classList.toggle('sj',scrollY>8),{passive:true});
const men=$('#men'),mb=$('#men-b');
const otv=on=>{men.classList.toggle('on',on);mb.setAttribute('aria-expanded',on);document.documentElement.style.overflow=on?'hidden':'';if(on)$('.men-x').focus({preventScroll:true})};
mb.addEventListener('click',()=>otv(true));
$$('[data-zatvori]').forEach(e=>e.addEventListener('click',()=>{otv(false);mb.focus({preventScroll:true})}));
$$('nav a',men).forEach(a=>a.addEventListener('click',()=>otv(false)));
addEventListener('keydown',e=>{if(!men.classList.contains('on'))return;if(e.key==='Escape'){otv(false);mb.focus()}
 if(e.key==='Tab'){const f=$$('a,button',men),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
// jezičci
$$('[role=tablist]').forEach(l=>{const t=$$('[role=tab]',l);const bir=(i,fo)=>t.forEach((b,k)=>{const on=k===i;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;if(on&&fo)b.focus()});
 t.forEach((b,i)=>{b.addEventListener('click',()=>bir(i));b.addEventListener('keydown',e=>{const s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(s){e.preventDefault();bir((i+s+t.length)%t.length,1)}})})});
// karusel s telefonima
const r=$('.tl-r');if(r){const tf=$$('.tf',r),kn=$$('.tl-n button'),op=$('.tl-o');let ak=-1,cek=0;
 const idi=(i,g=true)=>{i=Math.max(0,Math.min(tf.length-1,i));const c=tf[i];r.scrollTo({left:c.offsetLeft+c.offsetWidth/2-r.clientWidth/2,behavior:g&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'auto'})};
 const crt=()=>{cek=0;const m=r.scrollLeft+r.clientWidth/2;let b=0,bd=1e9;tf.forEach((c,i)=>{const d=(c.offsetLeft+c.offsetWidth/2-m)/344,x=Math.max(-1.6,Math.min(1.6,d));c.style.setProperty('--x',x.toFixed(3));c.style.setProperty('--a',Math.min(1,Math.abs(d)).toFixed(3));if(Math.abs(d)<bd){bd=Math.abs(d);b=i}});
  if(b!==ak&&vid){ak=b;tf[b].classList.add('prvi');kn.forEach((k,i)=>k.setAttribute('aria-current',i===b));op.textContent=tf[b].dataset.o}};
 let vid=false;const zak=()=>{cek=cek||requestAnimationFrame(crt)};
 r.addEventListener('scroll',zak,{passive:true});new ResizeObserver(()=>{idi(ak<0?2:ak,false);zak()}).observe(r);
 const vio=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){vid=true;zak();vio.disconnect()}},{threshold:.25});vio.observe(r);
 idi(2,false);crt();
 kn.forEach((k,i)=>k.addEventListener('click',()=>idi(i)));$('.tl-s--l').addEventListener('click',()=>idi(ak-1));$('.tl-s--d').addEventListener('click',()=>idi(ak+1));
 r.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();idi(ak+(e.key==='ArrowRight'?1:-1))}});tf.forEach((c,i)=>c.addEventListener('click',()=>i!==ak&&idi(i)))}
// paketi: mjesečno i godišnje
const pk=$('#pk');if(pk){const b=$$('button',pk);b.forEach((x,i)=>x.addEventListener('click',()=>{b.forEach((y,k)=>y.setAttribute('aria-pressed',k===i));$$('[data-m]').forEach(e=>e.textContent=i?e.dataset.g:e.dataset.m);$$('[data-gg]').forEach(e=>e.hidden=!i)}))}
// 3D primjer
const sc=$('#sc');if(sc){const o=$('.sc-o',sc);const mv=e=>{const q=sc.getBoundingClientRect(),x=(e.clientX-q.left)/q.width-.5,y=(e.clientY-q.top)/q.height-.5;o.style.setProperty('--ry',(x*80).toFixed(1)+'deg');o.style.setProperty('--rx',(-y*50).toFixed(1)+'deg')};sc.addEventListener('pointermove',mv)}
// izbor u formi
$$('[data-izbor]').forEach(a=>a.addEventListener('click',()=>{const s=$('#f-usl');if(s)s.value=a.dataset.izbor}));
// forma: priprema poruke za WhatsApp ili e-mail
const f=$('#f');if(f){const ok=$('#f-ok'),gr=$('#f-gr');
 f.addEventListener('submit',e=>{e.preventDefault();const p=[['f-ime','Upišite ime.'],['f-mail','Upišite ispravnu e-mail adresu.'],['f-sag','Potvrdite saglasnost da vam možemo odgovoriti.']];let prvi;const g=[];
  p.forEach(([i,t])=>{const x=document.getElementById(i),lo=!x.checkValidity();x.setAttribute('aria-invalid',lo);if(lo){g.push(t);prvi=prvi||x}});gr.textContent=g.join(' ');if(prvi){prvi.focus();return}
  const v=i=>document.getElementById(i).value.trim();const t=['Upit s web stranice Yutel AI','Ime: '+v('f-ime'),'E-mail: '+v('f-mail'),v('f-tel')&&'Telefon: '+v('f-tel'),'Zanima me: '+v('f-usl'),v('f-por')&&'\n'+v('f-por')].filter(Boolean).join('\n');
  $('#f-wa').href='https://wa.me/38761335083?text='+encodeURIComponent(t);$('#f-ml').href='mailto:info@yutelai.com?subject='+encodeURIComponent('Upit: '+v('f-usl'))+'&body='+encodeURIComponent(t);f.hidden=true;ok.hidden=false;ok.focus()});
 $('#f-nz').addEventListener('click',()=>{ok.hidden=true;f.hidden=false;$('#f-ime').focus()})}
// otkrivanje pri skrolu
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('v');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.ot').forEach(e=>io.observe(e));
}
