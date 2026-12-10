/* Alzados 2D: qué va en cada cajón, puerta y alacena, por pared y por fase.
   Medidas en cm. x = de izquierda a derecha mirando la pared; z = altura desde el piso. */
(function(){
const COL={base:'#d9bd98',upper:'#f3eee6',tall:'#f3eee6',app:'#d5d6d8',dark:'#3a3633',top:'#ebe6dc',brick:'#c8774f',wall:'#faf8f4',heat:'#fbe9e7'};

// mueble bajo: cuerpo de 10 a 86 cm, mesón de 86 a 90
const B=(x,w,title,parts,o={})=>Object.assign({k:'base',x,w,z0:10,z1:86,title,parts},o);
const UP=(x,w,parts)=>({k:'upper',x,w,z0:145,z1:217,parts});
const T=(x,w,title,parts)=>({k:'tall',x,w,z0:10,z1:210,title,parts});
const APP=(x,w,z0,z1,label,fill)=>({k:'app',x,w,z0,z1,label,fill});

const LEFT_F1=[
  B(0,30,'Especiero 30',[{f:1,kind:'ext',t:['Extraíble','3 bandejas:','aceites, sal,','especias,','salsas']}]),
  B(30,60,'Bajo la estufa 60',[{f:.5,kind:'caj',t:['Cajón: sartenes, tapas,','tablas de picar (de pie)']},{f:.5,kind:'caj',t:['Cajón: ollas y','olla a presión']}]),
  B(90,60,'Cajones 60 · zona de picar',[{f:.25,kind:'caj',t:['Cajón: cubiertos,','cucharones, tijeras']},{f:.35,kind:'caj',t:['Cajón: papel aluminio,','film, trapos']},{f:.4,kind:'caj',t:['Cajón: táperes']}]),
  B(150,60,'Lavaplatos + basura 60',[{f:.22,kind:'caj',t:['Cajón con escote: lavaloza,','esponjas, guantes, bolsas']},{f:.78,kind:'ext',t:['Extraíble con','2 canecas 20–30 l','(orgánico y reciclaje)','sifón detrás']}]),
  B(210,14,'Tapa 14',[{f:1,kind:'side',t:['Tapa','simple']}],{narrow:true}),
  UP(0,30,[{f:1,kind:'p',t:['Vasos']}]),
  APP(30,60,160,217,'Campana',COL.app),
  UP(90,60,[{f:1,kind:'p',t:['Pocillos, tazas','y bowls']}]),
  UP(150,74,[{f:1,kind:'p',t:['Escurridor dentro:','platos que secan','+ platos limpios']}]),
  {k:'hob',x:35,w:50},{k:'sink',x:158,w:44},{k:'led',x:90,w:134},
];
const LEFT_F2=[
  ...LEFT_F1.filter(e=>e.title!=='Tapa 14'),
  B(210,57,'Rincón ciego · puerta 57',[{f:1,kind:'p',t:['Bandejas de media luna:','ollas grandes, bowls,','licuadora, arrocera,','sanduchera']}]),
  {k:'blind',x:267,w:60,label:['Parte ciega del rincón','(detrás del mueble','de limpieza)']},
  {k:'heat',x:282,w:40,z0:150,z1:210,label:'Calentador'},
  {k:'brickzone',x:237,w:90},
];
const RIGHT=[ // mirando la pared derecha: la nevera queda a la izquierda
  APP(0,70,0,170,'Nevera (fondo 70)',COL.dark),
  B(70,54,'Microondas 54 · fondo 37',[{f:1,kind:'p',t:['Puerta + repisa:','abajo botellón 20 l;','arriba termos,','loncheras, táperes']}]),
  APP(78,46,90,118,'Microondas',COL.app),
  {k:'panel',x:72,w:40,z0:125,z1:170,label:'Cuadro eléctrico'},
  T(124,60,'Alacena alta 60 · fondo 37',[{f:.2,kind:'p',t:['Lo que se usa poco']},{f:.8,kind:'2p',t:['5 repisas · despensa:','arroz, granos, pasta,','enlatados, café,','panela']}]),
];
const PATIO_F1=[
  APP(2,66,0,100,'Lavadora',COL.app),
  B(79,60,'Limpieza 60 × 60',[{f:1,kind:'p',t:['Puerta con organizador','+ 1 repisa: detergente,','suavizante, blanqueador,','limpiapisos, guantes,','trapos · fondo: balde']}],{patio:true}),
  {k:'brickzone',x:0,w:139},
];
const BRICK_F2=[
  {k:'brickzone',x:0,w:139},
  {k:'blind',x:0,w:60,label:['Rincón ciego (lado)']},
  B(60,19,'Extr. 19',[{f:1,kind:'ext',t:['Tablas,','bandejas,','manteles']}],{narrow:true}),
  B(79,60,'Limpieza 60 (la de la fase 1)',[{f:1,kind:'p',t:['Puerta con organizador','+ 1 repisa: productos','de limpieza de la casa']}]),
];

const WALLS={
  F1:[{t:'Pared izquierda · del comedor (izq.) al patio (der.)',w:224,els:LEFT_F1},
      {t:'Pared derecha · de la nevera a la entrada',w:200,els:RIGHT},
      {t:'Patio · pared del fondo (escoba y trapero, colgados en la pared derecha)',w:139,els:PATIO_F1}],
  F2:[{t:'Pared izquierda · del comedor (izq.) al ladrillo del fondo (der.)',w:327,els:LEFT_F2},
      {t:'Pared del fondo · ladrillo (cierra la U)',w:139,els:BRICK_F2},
      {t:'Pared derecha · no cambia',w:200,els:RIGHT}]
};

const H=230,M=6,FS=4.1;
function txt(x,y,lines,size=FS,anchor='middle',fill='#2a241f',weight=400){
  const lh=size*1.18,y0=y-(lines.length-1)*lh/2;
  return lines.map((l,i)=>`<text x="${x}" y="${(y0+i*lh+size*.35).toFixed(1)}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}">${l}</text>`).join('')}
const Y=z=>H-z;

function svg(wall){
  const W=wall.w,P=[];
  P.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="${COL.wall}"/>`);
  for(const e of wall.els)if(e.k==='brickzone'){P.push(`<rect x="${e.x}" y="0" width="${e.w}" height="${H}" fill="${COL.brick}" opacity=".18"/>`)}
  // salpicadero
  if(wall.els.some(e=>e.k==='upper'))P.push(`<rect x="0" y="${Y(145)}" width="${Math.min(W,224)}" height="${145-90}" fill="#f6f2ea" stroke="#e3dccf" stroke-width=".3"/>`);
  for(const e of wall.els){
    const x=e.x,w=e.w;
    if(e.k==='base'||e.k==='tall'||e.k==='upper'){
      const fill=e.k==='base'?COL.base:COL.upper;
      if(e.k!=='upper')P.push(`<rect x="${x+1}" y="${Y(10)}" width="${w-2}" height="10" fill="${COL.dark}"/>`);
      if(e.k==='base')P.push(`<rect x="${x}" y="${Y(90)}" width="${w}" height="4" fill="${e.patio?'#cbb08c':COL.top}" stroke="#bdb4a6" stroke-width=".3"/>`);
      let zt=e.z1;const body=e.z1-e.z0;
      for(const p of e.parts){const h=body*p.f,zb=zt-h;
        P.push(`<rect x="${x+.5}" y="${Y(zt)+.5}" width="${w-1}" height="${h-1}" fill="${fill}" stroke="#7d6b58" stroke-width=".45" rx=".8"/>`);
        if(p.kind==='2p')P.push(`<line x1="${x+w/2}" y1="${Y(zt)+.5}" x2="${x+w/2}" y2="${Y(zt)+6}" stroke="#7d6b58" stroke-width=".35"/><line x1="${x+w/2}" y1="${Y(zb)-6}" x2="${x+w/2}" y2="${Y(zb)-.5}" stroke="#7d6b58" stroke-width=".35"/><line x1="${x+w/2-2.5}" y1="${Y(zt)+2}" x2="${x+w/2-2.5}" y2="${Y(zt)+9}" stroke="${COL.dark}" stroke-width="1"/><line x1="${x+w/2+2.5}" y1="${Y(zt)+2}" x2="${x+w/2+2.5}" y2="${Y(zt)+9}" stroke="${COL.dark}" stroke-width="1"/>`);
        if(p.kind==='p')P.push(`<line x1="${x+w-3}" y1="${Y(zt)+2}" x2="${x+w-3}" y2="${Y(zt)+9}" stroke="${COL.dark}" stroke-width="1"/>`);
        if(p.kind==='caj'||p.kind==='ext')P.push(`<line x1="${x+w*.3}" y1="${Y(zt)+3}" x2="${x+w*.7}" y2="${Y(zt)+3}" stroke="${COL.dark}" stroke-width="1"/>`);
        const fs=e.narrow?3:Math.min(FS,w/9.5);
        P.push(txt(x+w/2,Y((zt+zb)/2)+(p.kind==='caj'||p.kind==='ext'?1.5:0),p.t,fs));
        zt=zb}
      if(e.title)P.push(txt(x+w/2,Y(5),[e.title],e.narrow?2.4:Math.min(3.4,w/8),'middle','#fff',700));
    }
    else if(e.k==='app'){P.push(`<rect x="${x}" y="${Y(e.z1)}" width="${w}" height="${e.z1-e.z0}" fill="${e.fill}" stroke="#777" stroke-width=".4" rx="1.5"/>`);
      P.push(txt(x+w/2,Y((e.z0+e.z1)/2),[e.label],3.8,'middle',e.fill===COL.dark?'#fff':'#333',700))}
    else if(e.k==='blind'){P.push(`<rect x="${x}" y="${Y(90)}" width="${w}" height="80" fill="#e8dccb" stroke="#7d6b58" stroke-width=".4" stroke-dasharray="2 1.5"/>`);P.push(txt(x+w/2,Y(50),e.label,3.2,'middle','#6b5d4f',700))}
    else if(e.k==='hob')P.push(`<rect x="${x}" y="${Y(91.5)}" width="${w}" height="1.5" fill="#111"/>`);
    else if(e.k==='sink')P.push(`<rect x="${x}" y="${Y(91)}" width="${w}" height="1" fill="#9aa3aa"/><rect x="${x+w/2-1}" y="${Y(118)}" width="2" height="27" fill="#555"/>`);
    else if(e.k==='led')P.push(`<rect x="${x+2}" y="${Y(145)}" width="${w-4}" height="1.4" fill="#f3c74a"/>${txt(x+w/2,Y(141),['perfil LED cálido'],2.8,'middle','#a07c12')}`);
    else if(e.k==='heat'){P.push(`<rect x="${x}" y="${Y(e.z1)}" width="${w}" height="${e.z1-e.z0}" fill="${COL.heat}" stroke="#c0392b" stroke-width=".4" stroke-dasharray="2 1"/>`);P.push(txt(x+w/2,Y((e.z0+e.z1)/2),[e.label,'(trasladado)'],3.2,'middle','#a93226',700))}
    else if(e.k==='panel'){P.push(`<rect x="${x}" y="${Y(e.z1)}" width="${w}" height="${e.z1-e.z0}" fill="#f4e3a8" stroke="#a07c12" stroke-width=".4"/>`);P.push(txt(x+w/2,Y((e.z0+e.z1)/2),[e.label],3.2,'middle','#7a5d0b',700))}
    else if(e.k==='tools'){P.push(`<rect x="${x}" y="${Y(152)}" width="${w}" height="2" fill="#333"/><rect x="${x+3}" y="${Y(150)}" width="1.2" height="115" fill="#8a6b4a"/><rect x="${x+9}" y="${Y(150)}" width="1.2" height="110" fill="#aaa"/>`);P.push(txt(x+w/2,Y(165),['Escoba y','trapero'],3,'middle','#333',700))}
  }
  P.push(`<line x1="0" y1="${H}" x2="${W}" y2="${H}" stroke="#555" stroke-width=".8"/>`);
  // cota
  P.push(`<line x1="0" y1="${H+5}" x2="${W}" y2="${H+5}" stroke="#999" stroke-width=".3"/>${txt(W/2,H+9,[W+' cm'],3.4,'middle','#777')}`);
  return `<svg viewBox="${-M} ${-M} ${W+2*M} ${H+14+M}" role="img" aria-label="${wall.t}" style="width:${Math.round((W+2*M)*2.5)}px;max-width:none;display:block;font-family:inherit">${P.join('')}</svg>`;
}

window.ALZADOS=function(el,phases){
  const ps=phases||['F1','F2'];
  el.innerHTML=ps.map(ph=>(ps.length>1?`<h3>${ph==='F1'?'Fase 1':'Fase 2'}</h3>`:'')+
    WALLS[ph].map(w=>`<figure class="alz"><figcaption>${w.t}</figcaption><div class="tablewrap" style="padding:8px">${svg(w)}</div></figure>`).join('')).join('');
};
})();
