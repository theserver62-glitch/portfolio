'use strict'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-play]')
 if(!b)return
 const player=(b.closest('.work')||b.closest('figure')).querySelector('.player')
 document.querySelectorAll('.player.on').forEach(p=>{if(p!==player){p.classList.remove('on');p.querySelector('iframe,video').remove();p.querySelector('.poster').hidden=false}})
 player.querySelector('iframe,video')?.remove()
 const url=b.dataset.play, file=url.endsWith('.mp4')
 const m=document.createElement(file?'video':'iframe')
 if(file){m.controls=m.autoplay=m.playsInline=true;m.src=url}
 else{m.allow='autoplay; fullscreen; picture-in-picture';m.title='영상';m.referrerPolicy='strict-origin-when-cross-origin';m.src=url+'?autoplay=1&rel=0'}
 player.querySelector('.poster').hidden=true
 player.classList.add('on');player.append(m)
 const src=b.closest('.work')?.querySelector('.src')
 if(src&&!file)src.href='https://youtu.be/'+url.split('/').pop()
 b.closest('.eps')?.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))
})
if(!reduced.matches){
 const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);e.target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'})}}))
 document.querySelectorAll('.work,.films,.way,.note,.plain,.line,.job').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)o.observe(el)})
}
