const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
document.getElementById('year').textContent=new Date().getFullYear();

const header=$('.site-header');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>24),{passive:true});

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>observer.observe(el));

const menu=$('.menu-toggle'), mobile=$('.mobile-menu');
menu?.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',open);mobile.setAttribute('aria-hidden',!open)});
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));

const nodeData={
  Acquire:['Acquire','Every lead, form fill, or message finds its way in without someone manually copying it from one place to another.'],
  Understand:['Understand','Nothing gets flattened into a generic record — the details that make an opportunity or customer unique stick around.'],
  Qualify:['Qualify','The right rules and logic sort what matters before a person has to spend time looking at it.'],
  Convert:['Convert','Useful context lands in front of the right person at the right moment, so decisions happen faster.'],
  Evolve:['Evolve','Real usage and feedback keep shaping the system, instead of it staying frozen the way it launched.']
};
$$('.node').forEach(n=>n.addEventListener('click',()=>{ $$('.node').forEach(x=>x.classList.remove('active'));n.classList.add('active');const d=nodeData[n.dataset.node];$('#node-title').textContent=d[0];$('#node-copy').textContent=d[1]}));

const explore=$('.explore-work'), detail=$('#varevant-proof');
explore?.addEventListener('click',()=>{detail.classList.toggle('open');explore.querySelector('span').textContent=detail.classList.contains('open')?'↑':'↓';if(detail.classList.contains('open'))setTimeout(()=>detail.scrollIntoView({behavior:'smooth',block:'nearest'}),120)});

let scale=1,tx=0,ty=0,dragging=false,sx=0,sy=0;
const img=$('.zoomable'), viewport=$('.workflow-viewport');
function transform(){if(img)img.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`}
$('.zoom-in')?.addEventListener('click',()=>{scale=Math.min(2.6,scale+.2);transform()});
$('.zoom-out')?.addEventListener('click',()=>{scale=Math.max(1,scale-.2);if(scale===1){tx=0;ty=0}transform()});
viewport?.addEventListener('pointerdown',e=>{dragging=true;sx=e.clientX-tx;sy=e.clientY-ty;viewport.setPointerCapture(e.pointerId)});
viewport?.addEventListener('pointermove',e=>{if(!dragging)return;tx=e.clientX-sx;ty=e.clientY-sy;transform()});
viewport?.addEventListener('pointerup',()=>dragging=false);
viewport?.addEventListener('pointerleave',()=>dragging=false);

const tooltip=$('.hotspot-tooltip');
$$('.hotspot').forEach(h=>h.addEventListener('click',()=>{tooltip.textContent=h.dataset.hotspot;tooltip.classList.add('show');clearTimeout(window.hotspotTimer);window.hotspotTimer=setTimeout(()=>tooltip.classList.remove('show'),4200)}));

// Keep dedicated service pages connected to the site's rendered navigation graph.
const footerLinks=$('.footer-links');
if(footerLinks){
  const serviceLinks=[
    ['/white-label-ai-automation/','White-Label AI','White-Label AI Automation Partner for Agencies'],
    ['/ai-automation-for-roofing/','Roofing Automation','AI Automation for Roofing Companies'],
    ['/ai-automation-for-hvac/','HVAC Automation','AI Automation for HVAC Companies']
  ];
  serviceLinks.reverse().forEach(([href,text,title])=>{
    if(!footerLinks.querySelector(`a[href="${href}"]`)){
      const link=document.createElement('a');
      link.href=href;link.textContent=text;link.title=title;footerLinks.prepend(link);
    }
  });
}

const consultForm = $('#consult-form');
if (consultForm) {
  const status = $('#consult-status');
  const draft = $('#consult-draft');

  consultForm.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(consultForm);
    const subject = `Private Consultation — ${fields.get('company')}`;
    const body = [
      `Name: ${fields.get('name')}`,
      `Company: ${fields.get('company')}`,
      `Work email: ${fields.get('email')}`,
      `Website: ${fields.get('website') || 'Not provided'}`,
      '',
      'Operational context:',
      fields.get('context').replace(/\r?\n/g, '\r\n'),
    ].join('\r\n');

    draft.href = `mailto:evan@varevant.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    draft.hidden = false;
    status.textContent = 'Nothing has been sent. Open the draft, review it, and send it from your email app when ready.';
  });

  consultForm.addEventListener('input', () => {
    if (draft.hidden) return;
    draft.hidden = true;
    draft.removeAttribute('href');
    status.textContent = 'Nothing has been sent. Prepare a new draft to include your changes.';
  });

  consultForm.hidden = false;
}

document.addEventListener('mousemove',e=>{const g=$('.cursor-glow');if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'}},{passive:true});
