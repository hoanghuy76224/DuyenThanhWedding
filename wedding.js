(()=>{
const q=s=>document.querySelector(s);
const guest=(new URLSearchParams(location.search).get('to')||new URLSearchParams(location.search).get('guest')||'').normalize('NFC').trim().slice(0,100);
q('[data-invitation-guest] span:last-child').textContent=guest||'Quý khách';q('#innerGuest').textContent=guest||'Quý khách';
const music=q('#wedding-music'),toggle=q('.music-toggle');
function musicState(){toggle.setAttribute('aria-pressed',String(!music.paused));toggle.setAttribute('aria-label',music.paused?'Phát nhạc':'Tắt nhạc');toggle.textContent=music.paused?'♫':'Ⅱ'}
toggle.onclick=async()=>{if(music.paused){try{await music.play()}catch{}}else music.pause();musicState()};
q('[data-untying]').addEventListener('click',()=>{music.play().then(musicState).catch(musicState)},{once:true});music.onpause=musicState;music.onplay=musicState;
const countdown=q('#countdown'),target=Date.parse('2027-01-15T11:00:00+07:00');
function update(){const left=Math.max(0,Math.floor((target-Date.now())/1000));const nums=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];countdown.replaceChildren(...nums.map((n,i)=>{const el=document.createElement('span');el.className='count-unit';const b=document.createElement('b');b.textContent=String(n).padStart(2,'0');const small=document.createElement('small');small.textContent=['Ngày','Giờ','Phút','Giây'][i];el.append(b,small);return el}))}update();setInterval(update,1000);
const photos=[...document.querySelectorAll('.film-photo')],viewer=q('#photo-viewer');let index=0,priorOverflow='';
function render(){q('#photo-viewer img').src=photos[index].querySelector('img').src;q('#viewer-count').textContent=`${index+1} / ${photos.length}`;q('.viewer-prev').disabled=index===0;q('.viewer-next').disabled=index===photos.length-1}
function step(n){index=Math.max(0,Math.min(photos.length-1,index+n));render()}
photos.forEach((button,i)=>button.onclick=()=>{index=i;render();priorOverflow=document.body.style.overflow;document.body.style.overflow='hidden';viewer.showModal()});
q('.viewer-close').onclick=()=>viewer.close();viewer.addEventListener('close',()=>document.body.style.overflow=priorOverflow);q('.viewer-prev').onclick=()=>step(-1);q('.viewer-next').onclick=()=>step(1);
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let start=0;viewer.addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true});viewer.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)step(dx<0?1:-1)},{passive:true});
})();

/* ép font chữ thư pháp cho câu Love makes (luật layer !important đang đè CSS) */
(function(){function f(){document.querySelectorAll('[class*="__loveQuote"]').forEach(function(e){e.style.setProperty('font-family','VanhungWedding,greatVibes,cursive','important')})}f();setTimeout(f,500);setTimeout(f,2000);new MutationObserver(f).observe(document.body,{childList:true,subtree:true})})();
