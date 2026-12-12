document.documentElement.classList.add('js');
const $=(q)=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)], clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), seg=(p,a,b)=>clamp((p-a)/(b-a)), smooth=t=>t*t*(3-2*t), mix=(a,b,t)=>a+(b-a)*t;
const root=document.documentElement, hero=$('.hero'), sections=all('.story'), ns='http://www.w3.org/2000/svg';let staticView=matchMedia('(prefers-reduced-motion: reduce)').matches;
const elem=(tag,attrs)=>{let e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e};
let hc=$('#hexes');for(let row=-4;row<=4;row++)for(let col=-5;col<=5;col++){let x=400+col*72+(row%2)*36,y=330+row*62;if(Math.hypot(x-400,y-330)>315)continue;let points=[];for(let i=0;i<6;i++){let a=(i*60-90)*Math.PI/180;points.push([x+41*Math.cos(a),y+41*Math.sin(a)].join(','))}hc.appendChild(elem('polygon',{points:points.join(' '),fill:(row+col)%3===0?'#e4b75988':'#f0dfab55',stroke:'#c49b56','stroke-width':2}))}
let capsid=$('#capsid');for(let i=0;i<19;i++){let a=i*2.39996,r=Math.sqrt(i/19)*115,x=Math.cos(a)*r,y=Math.sin(a)*r;capsid.appendChild(elem('circle',{cx:x,cy:y,r:23,fill:['#b97e5f','#d9a286','#955b44'][i%3],stroke:'#805440','stroke-width':2}))}let pp=$('#protein-particles');for(let i=0;i<12;i++){let a=i*Math.PI/6;pp.appendChild(elem('circle',{cx:Math.cos(a)*146,cy:Math.sin(a)*146,r:15,fill:'#c68b6f',stroke:'#8a5945','stroke-width':2}))}
function position(el, x,y,scale=1,rot=0){el.style.transform='translate('+x+'px,'+y+'px) scale('+scale+') rotate('+rot+'deg)';el.style.transformOrigin='center';el.style.transformBox='fill-box'}
function opacity(el,o){el.style.opacity=clamp(o)}
function progress(el){const rect=el.getBoundingClientRect();return clamp(-rect.top/Math.max(1,rect.height-innerHeight))}
function storyProgress(section){
 const panels=[...section.querySelectorAll('.panel')],y=innerHeight*.42;
 if(!panels.length)return 0;
 const rects=panels.map(el=>el.getBoundingClientRect());
 if(y<=rects[0].top)return 0;
 for(let i=0;i<panels.length-1;i++){
  if(y<rects[i+1].top)return mix(+panels[i].dataset.at,+panels[i+1].dataset.at,clamp((y-rects[i].top)/Math.max(1,rects[i+1].top-rects[i].top)));
 }
 const last=rects.at(-1);return mix(+panels.at(-1).dataset.at,1,clamp((y-last.top)/Math.max(1,last.height*.65)))
}
function copy(section,p){const panels=Array.from(section.querySelectorAll('.panel'));let active=0;panels.forEach((el,i)=>{if(p>=+el.dataset.at)active=i});panels.forEach((el,i)=>{el.classList.toggle('active',i===active);el.removeAttribute('aria-hidden');el.querySelectorAll('a').forEach(a=>a.tabIndex=0)});section.querySelectorAll('.scene-index span').forEach((s,i)=>s.classList.toggle('current',i===active))}
function beginning(p){let boot=smooth(seg(p,.36,.7));opacity($('#error'),1-seg(p,.32,.45));opacity($('#boot'),seg(p,.32,.45));position($('#drive'),mix(85,0,smooth(seg(p,.1,.42))),mix(70,0,smooth(seg(p,.1,.42))));$('#connection').style.strokeDashoffset=170*(1-seg(p,.15,.45));$('#boot-fill').setAttribute('width',284*boot);$('#boot-status').textContent=boot>.98?'Boot successful':'Loading...'}
function vapor(p){let explode=smooth(seg(p,.13,.36))*(1-smooth(seg(p,.52,.74)));let initial=smooth(seg(p,0,.16)), assembled=smooth(seg(p,.55,.78));position($('#base'),0,36*(1-initial));position($('#pcb'),0,45*explode-12*assembled);position($('#heater'),0,-40*explode+5*assembled);position($('#chamber'),0,-110*explode+43*assembled);position($('#lid'),0,-160*explode+55*assembled);position($('#pump'),85*explode,0);opacity($('#labels'),seg(p,.17,.32)*(1-seg(p,.55,.67)));$('#tube').style.strokeDashoffset=390*(1-seg(p,.46,.77));opacity($('#tube'),1-explode*.9);opacity($('#samples'),seg(p,.72,.86));let render=smooth(seg(p,.77,.92));opacity($('#vapor-svg'),1-render);opacity($('#vapor-render'),render);$('#vapor-render').style.transform='scale('+mix(.87,1,render)+')';$('#vapor-credit').textContent=render>.5?'Vapor-X CAD render · Lambert iGEM 2026':'Concept illustration · not to scale';}
function swarm(p){let morph=smooth(seg(p,.18,.48));opacity($('#hexes'),1-morph*.82);position($('#hexes'),0,0,1+.3*morph,8*morph);opacity($('#bee'),1-morph);position($('#bee'),0,0,1-.6*morph,-25*morph);opacity($('#virus'),morph);position($('#virus'),0,0,.65+.35*morph,10*(1-morph));let binding=smooth(seg(p,.64,.94));position($('#binder'),160*(1-binding),-115*(1-binding),1,25*(1-binding));opacity($('#binder'),seg(p,.53,.7));}
function photoStory(section,p){
 const frames=[...section.querySelectorAll('.photo-scene')], panels=[...section.querySelectorAll('.panel')];let selected=0;
 if(frames.length===1){const frame=frames[0];frame.style.opacity=1;frame.style.visibility='visible';frame.style.transform='none';return}
 panels.forEach((el,i)=>{if(p>=+el.dataset.at)selected=i});
 frames.forEach((frame,i)=>{const start=+panels[i].dataset.at,end=i+1<panels.length?+panels[i+1].dataset.at:1;
 const fadeIn=i===0?1:smooth(seg(p,start-.035,start+.075)),fadeOut=i===frames.length-1?1:1-smooth(seg(p,end-.035,end+.075));let visible=fadeIn*fadeOut;
 if(staticView||innerWidth<=620){frame.style.opacity=1;frame.style.transform='none';frame.style.visibility='visible';return}
 frame.style.opacity=visible;frame.style.transform='translateY('+mix(35,0,fadeIn)+'px) scale('+mix(.955,1.035,smooth(seg(p,start,end)))+')';frame.style.visibility=visible>.005?'visible':'hidden';
 });
}
const anims={beginning,vapor,swarm};let scheduled=false;
function tick(){let max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.width=(max?scrollY/max*100:0)+'%';let h=clamp(-hero.getBoundingClientRect().top/Math.max(1,hero.offsetHeight));if(!staticView){$('.workbench').style.transform='scale('+mix(1,1.19,smooth(h))+') translate('+(-3*h)+'%, '+(5*h)+'%)';$('.hero-title').style.opacity=1;$('.hero-title').style.transform='translateY(calc(-50% + '+(h*40)+'px))';}sections.forEach((s,i)=>{let p=staticView?1:storyProgress(s);copy(s,p);if(anims[s.id])anims[s.id](p);else if(s.classList.contains('photo-story'))photoStory(s,p)});scheduled=false}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(tick)}}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});const button=$('#motion');function toggle(){root.classList.toggle('static-view',staticView);root.classList.toggle('paused',staticView);button.textContent=staticView?'Enable motion':'Pause motion';button.setAttribute('aria-pressed',String(staticView));schedule()}button.addEventListener('click',()=>{staticView=!staticView;toggle()});toggle();tick();

// Small, restrained entrance animations for the conventional résumé and gallery.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const arrivals=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');arrivals.unobserve(e.target)}})},{threshold:.1});
 document.querySelectorAll('.gallery-strip figure,.index-list a,.roles article,.profile-grid article').forEach(el=>{el.classList.add('arrive');arrivals.observe(el)})
}
