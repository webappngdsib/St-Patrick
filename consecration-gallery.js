(() => {
  'use strict';
  const translations = {
    'Mementos of the Consecration': 'Στιγμές από την Καθιέρωση',
    'Athenian Shamrock Lodge — 19 December 2026': 'Athenian Shamrock Lodge — 19 Δεκεμβρίου 2026',
    'Corfu, Greece': 'Κέρκυρα, Ελλάδα',
    'Photographs commemorating the consecration of Athenian Shamrock Lodge in Corfu on 19 December 2026, by the Grand Commander, Sir Knight Paul Weldon Johnston, KGC.': 'Αναμνηστικές φωτογραφίες από την Καθιέρωση της Athenian Shamrock Lodge στην Κέρκυρα, στις 19 Δεκεμβρίου 2026, από τον Μέγα Διοικητή, Ιππότη Paul Weldon Johnston, KGC.',
    'Tap a photograph to view it in full size.': 'Πατήστε μια φωτογραφία για να τη δείτε σε πλήρες μέγεθος.',
    'Consecration ceremony — photograph': 'Τελετή Καθιέρωσης — φωτογραφία',
    'Close photograph': 'Κλείσιμο φωτογραφίας',
    'Previous photograph': 'Προηγούμενη φωτογραφία',
    'Next photograph': 'Επόμενη φωτογραφία',
    'View consecration photographs': 'Φωτογραφίες από την Καθιέρωση'
  };
  if(window.SITE_I18N?.el)Object.assign(window.SITE_I18N.el,translations);
  const text=value=>window.I18N?window.I18N.tr(value):value;
  const paths=[1,2,3].map(n=>`assets/athenian-consecration-2026/consecration-${n}.webp`);
  const root=document.querySelector('#athenian-consecration');
  if(!root)return;
  const dialog=document.createElement('dialog');
  dialog.className='consecration-lightbox';
  dialog.setAttribute('aria-label','Athenian Shamrock Lodge — Consecration photographs');
  const toolbar=document.createElement('div');toolbar.className='consecration-lightbox-toolbar';
  const caption=document.createElement('p');caption.id='consecration-photo-caption';
  const close=document.createElement('button');close.type='button';close.className='consecration-close';close.textContent='×';
  toolbar.append(caption,close);
  const image=document.createElement('img');image.width=1536;image.height=863;
  image.setAttribute('aria-describedby',caption.id);
  const navigation=document.createElement('div');navigation.className='consecration-lightbox-nav';
  const previous=document.createElement('button'),next=document.createElement('button');
  previous.type=next.type='button';previous.textContent='←';next.textContent='→';navigation.append(previous,next);
  dialog.append(toolbar,image,navigation);document.body.append(dialog);
  let selected=0;
  function show(index){
    selected=(index+paths.length)%paths.length;image.src=paths[selected];
    image.alt=`${text('Consecration ceremony — photograph')} ${selected+1} · ${text('Corfu, Greece')} · 19.12.2026`;
    caption.textContent=`Athenian Shamrock Lodge · 19.12.2026 · ${selected+1} / ${paths.length}`;
  }
  function render(){
    root.replaceChildren();
    const heading=document.createElement('div');heading.className='section-heading';
    const eyebrow=document.createElement('p');eyebrow.className='eyebrow';eyebrow.textContent=text('Mementos of the Consecration');
    const title=document.createElement('h2');title.id='consecration-title';title.textContent=text('Athenian Shamrock Lodge — 19 December 2026');
    const introduction=document.createElement('p');introduction.textContent=text('Photographs commemorating the consecration of Athenian Shamrock Lodge in Corfu on 19 December 2026, by the Grand Commander, Sir Knight Paul Weldon Johnston, KGC.');
    heading.append(eyebrow,title,introduction);
    const grid=document.createElement('div');grid.className='consecration-photos';
    paths.forEach((src,index)=>{
      const figure=document.createElement('figure');
      const button=document.createElement('button');button.type='button';button.className='consecration-photo';button.setAttribute('aria-haspopup','dialog');
      const photo=document.createElement('img');photo.src=src;photo.width=1536;photo.height=863;photo.loading='lazy';photo.decoding='async';photo.alt=`${text('Consecration ceremony — photograph')} ${index+1} · ${text('Corfu, Greece')} · 19.12.2026`;
      button.append(photo);button.addEventListener('click',()=>{show(index);dialog.showModal();});
      const label=document.createElement('figcaption');label.textContent=`${text('Corfu, Greece')} · 19.12.2026 · ${index+1} / ${paths.length}`;
      figure.append(button,label);grid.append(figure);
    });
    const hint=document.createElement('p');hint.className='consecration-hint';hint.textContent=text('Tap a photograph to view it in full size.');
    root.append(heading,grid,hint);
    close.setAttribute('aria-label',text('Close photograph'));previous.setAttribute('aria-label',text('Previous photograph'));next.setAttribute('aria-label',text('Next photograph'));
    if(dialog.open)show(selected);
    document.querySelectorAll('[data-consecration-link]').forEach(link=>{link.textContent=text('View consecration photographs');});
  }
  close.addEventListener('click',()=>dialog.close());
  previous.addEventListener('click',()=>show(selected-1));next.addEventListener('click',()=>show(selected+1));
  dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();show(selected+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(selected-1);}});
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
  render();window.I18N?.onChange(render);
})();
