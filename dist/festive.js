/* Seasonal decoration. Menu content and prices stay in app.js. */
(() => {
  const layer = document.createElement('div');
  layer.className = 'festive-atmosphere';
  layer.setAttribute('aria-hidden', 'true');
  const stars = '<svg viewBox="0 0 40 40" fill="none"><path d="M20 2 24 15 38 20 24 24 20 38 16 24 2 20 16 15Z" fill="currentColor"/></svg>';
  layer.innerHTML = '<div class="festive-lights">' + Array.from({length:18}, (_,i) => `<i style="--i:${i}"></i>`).join('') + '</div><div class="festive-ornaments"><span>'+ stars +'</span><span>'+ stars +'</span></div>' + Array.from({length:24}, (_,i) => `<b class="festive-snow" style="--x:${(i*37+9)%100}%;--delay:-${i*1.7}s;--duration:${16+i%9}s;--size:${2+i%3}px"></b>`).join('');
  document.body.append(layer);
  const visibility = () => document.body.classList.toggle('festive-hidden',document.hidden);
  document.addEventListener('visibilitychange',visibility);
  visibility();
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change',e=>{if(e.matches && !document.body.classList.contains('motion-off')) document.getElementById('motion')?.click();});
})();
(() => {
 const image=(src,cls)=>{const img=document.createElement('img');img.src='assets/'+src;img.alt='';img.className=cls;img.setAttribute('aria-hidden','true');img.loading='lazy';return img;};
 const welcome=document.createElement('section');welcome.className='holiday-welcome';welcome.innerHTML='<p>Joyeux Noël & belles fêtes</p><span>PARTAGEONS LES PLUS BEAUX INSTANTS À TABLE</span>';welcome.append(image('christmas-gifts.webp','holiday-welcome-gifts'));
 document.querySelector('.chapters').before(welcome);
 document.querySelectorAll('.world-heading').forEach((el,i)=>{el.classList.add('holiday-world-banner',i%2?'holiday-emerald':'holiday-ruby');el.prepend(image(i%2?'christmas-emerald.webp':'christmas-ruby.webp','holiday-world-image'));});
 document.querySelectorAll('.paper-page').forEach((el,i)=>{
   const title=el.querySelector('h3');const panel=document.createElement('div');panel.className='holiday-menu-heading';
   title.before(panel);panel.append(title,image('christmas-gifts.webp','holiday-gift-arrangement'));
   const ribbon=document.createElement('div');ribbon.className='holiday-ribbon';ribbon.setAttribute('aria-hidden','true');ribbon.innerHTML='<svg viewBox="0 0 24 24"><path d="m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1Z" fill="currentColor"/></svg><span>Joyeuses fêtes</span><svg viewBox="0 0 24 24"><path d="m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1Z" fill="currentColor"/></svg>';
   el.querySelector('.page-footer').before(ribbon);
 });
})();
/* Separate tariff options visually without changing their amounts. */
(() => {
 const format=()=>document.querySelectorAll('.item-price').forEach(el=>{
  if(el.textContent.includes(' · ')){el.classList.add('multiple-prices');el.textContent=el.textContent.split(' · ').join('\n');}
 });
 format();
 new MutationObserver(format).observe(document.getElementById('catalog-content'),{childList:true,subtree:true});
})();
