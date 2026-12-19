const $=s=>document.querySelector(s), gallery=$('#gallery'),count=$('#count'),lightbox=$('#lightbox');
let photos=[],visible=[],activeIndex=0,previousFocus=null;
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt)x.textContent=txt;return x};
function render(filter='all'){
 visible=filter==='all'?photos:photos.filter(p=>p.gallery===filter);
 count.textContent=visible.length+' '+(visible.length===1?'fotografia':'fotografie');gallery.replaceChildren();
 visible.forEach((p,i)=>{
 const b=el('button','photo');b.type='button';b.setAttribute('aria-label','Ingrandisci '+p.title);
 const wrap=el("span","photo-wrap"),img=el("img");img.src=p.file.endsWith(".webp")?"assets/foto/"+encodeURIComponent(p.file):encodeURIComponent(p.file);img.alt=p.title;img.loading="lazy";img.onerror=()=>{b.remove();count.textContent=gallery.children.length+" fotografie";};wrap.append(img);
 const meta=el('span','photo-meta'), label=el('span');label.append(el('strong','',p.title),el('small','',p.gallery));meta.append(label,el('span','zoom','+'));b.append(wrap,meta);
 b.onclick=()=>{previousFocus=b;activeIndex=i;updateLightbox();lightbox.showModal();document.body.style.overflow='hidden'};gallery.append(b);
 });
}
function updateLightbox(){const p=visible[activeIndex];$("#lightbox-img").src=p.file.endsWith(".webp")?"assets/foto/"+encodeURIComponent(p.file):encodeURIComponent(p.file);$("#lightbox-img").alt=p.title;$("#lightbox-title").textContent=p.title;}
function step(n){activeIndex=(activeIndex+n+visible.length)%visible.length;updateLightbox()}
lightbox.querySelector('.close').onclick=()=>lightbox.close();lightbox.querySelector('.prev').onclick=()=>step(-1);lightbox.querySelector('.next').onclick=()=>step(1);
lightbox.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus()});lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});document.addEventListener('keydown',e=>{if(lightbox.open&&e.key==='ArrowLeft')step(-1);if(lightbox.open&&e.key==='ArrowRight')step(1)});
const menu=$('.menu'),nav=$('nav');menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')));nav.querySelectorAll('a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
const places=[{name:'Tre Cime di Lavaredo',lat:46.618,lon:12.303,gallery:'Tre Cime di Lavaredo',desc:'Le iconiche vette dolomitiche nella luce del giorno e del tramonto.'},{name:'Cadore',lat:46.425,lon:12.34,gallery:'Cadore',desc:'Borghi, boschi e montagne visti dall’alto.'}];
const pins=$('#pins'),list=$('#place-list');
places.forEach((p,i)=>{const b=el('button','pin',p.name);b.style.left=10+(p.lon-12.0)/.49*80+'%';b.style.top=17+(46.66-p.lat)/.29*70+'%';b.onclick=()=>selectPlace(i);pins.append(b);const e=el('button','',p.name);e.onclick=()=>selectPlace(i);list.append(e)});
function selectPlace(i){const p=places[i];$('#place-name').textContent=p.name;$('#place-description').textContent=p.desc;const image=$('#map-photo'),photo=photos.find(x=>x.gallery===p.gallery);if(photo)image.style.backgroundImage='url("assets/'+encodeURIComponent(photo.file)+'")';image.setAttribute('aria-label',p.name);$('#open-map').href='https://www.openstreetmap.org/?mlat='+p.lat+'&mlon='+p.lon+'#map=12/'+p.lat+'/'+p.lon;[pins,list].forEach(el=>Array.from(el.children).forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j))}));}
$('#year').textContent=new Date().getFullYear();
function filterButtons(){const filters=$('.filters');filters.replaceChildren();for(const name of ['all',...new Set(photos.map(p=>p.gallery))]){const b=el('button','filter'+(name==='all'?' active':''),name==='all'?'Tutte':name);b.setAttribute('aria-pressed',String(name==='all'));b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render(name)};filters.append(b)}}
fetch('gallery.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{photos=data.photos;const cover='url("assets/'+encodeURIComponent(data.cover)+'")';$('.hero-image').style.setProperty('--cover',cover);const about=photos.find(p=>p.gallery==='Cadore');if(about)$('.about-photo').style.backgroundImage='url("assets/'+encodeURIComponent(about.file)+'")';filterButtons();render();selectPlace(0)}).catch(()=>{gallery.textContent='Non è stato possibile caricare la galleria. Riprova.'});
