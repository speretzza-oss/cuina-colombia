/* Datos compartidos: geometría (cm), propuesta en dos fases y precios (COP).
   Origen: esquina interior pared de entrada + pared izquierda (la del mesón).
   x = ancho (0-200), y = fondo desde la entrada (cocina 0-224, pared 224-237, patio 237-327). */
(function(){

/* ---------- piezas ---------- */
const F    = {t:'fridge', x:140, y:154, w:60, d:70, h:170, l:'Nevera'};
const WASH = {t:'washer', x:2,   y:259, w:66, d:66, h:100, l:'Lavadora'};
const HEAT = {t:'heater', x:8,   y:237, w:40, d:22, z:150, h:60, l:'Calentador'};
const HEATM= (x,y,w,d) => ({t:'heater',x,y,w,d,z:150,h:60,l:'Calentador',moved:true});
const PANEL= {t:'panel',  x:197, y:112, w:3,  d:40, z:125, h:45, l:'Cuadro'};
const DRAIN= {t:'drain',  x:62,  y:292, w:8,  d:8};
const L  = (y,len,l,o={}) => Object.assign({t:'base',x:0,y,w:60,d:len,l},o);
const U  = (y,len)       => ({t:'wallc',x:0,y,w:35,d:len});
const HOB= y => ({t:'hob',x:5,y:y+3,w:50,d:54});
const SINK=y => ({t:'sink',x:8,y:y+8,w:44,d:44});
const HOOD=y => ({t:'hood',x:0,y,w:50,d:60,z:160});
const R  = (y,len,l,t='base',o={}) => Object.assign({t,x:163,y,w:37,d:len,l},o);
const MICRO = y => ({t:'micro',x:166,y,w:34,d:46,z:90});
const RIGHT = [R(40,60,'Alacena','tall'),R(100,54,'Microondas'),MICRO(104),PANEL];
const UPPERS = [U(0,30),HOOD(30),U(90,60),U(150,74),{t:'led',x:30,y:90,w:5,d:134}];

/* ---------- distribuciones ---------- */
const LAYOUTS = [
{id:'A0',ver:'0',name:'Cómo está ahora',kicker:'Punto de partida',divider:'wall',door:'none',
 desc:'Mesón de obra de 51 cm de fondo con repisas abiertas, estufa de sobremesa sobre un zócalo más bajo, microondas en un mueble de madera y la lavadora en el patio de ropas.',
 pros:['La nevera y la lavadora funcionan y se quedan.','Agua, gas y desagüe ya están.'],
 cons:['Todo queda a la vista.','No hay campana y la estufa está en un escalón.','El patio hace de trastero.'],
 els:[{t:'obra',x:0,y:0,w:55,d:62,h:70,l:''},{t:'stove',x:2,y:5,w:53,d:50,z:70,h:12,l:'Estufa'},
  {t:'obra',x:0,y:62,w:51,d:162,h:88,l:'Mesón de obra'},{t:'sink',x:6,y:162,w:40,d:42},
  {t:'cart',x:150,y:20,w:45,d:40,h:85,l:'Carrito'},{t:'woodshelf',x:160,y:100,w:40,d:54,h:88,l:'Mueble'},MICRO(104),PANEL,
  {t:'bin',x:110,y:176,w:30,d:30,h:50},{t:'bin',x:110,y:140,w:30,d:30,h:55},F,
  WASH,HEAT,DRAIN,{t:'basket',x:96,y:276,w:42,d:48,h:62},{t:'basket',x:96,y:240,w:40,d:34,h:55}],
 cost:[]},

{id:'F1',ver:'1',name:'Fase 1 · Cocina lineal nueva',kicker:'Fase 1 · con los arcos y la lavadora',divider:'wall',door:'none',rec:true,
 strip:{head:'Se quita el mesón de obra. Cocina lineal nueva de 224 cm y 60 cm de fondo.',walls:[{n:'Pared izquierda · 224 cm',it:[['Especiero','30','b'],['Estufa + campana','60','a'],['Picar · 3 cajones','60','b'],['Lavaplatos + basura','60','b'],['Tapa','14','b']]},{n:'Pared derecha',it:[['Nevera','70','a'],['Microondas','54','b'],['Alacena alta','60','t']]},{n:'Patio · 139 cm',it:[['Lavadora','79','a'],['Limpieza','60','b']]}]},
 desc:'Se quita el mesón de obra y se hace una cocina de 224 cm y 60 cm de fondo: especiero, estufa empotrada con campana, cajones y el lavaplatos de acero de ahora, en el mismo sitio. A la derecha, una alacena de 37 cm y un mueble bajo con el microondas encima, bajo el cuadro eléctrico. La basura va bajo el lavaplatos: un cajón arriba y un extraíble con dos canecas de 20–30 l. Entre la estufa y el lavaplatos, la zona de picar con tres cajones. En el patio, la lavadora se queda y al fondo va un mueble bajo de 60 × 60 solo para los productos de limpieza.',
 pros:['Fondo estándar de 60 cm: caben cajones y una estufa empotrada.','El lavaplatos de acero se reaprovecha y no se mueve: no hay que tocar la fontanería.','La alacena recoge todo lo que ahora está en el carrito y en el mueble de madera.','Todo está pensado para ampliarse en la fase 2 sin tirar casi nada.'],
 cons:['Hay que demoler el mesón de obra (1–2 días, polvo).','El patio sigue separado y la luz natural no llega a la cocina.'],
 els:[L(0,30,'Especiero'),L(30,60,'Estufa'),HOB(30),L(90,60,'Cajones'),L(150,60,'Lavaplatos + basura'),SINK(150),L(210,14,''),...UPPERS,
  ...RIGHT,F,WASH,HEAT,DRAIN,
  {t:'base',x:79,y:267,w:60,d:60,l:'Limpieza',f:'-y'},{t:'tools',x:133,y:240,w:6,d:24}],
 cost:[['dem_obra',1],['cab_ml',2.1],['tapa_rem',1],['cab_tall',1],['cab_shallow_ml',0.55],['cab_base_ml',0.6],['cubos',1],['org_limp',1],['wt_stone',2.8],['wt_lam',1],
  ['sink',1,true],['tap',1,true],['hob',1],['hood',1],['inst_hood',1],['p_gas',1],['rev_gas',1],['p_elec',3],['inst_cocina',1],['horno',1,'opt'],['inst_horno',1,'opt'],
  ['tile_wall',2.5],['mo_ench',2.5],['adh',2.5],['led_bar',1],['panel_led',1],['mo_pint',14],['paint_g',2],['estuco',1],['resane',1],
  ['seal',1],['mo_ladr',1],['rail',1],['jars',1]]},

{id:'F2',ver:'2',name:'Fase 2 · Cocina en U hasta el ladrillo',kicker:'Fase 2 · sin el arco del patio y sin lavadora',divider:'open',door:'none',rec:true,
 strip:{head:'Se derriba la pared del arco y el mesón sigue en U hasta el ladrillo.'},
 desc:'La lavadora sube a la terraza, el calentador pasa a la pared izquierda del patio y se derriba la pared del arco (60 + 78 cm). El lavaplatos de acero y la basura se quedan donde están. El mesón de la izquierda sigue hasta el fondo y gira en la pared de ladrillo: el mueble de limpieza del patio se queda en su sitio y pasa a formar parte de la U, y se añaden un rincón ciego de 117 cm con bandejas de media luna y un extraíble estrecho de 19 cm.',
 pros:['≈4,5 m lineales de mesón: más del doble que ahora.','El lavaplatos no se mueve: no hay fontanería nueva en la cocina.','Se reaprovecha todo lo de la fase 1: muebles, mesón, estufa, campana, alacenas, lavaplatos y grifería.','La luz del patio y el ladrillo a la vista entran en la cocina.'],
 cons:['Necesita ingeniero y, probablemente, licencia.','Si la pared es portante, solo se puede hacer con viga (y el costo sube).','Hay que trasladar el calentador y montar la lavadora en la terraza.'],
 els:[L(0,30,'Especiero'),L(30,60,'Estufa'),HOB(30),L(90,60,'Cajones'),L(150,60,'Lavaplatos + basura'),SINK(150),L(210,117,'Rincón · media luna'),
  {t:'base',x:60,y:267,w:19,d:60,l:'',f:'-y'},{t:'base',x:79,y:267,w:60,d:60,l:'Limpieza',f:'-y'},
  ...UPPERS,
  ...RIGHT,F,HEATM(0,282,22,40)],
 cost:[['ingeniero',1],['dem_mur',1],['biga',1,true],['licencia',1,true],['mou_heat',1],['terraza',1],['sell_teja',1],['anular',1],['resane',2],
  ['franja',1],['p_elec',3],['rev_gas',1],
  ['cab_base_ml',1.36],['corner',1],['wt_stone',1.85],['inst_cocina',0.5],
  ['tile_wall',1.2,'opt'],['mo_ench',1.2,'opt'],['adh',1.2,'opt'],['mo_pint',6],['paint_g',1],['estuco',1],['plants',1]]}
];

/* ---------- precios (COP). st: v=verificado, p=parcial, e=estimado ---------- */
const HC = id => 'https://www.homecenter.com.co/homecenter-co/product/'+id+'/';
const IK = s  => 'https://www.ikea.com/co/es/p/'+s+'/';
const ITEMS = {
 dem_obra:{n:'Quitar el mesón de obra y los bajos + escombros',s:'Maestro de obra',u:'trabajo',lo:350000,hi:700000,st:'e'},
 dem_mur:{n:'Derribar la pared del arco del patio (≈3,3 m²) + escombros',s:'Maestro de obra',u:'trabajo',lo:450000,hi:950000,st:'e'},
 biga:{n:'Viga o dintel de refuerzo (solo si el ingeniero lo pide)',s:'Maestro de obra + ingeniero',u:'trabajo',lo:800000,hi:2500000,st:'e'},
 ingeniero:{n:'Visita y concepto de ingeniero estructural',s:'Ingeniero civil',u:'visita',lo:400000,hi:1200000,st:'e'},
 licencia:{n:'Trámite en la curaduría (si la pared es estructural o cambia la distribución)',s:'Curaduría urbana',u:'trámite',lo:1000000,hi:3000000,st:'e'},
 mou_heat:{n:'Trasladar el calentador a la pared izquierda del patio (gas, agua fría y caliente, humos)',s:'Gasista certificado + plomero',u:'trabajo',lo:800000,hi:1800000,st:'e'},
 resane:{n:'Resanes: paredes, piso y esquinas',s:'Maestro de obra',u:'trabajo',lo:250000,hi:600000,st:'e'},
 p_hidr:{n:'Punto de agua o desagüe nuevo',s:'Plomero',u:'punto',lo:250000,hi:550000,st:'e'},
 p_elec:{n:'Punto eléctrico nuevo (toma o luz)',s:'Electricista',u:'punto',lo:60000,hi:150000,st:'e',url:'https://enelx.com/content/dam/local-colombia/pdf/instalaciones-electricas-nuevo.pdf'},
 p_gas:{n:'Adaptar el punto de gas a la estufa empotrada + prueba de hermeticidad',s:'Gasista certificado',u:'trabajo',lo:300000,hi:700000,st:'e'},
 rev_gas:{n:'Revisión por organismo de inspección acreditado',s:'Organismo de inspección',u:'revisión',lo:82000,hi:180000,st:'e'},
 inst_cocina:{n:'Montaje de muebles, mesón y lavaplatos',s:'Carpintero / instalador',u:'cocina',lo:500000,hi:1200000,st:'e'},
 inst_hood:{n:'Instalación de campana recirculadora',s:'Homecenter',u:'servicio',lo:62900,hi:62900,st:'p',url:HC('572189')},
 mo_ench:{n:'Mano de obra de enchape',s:'Enchapador',u:'m²',lo:28500,hi:45000,st:'p',url:'https://oneestimate.ai/es/blog/tabulador-precios-albanileria-colombia-2026'},
 mo_pint:{n:'Estuco y pintura (3 manos)',s:'Pintor',u:'m²',lo:16500,hi:21000,st:'p',url:'https://oneestimate.ai/es/blog/tabulador-precios-albanileria-colombia-2026'},
 mo_techo:{n:'Raspar el graniplast del techo y estucar liso',s:'Pintor',u:'m²',lo:25000,hi:45000,st:'e'},
 mo_ladr:{n:'Limpiar el salitre y sellar el ladrillo a la vista (jornal)',s:'Oficial',u:'trabajo',lo:120000,hi:250000,st:'e'},
 rejunte:{n:'Limpieza a fondo y rejunte epóxico del piso de la cocina',s:'Enchapador',u:'trabajo',lo:300000,hi:600000,st:'p',url:HC('214284')},
 sell_teja:{n:'Sellar las juntas de la teja traslúcida del patio (silicona de exterior + jornal)',s:'Oficial',u:'trabajo',lo:100000,hi:250000,st:'e'},
 terraza:{n:'Lavadora en la terraza: agua, desagüe y toma con protección diferencial',s:'Plomero + electricista',u:'trabajo',lo:500000,hi:1200000,st:'e'},
 cubierta_t:{n:'Tejadillo de policarbonato para la lavadora (≈1,5 m²)',s:'Homecenter + oficial',u:'trabajo',lo:300000,hi:800000,st:'e',url:HC('238910')},
 cab_ml:{n:'Cocina a medida en melamina RH: bajos + alacenas altas',s:'Carpintero local',u:'m lineal',lo:1200000,hi:2200000,st:'e',url:'https://cuantomecuesta.com/co/cocina-integral/'},
 cab_base_ml:{n:'Muebles bajos a medida en melamina RH',s:'Carpintero local',u:'m lineal',lo:750000,hi:1300000,st:'e'},
 cab_shallow_ml:{n:'Mueble bajo de 37 cm de fondo a medida',s:'Carpintero local',u:'m lineal',lo:600000,hi:1000000,st:'e'},
 cab_tall:{n:'Alacena alta a medida 60 × 37 × 210',s:'Carpintero local',u:'unidad',lo:900000,hi:1600000,st:'e'},
 corner:{n:'Herraje de media luna para el rincón ciego (bandejas que giran y salen)',s:'Carpintero',u:'juego',lo:400000,hi:1200000,st:'e'},
 cubos:{n:'Extraíble con 2 canecas de 20–30 l para el mueble del lavaplatos (60 cm)',s:'Homecenter / Mercado Libre',u:'juego',lo:150000,hi:350000,st:'e'},
 org_limp:{n:'Mueble de limpieza: organizador de puerta + soporte de pared para escoba y trapero',s:'Homecenter / IKEA',u:'juego',lo:40000,hi:120000,st:'e'},
 mover_mod:{n:'Trasladar el mueble de limpieza del patio a la línea izquierda',s:'Carpintero local',u:'trabajo',lo:100000,hi:250000,st:'e'},
 wt_stone:{n:'Mesón de cuarzo o granito, cortado y colocado',s:'Marmolería local',u:'m lineal',lo:450000,hi:900000,st:'e',url:HC('319462')},
 wt_lam:{n:'Mesón del mueble del patio en melamina RH o postformado, del mismo carpintero',s:'Carpintero local',u:'unidad',lo:80000,hi:200000,st:'e'},
 anular:{n:'Anular las tomas de agua, desagüe y luz de la lavadora en el patio + tapa hermética desmontable en el sifón del piso',s:'Plomero + electricista',u:'trabajo',lo:140000,hi:360000,st:'e'},
 sink:{n:'Lavaplatos nuevo Socoda 53 × 43 (solo si el de acero no sale entero)',s:'Homecenter',u:'unidad',lo:132900,hi:132900,st:'p',url:HC('258493')},
 tap:{n:'Grifería nueva Corona Cusco monocontrol (solo si la actual no sirve)',s:'Homecenter',u:'unidad',lo:133900,hi:133900,st:'p',url:HC('645535')},
 hob:{n:'Estufa empotrable gas natural Mabe PM6044ENA0, 60 cm',s:'Homecenter',u:'unidad',lo:329900,hi:329900,st:'v',url:'https://www.homecenter.com.co/homecenter-co/product/679461/estufa-empotrable-4-puestos-60x43-cm-gas-natural-inoxidable-pm6044ena0/679461/'},
 tapa_rem:{n:'Tapa de remate de 14 cm atornillada al final del mesón (se quita en la fase 2)',s:'Carpintero local',u:'unidad',lo:40000,hi:80000,st:'e'},
 horno:{n:'Horno empotrable a gas natural Haceb H60EEVAL005, 60 cm, 67 l, con grill (precio de oferta hasta el 1/1/2027; normal 979.900)',s:'Homecenter',u:'unidad',lo:819900,hi:979900,st:'p',url:HC('706690')},
 inst_horno:{n:'Conexión de gas del horno, prueba de hermeticidad y enchufe de 120 V en el mueble',s:'Gasista certificado + electricista',u:'trabajo',lo:150000,hi:400000,st:'e'},
 hood:{n:'Campana Mabe CM6040XV0, 60 cm, en modo recirculación con filtro de carbón (comprobar que lo trae)',s:'Homecenter',u:'unidad',lo:259900,hi:259900,st:'v',url:'https://www.homecenter.com.co/homecenter-co/product/321857/campana-extractora-de-pared-60cm-mabe-cm6040xv0-motor-turbo-inoxidable/321857/'},
 tile_wall:{n:'Cerámica de pared (de plana 30 × 60 a tipo metro)',s:'Homecenter / Corona',u:'m²',lo:36900,hi:105000,st:'p',url:HC('601421')},
 franja:{n:'Piso donde estaba el muro macizo (13 × 60 cm, queda bajo el mueble de limpieza): baldosa parecida',s:'Enchapador',u:'trabajo',lo:60000,hi:150000,st:'e'},
 adh:{n:'Pegante y boquilla',s:'Homecenter',u:'m²',lo:12000,hi:25000,st:'e',url:HC('351627')},
 paint_g:{n:'Pintuco Viniltex Baños y Cocinas, galón',s:'Homecenter',u:'galón',lo:105900,hi:124900,st:'p',url:HC('48898')},
 estuco:{n:'Estuco plástico Karson 14 kg',s:'Homecenter',u:'unidad',lo:39900,hi:39900,st:'p',url:HC('439791')},
 seal:{n:'Hidrófugo Pintuco Siliconite para el ladrillo, galón',s:'Homecenter',u:'galón',lo:128900,hi:128900,st:'p',url:HC('334228')},
 led_bar:{n:'Perfil de aluminio con cinta LED cálida (3000 K) bajo las alacenas de 60 y 74 cm, con fuente e interruptor, colocado por el carpintero',s:'Carpintero / electricista',u:'juego',lo:150000,hi:350000,st:'e'},
 panel_led:{n:'Plafón LED redondo de sobreponer Sylvania 24 W, 3000 K, 1680 lm, 23 cm',s:'Homecenter',u:'unidad',lo:24900,hi:24900,st:'p',url:'https://www.homecenter.com.co/homecenter-co/product/758900/led-panel-rd-24w-ww-mv-sobreponer-100-240v-1680-lm-3000k/758900/'},
 shelf_wood:{n:'Repisa flotante 60 × 25 madera natural',s:'Homecenter',u:'unidad',lo:79900,hi:79900,st:'v',url:'https://www.homecenter.com.co/homecenter-co/product/319658/repisa-flotante-60x25x38cm-madera-natural/491006/'},
 rail:{n:'Barra HULTARP 60 cm + 5 ganchos',s:'IKEA',u:'unidad',lo:37980,hi:37980,st:'p',url:IK('hultarp-barra-para-cocina-negro-00448769')},
 hamper:{n:'Cesto de ropa FYLLEN 79 l',s:'IKEA',u:'unidad',lo:49990,hi:49990,st:'p',url:IK('fyllen-cesta-para-ropa-blanco-60522049')},
 jars:{n:'Recipientes de vidrio IKEA 365+ (3) + especieros RAJTAN (4)',s:'IKEA',u:'juego',lo:77980,hi:77980,st:'p',url:IK('ikea-365-contenedor-de-alimentos-con-tapa-rectangular-vidrio-90623829')},
 plants:{n:'Plantas y materas',s:'Vivero',u:'juego',lo:80000,hi:200000,st:'e'}
};

/* ---------- materiales elegidos (con alternativa) ---------- */
const MATERIALS = [
 {cat:'Muebles',pick:'Carpintero a medida en melamina RH',why:'Se ajusta a las medidas raras de la cocina y al cuadro eléctrico, y es lo más razonable en Colombia. Bajos en roble claro con cajones, alacenas en blanco hueso.',alt:'Módulos Homecenter (Madesa, Rta): más baratos, pero no suman 224 cm y quedan huecos. IKEA METOD: el mejor herraje, pero casi el doble de precio en Colombia.',url:'https://cuantomecuesta.com/co/cocina-integral/'},
 {cat:'Mesón',pick:'Cuarzo crema, 2 cm, canto recto',why:'Claro y uniforme, no absorbe manchas y hace la cocina más grande. En la fase 2 se añade una pieza desde el final del mesón hasta el ladrillo: hay que pedir a la marmolería el mismo material y guardar el contacto.',alt:'<b>A valorar:</b> granito liso de un solo tono (negro absoluto o blanco), más barato y resistente al calor. Pedir a la marmolería el precio de los dos. Laminado EKBACKEN de IKEA si hay que ahorrar.',url:HC('515666')},
 {cat:'Salpicadero',pick:'Cerámica tipo metro blanca, en vertical, con boquilla beige',why:'Clásica y luminosa; en vertical parece que el techo es más alto.',alt:'Cerámica plana blanca 30 × 60 (la más barata).',url:HC('601421')},
 {cat:'Estufa y campana',pick:'Estufa empotrable Mabe de 60 cm + campana Mabe de 60 cm',why:'Barata y robusta; la estufa empotrada elimina el escalón. La campana es imprescindible: la cocina no tiene ventana cerca del fuego.',alt:'Haceb de vidrio negro (839.900) para que haga juego con la nevera.',url:'https://www.homecenter.com.co/homecenter-co/product/679461/estufa-empotrable-4-puestos-60x43-cm-gas-natural-inoxidable-pm6044ena0/679461/'},
 {cat:'Horno (opcional)',pick:'Haceb H60EEVAL005 a gas natural, 60 cm, 67 l, con grill',why:'Si se quiere horno, mejor en la fase 1: el carpintero hace el hueco y el gasista conecta estufa y horno a la vez. Se pierden los 2 cajones de ollas bajo la estufa. Ver en el 3D con el botón «Horno bajo la estufa».',alt:'Eléctrico Challenger HE 2502 (829.900, 52 l): necesita un circuito propio de 15–20 A.',url:HC('706690')},
 {cat:'Piso',pick:'Se queda el de ahora, en las dos fases: solo limpieza a fondo',why:'Está entero y es el mismo en la cocina y en el patio: al tirar la pared sigue continuo. Solo hay que poner una baldosa parecida en el trozo de 13 × 60 cm donde estaba el muro macizo, que queda bajo un mueble.',alt:'Si algún día se cambia: porcelanato 60 × 60 claro, puesto encima del actual.'},
 {cat:'Techo',pick:'Se queda como está',why:'El graniplast está bien: no se toca.',alt:'—'},
 {cat:'Luz',pick:'Un plafón LED redondo de sobreponer, cálido, en el punto de luz actual + perfil LED bajo las alacenas',why:'El techo no tiene hueco para empotrar. Bajo las alacenas, la luz cae donde cortas y no haces sombra con el cuerpo. En la fase 2 no se añade luz.',alt:'Lámparas LED recargables de 60 cm (Homecenter, unos 60.000 c/u): más baratas, pero hay que cargarlas y la de 74 cm queda corta.',url:'https://www.homecenter.com.co/homecenter-co/product/758900/led-panel-rd-24w-ww-mv-sobreponer-100-240v-1680-lm-3000k/758900/'},
 {cat:'Ladrillo del patio',pick:'Limpiar el salitre y sellar con hidrófugo mate',why:'Es lo más bonito de la casa. En la fase 2 queda detrás del mueble de limpieza y hace de salpicadero (no hay agua ahí).',alt:'Pañetar y pintar de blanco (pierde carácter).',url:HC('334228')},
 {cat:'Arcos',pick:'Fase 1: se mantienen los dos. Fase 2: desaparece el del patio',why:'El arco del comedor se queda siempre y enmarca la entrada.',alt:'—'},
 {cat:'Calentador',pick:'Fase 1: se queda. Fase 2: a la pared izquierda del patio',why:'Está colgado en la pared del arco, que es la que se derriba.',alt:'Calentador de tiro forzado o trasladarlo a la terraza (1,0–2,5 M COP, estimado).'}
];

/* ---------- estilos 3D ---------- */
const STYLES = {
 calid:{name:'Cálido natural',front:'#c9a57b',upper:'#efe9df',tall:'#efe9df',top:'#ebe6dc',splash:'#f3efe7',wall:'#f5f2ec',floor:'#d8cfc1',handle:'#2a2622',wood:'#b98a5a'}
};

function costOf(layout){
  let lo=0,hi=0,clo=0,chi=0,olo=0,ohi=0;const rows=[];
  for(const [id,q,cond] of layout.cost){const it=ITEMS[id];if(!it)continue;
    const a=it.lo*q,b=it.hi*q;rows.push({id,q,cond,it,lo:a,hi:b});
    if(cond==='opt'){olo+=a;ohi+=b}else if(cond){clo+=a;chi+=b}else{lo+=a;hi+=b}}
  return {rows,lo,hi,clo,chi,olo,ohi,contLo:lo*0.1,contHi:hi*0.15,totLo:lo*1.1,totHi:hi*1.15};
}

/* ---------- plano SVG ---------- */
const COL = {base:'#d9c3a3',tall:'#bfa27c',obra:'#cfcac2',fridge:'#3a3b3d',washer:'#ffffff',micro:'#f2f2f2',stove:'#9aa0a6',
  woodshelf:'#b98a5a',cart:'#555',bin:'#444',basket:'#c0504d',rack:'#e1cfae',bar:'#b98a5a',table:'#b98a5a',bench:'#cfb08a',stool:'#7b5a3a',plant:'#7c9a5c'};
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function plan(layout){
  const H=340, Y=v=>H-v; const P=[];
  const div=layout.divider;
  P.push(`<rect x="0" y="${Y(224)}" width="200" height="224" fill="var(--pfloor,#f1ece4)"/>`);
  P.push(`<rect x="0" y="${Y(327)}" width="139" height="${327-224}" fill="var(--pfloor2,#ece3d6)"/>`);
  const wall=(x,y,w,d,c='var(--pwall,#3b342d)')=>P.push(`<rect x="${x}" y="${Y(y+d)}" width="${w}" height="${d}" fill="${c}"/>`);
  wall(-13,-13,138,13); wall(200,-13,13,13); wall(-13,0,13,340); wall(200,0,13,237);
  wall(139,237,13,103); wall(-13,327,165,13); wall(138,224,75,13);
  if(div==='wall'){wall(0,224,60,13);P.push(`<text x="99" y="${Y(230.5)+2}" font-size="5.5" text-anchor="middle" fill="var(--pmuted,#7a7066)">arco · 78</text>`)}
  else{P.push(`<rect x="0" y="${Y(237)}" width="138" height="13" fill="none" stroke="var(--pwall,#3b342d)" stroke-dasharray="3 2" stroke-width="0.8"/>`);
    P.push(`<text x="69" y="${Y(230.5)+2}" font-size="5.5" text-anchor="middle" fill="var(--pmuted,#7a7066)">pared derribada</text>`)}
  P.push(`<rect x="-13" y="${Y(340)}" width="165" height="13" fill="url(#brick)"/>`);
  P.push(`<rect x="139" y="${Y(340)}" width="13" height="103" fill="url(#brick)"/>`);
  P.push(`<rect x="-13" y="${Y(340)}" width="13" height="103" fill="url(#brick)"/>`);
  P.push(`<line x1="148" y1="${Y(230.5)}" x2="196" y2="${Y(230.5)}" stroke="#7fb0d9" stroke-width="3"/>`);
  const uppers=[];
  for(const e of layout.els){
    if(['wallc','hood','shelf','led','heater','panel','line','rail'].includes(e.t)){uppers.push(e);continue}
    const x=e.x,y=Y(e.y+e.d);
    if(e.t==='drain'){P.push(`<circle cx="${x+4}" cy="${y+4}" r="3.2" fill="none" stroke="#999" stroke-width="0.8"/>`);continue}
    if(e.t==='hob'){P.push(`<rect x="${x}" y="${y}" width="${e.w}" height="${e.d}" rx="2" fill="#2b2b2b"/>`);
      for(const [cx,cy] of [[.3,.28],[.7,.28],[.3,.72],[.7,.72]])P.push(`<circle cx="${x+e.w*cx}" cy="${y+e.d*cy}" r="6" fill="none" stroke="#bbb" stroke-width="1"/>`);continue}
    if(e.t==='sink'){P.push(`<rect x="${x}" y="${y}" width="${e.w}" height="${e.d}" rx="5" fill="#cfd5da" stroke="#8a949c" stroke-width="0.8"/><circle cx="${x+e.w/2}" cy="${y+e.d/2}" r="2.5" fill="#8a949c"/>`);continue}
    if(e.t==='plant'){P.push(`<circle cx="${x+e.w/2}" cy="${y+e.d/2}" r="${e.w/2}" fill="${COL.plant}" opacity=".85"/>`);continue}
    const c=e.t==='base'?'var(--pbase,'+COL.base+')':e.t==='tall'?'var(--ptall,'+COL.tall+')':(COL[e.t]||'#ccc');
    P.push(`<rect x="${x}" y="${y}" width="${e.w}" height="${e.d}" fill="${c}" stroke="var(--pline,#6b5d4f)" stroke-width="0.6"/>`);
    if(e.t==='tall'){P.push(`<line x1="${x}" y1="${y}" x2="${x+e.w}" y2="${y+e.d}" stroke="var(--pline,#6b5d4f)" stroke-width="0.4"/><line x1="${x+e.w}" y1="${y}" x2="${x}" y2="${y+e.d}" stroke="var(--pline,#6b5d4f)" stroke-width="0.4"/>`)}
    if(e.l){const vert=e.d>e.w*1.25&&e.w<65;const cx=x+e.w/2,cy=y+e.d/2;const fc=(e.t==='fridge'||e.t==='cart'||e.t==='bin')?'#fff':'var(--ptext,#2a241f)';
      const fs=e.l.length>14?4.6:6.2;
      P.push(`<text x="${cx}" y="${cy}" font-size="${fs}" text-anchor="middle" dominant-baseline="middle" fill="${fc}" ${vert?`transform="rotate(-90 ${cx} ${cy})"`:''}>${esc(e.l)}</text>`)}
  }
  for(const e of uppers){const x=e.x,y=Y(e.y+e.d);
    if(e.t==='panel'){P.push(`<rect x="${x-3}" y="${y}" width="6" height="${e.d}" fill="#e0b84a"/><text x="${x-6}" y="${y+e.d/2}" font-size="5" text-anchor="middle" fill="#a07c12" transform="rotate(-90 ${x-6} ${y+e.d/2})">cuadro</text>`);continue}
    if(e.t==='heater'){const cx=x+e.w/2,cy=y+e.d/2,rot=e.d>e.w?`transform="rotate(-90 ${cx} ${cy})"`:'';P.push(`<rect x="${x}" y="${y}" width="${e.w}" height="${e.d}" fill="#fbe9e7" fill-opacity=".6" stroke="#c0504d" stroke-width="1" stroke-dasharray="2 1.5"/><text x="${cx}" y="${cy}" font-size="5" fill="#c0504d" text-anchor="middle" dominant-baseline="middle" ${rot}>${e.moved?'calent. nuevo':'calentador'}</text>`);continue}
    if(e.t==='led'||e.t==='rail'||e.t==='line'||e.t==='tools')continue;
    const dash=e.t==='hood'?'1.5 1.5':'4 2';
    P.push(`<rect x="${x}" y="${y}" width="${e.w}" height="${e.d}" fill="none" stroke="var(--pupper,#b4562f)" stroke-width="0.9" stroke-dasharray="${dash}"/>`);
    if(e.t==='hood')P.push(`<path d="M${x} ${y} L${x+e.w} ${y+e.d} M${x+e.w} ${y} L${x} ${y+e.d}" stroke="var(--pupper,#b4562f)" stroke-width="0.5"/>`);
  }
  const T=(x,y,s,a='middle',r)=>P.push(`<text x="${x}" y="${y}" font-size="7" text-anchor="${a}" fill="var(--pmuted,#7a7066)" ${r?`transform="rotate(-90 ${x} ${y})"`:''}>${s}</text>`);
  T(162,H+24,'arco · 75'); T(56,H+24,'125'); T(-20,Y(112),'224',"middle",1); T(-20,Y(282),'90',"middle",1); T(69,Y(340)-4,'139 · ladrillo a la vista');
  return `<svg viewBox="-28 -22 250 ${H+52}" role="img" aria-label="Plano ${esc(layout.name)}" class="plan"><defs><pattern id="brick" width="8" height="4" patternUnits="userSpaceOnUse"><rect width="8" height="4" fill="#b4562f"/><path d="M0 0H8M0 2H8M2 0V2M6 2V4" stroke="#e7cdb8" stroke-width="0.4"/></pattern></defs>${P.join('')}</svg>`;
}

window.CUINA={LAYOUTS,ITEMS,MATERIALS,STYLES,costOf,plan};
})();
