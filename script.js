var b=document.getElementById('bt'),m=document.getElementById('mn');
b.addEventListener('click',function(){m.classList.toggle('on')});
document.querySelectorAll('.dd>a').forEach(function(link){link.addEventListener('click',function(ev){
 var parent=link.parentElement;
 if(window.matchMedia('(max-width:860px)').matches){ev.preventDefault();parent.classList.toggle('open')}
})});
m.addEventListener('click',function(){m.classList.remove('on')});
var V=['home','profil','informasi','inventaris','publis','lkpm','perizinan','kontak','investasi','ppid','sitemap'],cur='home';
function show(){var h=location.hash.replace('#',''),ok=V.indexOf(h)>-1,t=h&&!ok?document.getElementById(h):null,v=ok?h:cur,e=document.querySelectorAll('[data-v]'),i,a=m.querySelectorAll('a'),p;
if(!h)v='home';if(t){p=t.closest('[data-v]');if(p)v=p.getAttribute('data-v').split(' ')[0]}
cur=v;
for(i=0;i<e.length;i++){
 var visible=(' '+e[i].getAttribute('data-v')+' ').indexOf(' '+v+' ')>-1;
 e[i].style.display=visible?'':'none';
 if(visible){e[i].style.animation='none';void e[i].offsetWidth;e[i].style.animation='pageIn .55s ease both'}
}
for(i=0;i<a.length;i++){a[i].classList.toggle('act',a[i].getAttribute('href')==='#'+v)}
if(t)t.scrollIntoView();else window.scrollTo(0,0)}
window.addEventListener('hashchange',show);show();
document.getElementById('bs').appendChild(document.querySelector('.brand'));
var sl=document.querySelectorAll('.sli'),sd=document.getElementById('sd'),si=0,st,k;
for(k=0;k<sl.length;k++){var d=document.createElement('i');d.setAttribute('data-i',k);sd.appendChild(d)}
function sg(n){si=(n+sl.length)%sl.length;for(var k=0;k<sl.length;k++){sl[k].classList.toggle('on',k===si);sd.children[k].classList.toggle('on',k===si)}}
function auto(){clearInterval(st);st=setInterval(function(){sg(si+1)},6000)}
document.getElementById('sp').addEventListener('click',function(){sg(si-1);auto()});
document.getElementById('sn').addEventListener('click',function(){sg(si+1);auto()});
sd.addEventListener('click',function(ev){var n=ev.target.getAttribute('data-i');if(n!==null){sg(+n);auto()}});
sg(0);auto();
var tp=document.getElementById('tp');
window.addEventListener('scroll',function(){tp.style.display=window.scrollY>300?'block':'none'});
tp.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
var sb=document.getElementById('sb'),q=document.getElementById('q');
document.getElementById('sbt').addEventListener('click',function(){sb.hidden=!sb.hidden;if(!sb.hidden)q.focus()});
function go(){var w=q.value.trim().toLowerCase(),s=document.querySelectorAll('section[data-v],header[data-v]'),i,o=document.getElementById('qm'),t;if(!w)return;
for(i=0;i<s.length;i++){if(s[i].textContent.toLowerCase().indexOf(w)>-1){t=s[i].getAttribute('data-v').split(' ')[0];o.textContent='Ditemukan di halaman: '+t;if(location.hash==='#'+t)show();else location.hash=t;return}}
o.textContent='Tidak ditemukan.'}
document.getElementById('qg').addEventListener('click',go);
q.addEventListener('keydown',function(ev){if(ev.key==='Enter')go()});
document.getElementById('fsend').addEventListener('click',function(){
var n=document.getElementById('fn').value.trim(),e=document.getElementById('fe').value.trim(),j=document.getElementById('fs').value.trim(),t=document.getElementById('fm').value.trim(),o=document.getElementById('fmsg');
if(!n||!t){o.textContent='Mohon isi nama dan pesan terlebih dahulu.';return}
var body=t+'\n\nNama: '+n+(e?'\nEmail: '+e:'');
o.textContent='Membuka aplikasi email Anda...';
location.href='mailto:dpmptsp@riau.go.id?subject='+encodeURIComponent(j||'Pesan dari website')+'&body='+encodeURIComponent(body);
});
