// Photography paths match the supplied filenames. Add the files to images/.
const photoGroups = [
  {
    "title": "Rule of Thirds",
    "description": "Positioning subjects using a three-by-three composition grid.",
    "photos": [
      "images/rule-of-thirds-1.png",
      "images/rule-of-thirds-2.png",
      "images/rule-of-thirds-3.png",
      "images/rule-of-thirds-4.png",
      "images/rule-of-thirds-5.png"
    ]
  },
  {
    "title": "Framing",
    "description": "Using surrounding elements to draw attention to the subject.",
    "photos": [
      "images/framing-1.png",
      "images/framing-2.png",
      "images/framing-3.png",
      "images/framing-4.png",
      "images/framing-5.png"
    ]
  },
  {
    "title": "Leading Lines",
    "description": "Guiding the viewer’s eye through the composition.",
    "photos": [
      "images/leading-lines-1.png",
      "images/leading-lines-2.png",
      "images/leading-lines-3.png",
      "images/leading-lines-4.png",
      "images/leading-lines-5.png"
    ]
  },
  {
    "title": "Two-Point Linear Perspective",
    "description": "Exploring depth through lines converging in two directions.",
    "photos": [
      "images/2-Point-Linear-1.png",
      "images/2-Point-Linear-2.png"
    ]
  },
  {
    "title": "Forced Perspective",
    "description": "Using scale and viewpoint to create visual illusions.",
    "photos": [
      "images/forced-persective-1.png",
      "images/forced-persective-2.png",
      "images/forced-persective-3.png"
    ]
  }
];
const audioFiles = {podcast:'https://www.youtube.com/watch?v=y_OaqHR7i7g',psa:'media/COM222- PSA'}; // e.g. 'media/podcast.mp3'
const videoLinks = {
    montage: 'https://www.youtube.com/watch?v=GfEBPvPhdoU',
    vertical: 'https://www.youtube.com/shorts/IOz1fuQpeZo'
};
const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>{const open=document.querySelector('nav').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
const gallery=document.querySelector('#gallery');
if(gallery){
 const all=[];const dialog=document.querySelector('#lightbox');let active=0;
 function show(i){if(!all.length)return;const step=i<active?-1:1;let attempts=0;active=(i+all.length)%all.length;while(all[active].missing&&attempts++<all.length)active=(active+step+all.length)%all.length;if(all[active].missing)return;const item=all[active];dialog.querySelector('img').src=item.src;dialog.querySelector('img').alt=item.label;dialog.querySelector('p').textContent=item.label;if(!dialog.open)dialog.showModal();}
 photoGroups.forEach(group=>{const section=document.createElement('section');section.className='gallery-group';const head=document.createElement('div');head.className='group-head';const h=document.createElement('h2');h.textContent=group.title;const desc=document.createElement('p');desc.textContent=group.description;head.append(h,desc);section.append(head);const grid=document.createElement('div');grid.className='photo-grid';group.photos.forEach((src,i)=>{const label=`${group.title} · ${String(i+1).padStart(2,'0')}`;if(src){const index=all.push({src,label})-1;const b=document.createElement('button');b.className='photo';const img=document.createElement('img');img.src=src;img.alt=label;img.loading='lazy';img.addEventListener('error',()=>{b.disabled=true;b.classList.add('placeholder');img.remove();caption.textContent=label+' · File not added';all[index].missing=true;});const caption=document.createElement('span');caption.textContent=label;b.append(img,caption);b.addEventListener('click',()=>show(index));grid.append(b);}else{const empty=document.createElement('div');empty.className='placeholder';empty.textContent=`Photo ${i+1} · To be added`;grid.append(empty);}});section.append(grid);gallery.append(section);});
 dialog.querySelector('.close').onclick=()=>dialog.close();dialog.querySelector('.prev').onclick=()=>show(active-1);dialog.querySelector('.next').onclick=()=>show(active+1);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(active-1);if(e.key==='ArrowRight')show(active+1);});
}
function note(el,message){const p=document.createElement('p');p.className='media-note';p.textContent=message;el.append(p);}
document.querySelectorAll('[data-audio]').forEach(el=>{const src=audioFiles[el.dataset.audio];if(src){const a=document.createElement('audio');a.controls=true;a.preload='metadata';a.src=src;el.append(a);a.addEventListener('error',()=>note(el,'Audio could not be loaded.'));}else note(el,'Audio recording to be added.');});
function embedURL(value){try{const u=new URL(value);const host=u.hostname.toLowerCase();if(['youtube.com','www.youtube.com','m.youtube.com','youtu.be'].includes(host)){const id=host==='youtu.be'?u.pathname.split('/')[1]:u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1];if(id&&/^[\w-]{11}$/.test(id))return 'https://www.youtube-nocookie.com/embed/'+id;}if(['vimeo.com','www.vimeo.com','player.vimeo.com'].includes(host)){const m=u.pathname.match(/(?:\/video)?\/(\d+)(?:\/([a-zA-Z0-9]+))?/);if(m){const hash=u.searchParams.get('h')||m[2];return 'https://player.vimeo.com/video/'+m[1]+(hash?'?h='+encodeURIComponent(hash):'');}}}catch{}return null;}
document.querySelectorAll('[data-video]').forEach(el=>{const src=embedURL(videoLinks[el.dataset.video]);if(src){const frame=document.createElement('iframe');frame.src=src;frame.title=el.dataset.video+' video';frame.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.loading='lazy';el.append(frame);}else note(el,'Public or unlisted video link to be added.');});
