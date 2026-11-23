/* Theme, direction, hero switch, form validation, image fallback, reveal-on-scroll */
(()=>{
  const root=document.documentElement,ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
  /** Apply theme; defaults to system preference. */
  const theme=t=>{root.setAttribute('data-bs-theme',t);const i=document.querySelector('#themeBtn i');if(i)i.className='bi bi-'+(t==='dark'?'sun':'moon-stars')};
  theme(ls('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
  root.dir=ls('dir')||'ltr';
  document.getElementById('themeBtn')?.addEventListener('click',()=>{const t=root.dataset.bsTheme==='dark'?'light':'dark';theme(t);ls('theme',t)});
  document.getElementById('dirBtn')?.addEventListener('click',()=>{root.dir=root.dir==='rtl'?'ltr':'rtl';ls('dir',root.dir)});
  /** Hero light switch. */
  const plate=document.getElementById('plate');
  if(plate){const out=document.getElementById('plateOut'),hero=document.getElementById('hero');
    const upd=()=>{const on=[...plate.querySelectorAll('input:checked')];hero.classList.toggle('on',on.length>0);out.replaceChildren();
      if(!on.length){out.textContent='All switches off.';return}
      on.forEach(i=>{const a=document.createElement('a'),b=document.createElement('strong');a.href=i.dataset.href;b.textContent=i.dataset.svc;a.append(b,' from \u20B9'+i.dataset.price);out.append(a)})};
    plate.addEventListener('change',upd)}
  /** Client-side validation with friendly messages. TODO: post to Formspree/Netlify. */
  document.querySelectorAll('form[data-validate]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();f.classList.add('was-validated');
    if(f.checkValidity())f.querySelector('.form-ok')?.classList.remove('d-none');
  }));
  /** Blog category filter. */
  const cats=document.querySelectorAll('.cat');
  cats.forEach(b=>b.addEventListener('click',()=>{
    cats.forEach(x=>x.classList.toggle('on',x===b));
    let n=0;document.querySelectorAll('.post').forEach(p=>{const ok=b.dataset.cat==='All'||p.dataset.cat===b.dataset.cat;p.classList.toggle('hide',!ok);if(ok)n++});
    document.getElementById('noposts')?.classList.toggle('d-none',n>0);
  }));
  /** Header shadow after scrolling. */
  const hd=document.querySelector('.site-header');
  if(hd){const f=()=>hd.classList.toggle('scrolled',scrollY>8);f();addEventListener('scroll',f,{passive:true})}
  /** If a photo fails to load, hide it and show the branded placeholder instead of a broken icon. */
  document.addEventListener('error',e=>{
    const im=e.target;if(im.tagName!=='IMG')return;
    im.style.display='none';im.parentElement?.classList.add('img-fail');
  },true);
  document.querySelectorAll('img').forEach(im=>{if(im.complete&&im.naturalWidth===0&&im.src)im.dispatchEvent(new Event('error'))});
  /** Gentle reveal on scroll. Content stays visible if JS or IntersectionObserver is unavailable. */
  const items=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
    items.forEach(el=>io.observe(el));
  }else items.forEach(el=>el.classList.add('in'));
})();
