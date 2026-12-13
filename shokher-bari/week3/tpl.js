// generic hook + N tips + end template. CFG defined by page.
document.write(`<div id="band"></div>
<div id="room"><div id="bgc"></div><div id="bgw"></div>
 <div id="card"><div id="ico"></div><div id="lab"></div></div></div>
<div class="t h" id="k1" style="top:120px;font-size:${CFG.hookSize||92}px">${CFG.hook1}</div>
<div class="t" id="k2" style="top:${CFG.hook2top||300}px"><span class="pill red" style="font-size:${CFG.hook2size||84}px">${CFG.hook2}</span></div>
${CFG.items.map((it,i)=>`<div class="badge" id="b${i}">${'১২৩৪৫'[i]}</div><div class="t tip" id="h${i}">${it.title}</div>
<div class="t" id="f${i}" style="top:330px"><span class="pill gp">${it.sub}</span></div>`).join('')}
<div class="t" id="x1" style="top:250px"><span class="pill gr" style="font-size:${CFG.extraSize||62}px">${CFG.extra||''}</span></div>
<div class="series" id="thS" style="display:none">শখের বাড়ি টিপস</div>
<div class="t h" id="tA" style="top:170px;display:none;font-size:${CFG.thSize||100}px">${CFG.th1}</div>
<div class="t h gold" id="tB" style="top:310px;display:none;font-size:${CFG.thSize||100}px">${CFG.th2}</div>
<div class="t" id="tC" style="top:1450px;display:none"><span class="pill red" style="font-size:72px">${CFG.th3}</span></div>
<div id="cap"><span id="capText"></span></div>
<div id="brand"><img src="../logo.jpg"><div>শখের বাড়ি<span>INTERIOR DESIGN</span></div></div>
<div id="end"><div class="t h" id="e1" style="color:var(--teal);font-size:${CFG.endSize||84}px">${CFG.end1}</div><div style="height:30px"></div>
<div class="t" id="e2"><span class="pill red" style="font-size:70px">${CFG.end2}</span></div><div style="height:50px"></div>
<img id="elogo" class="t" src="../logo.jpg"></div><div id="flash"></div>`);
$('bgc').innerHTML=bedroomSVG('cold');$('bgw').innerHTML=bedroomSVG('warm');
const I=CFG.items, HE=CFG.items[0].a,L=[['k1',0,HE,true],['k2',0.25,HE]];
I.forEach((it,i)=>L.push(['b'+i,it.a,it.b],['h'+i,it.a,it.b],['f'+i,it.s,it.b]));
if(CFG.extra) L.push(['x1',CFG.xa,CFG.xb]);
window.render=function(t,thumb){
 runLayers(t,L);runCaps(t,CFG.caps);
 const cur=I.findIndex(it=>t>=it.a&&t<it.b);
 const w=eio(ramp(t,CFG.t1,CFG.t1+0.8));$('bgw').style.clipPath=`inset(0 0 0 ${100-100*(thumb?0.5:w)}%)`;
 const card=$('card');
 if(cur>=0){const it=I[cur],p=ramp(t,it.a,it.a+0.35);card.style.opacity=p*(1-ramp(t,it.b-0.2,it.b));
  card.style.transform=`translate(-50%,-50%) scale(${lerp(0.5,1,back(p))}) rotate(${Math.sin(t*3)*2}deg)`;
  $('ico').textContent=it.icon;$('lab').textContent=it.label;}
 else if(thumb){card.style.opacity=1;card.style.transform='translate(-50%,-50%)';$('ico').textContent=CFG.thIcon;$('lab').textContent=CFG.thLabel;}
 else card.style.opacity=0;
 $('room').style.transform=`scale(${1+0.03*Math.sin(t*1.5)})`;
 if(!thumb) runEnd(t,CFG.endT,[['e1',CFG.endT+0.1],['e2',CFG.endT+0.6],['elogo',CFG.endT+1.0]]);
 runFlash(t,I.map(it=>it.a));
};
if(location.search.includes('thumb')){document.body.classList.add('thumb');render(0.3,true);
 document.querySelectorAll('.badge,.tip,[id^=f],#k1,#k2,#x1').forEach(e=>e.style.opacity=0);
 ['thS','tA','tB','tC'].forEach(id=>{$(id).style.display='block';$(id).style.opacity=1});
 $('cap').style.display='none';} else render(0);
