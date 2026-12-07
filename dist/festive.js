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
 const asset='assets/christmas-garland.webp';
 const art=(cls)=>{const img=document.createElement('img');img.src=asset;img.alt='';img.className=cls;img.setAttribute('aria-hidden','true');img.loading='lazy';return img;};
 const welcome=document.createElement('section');welcome.className='holiday-welcome';welcome.innerHTML='<p>Joyeux Noël & belles fêtes</p><span>PARTAGEONS LES PLUS BEAUX INSTANTS À TABLE</span>';welcome.append(art('holiday-corner left'),art('holiday-corner right'));
 document.querySelector('.chapters').before(welcome);
 document.querySelectorAll('.world-heading').forEach(el=>el.append(art('holiday-section-art')));
 document.querySelectorAll('.paper-page').forEach(el=>el.append(art('holiday-category-art')));
})();
