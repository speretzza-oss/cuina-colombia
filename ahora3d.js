/* Estado actual de la cocina, modelado con detalle a partir de las 9 fotos.
   Coordenadas en cm: x = ancho (0 pared izquierda), y = fondo (0 pared de entrada), z = altura.
   Lo usa cuina3d.html cuando la fase es "Cómo está ahora" (A0). */
(function(){
function tex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.encoding=THREE.sRGBEncoding;return t}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

const T={};
function textures(){
  if(T.ok)return T;T.ok=1;
  // granito pulido de grano medio: beige, negro y blanco
  T.granite=tex(256,256,(g,w,h)=>{g.fillStyle='#c4b6a2';g.fillRect(0,0,w,h);
    for(let i=0;i<2600;i++){const c=['#2b2622','#f4efe6','#8c7a66','#a8957e','#5a4c40','#e2d6c4'][Math.floor(rnd()*6)];g.fillStyle=c;const r=0.8+rnd()*2.2;g.fillRect(rnd()*w,rnd()*h,r,r)}},[2,2]);
  // vinilo imitación mármol, amarillento y con manchas de grasa
  T.vinyl=tex(512,128,(g,w,h)=>{g.fillStyle='#ece8df';g.fillRect(0,0,w,h);g.strokeStyle='rgba(150,138,110,.55)';g.lineWidth=1.2;
    for(let i=0;i<34;i++){g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-.3)*50;y+=(rnd()-.5)*26;g.lineTo(x,y)}g.stroke()}
    for(let i=0;i<10;i++){g.fillStyle=`rgba(190,160,90,${.08+rnd()*.12})`;g.beginPath();g.arc(rnd()*w,rnd()*h,6+rnd()*22,0,7);g.fill()}
    g.fillStyle='rgba(120,110,95,.5)';for(let x=128;x<w;x+=128)g.fillRect(x,0,1.5,h)},[1,1]);
  // papel aluminio arrugado
  T.foil=tex(128,128,(g,w,h)=>{for(let i=0;i<220;i++){const v=150+Math.floor(rnd()*100);g.fillStyle=`rgb(${v},${v},${v+4})`;g.beginPath();g.moveTo(rnd()*w,rnd()*h);g.lineTo(rnd()*w,rnd()*h);g.lineTo(rnd()*w,rnd()*h);g.fill()}},[2,2]);
  // aglomerado color caoba
  T.caoba=tex(64,256,(g,w,h)=>{g.fillStyle='#7a3a22';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=`rgba(40,12,4,${rnd()*.25})`;g.fillRect(0,rnd()*h,w,1+rnd()*2)}});
  // ladrillo con salitre
  T.brick=tex(256,128,(g,w,h)=>{g.fillStyle='#cdbba6';g.fillRect(0,0,w,h);
    for(let r=0;r<8;r++)for(let c=-1;c<4;c++){const off=r%2?32:0;g.fillStyle=`hsl(${12+rnd()*9},${46+rnd()*14}%,${42+rnd()*10}%)`;g.fillRect(c*64+off+2,r*16+2,60,12)}
    for(let i=0;i<14;i++){g.fillStyle=`rgba(245,242,235,${.15+rnd()*.3})`;g.beginPath();g.ellipse(rnd()*w,rnd()*h,4+rnd()*16,2+rnd()*7,0,0,7);g.fill()}});
  // bloque gris sin pañetar alrededor de la ventana
  T.block=tex(128,128,(g,w,h)=>{g.fillStyle='#8e9296';g.fillRect(0,0,w,h);g.fillStyle='#a6aaae';
    for(let r=0;r<4;r++)for(let c=-1;c<3;c++){const off=r%2?32:0;g.fillRect(c*64+off+2,r*32+2,60,28)}});
  // baldosa blanca jaspeada 30 × 30 con boquilla oscurecida
  T.floor=tex(256,256,(g,w,h)=>{g.fillStyle='#ecebe6';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=`rgba(120,120,120,${rnd()*.25})`;g.fillRect(rnd()*w,rnd()*h,1.4,1.4)}
    g.strokeStyle='#8f8a80';g.lineWidth=3;for(let i=0;i<=3;i++){g.beginPath();g.moveTo(i*w/3,0);g.lineTo(i*w/3,h);g.stroke();g.beginPath();g.moveTo(0,i*h/3);g.lineTo(w,i*h/3);g.stroke()}});
  // pared con manchas y pintura saltada
  T.wall=tex(256,256,(g,w,h)=>{g.fillStyle='#ecebe8';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle=`rgba(120,110,95,${rnd()*.035})`;g.beginPath();g.arc(rnd()*w,rnd()*h,2+rnd()*9,0,7);g.fill()}
    for(let i=0;i<14;i++){g.fillStyle='rgba(60,55,50,.55)';g.fillRect(rnd()*w,rnd()*h,1.6,1.6)}});
  // cesto de ropa calado
  T.mesh=c=>tex(64,64,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);g.fillStyle='rgba(20,20,20,.75)';for(let y=4;y<h;y+=14)for(let x=(y/14%2)*7+2;x<w;x+=14)g.fillRect(x,y,8,8)},[3,2]);
  // imanes de la nevera
  return T;
}

window.AHORA=function(api){
  const {box,M,group,HGT}=api;const T=textures();seed=7;
  const mt=(o)=>new THREE.MeshStandardMaterial(o);
  const C=c=>M(c,{roughness:.5});
  const m={granite:mt({map:T.granite,roughness:.25}),vinyl:mt({map:T.vinyl,roughness:.5}),foil:mt({map:T.foil,roughness:.25,metalness:.6}),
    caoba:mt({map:T.caoba,roughness:.6}),brick:mt({map:T.brick,roughness:.9}),block:mt({map:T.block,roughness:.9}),
    steel:M('#c3c8cc',{metalness:.7,roughness:.3}),alu:M('#b5b8bb',{metalness:.65,roughness:.4}),black:M('#1c1c1e',{roughness:.35}),
    white:M('#f6f5f2',{roughness:.45}),glass:mt({color:'#d8ecf4',transparent:true,opacity:.45,roughness:.05}),
    green:C('#1f8f6a'),dgreen:C('#1d5e3c'),red:C('#d0383a'),pink:C('#f25a9a'),blue:C('#2f7fd0'),lblue:C('#8fc7e6'),yellow:C('#f3c81e'),
    orange:C('#f08a24'),purple:C('#a68ccc'),brown:C('#6e4a2e'),wood:C('#b98a5a'),grey:C('#8b8f93'),beige:C('#e8dcc2'),
    gas:C('#f2b21b'),stoveGrey:M('#a9adb1',{metalness:.35,roughness:.45}),mop:C('#d9d3c6')};
  const cyl=(cx,cy,r,z,h,mat,rt,seg=18)=>{const g=new THREE.CylinderGeometry(rt==null?r:rt,r,h,seg);const o=new THREE.Mesh(g,mat);o.position.set(cx,z+h/2,-cy);o.castShadow=o.receiveShadow=true;group.add(o);return o};
  const sph=(cx,cy,z,r,mat)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),mat);o.position.set(cx,z,-cy);o.castShadow=true;group.add(o);return o};
  const bowl=(cx,cy,z,r,h,mat)=>cyl(cx,cy,r*0.62,z,h,mat,r);
  const plate=(cx,cy,z,r,mat)=>cyl(cx,cy,r*.75,z,1.2,mat||m.white,r,24);
  const mug=(cx,cy,z,mat)=>{cyl(cx,cy,3.8,z,9,mat);const h=new THREE.Mesh(new THREE.TorusGeometry(2.4,.6,6,12,Math.PI),mat);h.position.set(cx+3.8,z+4.5,-cy);h.rotation.z=-Math.PI/2;group.add(h)};
  const glassC=(cx,cy,z,r=3.4,h=10)=>cyl(cx,cy,r*.85,z,h,m.glass,r);
  const pan=(cx,cy,z,r,mat=m.black,dir=0)=>{cyl(cx,cy,r,z,4,mat);const hx=Math.cos(dir),hy=Math.sin(dir);box(cx+hx*(r+8)-(hx?8:1),cy+hy*(r+8)-(hy?8:1),hx?16:2,hy?16:2,z+3,1.5,m.black,false)};
  const stick=(x1,y1,z1,x2,y2,z2,r,mat)=>{const a=new THREE.Vector3(x1,z1,-y1),b=new THREE.Vector3(x2,z2,-y2);const len=a.distanceTo(b);
    const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),mat);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());o.castShadow=true;group.add(o);return o};
  const cloth=(x,y,w,d,z,h,mat)=>box(x,y,w,d,z,h,mat,true);

  /* ---------- envolvente: paredes manchadas, piso, techo, umbral ---------- */
  api.floor(mt({map:T.floor,roughness:.55}));
  api.wallMat(mt({map:T.wall,roughness:.95}));
  api.brickMat(m.brick);
  // bloque gris sin pañetar alrededor de la ventana (sobre la nevera)
  box(138,223.4,62,0.6,165,75,m.block,false);
  // umbral roto del comedor: mortero a la vista
  box(125,-13,75,13,0,0.8,M('#8a8378',{roughness:1}),false);
  for(let i=0;i<6;i++)box(127+i*12,-12+rnd()*6,4+rnd()*5,2+rnd()*3,0.8,0.6,M('#6f685d'),false);
  // pintura saltada al pie de la pared bajo la estufa
  box(0.2,2,0.6,58,0,22,M('#9d968b',{roughness:1}),false);
  box(0.2,64,0.6,30,0,9,M('#a49d92',{roughness:1}),false);
  // tubo blanco a ras de piso
  stick(1.5,0,4,1.5,62,4,1.3,m.white);
  // bombillo ahorrador en espiral, desnudo
  cyl(110,70,1.2,HGT-14,14,m.white);cyl(110,70,3,HGT-20,6,m.white);
  for(let k=0;k<4;k++){const t=new THREE.Mesh(new THREE.TorusGeometry(3.2,1,8,18),mt({color:'#fffdf2',emissive:'#fff6d8',emissiveIntensity:.6}));t.rotation.x=Math.PI/2;t.position.set(110,HGT-22-k*2.4,-70);group.add(t)}

  /* ---------- 1 · mesón de obra: granito, pilares caoba, repisas con aluminio ---------- */
  const Y0=62,Y1=224,TOP=88;
  box(0,Y0,51,Y1-Y0,TOP-4,4,m.granite);
  {const e=new THREE.Mesh(new THREE.CylinderGeometry(2,2,Y1-Y0,10,1,false,0,Math.PI),m.granite);e.rotation.x=Math.PI/2;e.rotation.y=Math.PI/2;e.position.set(51,TOP-2,-(Y0+Y1)/2);group.add(e)}
  // canto roto junto a la estufa
  box(44,Y0,9,8,TOP-5,5,M('#8a8378',{roughness:1}),false);
  // pilares y repisas
  const pil=[Y0,118,172];
  for(const y of pil)box(2,y,48,2.2,0,TOP-4,m.caoba);
  box(46,Y1-3,4,3,TOP-12,8,m.steel,false); // escuadra metálica del final
  for(const z of [0.5,42])box(1,Y0+2,48,Y1-Y0-4,z,1.2,m.foil,false);
  // vinilo imitación mármol: pared izquierda, pared de entrada y muro del arco
  box(0.2,0,0.6,Y1,TOP,48,m.vinyl,false);
  box(0,0.2,55,0.6,TOP-14,62,m.vinyl,false);
  box(0,223.2,60,0.6,TOP,48,m.vinyl,false);

  // bahía 1 (y 64–118): platos, bowls, ponchera azul, rallador
  for(let i=0;i<9;i++)plate(22,88,43.5+i*1.3,12);
  bowl(38,78,43.5,7,5,m.white);bowl(38,78,48.5,6.5,4.5,m.white);
  plate(38,104,43.5,8,m.white);for(let k=0;k<5;k++)sph(34+k*1.6,104,45,1.1,m.lblue);
  box(8,96,22,14,43.5,8,m.glass);box(8,96,22,14,51.5,1,m.blue,false); // táper con tapa azul
  cyl(24,84,17,1.7,16,m.blue,19);box(14,76,18,14,10,8,m.white,false); // ponchera azul con bolsas
  box(32,104,8,7,1.7,22,m.steel); // rallador
  // bahía 2 (y 120–172): bandeja roja con pocillos y vasos; sartenes y licuadora abajo
  box(4,124,44,44,43.5,2.2,m.red,false);box(6,126,40,40,45.7,0.4,m.white,false);
  mug(12,132,46,m.lblue);mug(24,132,46,m.white);mug(36,134,46,m.purple);mug(14,150,46,m.orange);mug(28,152,46,m.beige);glassC(40,152,46);glassC(40,162,46);
  plate(20,164,46,8,m.white);
  for(let i=0;i<4;i++)pan(24,146,1.7+i*4.2,13-i,m.black,Math.PI*0.1*i);
  cyl(40,128,7,1.7,22,m.black,6); // licuadora
  // bahía 3 (y 174–222): coladores rosados, termo blanco, ollas grandes
  bowl(12,188,43.5,8,6,m.pink);bowl(12,188,49.5,7,5,m.pink);stick(16,196,48,34,190,52,0.7,m.green);stick(18,200,49,36,198,50,0.7,m.pink);
  cyl(38,204,6.5,43.5,20,m.white,4.5);cyl(24,212,4,43.5,11,m.glass,4);
  cyl(24,198,16,1.7,22,m.alu);cyl(24,198,16.5,23.7,1.2,m.alu,15);pan(40,214,1.7,10);pan(40,214,6,9);

  /* ---------- 2 · estufa de sobremesa sobre un zócalo ---------- */
  box(0,0,55,62,0,8,m.white); // zócalo con baldosa blanca
  box(0,0,56,62,70,2.5,m.white); // tablero blanco
  cloth(4,0,50,16,72.5,0.4,M('#ffffff')); // papel de cocina
  box(4,14,50,50,73,13,m.stoveGrey); box(4,14,4,50,86,7,m.stoveGrey); // cuerpo + respaldo
  for(const [a,b] of [[.32,.3],[.72,.3],[.32,.72],[.72,.72]]){cyl(4+50*a,14+50*b,5,86,1,m.black);cyl(4+50*a,14+50*b,3,87,1.2,m.steel)}
  for(let i=0;i<5;i++)box(8,16+i*11,44,1,88,1,m.black,false);
  for(let i=0;i<4;i++)cyl(55,20+i*12+(i>1?6:0),1.8,77,3,m.black,1.8,10);
  // manguera de gas amarilla en bucle
  {const pts=[[54,40,74],[56,46,60],[50,50,48],[30,48,44],[12,40,46],[3,36,52]].map(p=>new THREE.Vector3(p[0],p[2],-p[1]));
   const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),30,0.9,8),m.gas);group.add(t)}
  // ollas en la estufa: olla negra con tapa y greca de aluminio
  cyl(18,28,11,89,12,m.black);cyl(18,28,11.5,101,1.4,m.alu,10);sph(18,28,103,1.4,m.black);
  cyl(40,52,5,89,13,m.alu,3.8);plate(40,52,102,6.5,m.white);
  // a la izquierda sobre el tablero: táper verde, aceite, ollita, encendedores
  box(36,2,14,10,72.9,12,mt({color:'#68c49a',transparent:true,opacity:.75}));
  cyl(48,7,2.4,72.9,16,mt({color:'#f1d978',transparent:true,opacity:.8}));cyl(48,7,1.2,88.9,2,m.red);
  for(const [x,c] of [[12,m.yellow],[18,m.green],[24,m.yellow]])box(x,6,6,1.6,72.9,1.2,c,false);
  // bajo la estufa: sartén doble Happycall, tabla y aceite
  box(10,8,26,30,8,6,M('#8e2323',{roughness:.4}));box(36,20,14,3,10,2,M('#8e2323'),false);
  box(38,2,1.5,22,8,34,m.white);cyl(46,40,4,8,24,mt({color:'#f0d27a',transparent:true,opacity:.85}));

  /* ---------- 3 · sobre el mesón ---------- */
  // portacubiertos "utensilios", toalla verde, espumadera
  cyl(14,70,6,TOP,17,m.white);for(let i=0;i<9;i++)stick(10+rnd()*8,66+rnd()*8,TOP+5,8+rnd()*12,64+rnd()*12,TOP+30+rnd()*6,0.5,i%3?m.steel:m.black);
  cloth(4,62,20,16,TOP+17,9,m.dgreen);cyl(20,64,6,TOP+28,0.6,m.steel);
  cyl(28,74,4.5,TOP,11,m.steel);for(let i=0;i<5;i++)stick(27,73+i,TOP+4,26+i,72,TOP+18,0.4,m.green);
  // pocillo negro y greca de aluminio con plato y molinillo de madera
  cyl(36,74,6,TOP,10,m.black);box(42,72,8,2,TOP+7,1.5,m.black,false);
  cyl(30,94,9,TOP,18,m.alu,6.5);plate(30,94,TOP+18,10);stick(30,94,TOP+19,32,96,TOP+31,1,m.brown);
  cyl(40,106,4,TOP,11,m.white);
  // escurridor de alambre blanco sobre bandeja gris, con jarra y pocillo
  box(4,104,44,46,TOP,1.8,m.grey);
  for(let i=0;i<9;i++)box(6,108+i*5,40,0.5,TOP+2,9,m.white,false);
  box(6,106,0.6,42,TOP+2,9,m.white,false);box(46,106,0.6,42,TOP+2,9,m.white,false);
  cyl(24,120,6,TOP+2,22,m.glass,6.6);cyl(24,120,6.4,TOP+24,3,m.black);
  mug(34,136,TOP+2,M('#e8a0b8'));for(let i=0;i<3;i++)box(14,128+i*5,16,1,TOP+2,14,m.white,false);
  cloth(36,142,10,8,TOP+2,3,M('#7fd0b4'));
  // lavaplatos de acero con platos, vasos y sartén
  box(6,162,40,42,TOP-0.6,0.8,m.steel,false);box(9,165,34,36,TOP-16,1,M('#5f6266',{metalness:.6}),false);
  plate(24,180,TOP-14,12);plate(24,180,TOP-12.6,11);glassC(34,172,TOP-15,4,11);glassC(36,184,TOP-15,4,11);glassC(30,192,TOP-15,4,11);
  pan(16,196,TOP-14,8,m.black,0);
  // grifería monocontrol de cuello alto
  cyl(3,186,1.6,TOP,30,m.steel);{const a=new THREE.Mesh(new THREE.TorusGeometry(8,1.2,8,16,Math.PI),m.steel);a.position.set(11,TOP+30,-186);group.add(a)}
  cyl(19,186,1,TOP+22,8,m.steel);
  // al fondo: bowl con esponjas, botella verde, táper con fruta, guantes negros, trapo azul
  bowl(10,206,TOP,7,5,m.steel);box(6,202,6,4,TOP+5,2,m.yellow,false);box(14,208,5,4,TOP+5,2,m.red,false);
  cyl(4,218,3,TOP,18,mt({color:'#2f7a4a',transparent:true,opacity:.8}),2);
  box(22,210,14,12,TOP,7,m.glass);sph(26,214,TOP+4,2.5,m.red);sph(31,216,TOP+4,2.5,M('#5a1c2a'));
  cloth(30,190,18,22,TOP,2,m.black);cloth(42,196,10,18,TOP-6,8,m.lblue);

  /* ---------- 4 · pared derecha: nevera, mueble de madera, microondas ---------- */
  // nevera Mabe grafito: manija negra curva, dispensador, imanes y cosas encima
  box(140,154,60,70,0,170,M('#3a3b3d',{metalness:.3,roughness:.4}));
  box(138.4,158,1.6,3,45,110,m.black,false);box(139.6,154,0.5,70,118,0.8,m.black,false);
  box(139.4,164,0.8,12,92,24,m.black,false);
  const mag=[m.red,m.yellow,m.blue,m.green,m.orange,m.pink,m.purple,m.lblue,m.white];
  for(let i=0;i<14;i++)box(139.2,162+(i%4)*7+rnd()*2,0.8,4+rnd()*3,128+Math.floor(i/4)*9+rnd()*3,5+rnd()*3,mag[i%mag.length],false);
  box(150,158,40,60,170,0.5,m.white,false);box(152,180,18,14,170.5,9,M('#e9e3ff'));box(176,170,14,9,170.5,7,m.blue);
  cyl(160,200,5,170.5,8,m.lblue);box(150,200,10,14,170.5,22,mt({color:'#fffef8',transparent:true,opacity:.8}));box(180,198,10,14,170.5,26,m.yellow);
  // mueble de madera bajo con repisas forradas de aluminio
  box(160,100,40,54,0,86,m.wood);box(161,101,38,52,0,85.5,M('#3a2a1e'),false);
  for(const z of [28,57])box(161,101,38,52,z,1.2,m.foil,false);
  box(158,100,42,54,86,1.5,m.foil,false);
  box(166,104,10,10,1.2,16,m.orange);box(178,118,12,8,1.2,20,m.yellow);cyl(170,140,4,1.2,14,m.red);
  box(166,106,14,10,29.2,14,m.glass);box(182,120,10,8,29.2,18,m.orange);box(168,134,8,14,29.2,12,M('#c2934f'));
  cyl(170,112,4,58.2,13,M('#7a4a2a'));box(180,128,12,16,58.2,9,M('#3f6ab8'));
  // microondas Haceb: cuerpo blanco, frente negro
  box(166,104,34,46,87.5,28,m.white);box(165.4,106,0.6,30,90.5,22,m.black,false);box(165.4,138,0.6,10,90.5,22,M('#2b2b2b'),false);
  // encima: especiero giratorio, tarro de proteína, vitaminas, balde de crispetas
  cyl(180,126,9,115.5,0.6,m.white);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(180+Math.cos(a)*6,126+Math.sin(a)*6,1.8,116,9,[m.orange,m.beige,m.green,M('#c8a46a')][i%4]);cyl(180+Math.cos(a)*6,126+Math.sin(a)*6,1.9,125,1.5,m.black)}
  cyl(176,110,6,115.5,14,m.black);cyl(176,110,6.1,123,5,m.red);
  cyl(193,146,1.6,115.5,14,m.orange);cyl(186,146,9,87.5,16,m.lblue,10.5);
  box(188,132,8,6,115.5,1,M('#46c6c9'),false);
  // caneca negra con tapa amarrada y botellón con bomba
  cyl(118,190,17,0,52,M('#1f3e66'),18);cyl(118,190,18.5,52,3,m.black);sph(118,190,56,3,m.black);
  stick(100,190,54,104,190,20,0.3,m.beige);stick(136,190,54,132,190,22,0.3,m.beige);
  cyl(128,138,13,0,40,mt({color:'#5aa4e0',transparent:true,opacity:.6,roughness:.1}),13);cyl(128,138,8,40,8,mt({color:'#5aa4e0',transparent:true,opacity:.6}),3);
  cyl(128,138,3,48,10,m.white);box(126,138,10,2,56,2,m.black,false);
  // carrito negro de tres pisos con verduras y salsas
  for(const z of [10,45,80]){box(150,20,45,38,z,2,m.black);box(150,20,45,1.2,z,8,m.black,false);box(150,56.8,45,1.2,z,8,m.black,false);box(150,20,1.2,38,z,8,m.black,false);box(193.8,20,1.2,38,z,8,m.black,false)}
  for(const [a,b] of [[151,21],[192,21],[151,56],[192,56]])box(a,b,2,2,0,90,m.black,false);
  bowl(162,32,82,11,6,m.white);for(let i=0;i<6;i++)sph(158+(i%3)*4.5,29+Math.floor(i/3)*6,88,3.2,m.red);
  box(174,24,18,14,82,14,m.black);for(let i=0;i<6;i++)box(176+(i%3)*5,26+Math.floor(i/3)*5,4,3,90+rnd()*6,8,[m.red,m.yellow,M('#d8262a')][i%3],false);
  box(156,40,22,14,82,9,mt({color:'#63d16f',transparent:true,opacity:.8}));
  box(160,26,26,26,47,13,mt({color:'#ffffff',transparent:true,opacity:.6}));bowl(184,44,47,8,5,m.white);for(let i=0;i<3;i++)box(178+i*4,40,3,8,52,3,m.red,false);
  box(156,24,34,30,12,7,mt({color:'#f3f3f3',transparent:true,opacity:.6}));
  // pared derecha: tijeras, destapadores, delantal negro y limpión de sandía
  box(199.2,88,0.6,8,170,3,m.blue,false);box(199.2,90,0.6,3,165,8,m.steel,false);
  box(199.2,12,0.6,1.5,170,9,m.alu,false);box(199.2,24,0.6,1.5,166,9,m.alu,false);
  cloth(198,8,2,18,100,52,M('#141414'));cloth(198,28,2,16,118,34,M('#f3e37a'));box(197.6,30,0.4,10,128,14,m.red,false);
  box(199.2,46,0.6,10,150,14,M('#c9a36d'),false);

  /* ---------- 5 · patio de ropas ---------- */
  // lavadora Whirlpool de carga superior, perillas, cable colgando
  box(2,259,66,66,0,92,m.white);box(4,261,62,48,92,1,M('#efeeea'),false);box(2,309,66,16,92,18,m.white);
  for(const x of [14,30,52])cyl(x,309,3,100,1.6,m.grey);
  bowl(28,282,93,15,8,m.green);for(let i=0;i<12;i++)sph(20+rnd()*16,276+rnd()*14,100+rnd()*3,2.8+rnd()*1.2,i%4?M('#7cc043'):m.orange);
  bowl(12,268,93,9,7,m.red);
  box(48,312,24,12,110,26,m.green);box(48,316,6,4,136,4,m.green,false); // regadera verde
  stick(14,240,148,20,266,93.5,0.5,m.white);stick(20,266,93.5,60,300,93.5,0.5,m.white);
  // calentador de gas: conexiones de bronce y tubo blanco
  box(8,237,40,22,150,60,m.white);box(10,258.6,36,0.5,170,30,M('#e0ddd6'),false);
  for(const x of [16,26,38])stick(x,248,150,x,248,132,0.9,M('#b8892e',{metalness:.6,roughness:.3}));
  stick(28,248,150,28,250,98,1.2,m.white);
  // pared del fondo: toma doble y citófono
  box(74,326,7,0.6,104,10,m.white,false);box(86,325.6,6,1,108,22,m.beige);stick(89,325,108,90,324,96,0.3,m.black);
  // productos de aseo: caja transparente con atomizadores, galón amarillo, platón rojo
  box(70,300,30,24,0,18,mt({color:'#f0f4f6',transparent:true,opacity:.45}));
  for(let i=0;i<3;i++){cyl(76+i*8,312,2.6,0,22,M(['#d4f0c0','#ffffff','#c4e6f8'][i]));box(75+i*8,311,4,2,22,4,m.white,false)}
  cyl(84,292,5,0,24,m.yellow,4);cyl(84,292,1.6,24,3,m.blue);
  cyl(74,284,12,0,9,m.red,13);for(let i=0;i<3;i++)cyl(70+i*5,284,2.2,1,16,M(['#9fd3f0','#ffffff','#a6e0b0'][i]));
  cyl(94,278,4,0,10,m.glass);
  // cestos de ropa: rojo con bolsa negra, verde redondo con bolsa blanca
  {const rm=mt({map:T.mesh('#d73636'),roughness:.6});box(100,288,38,36,0,44,m.black);box(100,288,38,36,44,14,rm)}
  {const gm=mt({map:T.mesh('#1f9a5a'),roughness:.6});cyl(118,258,17,0,10,gm);cyl(118,258,16,10,36,mt({color:'#f4f4f4',roughness:.8}));cyl(118,258,17.5,46,5,gm,15)}
  // escoba apoyada (cabeza arriba) y trapero en el piso
  stick(112,322,0,128,324,94,1,m.blue);box(118,318,26,6,92,6,M('#2b2b2b'));
  stick(68,246,0,62,238,70,1,m.wood);{const s=new THREE.Mesh(new THREE.SphereGeometry(11,10,8),m.mop);s.scale.set(1.3,.35,1);s.position.set(72,3,-250);group.add(s)}
  // sifón de piso
  cyl(66,296,3.5,0.1,0.4,m.grey);
  // pared derecha de ladrillo: paraguas, hueco con planta, portallaves
  stick(136,300,190,136,302,130,3.5,m.black);stick(136,300,196,136,300,186,0.6,m.brown);
  stick(136,262,205,136,264,165,3,M('#d9cfb4'));
  box(134,244,5,16,192,24,M('#4d3b30'),false);cyl(132,252,4,192,9,M('#3f3f3f'));sph(132,252,205,6,M('#5f8a4a'));
  box(138.4,232,0.6,10,175,14,m.wood,false);
  // cuerda de ropas con toallas y ganchos
  stick(0,298,205,139,298,205,0.3,m.grey);
  cloth(28,297,22,1,170,35,m.white);cloth(58,297,20,1,160,45,M('#f4f1ea'));
  for(let i=0;i<5;i++){stick(92+i*5,298,205,84+i*5,298,192,0.4,m.black);stick(84+i*5,298,192,100+i*5,298,192,0.4,m.black)}
};
})();
