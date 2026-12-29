{
const LOGO_B="data:image/png;base64,__LOGO_BLANCO__";
const LOGO_N="data:image/png;base64,__LOGO_NEGRO__";

/* ---------- catálogos ---------- */
const MESES={Q1:["Enero","Febrero","Marzo"],Q2:["Abril","Mayo","Junio"],Q3:["Julio","Agosto","Septiembre"],Q4:["Octubre","Noviembre","Diciembre"]};
const FMTS=["Reel","Carrusel","Carrusel dinámico","Estático","IA generativa","Coautoría","Historia"];
const FEED=["Reel","Carrusel","Carrusel dinámico","Estático","IA generativa"];
const FMT_LBL={Reel:"Reel",Carrusel:"Carrusel","Carrusel dinámico":"Carrusel dinámico","Estático":"Estático","IA generativa":"IA generativa (imagen o video)","Coautoría":"Coautoría (adicional)",Historia:"Historias (secuencias)"};
const TIPOS={
 ecommerce:{l:"E-commerce",d:"Vende online (Tiendanube, Shopify, ML)",evento:"Agregado al carrito → Compra",unidad:"costo por carrito",res:"carritos",conv:"Tasa carrito → compra %",u:{ARS:{corte:9000,graduar:5000,aprendMonto:45000,aprendEventos:10,dias:5},USD:{}},
   kpis:["Ventas atribuidas","ROAS","Costo por carrito","Costo por compra","Ticket promedio","Alcance y seguidores"]},
 servicios:{l:"Servicios / B2B",d:"Leads, WhatsApp, mayoristas, distribuidores",evento:"Conversaciones de WhatsApp / Leads",unidad:"costo por conversación",res:"conversaciones",conv:"Tasa conversación → venta %",u:{USD:{corte:2.5,graduar:1.5,aprendMonto:30,aprendEventos:50,dias:5},ARS:{}},
   kpis:["Conversaciones / leads","Costo por conversación","Tasa de cierre","Ventas cerradas","Alcance"]},
 local:{l:"Local físico",d:"Tráfico al local, reservas, zona",evento:"Mensajes / Visitas al perfil / Cómo llegar",unidad:"costo por mensaje",res:"mensajes",conv:"Tasa mensaje → visita %",u:{ARS:{},USD:{}},
   kpis:["Mensajes y reservas","Alcance en la zona","Costo por mensaje","Visitas / ventas en local (dato del cliente)","Seguidores locales"]},
 personal:{l:"Marca personal",d:"Autoridad, comunidad, venta de servicio",evento:"Alcance / Seguidores (leads si vende servicio)",unidad:"costo por seguidor",res:"seguidores",conv:"Tasa seguidor → lead %",u:{ARS:{},USD:{}},
   kpis:["Alcance","Seguidores nuevos","Interacción por pieza","Leads (si vende servicio)","Guardados y compartidos"]}
};
const SEM={
 ecommerce:[["Costo por carrito","menos","$",9000,5000,"Protocolo Atletic"],["CTR saliente","mas","%",1.5,2.5,"Protocolo Atletic"],["CPC (enlace)","menos","$",350,180,"Protocolo Atletic"],["CPM","menos","$",7500,3000,"Propuesta: rango de la cuenta Atletic"],["Visita → carrito","mas","%",1.5,3,"Protocolo Atletic"],["Carritos en 7 días","mas","",8,20,"Protocolo Atletic"],["Frecuencia","menos","",3,2,"Protocolo Atletic"],["Hook rate (3 s)","mas","%",20,30,"Propuesta"]],
 servicios:[["Costo por conversación","menos","$",2.5,1.5,"Protocolo NyM"],["CTR","mas","%",0.8,1.5,"Protocolo NyM"],["CPM","menos","$","","","A definir con la cuenta"],["Tasa clic → conversación","mas","%",20,40,"Protocolo NyM"],["Conversaciones en 7 días","mas","",15,50,"Protocolo NyM"],["Frecuencia","menos","",3,2,"Protocolo NyM"],["Hook rate (3 s)","mas","%",20,30,"Propuesta"]],
 local:[["Costo por mensaje","menos","$","","","A definir con la cuenta"],["CTR","mas","%",0.8,1.5,"Propuesta"],["CPM","menos","$","","","A definir con la cuenta"],["Frecuencia","menos","",3,2,"Protocolo"],["Hook rate (3 s)","mas","%",20,30,"Propuesta"]],
 personal:[["Costo por seguidor","menos","$","","","A definir con la cuenta"],["CTR","mas","%",0.8,1.5,"Propuesta"],["CPM","menos","$","","","A definir con la cuenta"],["Frecuencia","menos","",3,2,"Protocolo"],["Hook rate (3 s)","mas","%",20,30,"Propuesta"]]};
const SEM_MON={ecommerce:"ARS",servicios:"USD"};
function semPreset(tipo,mon){return SEM[tipo].map(([kpi,dir,u,rojo,verde,nota])=>{const keep=u!=="$"||SEM_MON[tipo]===mon;return{kpi,dir,u,rojo:keep?rojo:"",verde:keep?verde:"",hoy:"",nota:keep?nota:"A definir con la cuenta"}})}
function semSt(r,val){if(val===""||val==null||r.rojo===""||r.verde==="")return "";const v=nf(val),ro=nf(r.rojo),ve=nf(r.verde);return r.dir==="menos"?(v>ro?"r":v<ve?"v":"a"):(v<ro?"r":v>ve?"v":"a")}
function fmtU(u,v){if(v===""||v==null)return "–";return u==="$"?money(nf(v)):u==="%"?fmt(nf(v),2)+"%":fmt(nf(v),2)}
function semObs(r){if(r.rojo===""||r.verde==="")return "–";const a=[r.verde,r.rojo].map(nf).sort((x,y)=>x-y);return fmtU(r.u,a[0])+" a "+fmtU(r.u,a[1])}
const FUN=["Atracción","Consideración","Conversión","Comunidad"];
const OFERTA={ecommerce:{t:"Productos y ofertas",item:"Producto",precio:"Precio",oferta:"Oferta / condición",xl:"Excel de productos del cliente",star:"Foco en el producto estrella."},
 servicios:{t:"Verticales y servicios",item:"Vertical / servicio",precio:"Fee o precio de referencia (opcional)",oferta:null,xl:"Excel de servicios del cliente",star:"Foco en la vertical que más rinde."},
 local:{t:"Productos, locales y ofertas",item:"Producto o local",precio:"Precio",oferta:"Oferta / condición",xl:"Excel de productos o carta",star:"Foco en lo que más se vende en el local."},
 personal:{t:"Servicios y ofertas",item:"Servicio, curso o producto",precio:"Precio",oferta:"Lanzamiento u oferta",xl:"Excel de servicios",star:"Foco en la oferta principal."}};
const FERIADOS_FIJOS=[["01-01","Año Nuevo"],["03-24","Día de la Memoria"],["04-02","Malvinas"],["05-01","Día del Trabajador"],["05-25","Revolución de Mayo"],["06-20","Día de la Bandera"],["07-09","Día de la Independencia"],["12-08","Inmaculada Concepción"],["12-25","Navidad"]];
function pascua(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1;return new Date(y,mo-1,da,12)}
function feriados(y){const p=pascua(y),f=(d,k)=>{const x=new Date(d);x.setDate(x.getDate()+k);return ymd(x)};return [...FERIADOS_FIJOS.map(([md,n])=>[`${y}-${md}`,n]),[f(p,-48),"Carnaval"],[f(p,-47),"Carnaval"],[f(p,-2),"Viernes Santo"]]}
const SOC=[["total","Seguidores totales","",1],["seguidores","Seguidores nuevos por mes",""],["alcance","Alcance",""],["repro","Reproducciones",""],["inter","Tasa de interacción","%"],["guardados","Guardados y compartidos",""],["perfil","Visitas al perfil",""],["clics","Clics al link",""],["mensajes","Mensajes y consultas",""]];
const H_TIPOS=["Convencional","Ráfaga"];
const CAMP=["TST · Testing","ESC · Escalado","PRM · Promo"];
const UBIC=["Feed 4:5","Historias y reels 9:16","Cuadrado 1:1","Horizontal 16:9"];
const CTAS=["","Comprar","Más información","Enviar mensaje","Ver más","Reservar","Registrarte"];
let socTab="";const socRed=()=>(S.cont.redes||[]).includes(socTab)?socTab:(S.cont.redes||[])[0]||"Instagram";const socOf=()=>(S.obj.socialP||{})[socRed()]||{};
const contrib=()=>nf(S.pauta.margen);
const PIL_LIB={
 "Institucional / marca":{funnel:["Atracción"],pregunta:"¿Quiénes son y qué hay detrás de la marca?",metrica:"Alcance, compartidos y seguidores nuevos",angulos:["Historia y origen","Equipo y detrás de escena","Eventos de marca","Alianzas y causas"]},
 "Producto / servicio":{funnel:["Atracción","Consideración"],pregunta:"¿Qué tiene, cómo se usa y qué lo hace distinto?",metrica:"Reproducciones, retención y guardados",angulos:["Lanzamientos","Características y detalle","Demostración de uso","Para quién es y dónde se usa","Universo y estilo de vida"]},
 "Educativo":{funnel:["Consideración"],pregunta:"¿Cómo lo aprovecho y cuál es para mí?",metrica:"Guardados y compartidos",angulos:["Tips de uso y cuidado","Preguntas de la comunidad","Mitos y verdades","Elegir el correcto"]},
 "Prueba social":{funnel:["Consideración","Conversión"],pregunta:"¿Alguien como yo lo usa? ¿Vale la pena?",metrica:"Interacción, comentarios y alcance de coautorías",angulos:["Clientes reales y testimonios","Creadores y embajadores","Medios y expertos","Comunidad y UGC"]},
 "Conversión / venta":{funnel:["Conversión"],pregunta:"¿Dónde lo consigo y por qué ahora?",metrica:"Clics, mensajes y ventas",angulos:["Ofertas y promos","Packs y combos","Disponibilidad y puntos de venta","Objeciones","Posventa y garantía"]},
 "Comunidad / entretenimiento":{funnel:["Comunidad"],pregunta:"¿Por qué quiero seguirlos?",metrica:"Comentarios, respuestas y seguidores",angulos:["Tendencias","Humor del rubro","Consignas y participación","Reposteo de la comunidad"]}};
Object.assign(PIL_LIB,{
 "Casos y resultados":{funnel:["Consideración","Conversión"],pregunta:"¿Funciona? ¿Qué lograron con clientes como yo?",metrica:"Guardados, mensajes y consultas",angulos:["Caso de cliente: antes y después","Números y resultados","Cómo trabajamos un proyecto","Testimonio del cliente"]},
 "El local y la experiencia":{funnel:["Atracción","Consideración"],pregunta:"¿Cómo es ir? ¿Qué me espera ahí?",metrica:"Alcance en la zona, guardados y cómo llegar",angulos:["Recorrido por el local","Lo que pasa hoy","El equipo que atiende","La zona y cómo llegar"]},
 "Autoridad / opinión":{funnel:["Atracción"],pregunta:"¿Por qué escucharlo a él o a ella?",metrica:"Alcance, compartidos y seguidores nuevos",angulos:["Opinión sobre el rubro","Errores comunes","Tendencias y lo que viene","Respuesta a una pregunta frecuente"]},
 "Vida y proceso":{funnel:["Comunidad","Atracción"],pregunta:"¿Quién es detrás de lo que hace?",metrica:"Comentarios, respuestas a historias y seguidores",angulos:["Un día de trabajo","Aprendizajes y tropiezos","Detrás de un proyecto","Rutinas y herramientas"]}});
/* Ángulos por tipo de marca: reemplazan a los genéricos del pilar */
const ANG_TIPO={
 servicios:{"Producto / servicio":["Cómo trabajamos","Qué incluye el servicio","Para quién es","Preguntas antes de contratar"],"Educativo":["Error que vemos en clientes","Guía paso a paso","Mitos del rubro","Cambios que hay que conocer"],"Conversión / venta":["Agendá una consulta","Diagnóstico sin cargo","Planes y alcances","Cupos del mes"],"Institucional / marca":["El equipo y cómo piensa","Trayectoria","Forma de trabajo","Reconocimientos y alianzas"],"Comunidad / entretenimiento":["Detrás de escena","Humor del rubro","Fechas del rubro","Preguntas de la comunidad"],"Prueba social":["Testimonio de cliente","Reseñas","Clientes que nos eligen","Resultados en números"]},
 personal:{"Educativo":["Lo que aprendí haciendo","Guía paso a paso","Mitos del tema","Herramientas que uso"],"Conversión / venta":["Mi servicio o producto","Lista de espera o cupos","Testimonios de clientes","Invitación a un evento"],"Comunidad / entretenimiento":["Preguntas y respuestas","Tendencias con mi mirada","Consignas","Respuestas a comentarios"],"Producto / servicio":["Cómo trabajo con clientes","Qué ofrezco y para quién","Detrás de un proyecto","Preguntas frecuentes"],"Institucional / marca":["Mi historia","En qué creo","Hitos","Con quién trabajo"],"Prueba social":["Testimonios","Casos de clientes","Menciones en medios","Antes y después"]},
 local:{"Producto / servicio":["Lo más pedido","Lo nuevo","Cómo se prepara o se elige","Combos y sugerencias"],"Conversión / venta":["Promo del día","Agenda del finde","Reservas y cómo llegar","Medios de pago y beneficios"],"Educativo":["Cómo elegir","Secretos de la casa","Maridajes o combinaciones","Preguntas de clientes"],"Institucional / marca":["La historia del lugar","El equipo","El barrio","Nuestros proveedores"],"Prueba social":["Clientes en el local","Reseñas","Creadores de la zona","Momentos especiales"],"Comunidad / entretenimiento":["Lo que pasa hoy","Tendencias","Sorteos y consignas","Fechas del barrio"]}};
const angLib=p=>{const L=(ANG_TIPO[S.tipo]&&ANG_TIPO[S.tipo][p])||PIL_LIB[p]?.angulos||[];return L.filter(a=>a!=="Lanzamientos"||(S.lanz||[]).some(l=>l.nombre))};
/* Afinidad pilar × formato: cuánto pesa cada formato al repartir el volumen del plan base. 1 = neutro. */
const PIL_AF={
 "Institucional / marca":{Reel:1.2,Carrusel:.8,"Carrusel dinámico":.7,"Estático":.6,"IA generativa":1,"Coautoría":.6,Historia:1},
 "Producto / servicio":{Reel:1.2,Carrusel:1.2,"Carrusel dinámico":1.4,"Estático":1,"IA generativa":1.4,"Coautoría":.6,Historia:1},
 "Educativo":{Reel:1,Carrusel:1.7,"Carrusel dinámico":1,"Estático":.4,"IA generativa":0.8,"Coautoría":.5,Historia:.8},
 "Prueba social":{Reel:1.2,Carrusel:.6,"Carrusel dinámico":.6,"Estático":.5,"IA generativa":0.2,"Coautoría":2.2,Historia:1.2},
 "Conversión / venta":{Reel:.8,Carrusel:.7,"Carrusel dinámico":1.3,"Estático":1.8,"IA generativa":1.2,"Coautoría":.4,Historia:1.6},
 "Comunidad / entretenimiento":{Reel:1.4,Carrusel:.5,"Carrusel dinámico":.5,"Estático":.8,"IA generativa":0.9,"Coautoría":1.2,Historia:1.4},
 "Casos y resultados":{Reel:1,Carrusel:1.6,"Carrusel dinámico":.8,"Estático":.6,"IA generativa":0.3,"Coautoría":1.2,Historia:.8},
 "El local y la experiencia":{Reel:1.5,Carrusel:.8,"Carrusel dinámico":.8,"Estático":.6,"IA generativa":0.5,"Coautoría":1,Historia:1.4},
 "Autoridad / opinión":{Reel:1.5,Carrusel:1.3,"Carrusel dinámico":.5,"Estático":.5,"IA generativa":0.3,"Coautoría":.8,Historia:.8},
 "Vida y proceso":{Reel:1.2,Carrusel:.8,"Carrusel dinámico":.5,"Estático":.5,"IA generativa":0.2,"Coautoría":.6,Historia:1.6}};
const NIVELES={base:{l:"Base",x:.6,d:"Mantener presencia"},estandar:{l:"Estándar",x:1,d:"Crecer con constancia"},intensivo:{l:"Intensivo",x:1.5,d:"Lanzamiento o temporada alta"}};
/* Plan base Emisarios por tipo de marca. Volumen = piezas por mes en nivel Estándar. */
const PLANES={
 ecommerce:{foco:"Que el producto se vea, se entienda y se compre. El feed es vidriera y el calendario sigue el ciclo de compra: descubrimiento a principio de semana, decisión jueves y viernes, y más venta en la semana de cobro.",
  vol:{Reel:6,Carrusel:3,"Carrusel dinámico":2,"Estático":1,"IA generativa":2,"Coautoría":2,Historia:40},raf:6,
  pil:{"Producto / servicio":30,"Prueba social":20,"Conversión / venta":15,"Institucional / marca":15,"Educativo":10,"Comunidad / entretenimiento":10},
  fun:{"Atracción":30,"Consideración":35,"Conversión":25,"Comunidad":10},dias:[1,2,3,4,5,0],horario:"Feed entre las 19 y las 21 h; historias desde la mañana, con la ráfaga de venta al mediodía",
  semana:{1:"Atracción",2:"Consideración",3:"Atracción",4:"Conversión",5:"Conversión",6:"Comunidad",0:"Consideración"},cobro:true,
  series:[{nombre:"Producto destacado",formato:"Carrusel dinámico",pilar:"Producto / servicio",angulo:"",frec:"Quincenal",dia:"Lunes"}],
  reglas:["La venta se concentra en la semana de cobro (días 1 a 10) y de jueves a viernes, antes del fin de semana.","Cada lanzamiento o fecha comercial lleva ráfaga de historias ese mismo día.","Nunca dos piezas de venta seguidas: entre una y otra va producto, prueba social o educativo.","La prueba social se apoya en coautorías y clientes reales; es el pilar que más rinde en pauta."]},
 servicios:{foco:"Que confíen antes de consultar. Menos volumen y más profundidad: educar, mostrar casos y procesos, y pedir la consulta en días hábiles cuando el decisor está trabajando.",
  vol:{Reel:4,Carrusel:4,"Carrusel dinámico":1,"Estático":1,"IA generativa":1,"Coautoría":1,Historia:20},raf:3,
  pil:{"Educativo":20,"Casos y resultados":20,"Producto / servicio":20,"Institucional / marca":20,"Conversión / venta":10,"Comunidad / entretenimiento":10},
  fun:{"Atracción":30,"Consideración":40,"Conversión":20,"Comunidad":10},dias:[1,2,3,4],horario:"Feed entre las 8 y las 10 h o entre las 12 y las 14 h; historias en horario laboral",
  semana:{1:"Consideración",2:"Atracción",3:"Consideración",4:"Conversión",5:"Comunidad",6:"Atracción",0:"Atracción"},cobro:false,
  series:[{nombre:"Caso del mes",formato:"Carrusel",pilar:"Casos y resultados",angulo:"Caso de cliente: antes y después",frec:"Mensual",dia:"Miércoles"}],
  reglas:["Se publica de lunes a jueves: el viernes y el fin de semana el decisor no está mirando.","Los carruseles educativos y los casos van a principio de semana, cuando hay tiempo para leer.","El pedido de consulta (conversión) va el jueves y siempre después de un caso o un educativo.","Cada caso de cliente se recorta en historias y en piezas de pauta."]},
 local:{foco:"Que den ganas de ir y sepan cómo llegar. El calendario empuja hacia el fin de semana: lo que hay se cuenta martes y miércoles, la invitación jueves y viernes, y el sábado se muestra el local lleno.",
  vol:{Reel:6,Carrusel:2,"Carrusel dinámico":1,"Estático":2,"IA generativa":1,"Coautoría":2,Historia:45},raf:4,
  pil:{"El local y la experiencia":30,"Conversión / venta":20,"Institucional / marca":15,"Comunidad / entretenimiento":15,"Producto / servicio":10,"Prueba social":10},
  fun:{"Atracción":35,"Consideración":25,"Conversión":25,"Comunidad":15},dias:[2,3,4,5,6],horario:"Feed entre las 12 y las 13 h o a las 18 h, antes de los picos del local; historias en vivo durante el día",
  semana:{1:"Comunidad",2:"Atracción",3:"Consideración",4:"Conversión",5:"Conversión",6:"Atracción",0:"Comunidad"},cobro:true,
  series:[{nombre:"Agenda del finde",formato:"Historia",pilar:"Conversión / venta",angulo:"Agenda del finde",frec:"Semanal",dia:"Jueves"}],
  reglas:["La invitación (promo, agenda, reserva) va jueves y viernes, antes del pico del fin de semana.","El local se muestra en vivo en historias todos los días que abre.","Siempre geolocalizado y con cómo llegar; la pauta se segmenta por radio.","Los creadores de la zona valen más que los de alcance nacional."]},
 personal:{foco:"Que lo sigan por lo que piensa y cómo lo cuenta. Constancia antes que volumen: la cara a cámara y la opinión abren, el proceso genera vínculo y la venta aparece poco y en el momento justo.",
  vol:{Reel:8,Carrusel:4,"Carrusel dinámico":0,"Estático":1,"IA generativa":0,"Coautoría":2,Historia:50},raf:4,
  pil:{"Autoridad / opinión":35,"Educativo":30,"Vida y proceso":20,"Conversión / venta":10,"Comunidad / entretenimiento":5},
  fun:{"Atracción":45,"Consideración":30,"Conversión":10,"Comunidad":15},dias:[1,2,3,4,5],horario:"Feed a la misma hora todos los días de publicación, cuando su audiencia está activa; historias diarias",
  semana:{1:"Atracción",2:"Consideración",3:"Conversión",4:"Atracción",5:"Comunidad",6:"Comunidad",0:"Consideración"},cobro:false,
  series:[{nombre:"Pregunta de la semana",formato:"Reel",pilar:"Autoridad / opinión",angulo:"Respuesta a una pregunta frecuente",frec:"Semanal",dia:"Lunes"}],
  reglas:["La persona aparece a cámara en el primer segundo de casi todas las piezas.","Las historias son diarias: son el canal de vínculo y de respuesta.","La venta es 1 de cada 10 piezas y siempre después de dar valor.","Una serie fija semanal crea el hábito de volver."]}};
const PLAN_BASICO=["Lo fijo va primero: lanzamientos, fechas comerciales, series y los días fijados a mano no se mueven.","Cada día de publicación tiene un rol en la semana tipo (atracción, consideración, conversión o comunidad) y cada pieza va al día cuyo rol coincide con la etapa de su pilar.","Nunca dos piezas seguidas del mismo pilar ni dos de venta seguidas; si se puede, tampoco dos del mismo formato.","Las semanas quedan parejas: ninguna carga más piezas de las que le tocan por sus días de publicación.","Las ráfagas de historias acompañan a las piezas de venta y a los lanzamientos; las historias convencionales se reparten en todo el mes."];
function lr(total,w){const s=w.reduce((a,b)=>a+b,0);if(!s||!total)return w.map(()=>0);const raw=w.map(v=>v*total/s),fl=raw.map(Math.floor);let r=total-fl.reduce((a,b)=>a+b,0);raw.map((v,i)=>[v-fl[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(r>0){fl[i]++;r--}});return fl}
function volPM(nivel){const v=planBaseVol(S.tipo,nivel),FF=[...FEED,"Coautoría"],t=FF.reduce((a,f)=>a+v[f],0),want=n(S.cont.feedPM);if(!want||!t||want===t)return v;const q=lr(want,FF.map(f=>v[f]));FF.forEach((f,i)=>v[f]=q[i]);v.Historia=Math.round(v.Historia*want/t);return v}
function planBaseVol(tipo,nivel){const P=PLANES[tipo],x=NIVELES[nivel].x;return Object.fromEntries(FMTS.map(f=>[f,Math.round((P.vol[f]||0)*x)]))}
function pesoDe(){const P=PLANES[S.tipo],L=S.cont.pil,avg=100/Math.max(1,L.length),pp=S.cont.pilPeso||{};const raw=L.map(p=>pp[p]!=null&&pp[p]!==""?n(pp[p]):(P.pil[p]??avg));const sw=raw.reduce((a,b)=>a+b,0)||1;return Object.fromEntries(L.map((p,i)=>[p,raw[i]*100/sw]))}
function repartirMes(j){const W=pesoDe(),L=S.cont.pil,af=(p,f)=>(PIL_AF[p]||{})[f]??1,FF0=[...FEED,"Coautoría"],vol=Object.fromEntries(FMTS.map(f=>[f,n((S.cont.tot[f]||[])[j])]));const al={};if(!L.length){S.cont.alloc[j]={};return}
 const ftot=FF0.reduce((x,f)=>x+vol[f],0),need=Object.fromEntries(L.map(p=>[p,W[p]/100*ftot]));
 FF0.slice().sort((a,b)=>vol[a]-vol[b]).flatMap(f=>Array(vol[f]).fill(f)).forEach(f=>{let best=null,bs=-1e9;L.forEach(p=>{const sc=need[p]>.25?need[p]*af(p,f):-5+af(p,f)+need[p];if(sc>bs){bs=sc;best=p}});al[best]=al[best]||{};al[best][f]=(al[best][f]||0)+1;need[best]--});
 {const q=lr(vol.Historia,L.map(p=>W[p]*af(p,"Historia")));L.forEach((p,i)=>{if(q[i]){al[p]=al[p]||{};al[p].Historia=q[i]}})}
 {const feedOf=p=>FF0.reduce((x,f)=>x+n(al[p]?.[f]),0),tot=L.reduce((x,p)=>x+feedOf(p),0);
  L.forEach(p=>{if(feedOf(p)>0||W[p]<10||!tot)return;const donor=L.filter(q=>q!==p&&feedOf(q)>1).sort((a,b)=>(feedOf(b)-W[b]*tot/100)-(feedOf(a)-W[a]*tot/100))[0];if(!donor)return;const f=FF0.slice().sort((a,b)=>af(p,b)-af(p,a)).find(f=>n(al[donor]?.[f])>0);if(!f)return;al[donor][f]--;al[p]=al[p]||{};al[p][f]=n(al[p][f])+1})}
 S.cont.alloc[j]=al}
function angRescale(p){const c=pilCfg(p),feed=[...FEED,"Coautoría"].reduce((a,f)=>a+n(S.cont.alloc[0]?.[p]?.[f]),0),A=Object.keys(c.ang);if(!A.length){const D=angLib(p).slice(0,feed>=6?3:2);D.forEach(a=>c.ang[a]=0);A.push(...D)}const q=lr(feed,A.map(a=>Math.max(1,n(c.ang[a]))));A.forEach((a,i)=>c.ang[a]=q[i])}
function repartir(){S.cont.alloc=S.cont.alloc||[{},{},{}];[0,1,2].forEach(repartirMes);S.cont.pil.forEach(angRescale)}
function aplicarPlan(nivel){const P=PLANES[S.tipo],x=NIVELES[nivel].x,vol=volPM(nivel);const keep=S.cont.planBase&&S.cont.planBase.tipo===S.tipo&&S.cont.pil.length;
 S.cont.tot=Object.fromEntries(FMTS.map(f=>[f,[vol[f],vol[f],vol[f]]]));S.cont.rafagas=[0,1,2].map(()=>Math.round(P.raf*x));
 if(!keep){S.cont.pil=Object.keys(P.pil);S.cont.pilPeso={...P.pil};S.cont.pilCfg=S.cont.pilCfg||{};S.cont.pil.forEach(p=>{delete S.cont.pilCfg[p];pilCfg(p).ang={}})}
 repartir();
 S.cont.funMeta={...P.fun};S.cont.dias=[...P.dias];S.cont.horario=P.horario;S.cont.semana={...P.semana};
 S.cont.series=(S.cont.series||[]).filter(s=>s.nombre&&!s.base&&!Object.values(PLANES).some(Q=>Q.series.some(q=>q.nombre===s.nombre)));
 S.cont.planBase={tipo:S.tipo,nivel,ts:Date.now(),feed:S.cont.feedPM||null};dirty()}
const contVacio=()=>!FMTS.some(f=>(S.cont.tot[f]||[]).some(v=>n(v)>0));
const PILARES=Object.keys(PIL_LIB);
const pilCfg=p=>{S.cont.pilCfg=S.cont.pilCfg||{};if(!S.cont.pilCfg[p]){const L=PIL_LIB[p]||{funnel:["Atracción"],pregunta:"",metrica:"",angulos:[]};S.cont.pilCfg[p]={funnel:[...L.funnel],pregunta:L.pregunta,metrica:L.metrica,ang:{}}}return S.cont.pilCfg[p]};
const prodInk=k=>["Cliente","Creador"].includes(k)?"#161616":"#fff";
const PRODS={"Social":{c:"#9966FF",d:"Formato corto: lo filma y edita social media con celular o equipo liviano.",r:"Una idea por pieza y sonido real. Si necesita más de un día de rodaje, va a Audiovisual."},
 "Diseño":{c:"#2A6FD6",d:"Piezas gráficas: estáticos, carruseles, placas, adaptaciones y piezas hechas con IA.",r:"Con IA, siempre a partir de fotos reales: producto, logo y proporciones fieles. Nunca para mostrar el producto en uso ni datos técnicos."},
 "Audiovisual":{c:"#331D75",d:"Jornada planificada con fotógrafo y filmmaker, guion y locaciones.",r:"Cada jornada resuelve varias piezas y deja material para historias y pauta."},
 "Cliente":{c:"#E8703A",d:"Fotos y videos que entrega la marca o casa matriz, adaptados.",r:"Siempre adaptado: recorte, subtítulos y textos locales."},
 "Creador":{c:"#D99400",d:"Contenido de clientes, comunidad y creadores, reposteado o coproducido.",r:"Siempre con permiso de uso y crédito al autor."}};
function prodCount(j){const o={};let aud=(S.cont.jornadas||[]).filter(r=>r.mes===meses()[j]&&(PROD_OLD[r.tipo]||r.tipo)==="Audiovisual").reduce((a,r)=>a+n(r.piezas),0);[...FEED,"Coautoría"].forEach(f=>{let q=n((S.cont.tot[f]||[])[j]);const d=prodDefOf(f);if((f==="Reel"||f==="Carrusel")&&aud>0){const t=Math.min(aud,q);aud-=t;q-=t;o.Audiovisual=(o.Audiovisual||0)+t}if(q)o[d]=(o[d]||0)+q});return o}
const prodDefOf=f=>(S.cont&&S.cont.prodDef&&S.cont.prodDef[f])||PROD_DEF[f];
const PROD_OLD={"Formato corto":"Social","Producción audiovisual":"Audiovisual","IA":"Diseño","Material del cliente":"Cliente","UGC":"Creador"};
const PROD_DEF={Reel:"Social",Carrusel:"Diseño","Carrusel dinámico":"Diseño","Estático":"Diseño","IA generativa":"Diseño","Coautoría":"Creador",Historia:"Social"};
const SEQ={
 N1:{l:"Modelo o producto nuevo",d:"unas 5 semanas, de 10 días antes a 4 semanas después · se presenta desde cero",p:[["Sombra",-10,"Reel","Producto / servicio","Lanzamientos","Reel de adelanto: el producto tapado o en sombra","IA"],["Sombra",-5,"Carrusel","Producto / servicio","Lanzamientos","Carrusel de intriga: un detalle por slide","Producción audiovisual"],["Sombra",-2,"Historia","Producto / servicio","Lanzamientos","Cuenta regresiva en historias","Formato corto"],["Revelación",0,"Reel","Producto / servicio","Lanzamientos","Reel de lanzamiento: la pieza madre","Producción audiovisual"],["Revelación",0,"Historia","Producto / servicio","Lanzamientos","Secuencia de presentación con link","Material del cliente"],["Revelación",3,"Reel","Producto / servicio","Características y detalle","Reel de características, una por plano","Producción audiovisual"],["Ruta",8,"Reel","Producto / servicio","Para quién es y dónde se usa","Reel en su terreno / aspiracional","Producción audiovisual"],["Ruta",12,"Carrusel dinámico","Producto / servicio","Características y detalle","Carrusel de detalle y colores","Producción audiovisual"],["Ruta",15,"Coautoría","Prueba social","Creadores y embajadores","Coautoría con un creador","UGC"],["Respaldo",21,"Historia","Conversión / venta","Posventa y garantía","Posventa y dónde comprarlo","Formato corto"],["Respaldo",28,"Reel","Prueba social","Clientes reales y testimonios","Primera entrega o primer cliente real","Formato corto"]]},
 N2:{l:"Nueva versión",d:"3 a 4 semanas · todo gira alrededor de la mejora",p:[["Revelación",0,"Reel","Producto / servicio","Lanzamientos","Reel de novedades: qué trae la nueva versión","Producción audiovisual"],["Revelación",0,"Historia","Producto / servicio","Lanzamientos","Secuencia de qué cambia","Material del cliente"],["Revelación",3,"Carrusel","Producto / servicio","Características y detalle","Antes y ahora, mejora por mejora","Material del cliente"],["Ruta",8,"Reel","Producto / servicio","Demostración de uso","La mejora en uso","Formato corto"],["Ruta",14,"Coautoría","Prueba social","Creadores y embajadores","Coautoría con un creador","UGC"],["Respaldo",21,"Historia","Conversión / venta","Disponibilidad y puntos de venta","Disponibilidad y link","Formato corto"]]},
 CAMP:{l:"Campaña",d:"unas 4 semanas · expectativa, salida, sostén y cierre",p:[["Expectativa",-7,"Reel","Producto / servicio","Lanzamientos","Reel de expectativa: qué se viene, sin mostrar todo","Formato corto"],["Expectativa",-2,"Historia","Producto / servicio","Lanzamientos","Cuenta regresiva en historias","Formato corto"],["Salida",0,"Reel","Producto / servicio","Lanzamientos","Pieza madre de la campaña","Producción audiovisual"],["Salida",0,"Carrusel","Producto / servicio","Características y detalle","Carrusel con la propuesta completa","Material del cliente"],["Salida",0,"Historia","Conversión / venta","Disponibilidad y puntos de venta","Secuencia de salida con link","Formato corto"],["Sostén",6,"Estático","Conversión / venta","Disponibilidad y puntos de venta","Pieza de condición o beneficio","Material del cliente"],["Sostén",12,"Reel","Prueba social","Creadores y embajadores","La campaña contada por un cliente o creador","UGC"],["Cierre",20,"Historia","Conversión / venta","Disponibilidad y puntos de venta","Últimos días: urgencia real","Formato corto"]]},
 SER:{l:"Serie de contenido",d:"4 episodios semanales · un formato que se repite y arma hábito",p:[["Episodio 1",0,"Reel","Producto / servicio","Demostración de uso","Episodio 1","Formato corto"],["Episodio 2",7,"Reel","Producto / servicio","Demostración de uso","Episodio 2","Formato corto"],["Episodio 3",14,"Reel","Producto / servicio","Demostración de uso","Episodio 3","Formato corto"],["Episodio 4",21,"Reel","Producto / servicio","Demostración de uso","Episodio 4 y cierre de la serie","Formato corto"]]},
 EVT:{l:"Evento o activación",d:"antes, durante y después · para eventos propios o de comunidad",p:[["Antes",-7,"Estático","Comunidad","Comunidad y detrás de escena","Anuncio del evento: qué, dónde y cuándo","Material del cliente"],["Antes",-1,"Historia","Comunidad","Comunidad y detrás de escena","Cuenta regresiva y cómo llegar","Formato corto"],["Durante",0,"Historia","Comunidad","Comunidad y detrás de escena","Historias en vivo del evento","Formato corto"],["Después",2,"Reel","Comunidad","Comunidad y detrás de escena","Reel recap con lo mejor","Producción audiovisual"]]},
 CAP:{l:"Cápsula",d:"2 a 4 piezas · cuando hay varios lanzamientos en el mes",p:[["Revelación",0,"Reel","Producto / servicio","Lanzamientos","Reel de lanzamiento","Material del cliente"],["Revelación",0,"Historia","Producto / servicio","Lanzamientos","Secuencia de presentación","Material del cliente"],["Ruta",4,"Reel","Producto / servicio","Características y detalle","Reel de características","Formato corto"],["Ruta",10,"Reel","Producto / servicio","Universo y estilo de vida","Reel aspiracional","Formato corto"]]}};
const EV_TIPOS=["Feriado nacional","Efeméride","Fecha comercial","Evento de marca (E1)","Evento de comunidad (E2)","Estación / temporada"];
const PRIOS=["Alta","Media","Baja"];
const PROHIB=[["precios","Precios",/\$\s?\d|\bprecios?\b/i],["cuotas","Cuotas y financiación",/\bcuotas?\b|financiaci[oó]n/i],["descuentos","Descuentos",/\bdescuentos?\b|\b\d+\s?%\s?off\b/i],["comp","Nombrar competidores",null],["compar","Comparaciones con otras marcas",/\b(mejor|más barat[oa]) que\b/i]];

const ANGULOS=["Problema → solución","Oferta de producto","Demostración de uso","Lifestyle","Detrás de escena","Estacional / regalo","Prueba social real","Pedido real / unboxing","Packs y combos","Respuesta a comentarios","Founder a cámara","Objeciones y comparativas"];
const ANG_FMT={"Problema → solución":"Reel","Oferta de producto":"Estático","Demostración de uso":"Reel","Lifestyle":"Reel","Detrás de escena":"Historia","Estacional / regalo":"Carrusel","Prueba social real":"Reel","Pedido real / unboxing":"Reel","Packs y combos":"Carrusel","Respuesta a comentarios":"Reel","Founder a cámara":"Reel","Objeciones y comparativas":"Carrusel"};
const CRE_TIPOS=["Founder / dueño","Equipo del cliente","Directa (creador clave)","Periférica (nicho)","Medios y expertos","Embajador","UGC orgánico (clientes)","UGC pago","Voz en off","Modelo / talento","Sin persona (producto)"];
const CRE_OLD={"Influencer canje":"Periférica (nicho)","Influencer pago":"Directa (creador clave)","Cliente real (testimonio)":"UGC orgánico (clientes)"};
const CRE_NIV={"Directa (creador clave)":"Alto rendimiento, coautoría y guion acordado. Para lanzamientos y piezas clave.","Periférica (nicho)":"Creadores de nicho con su propia voz. Para llegar a públicos nuevos.","Medios y expertos":"Medios y especialistas. Para credibilidad y pruebas de producto.","Embajador":"Una persona con el producto durante una temporada. Para relato largo y uso real.","UGC orgánico (clientes)":"Clientes que publican solos y la marca repostea con permiso.","UGC pago":"Creadores contratados para piezas con estética de usuario. Para pauta."};
const BRIEF_DEF="Publicación en coautoría y aviso de colaboración cuando corresponda.\nPermiso de uso para repostear y pautar.\nUna sola idea por pieza, con gancho en los primeros 2 segundos.\nSe mide por reproducciones e interacción contra la mediana de la cuenta, no por seguidores.";
const ETAPAS=["Atracción","Consideración","Conversión","Comunidad"];
const ETAPA_OLD={"Awareness":"Atracción","Retención / recompra":"Comunidad"};
const REDES=["Instagram","Facebook","TikTok","LinkedIn","YouTube","X","Pinterest","Threads","Google Business"];
const PLATS=["Meta Ads","Google Ads","TikTok Ads","Mercado Ads"];
const OBJS=["Ventas","Ventas por catálogo","Clientes potenciales (formulario)","Mensajes / WhatsApp","Tráfico","Interacción","Reconocimiento / alcance","Seguidores / visitas al perfil","Búsqueda (Google)","Performance Max (Google)"];
const EVENTOS=["Compra","Agregado al carrito","Inicio de pago","Agregado al carrito → Compra","Conversaciones de WhatsApp","Clientes potenciales","Conversaciones de WhatsApp / Leads","Clics en el enlace / visitas a la landing","Llamadas","Alcance","ThruPlay (reproducción de video)","Visitas al perfil / seguidores","Mensajes / Visitas al perfil / Cómo llegar","Alcance / Seguidores (leads si vende servicio)"];
const PHASES=[["Cliente",["base","prev","research"]],["Plan",["obj","prod","lanz"]],["Contenido",["cont","crea"]],["Pauta",["pauta","cpauta","proto"]],["Cierre",["extra","pend","gen"]]];
const SECS=[
 ["base","Datos base","PM"],["prev","Trimestre anterior","PM + Paid"],["research","Research","PM"],["obj","Objetivos","PM"],
 ["prod","Productos y fechas","PM"],["lanz","Proyectos y lanzamientos","PM + Social"],["cont","Plan base y pilares","Social"],["crea","Jornadas y quién aparece","PM + Social"],
 ["pauta","Inversión","Paid"],["cpauta","Creativos para pauta","Paid + Diseño"],["proto","Protocolo","Paid"],["pend","Pendientes","PM"],["gen","Borrador y presentación","PM"]];

/* ---------- estado ---------- */
const blankAlloc=()=>({});
function blank(){return{id:Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),cliente:"",trimestre:"Q1",anio:2027,tipo:"ecommerce",tipo2:"",moneda:"ARS",ejemplo:false,
 equipo:{pm:"",social:"",paid:"",diseno:"",audiovisual:""},roles:[],drive:"",
 prev:{inversion:"",resultados:"",cpr:"",roas:"",ventas:"",seguidores:"",alcance:"",funciono:"",nofunciono:"",aprendizajes:""},
 research:{publico:"",personas:[{nombre:"",quien:"",dolor:"",motivacion:""}],comparables:[],producto:"",propuesta:"",personalidad:"",tono:"",nodecir:"",competencia:[{nombre:"",ig:"",fuerte:"",debil:""}],diferenciales:""},
 obj:{negocio:"",meses:[0,1,2].map(()=>({etapa:"Atracción",foco:"",meta:""})),social:{}},
 neg:{variables:"",fijos:"",fee:"",otros:"",meta:""},
 productos:[{mes:"Todos",nombre:"",precio:"",oferta:"",estrella:false}],
 eventos:[{fecha:"",nombre:"",tipo:"Efeméride",prio:"Media",accion:"",pieza:"Reel",descuento:""}],noTomamos:"",
 lanz:[],
 reglas:{prohib:[],convertir:"",nombres:"",otras:"",categoria:""},
 cont:{redes:["Instagram","Facebook"],redesNota:"",tot:Object.fromEntries(FMTS.map(f=>[f,[0,0,0]])),pil:["Institucional / marca","Producto / servicio","Educativo","Prueba social","Conversión / venta"],pilDesc:{},pilCfg:{},alloc:[{},{},{}],ang:{},rafagas:[0,0,0],dias:[1,2,3,4,5],horario:"",capacidad:"",series:[],funMeta:{"Atracción":35,"Consideración":30,"Conversión":25,"Comunidad":10},prodMes:{},jornadas:[],creSemana:"",ref:""},
 crea:{creadores:[{nombre:"",tipo:"Founder / dueño",rol:"",cant:"",metrica:""}],matriz:[],brief:BRIEF_DEF,criterios:""},
 pauta:{plats:["Meta Ads"],objs:[],objetivo:"",evento:"",inv:["","",""],cpr:["","",""],conv:"",ticket:"",margen:"",split:{tst:20,esc:60,prm:20},cuenta:{inversion:"",resultados:"",cpr:"",roas:"",pixel:"",notas:""}},
 proto:{u:{corte:9000,graduar:5000,aprendMonto:45000,aprendEventos:10,dias:5},sem:semPreset("ecommerce","ARS"),reglas:""},
 extra:{email:"",influencers:"",conexion:""},
 pend:[{tarea:"",resp:"Cliente",fecha:""}],
 cpauta:{rows:[{tipo:"Video UGC",formato:"9:16",cant:"",origen:"Exclusivo pauta",angulo:"",nota:""}],reutiliza:""},prodModo:"mano",prodArchivo:"",
 plan:null,notas:{},ok:{},ai:null,actualizado:"",insp:[],mesT:[[],[],[]]}}
function ejemplo(){const s=blank();Object.assign(s,{id:"ejemplo",cliente:"Ejemplo · Indumentaria deportiva",ejemplo:true,trimestre:"Q1",anio:2027,tipo:"ecommerce",moneda:"ARS"});
 s.equipo={pm:"Noelí Rossi",social:"Martín Vázquez",paid:"Matías Bossio",diseno:"Florencia Dakuyaku"};s.roles=[{rol:"Planner",nombre:"Meli Di Franco"}];s.drive="https://drive.google.com/drive/folders/ejemplo-cliente";
 s.prev={inversion:"2770000",resultados:"328",cpr:"8460",roas:"1.13",ventas:"3130000",seguidores:"+1.240",alcance:"410.000",funciono:"Reels con persona a cámara mostrando el producto puesto. Carritos baratos en remeras técnicas.",nofunciono:"Estáticos de catálogo sin persona. Campañas de compra con pocos eventos nunca salieron de aprendizaje.",aprendizajes:"Optimizar a carrito hasta juntar volumen de compras. Concentrar inversión en 2 productos estrella."};
 s.research={publico:"Mujeres y hombres de 25 a 45, AMBA y Córdoba, entrenan 3 o más veces por semana.",personas:[{nombre:"La runner organizada",quien:"32 años, corre 10K, compra online",dolor:"Ropa que se deforma o da calor",motivacion:"Rendir y verse bien"},{nombre:"El que arranca el gym",quien:"27 años, primer año entrenando",dolor:"No sabe qué comprar",motivacion:"Sentirse parte"}],producto:"Indumentaria técnica de entrenamiento. Remeras dry-fit, calzas, conjuntos.",propuesta:"Calidad técnica a precio de marca local, con envío en 48 h.",personalidad:"Cercana, enérgica, sin exagerar.",tono:"Voseo, directo, frases cortas.",nodecir:"Promesas de resultados físicos.",competencia:[{nombre:"Marca A",ig:"@marcaa",fuerte:"Comunidad de running",debil:"Precio alto"},{nombre:"Marca B",ig:"@marcab",fuerte:"Promos agresivas",debil:"Calidad irregular"}],diferenciales:"Talles reales, cambios sin costo.",comparables:[{modelo:"Remera técnica básica",marca:"Marca A",precio:"29900",diferencia:"Misma tela, más cara y sin cambios gratis"}]};
 s.obj={negocio:"Pasar de ROAS 1,1 a 3,0 (el equilibrio es 2,5) y que el marketing llegue al equilibrio en marzo.",meses:[{etapa:"Conversión",foco:"Vuelta al entrenamiento: rebajas de verano",meta:"60 compras"},{etapa:"Consideración",foco:"Running: lanzamiento línea otoño",meta:"70 compras"},{etapa:"Conversión",foco:"Hot Sale previa y packs",meta:"90 compras"}]};
 s.obj.socialP={};s.obj.social={total:{base:"18400",m:["19000","19700","20500"]},seguidores:{base:"520",m:["600","700","850"]},alcance:{base:"410000",m:["450000","500000","560000"]},repro:{base:"180000",m:["220000","260000","300000"]},inter:{base:"2.1",m:["2.5","2.8","3"]},guardados:{base:"380",m:["500","600","700"]},clics:{base:"900",m:["1200","1400","1700"]}};
 s.obj.socialP={Instagram:s.obj.social,Facebook:{seguidores:{base:"70",m:["80","90","100"]},alcance:{base:"95000",m:["100000","110000","120000"]}}};delete s.obj.social;
 s.neg={variables:"12",fijos:"",fee:"450000",otros:"150000",meta:""};
 s.productos=[{mes:"Todos",nombre:"Remera dry-fit",precio:"24900",oferta:"2x1 en enero",estrella:true},{mes:"Febrero",nombre:"Conjunto running",precio:"58900",oferta:"Envío gratis",estrella:false}];
 s.eventos=[{fecha:"2027-01-20",nombre:"Temporada de verano",tipo:"Estación / temporada",prio:"Media",accion:"Entrenar con calor: telas que respiran",pieza:"Carrusel",descuento:""},{fecha:"2027-02-14",nombre:"San Valentín",tipo:"Fecha comercial",prio:"Media",accion:"Packs para regalar",pieza:"Estático",descuento:"15%"},{fecha:"2027-03-08",nombre:"Día de la Mujer",tipo:"Efeméride",prio:"Alta",accion:"Historias reales de corredoras, sin promo",pieza:"Reel",descuento:""},{fecha:"2027-03-21",nombre:"Carrera 10K Palermo",tipo:"Evento de comunidad (E2)",prio:"Alta",accion:"Stand de hidratación y juntada de clientes",pieza:"Reel",descuento:""}];
 s.noTomamos="Hot Sale y Cyber como único mensaje: asocian la marca solo al precio. Efemérides sin relación con el deporte (Día del Amigo, Día de la Madre) salvo que haya una historia real.";
 s.lanz=[{nombre:"Línea running otoño",tipo:"N1",fecha:"2027-02-22",producto:"Conjunto running",frase:"Corré más lejos, más liviano.",nota:"Fotos de producto llegan el 30/1",info:"Conjunto de calza y campera rompeviento para salir a correr con frío. Para quien corre todo el año y no quiere parar en otoño.",mood:"https://www.instagram.com/\nhttps://www.pinterest.com/"}];
 s.reglas={prohib:["comp","compar"],convertir:"Compra en la tienda online o mensaje por WhatsApp para talles.",nombres:"Los productos se escriben con mayúscula inicial y sin abreviar: Remera Dry-Fit, Calza Térmica.",otras:"No prometer resultados físicos ni usar cuerpos como antes y después.",categoria:"En la categoría rinden los reels de prueba de producto en entrenamiento real y las reseñas de clientes. Los catálogos estáticos sin persona casi no generan interacción."};
 s.cont.tot={Reel:[8,8,10],Carrusel:[3,3,3],"Carrusel dinámico":[1,1,1],"Estático":[2,2,2],"Coautoría":[1,2,1],Historia:[20,20,24]};
 s.cont.pil=["Institucional / marca","Producto / servicio","Educativo","Prueba social","Conversión / venta"];
 const a={"Institucional / marca":{Reel:1,Carrusel:1,Historia:2},"Producto / servicio":{Reel:3,"Carrusel dinámico":1,"Estático":1,Historia:6},Educativo:{Reel:1,Carrusel:2,Historia:4},"Prueba social":{Reel:1,"Coautoría":1,Historia:4},"Conversión / venta":{Reel:2,"Estático":1,Historia:4}};
 s.cont.alloc=[a,JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(a))];s.cont.alloc[1]["Prueba social"]["Coautoría"]=2;s.cont.alloc[2]["Conversión / venta"].Reel=4;s.cont.alloc[2]["Conversión / venta"].Historia=8;
 s.cont.pilCfg={};s.cont.pil.forEach(p=>{const L=PIL_LIB[p];s.cont.pilCfg[p]={funnel:[...L.funnel],pregunta:L.pregunta,metrica:L.metrica,ang:{}}});
 Object.assign(s.cont.pilCfg["Institucional / marca"].ang,{"Equipo y detrás de escena":1,"Historia y origen":1});
 Object.assign(s.cont.pilCfg["Producto / servicio"].ang,{"Lanzamientos":1,"Demostración de uso":2,"Características y detalle":2});
 Object.assign(s.cont.pilCfg["Educativo"].ang,{"Tips de uso y cuidado":2,"Elegir el correcto":1});
 Object.assign(s.cont.pilCfg["Prueba social"].ang,{"Clientes reales y testimonios":1});
 Object.assign(s.cont.pilCfg["Conversión / venta"].ang,{"Ofertas y promos":3,"Packs y combos":1});
 s.cont.funMeta={"Atracción":30,"Consideración":40,"Conversión":30,"Comunidad":0};
 s.cont.rafagas=[4,4,6];s.cont.dias=[1,2,3,4,5];s.cont.horario="Feed a las 19 h; historias a lo largo del día";s.cont.capacidad="5";s.cont.series=[];
 s.cont.jornadas=[{mes:"Enero",nombre:"Showroom: producto en uso",tipo:"Audiovisual",quien:"Productora + 2 modelos",resuelve:"Banco de producto en uso para enero y febrero",piezas:"8"},{mes:"Enero",nombre:"Clientas entrenando",tipo:"Creador / UGC",quien:"Sofi (UGC)",resuelve:"Testimonios y prueba social",piezas:"3"},{mes:"Febrero",nombre:"Lanzamiento línea running",tipo:"Audiovisual",quien:"Productora",resuelve:"Reel madre, carrusel de detalle y fotos para pauta",piezas:"6"},{mes:"Marzo",nombre:"Corredores en el parque",tipo:"Social",quien:"Martín (social)",resuelve:"Reels de tendencia y comunidad",piezas:"4"}];
 s.insp=[{id:"i1",url:"https://www.instagram.com/reel/EJEMPLO1/",mes:"Enero",pilar:"Educativo",formato:"Reel",hook:"3 errores que cometés en tu primera semana de gimnasio",desc:"Persona a cámara, texto grande, un error por corte"},{id:"i2",url:"https://www.instagram.com/p/EJEMPLO2/",mes:"Enero",pilar:"Producto / servicio",formato:"Carrusel",hook:"Lo que nadie te cuenta de las calzas",desc:"Carrusel de detalle con flechas sobre la prenda"}];
 s.cont.ang={"Problema → solución":3,"Demostración de uso":3,"Prueba social real":2,"Oferta de producto":2,"Founder a cámara":2,"Pedido real / unboxing":2};s.cont.creSemana="6";
 s.crea.creadores=[{nombre:"Dueña de la marca",tipo:"Founder / dueño",rol:"Muestra pedidos reales y novedades",cant:"4",metrica:"Retención y ventas atribuidas"},{nombre:"UGC a definir",tipo:"UGC pago",rol:"Prueba de producto en entrenamiento",cant:"4",metrica:"Costo por carrito en pauta"},{nombre:"Corredora de running local",tipo:"Periférica (nicho)",rol:"Coautoría con la línea otoño",cant:"1",metrica:"Reproducciones contra la mediana de la cuenta"},{nombre:"Clientes reales",tipo:"UGC orgánico (clientes)",rol:"Reseñas a cámara",cant:"2",metrica:"Guardados y comentarios"}];
 s.crea.criterios="Que entrene de verdad y lo muestre. Rendimiento contra su propia mediana, no seguidores. Sin acuerdos vigentes con marcas de indumentaria deportiva.";
 s.pauta={plats:["Meta Ads"],objs:["Ventas","Ventas por catálogo"],objetivo:"Ventas en la tienda online, foco en el producto estrella",evento:"Agregado al carrito → Compra",inv:["900000","1000000","1200000"],cpr:["17900","16000","15000"],conv:"",ticket:"52000",margen:"40",split:{tst:20,esc:60,prm:20},cuenta:{inversion:"2770000",resultados:"328 carritos",cpr:"8460",roas:"1.13",pixel:"27 compras en 90 días",notas:"Píxel y API de conversiones activos."}};
 s.proto.u={corte:9000,graduar:5000,aprendMonto:45000,aprendEventos:10,dias:5};s.proto.sem=semPreset("ecommerce","ARS");[8460,2.2,200,5200,2.2,"",2.4,""].forEach((v,i)=>s.proto.sem[i].hoy=v);
 s.pend=[{tarea:"Enviar precios y stock de la línea otoño",resp:"Cliente",fecha:"2027-01-08"},{tarea:"Fotos de producto en uso",resp:"Cliente",fecha:"2027-01-12"},{tarea:"Confirmar margen bruto por producto",resp:"Cliente",fecha:"2027-01-08"}];
 s.cpauta={rows:[{tipo:"Video UGC",formato:"9:16",cant:"8",origen:"Exclusivo pauta",angulo:"Demostración de uso",nota:"2 creadores, hook en los primeros 2 s"},{tipo:"Estático producto + precio",formato:"4:5",cant:"6",origen:"Pedido a diseño",angulo:"Oferta de producto",nota:"Uno por producto estrella y por promo"},{tipo:"Carrusel",formato:"4:5",cant:"2",origen:"Pedido a diseño",angulo:"Packs y combos",nota:""},{tipo:"Video founder",formato:"9:16",cant:"4",origen:"Exclusivo pauta",angulo:"Pedido real / unboxing",nota:"Grabado con celular"},{tipo:"Reel orgánico",formato:"9:16",cant:"4",origen:"Reutiliza orgánico",angulo:"Prueba social real",nota:"Los 4 mejores del mes anterior"}],reutiliza:"Los reels orgánicos con más retención del mes anterior pasan a Testing."};
 s.notas={prev:{txt:"El ROAS de noviembre está inflado por el Cyber: no lo usamos como base.",cli:true},pauta:{txt:"El cliente pidió no bajar de $900.000 en enero por el stock de verano.",cli:false}};
 return s}
let S=ejemplo(),calMes=0,mcp=null,cur="base",xl=null,mesSel=0,db=null,sample=null,dl=null,saveTimer=null;

/* ---------- utilidades ---------- */
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const get=(o,p)=>p.split(".").reduce((a,k)=>a==null?a:a[k],o);
function set(o,p,v){const ks=p.split(".");let a=o;for(let i=0;i<ks.length-1;i++){if(a[ks[i]]==null)a[ks[i]]={};a=a[ks[i]]}a[ks.at(-1)]=v}
const n=v=>{const x=parseFloat(String(v??"").replace(",","."));return isFinite(x)?x:0};
const nf=v=>{const x=parseFloat(String(v??"").replace(",","."));return isFinite(x)?x:0};
const fmt=(x,d=0)=>isFinite(x)?x.toLocaleString("es-AR",{maximumFractionDigits:d,minimumFractionDigits:0}):"–";
const money=x=>(S.moneda==="USD"?"USD ":"$ ")+fmt(x,S.moneda==="USD"?2:0);
const meses=()=>MESES[S.trimestre];
function toast(t){const e=$("#toast");e.textContent=t;e.style.display="block";clearTimeout(e._t);e._t=setTimeout(()=>e.style.display="none",3200)}
/* Campos: lo obligatorio sale de REQ (una sola fuente); o.opt marca lo opcional; o.h es la ayuda en una línea. */
const fattr=(k,o)=>{const rq=isReq(k),id="f-"+k.replace(/[^\w-]/g,"_");return {rq,id,cls:`f${rq?" req":""}${o.opt?" opt":""}`,aria:`name="${esc(k)}" autocomplete="off"${rq?' aria-required="true"':""} aria-describedby="${id}-e${o.h?" "+id+"-h":""}"`}};
const flab=(l,o,a)=>`<span class="fl">${l}${a.rq?'<abbr class="rq" title="Necesario para presentar" aria-hidden="true">*</abbr>':""}${o.opt?'<em class="op">opcional</em>':""}</span>`;
const fmsg=(o,a)=>`${o.h?`<span class="hint" id="${a.id}-h">${o.h}</span>`:""}<span class="ferr" id="${a.id}-e" aria-live="polite"></span>`;
const fi=(l,k,o={})=>{const a=fattr(k,o);return `<label class="${a.cls}">${flab(l,o,a)}<input data-k="${k}" ${a.aria} type="${o.t||"text"}" value="${esc(get(S,k))}" placeholder="${esc(o.ph||"")}"${o.t==="number"?' inputmode="decimal" step="any"':""}${o.t==="url"?' inputmode="url" spellcheck="false"':""}>${fmsg(o,a)}</label>`};
const ta=(l,k,o={})=>{const a=fattr(k,o);return `<label class="${a.cls}">${flab(l,o,a)}<textarea data-k="${k}" ${a.aria} rows="${o.r||3}" placeholder="${esc(o.ph||"")}">${esc(get(S,k))}</textarea>${fmsg(o,a)}</label>`};
const se=(l,k,opts,o={})=>`<label class="f${o.opt?" opt":""}"><span class="fl">${l}${o.opt?'<em class="op">opcional</em>':""}</span><select data-k="${k}" name="${esc(k)}">${opts.map(x=>{const [v,t]=Array.isArray(x)?x:[x,x];return `<option value="${esc(v)}"${String(get(S,k))===String(v)?" selected":""}>${esc(t)}</option>`}).join("")}</select>${o.h?`<span class="hint">${o.h}</span>`:""}</label>`;
/* Bloque plegado para lo opcional: queda a mano sin competir con lo obligatorio. */
const MAS_OPEN={};document.addEventListener("toggle",e=>{const d=e.target;if(d.dataset&&d.dataset.mas)MAS_OPEN[d.dataset.mas]=d.open},true);
const mas=(t,html,open,id)=>`<details class="mas"${id?` data-mas="${id}"`:""}${open||(id&&MAS_OPEN[id])?" open":""}><summary>${t}</summary><div class="mas-b">${html}</div></details>`;
function rows(key,cols,newRow){const arr=get(S,key)||[];return `<div class="scroll"><table class="rows"><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join("")}<th></th></tr></thead><tbody>${arr.map((r,i)=>`<tr>${cols.map(c=>{const k=`${key}.${i}.${c[1]}`;if(c[2]==="sel")return `<td><select data-k="${k}">${c[3].map(o=>Array.isArray(o)?`<option value="${esc(o[0])}"${r[c[1]]===o[0]?" selected":""}>${esc(o[1])}</option>`:`<option${r[c[1]]===o?" selected":""}>${esc(o)}</option>`).join("")}</select></td>`;if(c[2]==="chk")return `<td><input type="checkbox" class="cbx" data-k="${k}" ${r[c[1]]?"checked":""}></td>`;if(c[2]==="ta")return `<td><textarea data-k="${k}" rows="2">${esc(r[c[1]])}</textarea></td>`;return `<td><input data-k="${k}" type="${c[2]||"text"}" value="${esc(r[c[1]])}" placeholder="${esc(c[4]||"")}"></td>`}).join("")}<td class="x"><button type="button" class="sm" data-del="${key}" data-i="${i}" aria-label="Quitar fila">×</button></td></tr>`).join("")}</tbody></table></div><button type="button" class="sm add" data-add="${key}" data-new='${esc(JSON.stringify(newRow))}'>+ Agregar</button>`}
const head=(id,t,own,lead)=>`<div class="shd">${lead?`<p class="lead">${lead}</p>`:""}</div><!--/head-->`;

/* ---------- secciones ---------- */
const R={};
R.base=()=>{const nr=(S.roles||[]).filter(r=>r.rol||r.nombre).length;return `${head("base","Datos base","PM","")}
${S.ejemplo?`<p class="tip"><b>Datos de ejemplo.</b> Están cargados para que veas cómo funciona. Tocá “Nueva” para arrancar una estrategia real.</p>`:""}
<h3>Cliente y período</h3><div class="g">${fi("Cliente","cliente",{ph:"Ej. Atletic Services…"})}${se("Trimestre","trimestre",Object.keys(MESES).map(q=>[q,q+" · "+MESES[q].join(", ")]))}${fi("Año","anio",{t:"number"})}${se("Moneda","moneda",[["ARS","Pesos argentinos"],["USD","Dólares"]])}</div>
${fi("Carpeta de Drive del cliente","drive",{t:"url",ph:"https://drive.google.com/…",h:"Ahí se guarda la presentación y se leen los archivos del cliente."})}
<h3>Tipo de marca</h3><p class="lead">Define los KPIs, el protocolo de pauta y el plan base de contenido.</p><div class="types" role="group" aria-label="Tipo de marca">${Object.entries(TIPOS).map(([k,t])=>`<button type="button" data-tipo="${k}" aria-pressed="${S.tipo===k}"><b>${t.l}</b><span>${t.d}</span></button>`).join("")}</div>
${mas("Si la marca mezcla dos tipos"+(S.tipo2?` · ${esc(TIPOS[S.tipo2]?.l||"")}`:""),se("Tipo secundario","tipo2",[["","Ninguno"],...Object.entries(TIPOS).filter(([k])=>k!==S.tipo).map(([k,t])=>[k,t.l])],{opt:1}))}
<h3>Redes del alcance</h3><p class="lead">Los objetivos, el plan y el calendario se separan por estas redes.</p>
<div class="fgroup${isReq("__redes")?" req":""}"><span class="fl" id="redesL">Redes contratadas<abbr class="rq" title="Necesario para presentar" aria-hidden="true">*</abbr></span><div class="chips" role="group" aria-labelledby="redesL">${REDES.map(r=>`<button type="button" class="chip" data-red="${r}" aria-pressed="${(S.cont.redes||[]).includes(r)}">${r}</button>`).join("")}</div></div>
${mas("Cómo se adapta el contenido a cada red"+(S.cont.redesNota?" · cargado":""),ta("Adaptación por red","cont.redesNota",{opt:1,r:2,ph:"Ej. TikTok solo reels con tendencia; LinkedIn 2 posts institucionales por mes…"}))}
<h3>Equipo de la cuenta</h3><div class="g">${fi("Project manager","equipo.pm")}${fi("Social media","equipo.social")}${fi("Paid media","equipo.paid")}${fi("Diseño","equipo.diseno")}${fi("Audiovisual","equipo.audiovisual",{opt:1})}</div>
${mas("Otros roles de la cuenta"+(nr?` · ${nr}`:""),rows("roles",[["Rol","rol","text","Ej. Planner, Filmmaker"],["Persona","nombre"]],{rol:"",nombre:""}))}`};
let DRAFTS=[],prevEst=null;
const qIdx=(q,a)=>(+a||0)*4+["Q1","Q2","Q3","Q4"].indexOf(q);
const normCli=x=>(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
function prevCands(){const me=qIdx(S.trimestre,S.anio),c=normCli(S.cliente);return DRAFTS.filter(d=>d.id!==S.id&&c&&normCli(d.v.cliente)===c&&qIdx(d.v.trimestre,d.v.anio)<me).sort((a,b)=>qIdx(b.v.trimestre,b.v.anio)-qIdx(a.v.trimestre,a.v.anio))}
function prevEstHTML(){if(S.ejemplo)return `<p class="hint">En una estrategia real, acá aparece la del trimestre anterior del mismo cliente para comparar.</p>`;if(!db)return `<p class="hint">Disponible cuando la herramienta está conectada a la base del equipo.</p>`;
 const C=prevCands();if(!C.length)return `<p class="hint">No hay otra estrategia guardada de ${esc(S.cliente||"este cliente")} de un trimestre anterior. Si existe con otro nombre, abrila desde “Abrir estrategia”.</p>`;
 const sel=(S.origen&&C.find(x=>x.id===S.origen.id))||C[0];
 return `<div class="opsrow"><select id="prevEstSel" aria-label="Estrategia anterior">${C.map(x=>`<option value="${esc(x.id)}"${x.id===sel.id?" selected":""}>${esc(x.v.cliente)} · ${esc(x.v.trimestre)} ${esc(x.v.anio)}</option>`).join("")}</select><button type="button" class="sm vio" id="prevEstGo">Comparar con esta</button></div>${prevEst?prevCmpHTML():""}`}
async function loadPrevEst(id){try{const sn=await db.collection("estrategias/"+id+"/s").get();const st={};sn.docs.forEach(d=>{st[d.id]=(d.data()||{}).v});const meta=(DRAFTS.find(x=>x.id===id)||{}).v||{};prevEst={id,label:`${meta.trimestre||""} ${meta.anio||""}`.trim(),st};$("#prevEstBox").innerHTML=prevEstHTML()}catch(e){toast("No pude leer la estrategia anterior.")}}
function prevCmpHTML(){const A=prevEst.st,o=A.obj||{},c=A.cont||{},pa=A.pauta||{},ci=(A.ciclo||[]).filter(Boolean),FF=[...FEED,"Coautoría"];
 const feed=C=>FF.reduce((t,f)=>t+n(((C.tot||{})[f]||[])[0]),0),inv=P=>(P.inv||[]).reduce((t,x)=>t+n(x),0);
 const pa0=c.pil||[],pa1=S.cont.pil,add=pa1.filter(x=>!pa0.includes(x)),rem=pa0.filter(x=>!pa1.includes(x));
 const cer=ci.filter(x=>x.cerrado),apr=[...new Set(cer.flatMap(x=>[...(x.aprendOk||[]),x.notas].filter(Boolean)))],nov=cer.map(x=>x.novedades).filter(Boolean);
 const proy=(A.lanz||[]).filter(l=>l.nombre).map(l=>l.nombre+(l.estado&&l.estado!=="En desarrollo"?` (${l.estado.toLowerCase()})`:""));
 const row=(l,a,b,d)=>`<tr><td>${l}</td><td>${a}</td><td>${b}</td><td class="hint">${d||""}</td></tr>`,dl=(a,b)=>a&&b&&a!==b?(b>a?"▲ ":"▼ ")+Math.abs(Math.round((b-a)/a*100))+"%":"";
 return `<div class="scroll" style="margin-top:10px"><table class="rows"><thead><tr><th></th><th>${esc(prevEst.label)}</th><th>Esta estrategia</th><th>Cambio</th></tr></thead><tbody>
 ${row("Objetivo de negocio",esc(o.negocio||"–"),esc(S.obj.negocio||"–"))}
 ${row("Foco por mes",(o.meses||[]).map(m=>esc(m.foco||"–")).join("<br>"),S.obj.meses.map(m=>esc(m.foco||"–")).join("<br>"))}
 ${row("Inversión en pauta del trimestre",inv(pa)?money(inv(pa)):"–",inv(S.pauta)?money(inv(S.pauta)):"–",dl(inv(pa),inv(S.pauta)))}
 ${row("Piezas de feed por mes",feed(c)||"–",feed(S.cont)||"–",dl(feed(c),feed(S.cont)))}
 ${row("Pilares",esc(pa0.join(", ")||"–"),esc(pa1.join(", ")||"–"),[add.length?"Suma "+esc(add.join(", ")):"",rem.length?"Saca "+esc(rem.join(", ")):""].filter(Boolean).join(" · "))}
 ${row("Proyectos",esc(proy.join(", ")||"–"),esc(S.lanz.filter(l=>l.nombre).map(l=>l.nombre).join(", ")||"–"))}
 ${row("Meses cerrados",`${cer.length} de 3`,"",cer.length<3?"<span class='warn'>Quedaron meses sin cerrar: sus aprendizajes no están</span>":"")}
 </tbody></table></div>
 ${apr.length||nov.length?`<p class="f" style="margin:12px 0 6px;font-size:13px;color:var(--ink2);font-weight:500">Lo que dejaron los cierres de mes</p><ul style="margin:0 0 8px;padding-left:18px;font-size:13.5px">${apr.map(t=>`<li>${esc(t)}</li>`).join("")}${nov.map(t=>`<li><b>Novedad:</b> ${esc(t)}</li>`).join("")}</ul>`:`<p class="hint">La estrategia anterior no tiene aprendizajes de cierre cargados.</p>`}
 <div style="display:flex;gap:8px;flex-wrap:wrap">${apr.length||nov.length?`<button type="button" class="sm vio" id="prevEstApr">Traer aprendizajes a esta lectura</button>`:""}<button type="button" class="sm" id="prevEstOpen">Abrir ${esc(prevEst.label)}</button></div>`}
document.addEventListener("click",e=>{const g=e.target.closest("[data-gomes],[data-gostep]");if(!g)return;if(g.dataset.gomes!=null){setMes(+g.dataset.gomes);go("mes")}else go(g.dataset.gostep)});
document.addEventListener("click",e=>{const b=e.target.closest("#prevEstGo,#prevEstApr,#prevEstOpen");if(!b)return;
 if(b.id==="prevEstGo"){loadPrevEst($("#prevEstSel").value);return}
 if(b.id==="prevEstOpen"){const d=$("#drafts");d.value=prevEst.id;d.dispatchEvent(new Event("change"));return}
 const ci=(prevEst.st.ciclo||[]).filter(x=>x&&x.cerrado),apr=[...new Set(ci.flatMap(x=>[...(x.aprendOk||[]),x.notas].filter(Boolean)))],nov=ci.map(x=>x.novedades).filter(Boolean);
 const addTo=(k,arr)=>{const cur=S.prev[k]||"",nw=arr.filter(t=>!cur.includes(t));if(nw.length)S.prev[k]=(cur?cur+"\n":"")+nw.join("\n");return nw.length};
 const k=addTo("funciono",apr)+addTo("aprendizajes",nov);dirty();renderSec("prev");toast(k?`Sumé ${k} ${k===1?"aprendizaje":"aprendizajes"} de ${prevEst.label}.`:"Ya estaban todos.")});
function prevRange(){const qi=["Q1","Q2","Q3","Q4"].indexOf(S.trimestre);let q=qi-1,y=+S.anio;if(q<0){q=3;y--}const from=new Date(y,q*3,1),to0=new Date(y,q*3+3,0),to=to0<new Date()?to0:new Date();return {from:ymd(from),to:ymd(to),label:`Q${q+1} ${y}`}}
function prevOpsHTML(){if(!mcp)return `<p class="hint">En Ops estos números se completan solos desde las cuentas publicitarias e Instagram del cliente.</p>`;const r=prevRange();
 return `<div class="opsrow"><span class="hint">Traer de Ops los números de ${r.label}:</span>${opsClientes?`<select id="opsCli" aria-label="Cliente en Ops"><option value="">Elegí el cliente</option>${opsClientes.map(c=>`<option value="${esc(c.id)}"${S.opsCliente&&S.opsCliente.id===c.id?" selected":""}>${esc(c.name)}</option>`).join("")}</select>`:`<button type="button" class="sm" id="opsCliLoad">Elegir cliente</button>`}<button type="button" class="sm vio" id="prevOps"${S.opsCliente?"":" disabled"}>Traer números</button>${S.prev.fuente?`<span class="hint">${esc(S.prev.fuente)}</span>`:""}</div>`}
async function traerPrev(){const r=prevRange();try{const t=await mcp.callTool("Emisarios Ops","client_performance",{client:S.opsCliente.id,from:r.from,to:r.to});const p=payloadOf(t)||{};const A=(p.accounts||[]).filter(a=>a.totals);
 const ads=A.filter(a=>a.kind==="meta"||a.kind==="google"||a.kind==="tiktok"),ig=A.find(a=>a.kind==="instagram"),cur=[...new Set(ads.map(a=>a.currency))];
 const spend=ads.reduce((s,a)=>s+(+a.totals.spend||0),0),conv=ads.filter(a=>a.kind==="meta").reduce((s,a)=>s+(+a.totals.conversions||0),0)||ads.reduce((s,a)=>s+(+a.totals.conversions||0),0);
 if(spend){S.prev.inversion=String(Math.round(spend));if(conv){S.prev.resultados=String(conv);S.prev.cpr=String(Math.round(spend/conv))}const rv=ads.reduce((s,a)=>s+(+a.totals.revenueTodas||+a.totals.revenue||0),0);if(rv){S.prev.ventas=String(Math.round(rv));S.prev.roas=(rv/spend).toFixed(2)}}
 if(ig){if(ig.totals.followers!=null)S.prev.seguidores=String(ig.totals.followers)+" seguidores";if(ig.totals.reach!=null)S.prev.alcance=String(ig.totals.reach)}
 S.prev.fuente=`Traído de Ops el ${new Date().toLocaleDateString("es-AR")} · ${r.label}${cur.length>1?" · ojo: mezcla monedas "+cur.join(" y "):cur[0]?" · "+cur[0]:""}${ads.some(a=>a.kind==="meta")?` · resultado de Meta: ${ads.find(a=>a.kind==="meta").result||"conversiones"}`:""}`;
 dirty();renderSec("prev");toast("Números del trimestre anterior traídos de Ops. Revisalos y escribí la lectura.")}catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar Ops.":"No se pudieron traer: "+(e.message||e.code))}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-proyplan],[data-proyver],#pProy");if(!b)return;
 if(b.id==="pProy"){S.lanz.push({nombre:"Proyecto nuevo",tipo:"CAMP",fecha:"",estado:"En desarrollo",producto:"",frase:"",nota:"",info:"",mood:""});dirty();go("empujamos");renderSec("lanz");derive();setTimeout(()=>{const el=document.querySelector(`[data-k="lanz.${S.lanz.length-1}.nombre"]`);if(el){el.scrollIntoView({block:"center"});el.select()}},60);toast("Ponele nombre, tipo y día 0: la curva de piezas se arma sola.");return}
 if(b.dataset.proyver!=null){planG="proyecto";setMes(qMonths().findIndex((x,j)=>(S.plan?.pieces||[]).some(p=>p.j===j&&p.proyecto===b.dataset.proyver))||0);go("plan");setTimeout(()=>{const h=[...document.querySelectorAll(".pgh h3")].find(x=>x.textContent.startsWith(b.dataset.proyver));h&&h.scrollIntoView({block:"start"})},80);return}
 const l=S.lanz[+b.dataset.proyplan];if(!l||!l.fecha)return;const ms=[...new Set(lanzPieces().filter(p=>p.lanz===l&&p.fecha).map(p=>qMonths().findIndex(x=>p.fecha.startsWith(`${x.y}-${String(x.m+1).padStart(2,"0")}`))).filter(j=>j>=0))];
 const ya=ms.filter(j=>armado(j)),no=ms.filter(j=>!armado(j)),hu=()=>(S.plan?.pieces||[]).filter(p=>p.huerfana&&p.estado!=="descartada").length,h0=hu();ya.forEach(j=>armarMes(j,true));const hx=hu()-h0;dirty();renderSec("lanz");derive();
 toast(ya.length?`Sumado al plan de ${ya.map(j=>meses()[j].toLowerCase()).join(" y ")}. Las piezas trabajadas se conservan.${hx>0?` El proyecto ocupa lugar de ${hx} ${hx===1?"pieza que ya estaba":"piezas que ya estaban"}: quedaron marcadas para que decidas si siguen o se descartan.`:""}${no.length?` ${no.map(j=>meses()[j]).join(" y ")} todavía no está armado: entra cuando lo armes.`:""}`:ms.length?`Entra al plan cuando armes ${ms.map(j=>meses()[j].toLowerCase()).join(" y ")}.`:"Las fechas del proyecto caen fuera del trimestre.")});
document.addEventListener("click",e=>{const b=e.target.closest("#opsCliLoad,#prevOps");if(!b)return;if(b.id==="prevOps"){traerPrev();return}b.disabled=true;opsList().then(()=>{if(!S.opsCliente&&S.cliente){const w=S.cliente.toLowerCase().split(/\s+/).filter(x=>x.length>3);const h=(opsClientes||[]).find(c=>w.some(x=>c.name.toLowerCase().includes(x)));if(h)S.opsCliente=h}renderSec("prev")}).catch(err=>{b.disabled=false;toast("No pude leer los clientes de Ops.")})});
document.addEventListener("change",e=>{if(e.target.id==="prevPrim"){S.prev.primera=e.target.checked;dirty();renderSec("prev");renderSide();return}if(e.target.dataset.proyest){setProjEst(e.target.dataset.proyest,e.target.value);renderPlan();if(S.lanz.some(x=>x.nombre===e.target.dataset.proyest)){renderSec("lanz");derive()}return}if(e.target.id==="pbFeed"){const v=Math.max(1,Math.round(+e.target.value||0));S.cont.feedPM=v;const pb=S.cont.planBase;if(pb&&pb.tipo===S.tipo){aplicarPlan(pbNivel||pb.nivel);toast(`Volumen cambiado a ${v} piezas de feed por mes. Regenerá los meses para bajarlo a piezas.`)}else{dirty();toast("Volumen guardado: se usa al aplicar el plan base.")}renderSec("cont");derive();return}if(e.target.id==="opsCli"){const c=(opsClientes||[]).find(x=>x.id===e.target.value);S.opsCliente=c||null;dirty();renderSec("prev")}});
R.prev=()=>{const extra=["cpr","roas","ventas","seguidores","alcance"].filter(k=>S.prev[k]).length;return `${head("prev","Lectura del trimestre anterior","PM + Paid","")}
<label class="inl prim"><input type="checkbox" id="prevPrim"${S.prev.primera?" checked":""}> Es la primera estrategia de la cuenta (no hay trimestre anterior)</label>
${S.prev.primera?"":prevOpsHTML()}
<h3>Números del trimestre anterior</h3><p class="lead">Las metas de este trimestre se fijan sobre estos números, no sobre supuestos.</p><div class="g">${fi("Inversión total ("+S.moneda+")","prev.inversion",{t:"number"})}${fi("Resultados ("+TIPOS[S.tipo].res+")","prev.resultados",{t:"number"})}</div>
${mas("Más números"+(extra?` · ${extra} cargados`:" (opcional)"),`<div class="g">${fi("Costo por resultado","prev.cpr",{t:"number"})}${fi("ROAS","prev.roas",{t:"number"})}${fi("Ventas atribuidas","prev.ventas",{t:"number"})}${fi("Seguidores (variación)","prev.seguidores")}${fi("Alcance","prev.alcance")}</div>`)}
<h3>Qué se prometió</h3><p class="lead">Antes de escribir la lectura, mirá qué se prometió el trimestre pasado y qué dejó cada cierre de mes.</p><div id="prevEstBox">${prevEstHTML()}</div>
<h3>Qué dejó el trimestre</h3><div class="g2">${ta("Qué funcionó","prev.funciono",{ph:"Formatos, ángulos, productos, campañas…"})}${ta("Qué no funcionó","prev.nofunciono",{ph:"Y por qué creés que no funcionó…"})}</div>${ta("Qué cambia respecto del plan anterior","prev.aprendizajes",{opt:1,r:2,ph:"Ej. menos placas con precio, más prueba social…"})}`};
R.research=()=>{const nreg=["convertir","nombres","otras"].filter(k=>S.reglas[k]).length,ncomp=(S.research.comparables||[]).filter(c=>c.modelo).length;return `${head("research","Research","PM","")}
<h3>¿Ya tenés el research armado?</h3><p class="lead">Subilo y la IA completa los campos de abajo. Después revisás y ajustás.</p>
<div class="g2"><label class="drop" id="rDrop"><input type="file" id="rFile" accept=".pdf,.docx,.pptx,.txt,.md" hidden><b>Adjuntar archivo</b><span class="hint">PDF, Word, PowerPoint o texto</span></label>
<div class="drop" style="cursor:default"><b>O pegá el link de Drive</b><div class="drop-row"><input id="rLink" type="url" inputmode="url" spellcheck="false" autocomplete="off" aria-label="Link de Drive del research" placeholder="https://docs.google.com/…"><button type="button" class="sm" id="rLinkGo">Leer</button></div><span class="hint">Google Docs, Slides, PDF o Word en Drive</span></div></div>
<p class="hint" id="rSt" aria-live="polite">${S.research.adjunto?"Research leído: "+esc(S.research.adjunto)+". Los campos de abajo se completaron con ese archivo.":""}</p>
<h3>Público</h3>
${ta("Público objetivo","research.publico",{r:2,ph:"Edad, zona, hábitos, nivel socioeconómico, qué compra y cómo…"})}
<span class="fl sub">Personas</span>${rows("research.personas",[["Nombre","nombre"],["Quién es","quien"],["Dolor / problema","dolor"],["Qué lo mueve","motivacion"]],{nombre:"",quien:"",dolor:"",motivacion:""})}
<h3>Marca y propuesta</h3><div class="g2">${ta("Producto o servicio","research.producto",{r:2})}${ta("Propuesta de valor y posicionamiento","research.propuesta",{r:2})}${ta("Personalidad de marca","research.personalidad",{r:2,ph:"Ej. cercana, enérgica, sin exagerar…"})}${ta("Tono de voz","research.tono",{r:2,ph:"Ej. voseo, directo, frases cortas…"})}</div>${ta("Diferenciales","research.diferenciales",{opt:1,r:2})}
<h3>Competencia</h3>${rows("research.competencia",[["Marca","nombre"],["Instagram","ig","text","@"],["Qué hace bien","fuerte"],["Dónde es débil","debil"]],{nombre:"",ig:"",fuerte:"",debil:""})}
<p class="hint">Son los mismos perfiles que se cargan en el Excel de referencias para el scraping con Apify.</p>
${ta("Qué funciona en la categoría","reglas.categoria",{opt:1,r:3,ph:"Formatos y ángulos que rinden en las cuentas del rubro, y por qué…"})}
${mas("Productos comparables de la competencia"+(ncomp?` · ${ncomp}`:" (opcional)"),rows("research.comparables",[["Producto del cliente","modelo"],["Comparable de","marca"],["Precio del comparable","precio","number"],["En qué se diferencia","diferencia"]],{modelo:"",marca:"",precio:"",diferencia:""}))}
<h3>Reglas de la cuenta</h3><p class="lead">Lo que ninguna pieza puede hacer. La IA lo respeta y la herramienta revisa los textos antes de generar.</p>
<span class="fl" id="prohibL">Prohibido en las piezas</span><div class="chips" role="group" aria-labelledby="prohibL">${PROHIB.map(([k,l])=>`<button type="button" class="chip" data-prohib="${k}" aria-pressed="${(S.reglas.prohib||[]).includes(k)}">${l}</button>`).join("")}</div>
${mas("Más reglas: qué es convertir, cómo se escriben los nombres y otras"+(nreg?` · ${nreg} cargadas`:""),`<div class="g2">${ta("Qué es convertir para esta cuenta","reglas.convertir",{r:2,ph:"Ej. vende el concesionario: convertir es llevar a la ficha o a una prueba de manejo…"})}${ta("Cómo se escriben los productos y la marca","reglas.nombres",{r:2,ph:"Ej. siempre en femenino: la V150…"})}</div>${ta("Otras reglas","reglas.otras",{r:2,ph:"Temas, palabras o imágenes que no van…"})}`)}`};
R.obj=()=>{const m=meses();return `${head("obj","Objetivos del trimestre","PM","")}
<h3>La meta del trimestre</h3>
${ta("Objetivo de negocio del trimestre","obj.negocio",{r:2,ph:"Ej. pasar de ROAS 1,1 a 2,0 sosteniendo la inversión…",h:"Una frase con un número. Es el titular del plan y de la presentación."})}
<div class="scroll"><table class="rows"><thead><tr><th>Mes</th><th>Foco o campaña del mes</th><th>Meta del mes</th></tr></thead><tbody>${m.map((mm,i)=>`<tr><td><b>${mm}</b></td><td><input data-k="obj.meses.${i}.foco" name="obj.meses.${i}.foco" autocomplete="off" value="${esc(S.obj.meses[i].foco)}" placeholder="Ej. vuelta al entrenamiento…"></td><td><input data-k="obj.meses.${i}.meta" name="obj.meses.${i}.meta" autocomplete="off" value="${esc(S.obj.meses[i].meta)}" placeholder="Ej. 60 ${esc(TIPOS[S.tipo].res)}…"></td></tr>`).join("")}</tbody></table></div>
<p class="hint">KPIs para ${TIPOS[S.tipo].l.toLowerCase()}: ${TIPOS[S.tipo].kpis.join(", ")}.</p>
<h3>Los números del negocio</h3><p class="lead">Con ticket, margen e inversión la herramienta calcula cuánto tiene que vender la pauta para no perder plata.</p>
<div class="g">${fi("Ticket promedio ("+S.moneda+")","pauta.ticket",{t:"number"})}${fi("Margen %","pauta.margen",{t:"number",h:"Lo que le queda al cliente de cada venta después de sus costos."})}</div>
<div class="scroll"><table class="rows"><thead><tr><th>Inversión en plataformas (${S.moneda})</th>${m.map(x=>`<th class="num">${x}</th>`).join("")}</tr></thead><tbody><tr><td>Por mes</td>${[0,1,2].map(j=>`<td><input class="num" type="number" inputmode="decimal" data-k="pauta.inv.${j}" name="pauta.inv.${j}" value="${esc(S.pauta.inv[j])}"></td>`).join("")}</tr></tbody></table></div>
<div id="negBox"></div>
<h3>Objetivos de redes</h3><p class="lead">Cuánto tiene que crecer la cuenta, además de lo que vende. Valores por mes, salvo seguidores totales.</p>
<div class="mtabs" role="group" aria-label="Red">${(S.cont.redes||[]).map(r=>`<button type="button" class="sm" data-soctab="${esc(r)}" aria-pressed="${socRed()===r}">${esc(r)}</button>`).join("")}</div>
<div class="scroll"><table class="rows soc"><thead><tr><th>KPI · ${esc(socRed())}</th><th class="num">Último mes cerrado</th>${m.map(x=>`<th class="num">${x}</th>`).join("")}<th class="num">Variación</th></tr></thead><tbody>${SOC.map(([k,l,u])=>{const o=socOf()[k]||{},pk=`obj.socialP.${socRed()}.${k}`;return `<tr><td>${l}${u?" ("+u+")":""}</td><td><input class="num" type="number" step="any" inputmode="decimal" data-k="${pk}.base" value="${esc(o.base??"")}"></td>${[0,1,2].map(j=>`<td><input class="num" type="number" step="any" inputmode="decimal" data-k="${pk}.m.${j}" value="${esc((o.m||[])[j]??"")}"></td>`).join("")}<td class="num" id="socv_${k}"></td></tr>`}).join("")}</tbody></table></div>
<p class="hint">La variación compara el promedio de las metas con el último mes cerrado.</p>`};
R.prod=()=>{const O=OFERTA[S.tipo]||OFERTA.ecommerce;return `${head("prod","Productos y fechas","PM","Qué se empuja cada mes y con qué condición. Los eventos con fecha arman solos el calendario de encendido y apagado de pauta.")}
<h3>${O.xl}</h3><p class="lead" style="margin:0 0 10px">Si el cliente mandó un Excel o CSV con su lista y precios, subilo y elegí qué columna es cada dato. Si no hay archivo, cargalos a mano en la tabla de abajo.</p>
<label class="drop" id="drop"><input type="file" id="xlFile" accept=".xlsx,.xls,.csv" hidden><b>${S.prodArchivo?"Archivo importado: "+esc(S.prodArchivo):"Arrastrá el Excel acá o tocá para elegirlo"}</b><span class="hint">.xlsx, .xls o .csv · se lee en tu navegador, no se sube a ningún lado</span></label>
<div id="xlMap"></div>
<h3>${O.t}</h3>${rows("productos",[["Mes","mes","sel",["Todos",...meses()]],[O.item,"nombre"],[O.precio,"precio","text",S.tipo==="servicios"?"Vacío o \"a convenir\"":"Opcional"],...(O.oferta?[[O.oferta,"oferta"]]:[]),["Foco","estrella","chk"]],{mes:"Todos",nombre:"",precio:"",oferta:"",estrella:false})}
<p class="tip"><b>${O.star}</b> Marcá uno o dos por trimestre: ahí se concentra la inversión para escalar.</p>
<h3>Efemérides, fechas y eventos</h3><p class="lead" style="margin:0 0 8px">Vienen cargados los feriados nacionales y las fechas generales del trimestre. Sumá las del rubro con IA, borrá las que no van y decí cómo toma cada una la marca.</p><div class="mbtn" style="margin-bottom:8px"><button type="button" class="sm vio" id="efemIA"${efemBusy?" disabled":""}>${efemBusy?"Buscando…":"Sumar fechas del rubro con IA"}</button><button type="button" class="sm" id="efemBase">Traer feriados y fechas generales</button></div>${rows("eventos",[["Fecha","fecha","date"],["Momento","nombre"],["Tipo","tipo","sel",EV_TIPOS],["Prioridad","prio","sel",PRIOS],["Cómo lo toma la marca","accion"],["Pieza","pieza","sel",FMTS],["Descuento","descuento"]],{fecha:"",nombre:"",tipo:"Efeméride",prio:"Media",accion:"",pieza:"Reel",descuento:""})}
${ta("Fechas que no tomamos","noTomamos",{r:2,ph:"Ej. Hot Sale como único mensaje; efemérides sin relación con la marca"})}
<div id="cobBox"></div>`};
R.lanz=()=>`${head("lanz","Proyectos y lanzamientos","PM + Social","Cada proyecto tiene su propio plan de contenido: un lanzamiento, una campaña, una serie o un evento. Elegí el tipo y el día 0: la herramienta arma la curva de piezas con sus fechas y las suma al plan del mes.")}
<details class="fino"><summary>Tipos de proyecto: lanzamiento (N1, N2, cápsula), campaña, serie y evento. Abrí para ver la curva de cada uno.</summary><div class="types">${Object.entries(SEQ).map(([k,t])=>`<div class="kpi"><b style="font-size:15px">${t.l}</b><small>${t.d} · ${t.p.length} piezas</small></div>`).join("")}</div>
<p class="tip"><b>Cuando coinciden varios lanzamientos en un mes,</b> cada uno sale como cápsula para que no se pisen y el mes no se llene de producto.</p></details>
<h3>Proyectos del trimestre</h3>${rows("lanz",[["Proyecto","nombre"],["Tipo","tipo","sel",Object.keys(SEQ).map(k=>[k,SEQ[k].l])],["Día 0","fecha","date"],["Estado","estado","sel",["En desarrollo","Terminado","Archivado"]],["Producto","producto"],["Frase de campaña","frase"]],{nombre:"",tipo:"CAMP",fecha:"",estado:"En desarrollo",producto:"",frase:"",nota:"",info:"",mood:""})}
${S.lanz.filter(l=>l.nombre).length?`<h3>Información y moodboard de cada proyecto</h3>${S.lanz.map((l,i)=>l.nombre?`<div class="pcard" style="margin-bottom:10px"><b>${esc(l.nombre)}</b><div class="g2" style="margin-top:8px">${ta("Qué es y qué lo hace distinto","lanz."+i+".info",{r:3,ph:"Ficha, público, colores, frase y bajada"})}${ta("Moodboard y referencias (un link por línea)","lanz."+i+".mood",{r:3,ph:"https://…"})}</div></div>`:"").join("")}`:""}
<p class="hint">Archivado saca el proyecto del plan sin borrarlo. Terminado lo deja como registro.</p><h3>Plan de contenido de cada proyecto</h3>
<div id="lanzSeq"></div>`;
R.cont=()=>{const m=meses(),t=S.cont.tot,i=mesSel,al=S.cont.alloc[i]||{},P=PLANES[S.tipo],T=TIPOS[S.tipo],pb=S.cont.planBase,nv=pbNivel||(pb&&pb.tipo===S.tipo?pb.nivel:"estandar"),sv=planBaseVol(S.tipo,nv),FF=[...FEED,"Coautoría"],W=pesoDe(),feedJ=j=>FF.reduce((a,f)=>a+n((t[f]||[])[j]),0),pfeed=(p,j)=>FF.reduce((a,f)=>a+n(S.cont.alloc[j]?.[p]?.[f]),0),pp=S.cont.pilPeso||{},sumP=S.cont.pil.reduce((a,p)=>a+(pp[p]!=null&&pp[p]!==""?n(pp[p]):Math.round(W[p])),0);
 return `${head("cont","Contenido","Social","Volumen, funnel, pilares y ángulos. El tipo de marca sugiere un punto de partida; todo se puede cambiar.")}
<div class="sug"><div><p class="ov" style="margin:0">Sugerencia para ${esc(T.l.toLowerCase())}</p><p style="margin:2px 0 0;color:var(--ink2);font-size:13.5px">${esc(P.foco)}</p></div><div class="chips">${Object.entries(NIVELES).map(([k,v])=>`<button type="button" class="chip" data-pnivel="${k}" aria-pressed="${k===nv}" title="${esc(v.d)}">${v.l}</button>`).join("")}</div>
${pbAsk?`<div class="sugok"><span class="hint">Reemplaza volumen, pilares, pesos, días y funnel por la sugerencia. Las piezas ya trabajadas se conservan.</span><button type="button" class="sm vio" id="pbOk">Sí, usar sugerencia</button><button type="button" class="sm" id="pbNo">Cancelar</button></div>`:`<button type="button" class="sm" id="pbApply">Usar sugerencia ${NIVELES[nv].l.toLowerCase()}</button>`}</div>
<h3>Volumen por mes</h3><p class="lead" style="margin:0 0 8px">Cuántas piezas de cada formato salen por mes. La columna Sugerido es solo una referencia: cambiá cualquier número y el reparto por pilar se recalcula solo.</p>
<div class="scroll"><table class="rows vol"><thead><tr><th>Formato</th><th class="num">Sugerido</th>${m.map(x=>`<th class="num">${x}</th>`).join("")}</tr></thead><tbody>${FMTS.map(f=>`<tr><td>${FMT_LBL[f]||f}</td><td class="num hint">${sv[f]||"–"}</td>${[0,1,2].map(j=>`<td><input class="num" type="number" min="0" data-k="cont.tot.${f}.${j}" value="${esc((t[f]||[])[j]??"")}" aria-label="${esc(f)} en ${esc(m[j])}"></td>`).join("")}</tr>`).join("")}
<tr class="tot"><td><b>Feed total</b></td><td class="num hint">${FF.reduce((a,f)=>a+(sv[f]||0),0)}</td>${[0,1,2].map(j=>`<td class="num"><b>${feedJ(j)}</b></td>`).join("")}</tr></tbody></table></div>
<label class="f" style="margin-top:12px"><span>Días de publicación del feed</span></label><div class="chips">${[1,2,3,4,5,6,0].map(d=>`<button type="button" class="chip" data-dia="${d}" aria-pressed="${(S.cont.dias||[]).includes(d)}">${DIAS_L[d]}</button>`).join("")}</div>
<div class="g2" style="margin-top:8px">${fi("Horarios","cont.horario",{ph:"Ej. feed a las 19 h; historias durante el día"})}${fi("Piezas por semana que puede producir el equipo","cont.capacidad",{t:"number",ph:"Opcional"})}</div>
<h3>Mix del funnel</h3><p class="lead" style="margin:0 0 8px">Qué parte del contenido empuja cada etapa. La meta es tuya: el plan muestra cuánto da con los pilares y pesos de abajo.</p>
<div id="funBox"></div>
<h3>Pilares y peso</h3><p class="lead" style="margin:0 0 8px">Qué parte del feed se lleva cada pilar y qué etapa del funnel empuja. Cargá el peso en % o en piezas: el resto se ajusta en proporción.</p>
<div class="scroll"><table class="rows pilw"><thead><tr><th>Pilar</th><th>Etapa del funnel</th><th class="num">Peso %</th>${m.map(x=>`<th class="num">Piezas ${x.slice(0,3).toLowerCase()}.</th>`).join("")}<th></th></tr></thead><tbody>${S.cont.pil.map(p=>{const c=pilCfg(p);return `<tr><td><b>${esc(p)}</b></td><td><span class="fchips">${FUN.map(f=>`<button type="button" class="fchip" data-fun="${esc(p)}|${f}" aria-pressed="${c.funnel.includes(f)}">${f}</button>`).join("")}</span></td><td><input class="num" type="number" min="0" max="100" data-ppeso="${esc(p)}" value="${esc(pp[p]!=null&&pp[p]!==""?pp[p]:Math.round(W[p]))}" aria-label="Peso de ${esc(p)}"></td>${[0,1,2].map(j=>`<td class="num"><input class="num" type="number" min="0" data-ppz="${esc(p)}|${j}" value="${pfeed(p,j)}" aria-label="Piezas de ${esc(p)} en ${esc(m[j])}"></td>`).join("")}<td><button type="button" class="x" data-pil="${esc(p)}" aria-label="Quitar ${esc(p)}">×</button></td></tr>`}).join("")}
<tr class="tot"><td><b>Total</b></td><td></td><td class="num ${Math.abs(sumP-100)>1?"warn":""}"><b>${sumP}%</b></td>${[0,1,2].map(j=>`<td class="num"><b>${S.cont.pil.reduce((a,p)=>a+pfeed(p,j),0)}</b>/${feedJ(j)}</td>`).join("")}<td></td></tr></tbody></table></div>
${Math.abs(sumP-100)>1?`<p class="hint warn">Los pesos suman ${sumP}%: se reparten en proporción. Ajustalos para que den 100%.</p>`:""}
<div class="addpil"><select id="addPilSel" aria-label="Sumar pilar"><option value="">Sumar un pilar…</option>${[...new Set([...Object.keys(P.pil),...PILARES])].filter(p=>!S.cont.pil.includes(p)).map(p=>`<option>${esc(p)}</option>`).join("")}</select><input id="newPil" placeholder="o escribí uno propio"><button type="button" class="sm" id="addPil">Agregar</button></div>
<h3>Ángulos por pilar</h3><p class="lead" style="margin:0 0 8px">Cada pilar tiene sus propios ángulos: la forma de contarlo. Elegí los que van y cuántas piezas lleva cada uno.</p>
<div class="pils">${S.cont.pil.map(p=>{const c=pilCfg(p),angs=[...new Set([...angLib(p),...Object.keys(c.ang)])],fp=pfeed(p,0),sa=Object.values(c.ang).reduce((a,b)=>a+n(b),0);return `<div class="pcard"><div class="ph2"><b>${esc(p)}</b><span class="hint">${fp} ${fp===1?"pieza":"piezas"} en ${esc(m[0].toLowerCase())}${sa!==fp?` · <span class="warn">ángulos suman ${sa}</span>`:""}</span></div>
<div class="angs">${angs.map(a=>{const on=a in c.ang;return `<span class="ang${on?" on":""}"><button type="button" data-pang="${esc(p)}|${esc(a)}" aria-pressed="${on}">${esc(a)}</button>${on?`<input type="number" min="0" data-pangn="${esc(p)}|${esc(a)}" value="${esc(c.ang[a])}" aria-label="Piezas de ${esc(a)}">`:""}</span>`}).join("")}<input class="angnew" data-newang="${esc(p)}" placeholder="+ ángulo propio" aria-label="Agregar ángulo a ${esc(p)}"></div>
<details class="fino"><summary>Pregunta que responde y cómo se mide</summary><div class="g2" style="margin:8px 0"><label class="f"><span>Pregunta que responde</span><input data-k="cont.pilCfg.${esc(p)}.pregunta" value="${esc(c.pregunta||"")}"></label><label class="f"><span>Se mide con</span><input data-k="cont.pilCfg.${esc(p)}.metrica" value="${esc(c.metrica||"")}"></label></div></details></div>`}).join("")}</div>
<h3>Ajuste fino</h3><details class="fino"><summary>Semana tipo, series fijas, reparto por pilar y formato, y quién hace cada formato. Opcional.</summary>
${semHTML()}
<h4 class="x">Series fijas (opcional)</h4><p class="hint" style="margin:0 0 6px">Solo si el cliente tiene un formato que se repite, por ejemplo un consejo todos los martes.</p>${rows("cont.series",[["Serie","nombre"],["Formato","formato","sel",FMTS],["Pilar","pilar","sel",S.cont.pil],["Frecuencia","frec","sel",["Semanal","Quincenal","Mensual"]],["Día","dia","sel",DIAS_L.slice(1).concat(DIAS_L[0])]],{nombre:"",formato:"Reel",pilar:S.cont.pil[0]||"",angulo:"",frec:"Semanal",dia:"Martes"})}
<h4 class="x">Reparto por pilar y formato</h4><div class="mtabs">${m.map((x,j)=>`<button type="button" class="sm" data-mes="${j}" aria-pressed="${j===i}">${x}</button>`).join("")}</div>
<div class="scroll"><table class="alloc"><thead><tr><th>Pilar</th>${FMTS.map(f=>`<th class="num">${f==="Historia"?"Historias":f}</th>`).join("")}</tr></thead><tbody>${S.cont.pil.map(p=>`<tr><td>${esc(p)}</td>${FMTS.map(f=>`<td class="num"><input type="number" min="0" data-al="${esc(p)}|${f}" value="${esc(al[p]?.[f]??"")}"></td>`).join("")}</tr>`).join("")}</tbody></table></div>
<h4 class="x">Quién hace cada formato</h4><p class="hint" style="margin:0 0 6px">Define quién produce cada pieza por defecto. En cada pieza se puede cambiar.</p>
<div class="scroll"><table class="rows"><thead><tr><th>Formato</th><th>Lo hace</th></tr></thead><tbody>${FMTS.map(f=>`<tr><td>${FMT_LBL[f]||f}</td><td><select data-k="cont.prodDef.${f}">${Object.keys(PRODS).map(k=>`<option${prodDefOf(f)===k?" selected":""}>${k}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>
</details>`};
const JOR_T=["Audiovisual","Social","Creador / UGC","Influencer","Cliente"];
function jorResumen(){const m=meses();return `<div class="jres">${m.map(mm=>{const J=(S.cont.jornadas||[]).filter(r=>r.mes===mm&&(r.nombre||r.resuelve));const pz=J.reduce((a,r)=>a+n(r.piezas),0);return `<div><span>${esc(mm)}</span><b>${J.length}</b><small>${J.length===1?"jornada":"jornadas"}${pz?` · ${pz} piezas`:""}</small>${J.map(r=>`<em>${esc(r.nombre||r.resuelve)}${r.quien?` · ${esc(r.quien)}`:""}</em>`).join("")}</div>`}).join("")}</div>`}
R.crea=()=>`${head("crea","Jornadas y quién aparece","PM + Social","Cuántas jornadas de contenido hay por mes y quién las hace: de acá sale cuánto contenido propio se puede producir.")}
<h3>Jornadas de contenido por mes</h3><p class="lead" style="margin:0 0 8px">Cada jornada es un día de producción: rodaje, sesión de fotos, visita al local o grabación de un creador. Lo que dejan es la base del contenido del mes.</p>
${jorResumen()}
${rows("cont.jornadas",[["Mes","mes","sel",meses()],["Jornada","nombre","text","Ej. Obra Romina, showroom"],["Quién la hace","tipo","sel",JOR_T],["Generadores","quien","text","Ej. Lucas (UGC), productora"],["Qué resuelve","resuelve"],["Piezas que deja","piezas","number"]],{mes:meses()[0],nombre:"",tipo:"Audiovisual",quien:"",resuelve:"",piezas:""})}

<h3>Generadores de contenido por nivel</h3>${rows("crea.creadores",[["Nombre","nombre"],["Nivel / tipo","tipo","sel",CRE_TIPOS],["Qué hace / rol","rol"],["Piezas por mes","cant","number"],["Cómo se mide","metrica"]],{nombre:"",tipo:"UGC pago",rol:"",cant:"",metrica:""})}
<details style="margin-top:10px"><summary class="hint" style="cursor:pointer">Qué es cada nivel</summary><ul style="margin:8px 0 0;padding-left:18px;font-size:13.5px;color:var(--ink2)">${Object.entries(CRE_NIV).map(([k,v])=>`<li><b>${k}:</b> ${v}</li>`).join("")}</ul></details>
<div class="g2" style="margin-top:12px">${ta("Criterios para elegir creadores","crea.criterios",{r:3,ph:"Público, uso real, rendimiento contra su mediana, exclusividad por segmento"})}${ta("Reglas del brief","crea.brief",{r:3})}</div>
<h3>Matriz creador × ángulo × formato (opcional)</h3><details class="fino"${(S.crea.matriz||[]).length?" open":""}><summary>Para cuentas con varios creadores: el sistema la sugiere con los ángulos y creadores cargados. P1 se produce primero.</summary>
<button type="button" class="sm vio" id="sugMat">Sugerir matriz</button>
<div style="margin-top:10px">${rows("crea.matriz",[["Creador","creador","sel",S.crea.creadores.map(c=>c.nombre||c.tipo)],["Ángulo","angulo","sel",narrList()],["Formato","formato","sel",FMTS],["Prioridad","prio","sel",["P1","P2","P3"]],["Hook / idea","hook"]],{creador:"",angulo:"",formato:"Reel",prio:"P2",hook:""})}</div></details>`;
R.pauta=()=>{const t=TIPOS[S.tipo],m=meses(),cur=S.moneda;return `${head("pauta","Pauta e inversión","Paid","")}
<h3>Dónde y para qué</h3><span class="fl" id="platL">Plataformas</span><div class="chips" role="group" aria-labelledby="platL">${PLATS.map(p=>`<button type="button" class="chip" data-plat="${p}" aria-pressed="${S.pauta.plats.includes(p)}">${p}</button>`).join("")}</div>
<span class="fl" id="objsL">Objetivos de campaña</span>${(()=>{const sel=S.pauta.objs||[],ch=o=>`<button type="button" class="chip" data-obj="${esc(o)}" aria-pressed="${sel.includes(o)}">${esc(o)}</button>`,vis=OBJS.filter(o=>sel.includes(o)),rest=OBJS.filter(o=>!sel.includes(o));return `<div class="chips" role="group" aria-labelledby="objsL">${vis.map(ch).join("")||`<span class="hint">Ninguno elegido todavía.</span>`}</div>${mas(`Sumar otro objetivo (${rest.length})`,`<div class="chips" role="group" aria-label="Otros objetivos de campaña">${rest.map(ch).join("")}</div>`,!vis.length,"pobjs")}`})()}
<span class="fl" id="evL">Eventos de optimización <em class="op">el primero que elegís es el principal ★</em></span>${(()=>{const sel=S.pauta.eventos||[],sug=TIPOS[S.tipo].evento,ch=e=>`<button type="button" class="chip" data-evento="${esc(e)}" aria-pressed="${sel.includes(e)}">${sel[0]===e?"★ ":""}${esc(e)}</button>`,vis=[...new Set([...sel,sug].filter(Boolean))],rest=EVENTOS.filter(e=>!vis.includes(e));return `<div class="chips" role="group" aria-labelledby="evL">${vis.map(ch).join("")}</div>${mas(`Ver otros eventos (${rest.length})`,`<div class="chips" role="group" aria-label="Otros eventos de optimización">${rest.map(ch).join("")}</div>`,false,"pev")}`})()}
<p class="hint">Ticket (${S.pauta.ticket?cur+" "+nfm(n(S.pauta.ticket)):"sin cargar"}), margen (${S.pauta.margen?S.pauta.margen+"%":"sin cargar"}) e inversión por mes se cargan en Objetivos y números.</p>
<h3>Inversión y estimación por mes</h3><p class="lead">Cargá el costo objetivo: las estimaciones se calculan solas para que no queden números que no cierran.</p><div class="scroll"><table class="rows"><thead><tr><th>Mes</th><th class="num">Inversión</th><th class="num">${esc(evU()[0][0].toUpperCase()+evU()[0].slice(1))} objetivo</th><th class="num">${esc(evU()[1][0].toUpperCase()+evU()[1].slice(1))}</th><th class="num">Ventas estimadas</th><th class="num">ROAS</th></tr></thead><tbody>${m.map((mm,i)=>`<tr><td><b>${mm}</b></td><td class="num">${S.pauta.inv[i]?money(n(S.pauta.inv[i])):"–"}</td><td><input class="num" type="number" data-k="pauta.cpr.${i}" value="${esc(S.pauta.cpr[i])}"></td><td class="num" id="er${i}"></td><td class="num" id="ev${i}"></td><td class="num" id="eo${i}"></td></tr>`).join("")}</tbody></table></div><p class="hint" id="estWarn"></p>
<h3>Estructura de campañas</h3><div class="g">${fi("Testing (ABO) %","pauta.split.tst",{t:"number",h:"Creativos y audiencias nuevas"})}${fi("Escalado (CBO) %","pauta.split.esc",{t:"number",h:"Solo creativos graduados"})}${fi("Promos (ABO) %","pauta.split.prm",{t:"number",h:"Se encienden y apagan por evento"})}</div><p class="hint" id="splitSum"></p>`};
const CP_TIPOS=["Video UGC","Video founder","Video testimonio","Reel editado","Estático producto + precio","Estático oferta","Carrusel","Catálogo dinámico","Story vertical","Video con voz en off","Reel orgánico"];
const CP_ORIG=["Exclusivo pauta","Pedido a diseño","Productora / filmación","Creador externo","Hecho con IA"];
R.cpauta=()=>`${head("cpauta","Creativos para pauta","Paid + Diseño","Qué creativos necesita la pauta además del contenido del feed: volumen, tipo, formato y de dónde salen. Lo que dice “pedido a diseño” o “productora” es trabajo extra que hay que pedir por fuera del calendario orgánico.")}
<h3>Resumen</h3><div class="kpis" id="cpSum"></div>
<h3>Creativos que necesitamos por mes</h3>${rows("cpauta.rows",[["Tipo","tipo","sel",CP_TIPOS],["Formato","formato","sel",["9:16","4:5","1:1","16:9"]],["Por mes","cant","number"],["De dónde sale","origen","sel",CP_ORIG],["Ángulo","angulo","sel",["",...new Set([...S.cont.pil.flatMap(p=>Object.keys(pilCfg(p).ang)),...ANGULOS])]],["Notas","nota"]],{tipo:"Estático producto + precio",formato:"4:5",cant:"",origen:"Pedido a diseño",angulo:"",nota:""})}`;
R.proto=()=>{const t=TIPOS[S.tipo];return `${head("proto","Protocolo de pauta","Paid","")}
<h3>Semáforo de optimización</h3><p class="lead">Rojo se corta, amarillo se observa 3 días más, verde pasa a escalado. Cargá el valor de hoy para ver dónde está parada la cuenta.</p>
<div class="scroll"><table class="sem"><thead><tr><th>KPI</th><th>Mejor si</th><th class="hr">Cortar</th><th class="ha">Observar</th><th class="hv">Graduar</th><th>Cuenta hoy</th><th>Fuente</th><th></th></tr></thead><tbody>${S.proto.sem.map((r,i)=>{const k="proto.sem."+i,lt=r.dir==="menos";return `<tr><td><input data-k="${k}.kpi" value="${esc(r.kpi)}" style="min-width:150px"><select data-k="${k}.u" aria-label="Unidad" style="margin-top:4px;min-height:32px;padding:3px 6px;font-size:13px">${[["$","Monto"],["%","Porcentaje"],["","Número"]].map(o=>`<option value="${o[0]}"${r.u===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select></td>
<td><select data-k="${k}.dir" style="min-width:110px">${[["menos","Más bajo"],["mas","Más alto"]].map(o=>`<option value="${o[0]}"${r.dir===o[0]?" selected":""}>${o[1]}</option>`).join("")}</select></td>
<td class="r"><div class="cell"><b>${lt?"&gt;":"&lt;"}</b><input type="number" step="any" data-k="${k}.rojo" value="${esc(r.rojo)}"></div></td>
<td class="a"><span id="obs${i}"></span></td>
<td class="v"><div class="cell"><b>${lt?"&lt;":"&gt;"}</b><input type="number" step="any" data-k="${k}.verde" value="${esc(r.verde)}"></div></td>
<td><div class="cell"><i class="dot" id="dot${i}"></i><input type="number" step="any" data-k="${k}.hoy" value="${esc(r.hoy)}" style="min-width:80px"></div></td>
<td class="hint" style="font-size:12px">${esc(r.nota||"")}</td><td class="x"><button type="button" class="sm" data-del="proto.sem" data-i="${i}" aria-label="Quitar KPI">×</button></td></tr>`}).join("")}</tbody></table></div>
<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="sm add" data-add="proto.sem" data-new='${esc(JSON.stringify({kpi:"",dir:"menos",u:"$",rojo:"",verde:"",hoy:"",nota:"Propio del cliente"}))}'>+ Agregar KPI</button><button type="button" class="sm add" id="semReset">Volver a los valores de referencia</button></div>
<p class="hint">La primera fila es el KPI de decisión: define cuándo se corta y cuándo se gradúa. ${S.tipo==="ecommerce"?"Valores de referencia en ARS del protocolo Atletic.":S.tipo==="servicios"?"Valores de referencia en USD del protocolo NyM.":"Todavía no hay protocolo de referencia para este tipo: los montos se definen con el histórico de la cuenta."}</p>
<h3>Aprendizaje mínimo</h3><div class="g">${fi("Inversión mínima antes de juzgar","proto.u.aprendMonto",{t:"number"})}${fi("O "+t.res+" mínimos","proto.u.aprendEventos",{t:"number"})}${fi("Y días mínimos","proto.u.dias",{t:"number"})}</div>
<h3>Reglas</h3><details class="mas"><summary>Ver las reglas que salen de lo cargado (van a la presentación)</summary><div class="mas-b"><ul id="reglas" class="reglas-l"></ul></div></details>
${ta("Reglas propias del cliente","proto.reglas",{opt:1,r:2})}
<h3>Encendido y apagado por evento</h3><p class="lead">Sale solo de las fechas cargadas en “Qué vendemos y fechas”.</p><div class="scroll"><table><thead><tr><th>Evento</th><th>D-3 · cargar en pausa</th><th>D-1 · encender</th><th>D+1 · apagar</th><th>D+7 · medir piso</th></tr></thead><tbody id="onoff"></tbody></table></div>`};
R.cal=()=>{const m=meses(),i=calMes;return `<div class="shd"><p class="ov">Mes</p><h1>Calendario de ${esc(m[i].toLowerCase())}.</h1><div class="meta"><span class="own">Responsable: Social</span><span class="own" style="background:#E6F6EC;color:#0E7C3E">Se arma solo</span></div><p class="lead">Lo aprobado baja solo, en el día que le toca según la semana tipo. Arrastrá una pieza para moverla.</p></div><!--/head-->
${contTabs()}<div class="ptool"><div class="seg2"><button type="button" class="sm" data-calv="mes" aria-pressed="${calV==="mes"}">Mes</button><button type="button" class="sm" data-calv="agenda" aria-pressed="${calV==="agenda"}">Agenda</button></div><span style="flex:1"></span><button type="button" class="sm" id="cChk">Chequear el mes</button><button type="button" class="sm" id="calIcs">Descargar para Google Calendar</button><button type="button" class="sm" id="calCsv">Descargar CSV</button></div>
<div class="ptool fl"><div class="seg2">${CALF.map(([k,l])=>`<button type="button" class="sm" data-calf="${k}" aria-pressed="${calF===k}">${l}</button>`).join("")}</div><select id="calR" aria-label="Plataforma" style="width:auto"><option value="">Todas las plataformas</option>${(S.cont.redes||[]).map(r=>`<option${calR===r?" selected":""}>${esc(r)}</option>`).join("")}</select></div>
<p class="tip" id="calNote"></p><details class="fino calmixd"><summary>Mix del funnel y de pilares del mes</summary><div id="calMix"></div></details>
<div class="calwrap"><div id="calGrid"></div><aside class="calside" id="calSide"></aside></div>`};
R.ads=()=>{const m=meses();return `<div class="shd"><p class="ov">Pauta · mensual</p><h1>Plan de pauta de ${esc(m[adsMes].toLowerCase())}.</h1><div class="meta"><span class="own">Responsable: Paid</span></div><p class="lead">Qué piezas aprobadas del contenido van a pauta, qué creativos exclusivos hacen falta, con qué campaña y presupuesto, y con qué nombre se cargan. Se descarga en CSV para armar los anuncios.</p></div><!--/head-->
${contTabs()}
<div class="ptool"><div class="seg2"><button type="button" class="sm" data-adssrc="cal" aria-pressed="${adsSrc==="cal"}">Publicaciones</button><button type="button" class="sm" data-adssrc="hist" aria-pressed="${adsSrc==="hist"}">Con historias</button><button type="button" class="sm" data-adssrc="on" aria-pressed="${adsSrc==="on"}">Solo lo que va a pauta</button></div>
<select id="adsF" aria-label="Filtrar por formato"><option value="">Todos los formatos</option>${FMTS.map(f=>`<option value="${f}"${adsF===f?" selected":""}>${f==="Historia"?"Historias":f}</option>`).join("")}</select>
<span style="flex:1"></span><button type="button" class="sm" id="adsCP">Sumar creativos pedidos en la estrategia</button><button type="button" class="sm" id="adsAdd">+ Creativo exclusivo</button><button type="button" class="sm pri" id="adsCsv">Descargar CSV para Meta</button></div>
<div id="adsSum"></div><div id="adsList"></div><div id="adsOn"></div>`};
R.pend=()=>`${head("pend","Pendientes del cliente","PM","")}<h3>Pendientes del cliente</h3><p class="lead">Cada uno con responsable y fecha, para que la estrategia no dependa de algo que nunca llega.<abbr class="rq" title="Necesario para presentar" aria-hidden="true">*</abbr></p>${rows("pend",[["Pendiente","tarea"],["Responsable","resp","sel",["Cliente","PM","Social","Paid","Diseño"]],["Fecha","fecha","date"]],{tarea:"",resp:"Cliente",fecha:""})}`;
R.gen=()=>`${head("gen","Borrador y presentación","PM","")}
<h3>Redactar los textos con IA</h3>
<p class="lead">La IA escribe los textos de cada slide con todo lo cargado. Los números no los inventa: usa los tuyos.</p>
<details class="mas"><summary>Qué escribe la IA</summary><div class="mas-b"><p class="hint">El titular del resumen, la síntesis del público y las personas, la narrativa de cada mes, para qué sirve cada pilar, un hook de ejemplo por ángulo, los riesgos de la pauta y los próximos pasos. Sin este paso la presentación sale igual, con los datos tal cual se cargaron.</p></div></details>
<div class="acts"><button type="button" class="vio" id="bAI">${S.ai?"Volver a redactar":"Redactar con IA"}</button><span class="hint" id="aiSt" aria-live="polite">${S.ai?"Ya hay un borrador. Revisalo y editalo abajo antes de crear la presentación.":""}</span></div>
<div id="aiBox"></div>
<h3>Crear la presentación</h3>
<p class="lead">Se crea en Google Slides, en la carpeta de Drive del cliente${S.drive?"":` (todavía no hay carpeta: queda en tu Drive)`}. Desde ahí la compartís y el cliente comenta.</p>
<div class="acts"><button type="button" class="pri" id="bSlides">Crear en Google Slides</button><button type="button" id="bPPT">Descargar PPTX del cliente</button><button type="button" id="bAnexo">Descargar anexo interno</button></div><p class="hint">La del cliente deja afuera lo interno (fee, números del negocio, semáforo, reglas, producción y matriz). Eso va en el anexo.</p>
<p class="hint" id="slSt" aria-live="polite">${S.slides?.id?`Última versión creada el ${esc(S.slides.fecha)}.`:""}</p><div id="slLink"></div>
<h3>Traer los comentarios del cliente</h3>
<p class="lead">Cuando el cliente comente en Google Slides, traelos acá para ajustar la estrategia al lado de los datos.</p>
<button type="button" id="bCom">Traer comentarios de Google Slides</button><div id="comBox"></div>`;

/* ---------- render ---------- */
const filled=v=>Array.isArray(v)?v.some(filled):v&&typeof v==="object"?Object.values(v).some(filled):v!==""&&v!=null&&v!==false&&v!==0;
const TOUCH={base:()=>S.cliente,prev:()=>filled(S.prev),research:()=>filled(S.research),obj:()=>filled(S.obj.negocio)||S.obj.meses.some(m=>m.foco),prod:()=>filled(S.productos)||filled(S.eventos),lanz:()=>S.lanz.some(l=>l.nombre),cont:()=>!!(S.cont.planBase?!S.cont.planBase.nuevo:filled(S.cont.tot)),crea:()=>S.crea.creadores.some(c=>c.nombre)||S.crea.matriz.length||(S.cont.jornadas||[]).some(r=>r.nombre||r.resuelve),pauta:()=>filled(S.pauta.inv),cpauta:()=>S.cpauta.rows.some(r=>r.cant),proto:()=>filled(S.proto.sem.map(r=>r.hoy)),pend:()=>S.pend.some(p=>p.tarea),gen:()=>!!S.ai};
function noteBlk(id){if(id==="gen"||MODS.includes(id))return "";const nt=S.notas[id]||{};return `<details class="blk note"${nt.txt?" open":""}><summary><b>Aclaraciones de la PM</b>${nt.txt?' <span class="tg e-propuesta">1</span>':""}</summary><p class="lead" style="margin:8px 0 10px">Contexto, decisiones o pedidos del cliente sobre esta parte. La IA los tiene en cuenta al redactar.</p><textarea data-k="notas.${id}.txt" rows="3" aria-label="Aclaraciones de la PM" placeholder="Ej. el cliente no quiere mostrar precios en los anuncios">${esc(nt.txt||"")}</textarea><label class="done" style="margin-top:8px"><input type="checkbox" data-k="notas.${id}.cli" ${nt.cli?"checked":""}>Mostrar esta aclaración al cliente en la presentación</label></details>`}
function wrapBlocks(html){const [hd,rest]=html.split("<!--/head-->");const parts=rest.split("<h3>");let out=hd;if(parts[0].trim())out+=/<(input|select|textarea|button|table)/.test(parts[0])?`<div class="blk">${parts[0]}</div>`:parts[0];parts.slice(1).forEach(p=>{const k=p.indexOf("</h3>");if(k>0&&!/[.?!:>]\s*$/.test(p.slice(0,k)))p=p.slice(0,k)+"."+p.slice(k);out+=`<div class="blk"><h3>${p}</div>`});return out}
function migrate(){const B=blank();if(!S.evAuto&&!S.ejemplo&&!(S.eventos||[]).some(e=>e.nombre)){S.eventos=efemDefault();S.evAuto=true}if(!Array.isArray(S.insp))S.insp=[];if(!Array.isArray(S.mesT))S.mesT=[[],[],[]];if(S.pauta&&!Array.isArray(S.pauta.eventos))S.pauta.eventos=[S.pauta.evento||TIPOS[S.tipo]?.evento].filter(Boolean);if(S.cpauta&&Array.isArray(S.cpauta.rows))S.cpauta.rows=S.cpauta.rows.filter(r=>r.origen!=="Reutiliza orgánico");if(S.research&&S.research.nodecir&&S.reglas){const o=S.reglas.otras||"";if(!o.toLowerCase().includes(S.research.nodecir.toLowerCase().slice(0,20)))S.reglas.otras=(o?o+"\n":"")+S.research.nodecir;S.research.nodecir=""}(S.plan?.pieces||[]).forEach(p=>{if(PROD_OLD[p.produccion])p.produccion=PROD_OLD[p.produccion]});(S.cont.jornadas||[]).forEach(r=>{if(PROD_OLD[r.tipo])r.tipo=PROD_OLD[r.tipo]});FMTS.forEach(f=>{if(!S.cont.tot[f])S.cont.tot[f]=[0,0,0]});if(S.equipo&&S.equipo.audiovisual==null)S.equipo.audiovisual="";if(!Array.isArray(S.creativos))S.creativos=[];if(S.plan?.pieces?.some(p=>p.origen==="Pauta")){S.plan.pieces.filter(p=>p.origen==="Pauta").forEach(p=>S.creativos.push({id:p.id,j:p.j,formato:p.formato,titulo:p.titulo,nota:p.idea||"",origen:p.como||"",estado:p.estado==="aprobada"?"Listo":"Pedido",pauta:p.pauta||{on:true,campana:"TST · Testing"}}));S.plan.pieces=S.plan.pieces.filter(p=>p.origen!=="Pauta")}if(!S.cont.redes)S.cont.redes=["Instagram"];["cpauta","notas","prodModo","prodArchivo","lanz","reglas","noTomamos"].forEach(k=>{if(S[k]==null)S[k]=B[k]});
 if(!S.neg)S.neg=B.neg;if(!S.roles)S.roles=[];if(!S.research.comparables)S.research.comparables=[];if(S.obj.social&&!S.obj.socialP){S.obj.socialP={Instagram:S.obj.social}}if(!S.obj.socialP)S.obj.socialP={};if(!S.obj.social)S.obj.social={};["pilCfg","prodMes","jornadas","funMeta","dias","horario","capacidad","series","rafagas"].forEach(k=>{if(S.cont[k]==null)S.cont[k]=B.cont[k]});if(!S.cont.semana)S.cont.semana={...(PLANES[S.tipo]||PLANES.ecommerce).semana};FMTS.forEach(f=>{if(!S.cont.tot[f])S.cont.tot[f]=[0,0,0]});
 if(S.crea.brief==null)S.crea.brief=BRIEF_DEF;if(S.crea.criterios==null)S.crea.criterios="";S.crea.creadores.forEach(c=>{if(CRE_OLD[c.tipo])c.tipo=CRE_OLD[c.tipo]});
 S.obj.meses.forEach(m=>{if(ETAPA_OLD[m.etapa])m.etapa=ETAPA_OLD[m.etapa]});S.eventos.forEach(e=>{e.tipo=e.tipo||"Efeméride";e.prio=e.prio||"Media";e.pieza=e.pieza||"Reel"});S.cont.pil.forEach(pilCfg)}
const STEPS=[["base","Cliente y equipo","PM",["base"],"Tipo de marca, redes, carpeta y quién trabaja la cuenta."],
 ["prev","De dónde venimos","PM + Paid",["prev"],"Los números del trimestre anterior y qué dejó."],
 ["research","Público y marca","PM",["research"],"A quién le hablamos, cómo suena la marca y contra quién compite."],
 ["prod","Qué vendemos y fechas","PM",["prod"],"Productos o servicios del trimestre y las fechas que se toman."],
 ["lanz","Proyectos","PM + Social",["lanz"],"Lanzamientos, campañas, series y eventos, cada uno con su curva de piezas."],
 ["crea","Jornadas y quién aparece","PM + Social",["crea"],"Cuántas jornadas de contenido hay por mes, quién las hace y qué caras aparecen."],
 ["obj","Objetivo y números","PM",["obj"],"La meta del trimestre, el foco de cada mes y la plata."],
 ["cont","Contenido","Social",["cont"],"Volumen, funnel, pilares y ángulos. El tipo de marca sugiere un punto de partida; todo se puede cambiar."],
 ["pauta","Pauta","Paid",["pauta"],"Plataformas, evento y costo objetivo por mes."],
 ["cpauta","Creativos de pauta","Paid + Diseño",["cpauta"],"Lo que la pauta necesita además del feed."],
 ["proto","Protocolo","Paid",["proto"],"Cuándo se corta, se observa o se escala un anuncio. Viene cargado según el tipo de marca."],
 ["cierre","Presentación","PM",["pend","gen"],"Pendientes del cliente, textos con IA y aprobación."]];
const MARCA_IDS=["base","prev","research","prod","lanz","crea"],PLAN_IDS=["obj","cont","pauta","cpauta","proto","cierre"];
const STEP_ALIAS={partida:"base",objetivos:"obj",empujamos:"prod",lineamientos:"cont",pautaq:"pauta",estrategia:"mapa",marca:"mapa"};
const SUB2STEP=Object.fromEntries(STEPS.flatMap(s=>s[3].map(x=>[x,s[0]])));
const STEP_IDS=STEPS.map(s=>s[0]);
const stepOf=id=>SUB2STEP[id]||STEP_ALIAS[id]||id;
const stepState=s=>{const t=s[3].map(x=>!!(TOUCH[x]&&TOUCH[x]()));return t.every(Boolean)?"ok":t.some(Boolean)?"wip":""};
const AREAS={marca:["mapa",...MARCA_IDS],plan:["planq",...PLAN_IDS],contenido:["insp","estr","plan","cal","prodq","ads"],mes:["mes"]};
const areaOf=id=>Object.keys(AREAS).find(a=>AREAS[a].includes(id))||"marca";
function setMes(j){planMes=calMes=adsMes=mesV=j}
function subHead(id){const html=R[id]();const [hd,rest]=html.split("<!--/head-->");const lead=(hd.match(/<p class="lead">([\s\S]*?)<\/p>/)||[])[1]||"";return {lead,rest:rest||""}}
const reqChip=sid=>{const ms=reqMiss(sid);return ms.length?`<span class="own miss">${ms.length===1?"Falta 1 dato obligatorio":`Faltan ${ms.length} datos obligatorios`}</span>`:`<span class="own ok">✓ Obligatorios completos</span>`};
function renderStep(sid){const s=STEPS.find(x=>x[0]===sid),i=STEP_IDS.indexOf(sid),one=s[3].length===1;const first=subHead(s[3][0]);
 const G=MARCA_IDS.includes(sid)?MARCA_IDS:PLAN_IDS,gi=G.indexOf(sid),I=stepInfo(sid);
 const lead=s[4]||first.lead;const chip=I.rq.length?`<span class="reqchip" data-step="${sid}">${reqChip(sid)}</span>`:"";
 let html=`<div class="shd"><p class="ov">${G===MARCA_IDS?`<a href="#mapa">Marca</a>`:`<a href="#planq">Plan del trimestre</a>`} · paso ${gi+1} de ${G.length}</p><h1>${esc(s[1])}.</h1>${lead?`<p class="lead">${lead}</p>`:""}<div class="meta"><span class="who">Lo completa: <b>${s[2]}</b></span>${chip}${S.aprobada?`<span class="own ok">Aprobada · versión ${S.version||1}</span>`:""}${I.rq.length?`<span class="legend"><abbr class="rq" aria-hidden="true">*</abbr> necesario para presentar</span>`:""}</div></div>`;
 const fr=S.aprobada&&sid!=="cierre";
 if(S.aprobada)html+=`<div class="frozenbar">Estrategia aprobada el ${new Date(S.aprobada.ts).toLocaleDateString("es-AR")}${S.aprobada.por?` por ${esc(S.aprobada.por)}`:""}: queda de solo lectura. <button type="button" class="sm" id="nuevaVer">Abrir una nueva versión para cambiarla</button></div>${fr?'<fieldset class="frozen" disabled>':""}`;
 const apr=()=>{if(S.aprobada)return "";const er=checks().filter(x=>x[0]==="err");return `<div class="blk paso"><h3>Aprobar la estrategia.</h3><p class="lead">Cuando el cliente la aprueba, queda congelada como versión ${S.version||1}: lo mensual se arma encima sin cambiarla. Si después hace falta cambiar algo, se abre una versión nueva.</p><button type="button" class="pri" id="aprEst"${isPM()&&!er.length?"":" disabled"}>Aprobar la estrategia</button><p class="hint" id="aprHint" aria-live="polite">${aprTxt(er)}</p></div>`};
 if(sid==="cierre"){html+=`<div class="blk ready"><h3>Antes de presentar.</h3><div id="checks"></div></div><div class="pasos">`+s[3].map((sub,k)=>wrapBlocks("<!--/head-->"+(k===0?first:subHead(sub)).rest)).join("")+(fr?"":apr())+`</div>`+noteBlk("pend")}
 else{s[3].forEach((sub,k)=>{const p=k===0?first:subHead(sub);const sx=SECS.find(x=>x[0]===sub);html+=(one?"":`<div class="subhd"><h2>${esc(sx[1])}.</h2>${k>0&&p.lead?`<p class="lead">${p.lead}</p>`:""}</div>`)+wrapBlocks("<!--/head-->"+p.rest)+(k>0&&(S.notas[sub]||{}).txt?noteBlk(sub):"")});html+=noteBlk(s[3][0])}
 if(fr)html+=`</fieldset>`;
 return html}
function renderSec(id){id=stepOf(id);if(id==="com")return;let el=document.getElementById("s-"+id);if(!el){el=document.createElement("section");el.className="sec";el.id="s-"+id;$("#main").appendChild(el)}el.hidden=id!==cur;
 if(STEP_IDS.includes(id)){el.innerHTML=renderStep(id);if(["base","prev","research"].includes(id)&&!isPM()){el.querySelectorAll("input,select,textarea,button:not(.fold):not([data-gostep])").forEach(x=>{if(!x.closest("summary"))x.disabled=true});const h=el.querySelector("h1");h&&h.parentElement.insertAdjacentHTML("beforeend",`<p class="tip">Solo ${esc(S.equipo.pm)} (PM) completa esta parte. Podés leerla y dejar comentarios.</p>`)}const s=STEPS.find(x=>x[0]===id);if(s[3].includes("gen"))renderAI();if(s[3].includes("prod"))renderXL()}
 else{el.innerHTML=["mapa","planq","estr","insp"].includes(id)?R[id]():wrapBlocks(R[id]());if(id==="cal")renderCal();if(id==="plan"){subCom();renderPlan()}if(id==="ads")renderAds();if(id==="prodq")renderProdq()}
 labelInputs(el)}
function labelInputs(root){root.querySelectorAll("input:not([type=hidden]):not([aria-label]),select:not([aria-label]),textarea:not([aria-label])").forEach(el=>{if(el.id&&root.querySelector(`label[for="${el.id}"]`))return;if(el.closest("label"))return;
 const td=el.closest("td");let lab="";if(td){const tr=td.parentElement,tbl=td.closest("table"),idx=[...tr.children].indexOf(td),th=tbl&&tbl.querySelector("thead tr")?.children[idx];const row=tr.children[0]&&tr.children[0]!==td?tr.children[0].textContent.trim():"";lab=[row,th?th.textContent.trim():""].filter(Boolean).join(" · ")}
 lab=lab||el.placeholder||el.dataset.k||"";if(lab)el.setAttribute("aria-label",lab.slice(0,80))})}
function renderAll(){if(!S.proto.sem){S.proto.sem=semPreset(S.tipo,S.moneda);if(S.proto.u.corte!==""&&S.proto.u.corte!=null){S.proto.sem[0].rojo=S.proto.u.corte;S.proto.sem[0].verde=S.proto.u.graduar}}
 migrate();STEP_IDS.forEach(renderSec);["mapa","planq","estr","insp","plan","cal","prodq","ads","mes"].forEach(renderSec);renderSide();derive()}
const aprTxt=er=>!isPM()?`Solo ${esc(S.equipo.pm)} aprueba la estrategia.`:er.length?`Para aprobar ${er.length===1?"falta 1 dato":`faltan ${er.length} datos`}: están arriba, en “Antes de presentar”.`:"";
function renderSide(){const area=areaOf(cur);
 document.querySelectorAll(".mods [data-mod]").forEach(b=>b.setAttribute("aria-current",b.dataset.mod===area?"page":"false"));const ms=$("#modSel");if(ms)ms.value=area;
 const erL=(typeof checks==="function"?checks():[]).filter(x=>x[0]==="err"),err=erL.length,A=reqAll(),extra=Math.max(0,err-A.miss.length);
 document.querySelectorAll(".reqchip").forEach(x=>x.innerHTML=reqChip(x.dataset.step));
 const ab=$("#aprEst");if(ab){ab.disabled=!(isPM()&&!err);const h=$("#aprHint");if(h)h.textContent=aprTxt(erL)}
 const segs=`<div class="segbar" role="img" aria-label="${A.ok} de ${A.tot} datos obligatorios">${REQ.filter(reqOn).map(r=>`<i class="${r.ok()?"on":""}"></i>`).join("")}</div>`;
 $("#ctx").innerHTML=`<b>${esc(S.cliente||"Estrategia sin nombre")}</b><span>${S.trimestre} ${esc(S.anio)} · ${TIPOS[S.tipo].l}${S.version>1?` · v${S.version}`:""}</span>${area==="marca"||area==="plan"?`${segs}<span class="ctx-st${A.miss.length||extra?" miss":" ok"}">${A.miss.length?`Faltan ${falta(A.miss.length)} para presentar`:extra?`${extra} ${extra===1?"aviso frena":"avisos frenan"} la aprobación`:"✓ Lista para presentar"}</span>`:""}`;
 const lk=(id,t,sm,ic,cls="")=>`<a href="#${id}" class="${cls}"${cur===id?' aria-current="step"':""}><i aria-hidden="true">${ic}</i><span class="pt">${esc(t)}</span>${sm?`<small>${sm}</small>`:""}</a>`;
 const stepLk=(id,k)=>{const st=STEPS.find(x=>x[0]===id),I=stepInfo(id);return lk(id,st[1],I.ms.length?`${I.ms.length===1?"falta 1":"faltan "+I.ms.length}`:"",I.ok?"✓":String(k+1),I.ms.length?"miss":I.ok?"ok":"")};
 if(area==="marca")$("#side").innerHTML=`<div class="ph"><p>Marca</p>${lk("mapa","Resumen de la marca","","◎","ov")}${MARCA_IDS.map(stepLk).join("")}</div>`;
 else if(area==="plan")$("#side").innerHTML=`<div class="ph"><p>Plan del trimestre</p>${lk("planq","Resumen del plan","","◎","ov")}${PLAN_IDS.map(stepLk).join("")}</div>`;
 else $("#side").innerHTML=`<div class="ph"><p>${area==="mes"?"Resultados por mes":"Mes"}</p>${meses().map((m,j)=>`<a href="#${cur}" data-sidemes="${j}"${j===planMes?' aria-current="step"':""}><i>${j+1}</i>${esc(m)}<small>${estadoMes(j)}</small></a>`).join("")}</div>`;
 const f=$(".foot");const isStep=STEP_IDS.includes(cur);document.body.classList.toggle("isstep",isStep);$("#bPrev").hidden=!isStep;$("#bNext").hidden=!isStep;
 if(isStep){const G=MARCA_IDS.includes(cur)?MARCA_IDS:PLAN_IDS,i=G.indexOf(cur);$("#bPrev").disabled=false;$("#bPrev").textContent=i===0?"← Resumen":"← Anterior";const nx=i<G.length-1?STEPS.find(x=>x[0]===G[i+1])[1]:"";$("#bNext").innerHTML=i===G.length-1?(G===MARCA_IDS?"Seguir con el plan →":"Ir al mes →"):`Siguiente<span class="nx">: ${esc(nx)}</span> →`;$("#footInfo").textContent=`${G===MARCA_IDS?"Marca":"Plan"} · ${STEPS.find(x=>x[0]===cur)[1]}`}
 else $("#footInfo").textContent=({estr:"Mes · estrategia",insp:"Mes · inspiraciones",mapa:"Marca",planq:"Plan del trimestre",plan:"Mes · piezas",cal:"Mes · calendario",prodq:"Mes · producción",ads:"Mes · pauta",mes:"Resultados"})[cur]+" · "+meses()[planMes]}
const MODS=["mapa","planq","estr","insp","plan","cal","prodq","ads","mes"];
function go(id,scroll=true){id=stepOf(id);if(id==="inicio")id="mapa";if(id==="com")id="plan";if(!MODS.includes(id)&&!STEP_IDS.includes(id))id="partida";cur=id;[...STEP_IDS,...MODS].forEach(x=>{const e=document.getElementById("s-"+x);if(e)e.hidden=x!==id});if(MODS.includes(id))renderSec(id);if(!["plan","cal","prodq"].includes(id)&&drawerId){drawerId=null;renderDrawer()}renderSide();if(scroll)window.scrollTo({top:0});if(innerWidth<900){const c=document.querySelector(".ph a[aria-current]");if(c)c.parentElement.parentElement.scrollLeft=c.offsetLeft-20}try{if(location.hash!=="#"+id)history.replaceState(null,"","#"+id)}catch(e){}}
addEventListener("hashchange",()=>go(location.hash.slice(1)));
$("#bPrev").onclick=()=>{const G=MARCA_IDS.includes(cur)?MARCA_IDS:PLAN_IDS,i=G.indexOf(cur);go(i>0?G[i-1]:(G===MARCA_IDS?"mapa":"planq"))};
$("#bNext").onclick=()=>{const G=MARCA_IDS.includes(cur)?MARCA_IDS:PLAN_IDS,i=G.indexOf(cur),paso=STEPS.find(x=>x[0]===cur)[1],ms=reqMiss(cur);go(i<G.length-1?G[i+1]:(G===MARCA_IDS?"planq":"plan"));if(ms.length)toast(`En ${paso.toLowerCase()} quedó pendiente: ${ms.map(r=>r.l.toLowerCase()).join(", ")}. Lo completás cuando lo tengas.`);fbNudge(paso)};
function fbNudge(paso){if(!db||S.ejemplo)return;const k=`fbn-${docId()}-${paso}`;try{if(localStorage.getItem(k))return;localStorage.setItem(k,"1")}catch(e){}
 let el=$("#fbNudge");if(!el){el=document.createElement("div");el.id="fbNudge";el.className="fbnudge";el.setAttribute("role","status");document.body.appendChild(el)}
 el.innerHTML=`<span>¿Algo para mejorar en <b>${esc(paso)}</b>?</span><button type="button" class="sm vio" id="fbnYes">Dejar feedback</button><button type="button" class="sm" id="fbnNo" aria-label="Ahora no">Ahora no</button>`;el.hidden=false;
 clearTimeout(el._t);el._t=setTimeout(()=>{el.hidden=true},12000);
 el.onclick=e=>{if(e.target.id==="fbnYes"){el.hidden=true;askFeedback(paso,true)}else if(e.target.id==="fbnNo")el.hidden=true}}
let lastStep="mapa";const goArea=a=>{go(({inicio:"mapa",marca:"mapa",estrategia:"mapa",plan:"planq",contenido:"insp",mes:"mes"})[a]||a)};
document.querySelectorAll(".mods [data-mod]").forEach(b=>b.addEventListener("click",()=>goArea(b.dataset.mod)));
$("#modSel").addEventListener("change",e=>goArea(e.target.value));
document.addEventListener("click",e=>{const a=e.target.closest("[data-sidemes]");if(!a)return;e.preventDefault();setMes(+a.dataset.sidemes);renderSec(cur);renderSide()});

/* ---------- Excel de productos ---------- */
function renderXL(){const box=$("#xlMap");if(!box)return;if(!xl){box.innerHTML="";return}const hd=xl.rows[0]||[],data=xl.rows.slice(1).filter(r=>r.some(c=>String(c).trim()));
 const opt=k=>`<select data-xm="${k}"><option value="">—</option>${hd.map((h,i)=>`<option value="${i}"${xl.map[k]===i?" selected":""}>${esc(h||"Columna "+(i+1))}</option>`).join("")}</select>`;
 box.innerHTML=`<div class="g" style="margin-top:14px">${[["nombre","Producto"],["precio","Precio"],["oferta","Oferta / condición"],["mes","Mes (opcional)"]].map(([k,l])=>`<label class="f"><span>${l}</span>${opt(k)}</label>`).join("")}</div>
 <div class="scroll"><table><thead><tr>${hd.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${data.slice(0,5).map(r=>`<tr>${hd.map((_,i)=>`<td>${esc(r[i]??"")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
 <p class="hint">${data.length} filas en el archivo. Se muestran las primeras 5.</p><button type="button" class="vio" id="xlImp">Importar ${Math.min(data.length,300)} productos a la tabla</button>`}
function readXL(file){if(typeof XLSX==="undefined"){toast("La librería de Excel todavía no cargó. Probá en unos segundos.");return}
 file.arrayBuffer().then(buf=>{const wb=XLSX.read(buf,{type:"array"});const ws=wb.Sheets[wb.SheetNames[0]];let rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:"",raw:false});
  const hi=rows.findIndex(r=>r.filter(c=>String(c).trim()).length>=2);rows=rows.slice(Math.max(hi,0));const hd=(rows[0]||[]).map(h=>String(h).trim());
  const guess=re=>{const i=hd.findIndex(h=>re.test(h.toLowerCase()));return i<0?undefined:i};
  xl={name:file.name,rows,map:{nombre:guess(/prod|nombre|art|descrip|item/),precio:guess(/precio|price|pvp|valor|\$/),oferta:guess(/oferta|promo|condici/),mes:guess(/^mes|month/)}};renderXL();toast("Leímos "+file.name+". Revisá las columnas y tocá Importar.")}).catch(()=>toast("No se pudo leer el archivo."))}
function importXL(){const m=xl.map;if(m.nombre==null){toast("Elegí qué columna es el producto.");return}const data=xl.rows.slice(1).filter(r=>String(r[m.nombre]??"").trim()).slice(0,300);
 const pr=v=>{let t=String(v??"").replace(/[^0-9,.]/g,"");if(/,\d{1,2}$/.test(t))t=t.replace(/\./g,"").replace(",",".");else t=t.replace(/[.,](?=\d{3}(\D|$))/g,"");return t};
 const nuevos=data.map(r=>({mes:m.mes!=null&&meses().includes(String(r[m.mes]).trim())?String(r[m.mes]).trim():"Todos",nombre:String(r[m.nombre]).trim(),precio:m.precio!=null?pr(r[m.precio]):"",oferta:m.oferta!=null?String(r[m.oferta]).trim():"",estrella:false}));
 S.productos=S.productos.filter(p=>p.nombre).concat(nuevos);S.prodArchivo=xl.name;xl=null;renderSec("prod");dirty();toast(nuevos.length+" productos importados. Marcá los estrella.")}
document.addEventListener("change",e=>{const t=e.target;if(t.id==="xlFile"&&t.files[0])readXL(t.files[0]);if(t.dataset.xm){xl.map[t.dataset.xm]=t.value===""?undefined:+t.value}});
document.addEventListener("dragover",e=>{const d=e.target.closest&&e.target.closest("#drop");if(d){e.preventDefault();d.classList.add("over")}});
document.addEventListener("dragleave",e=>{const d=e.target.closest&&e.target.closest("#drop");if(d)d.classList.remove("over")});
document.addEventListener("drop",e=>{const d=e.target.closest&&e.target.closest("#drop");if(d){e.preventDefault();d.classList.remove("over");if(e.dataTransfer.files[0])readXL(e.dataTransfer.files[0])}});

/* ---------- derivados ---------- */
function derive(){const t=TIPOS[S.tipo],m=meses();
 const feed=j=>[...FEED,"Coautoría"].reduce((a,f)=>a+n(S.cont.tot[f][j]),0);
 [0,1,2].forEach(j=>{const e=$("#feed"+j);if(e)e.textContent=feed(j)});
 const al=S.cont.alloc[mesSel]||{};FMTS.forEach(f=>{const e=$("#as_"+f.replace(/\s/g,"_"));if(!e)return;const a=S.cont.pil.reduce((s,p)=>s+n(al[p]?.[f]),0),pl=n(S.cont.tot[f][mesSel]);e.textContent=a+" / "+pl;e.className="sum "+(a===pl?"okk":"bad")});
 S.cont.pil.forEach(p=>{const e=document.getElementById("pangSum_"+p.replace(/[^a-z0-9]/gi,""));if(!e)return;const c=pilCfg(p),a=Object.values(c.ang).reduce((x,v)=>x+n(v),0),avg=Math.round([0,1,2].reduce((x,j)=>x+FEED.reduce((y,f)=>y+n(S.cont.alloc[j]?.[p]?.[f]),0),0)/3);e.textContent=`Ángulos: ${a} piezas por mes · el reparto le da a este pilar ${avg} de feed por mes en promedio.`;e.className="hint "+(a===avg?"okc":"warn")});
 const fb=$("#funBox");if(fb&&!fb.contains(document.activeElement)){const mx=[0,1,2].map(funMix);fb.innerHTML=`<div class="scroll"><table><thead><tr><th>Etapa</th><th class="num">Meta</th>${meses().map(x=>`<th class="num">${x}</th>`).join("")}</tr></thead><tbody>${FUN.map(f=>`<tr><td>${f}</td><td class="num"><input type="number" min="0" max="100" data-k="cont.funMeta.${f}" value="${esc(S.cont.funMeta?.[f]??"")}" aria-label="Meta ${f} %" style="max-width:72px;margin-left:auto;display:block"></td>${mx.map(o=>{const v=o[f]||0,d=v-n(S.cont.funMeta?.[f]);return `<td class="num"><span class="fbar"><i style="width:${Math.min(100,v)}%"></i></span> <b class="${Math.abs(d)>15?"warn":"okc"}">${v}%</b></td>`}).join("")}</tr>`).join("")}</tbody></table></div>`}

 const ls=$("#lanzSeq");if(ls){const L=lanzPieces(),PJ=S.lanz.map((l,li)=>[l,li]).filter(([l])=>l.nombre);ls.innerHTML=PJ.length?PJ.map(([l,li])=>{const q=SEQ[l.tipo]||SEQ.CAP,ps=L.filter(x=>x.lanz===l),et=[...new Set(q.p.map(x=>x[0]))],est=l.estado||"En desarrollo",ec=est==="Terminado"?"e-aprobada":est==="Archivado"?"e-descartada":"e-propuesta";
 const enPlan=(S.plan?.pieces||[]).filter(p=>p.proyecto===l.nombre&&p.origen==="Lanzamiento").length;
 return `<div class="pcard proy" style="margin-bottom:12px"><div class="ph2"><b style="font-size:15px">${esc(l.nombre)}</b><span><span class="tg">${esc(q.l)}</span> <span class="tg ${ec}">${esc(est)}</span></span></div>
 ${est==="Archivado"?`<p class="hint" style="margin:6px 0 0">Archivado: sus piezas no entran al plan.</p>`:`<p class="hint" style="margin:6px 0 8px">${l.fecha?`Día 0: ${new Date(l.fecha+"T12:00:00").toLocaleDateString("es-AR",{day:"numeric",month:"long"})}`:"<span class='warn'>Falta el día 0</span>"} · ${ps.length} piezas · ${enPlan?enPlan+" ya en el plan":"todavía no está en el plan"}</p>
 <div class="curva">${et.map(e=>{const n0=ps.filter(x=>x.etapa===e).length;return `<div><b>${esc(e)}</b><small>${esc(ETAPA_D[e]||"")}</small><span>${n0} ${n0===1?"pieza":"piezas"}</span></div>`}).join("")}</div>
 <details class="fino" style="margin-top:8px"><summary>Ver la curva pieza por pieza</summary><div class="scroll"><table><thead><tr><th>Etapa</th><th>Fecha</th><th>Pieza</th><th>Formato</th><th>Pilar · ángulo</th><th>Quién la hace</th></tr></thead><tbody>${ps.map(p=>`<tr><td>${esc(p.etapa)}</td><td class="num">${esc(p.fechaTxt)}</td><td>${esc(p.titulo)}</td><td>${esc(p.formato)}</td><td>${esc(p.pilar)} · ${esc(p.angulo)}</td><td>${esc(PROD_OLD[p.produccion]||p.produccion)}</td></tr>`).join("")}</tbody></table></div></details>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${l.fecha?`<button type="button" class="sm vio" data-proyplan="${li}">${enPlan?"Actualizar en el plan":"Sumar al plan del mes"}</button>`:""}${enPlan?`<button type="button" class="sm" data-proyver="${esc(l.nombre)}">Ver sus piezas</button>`:""}</div>`}</div>`}).join(""):`<p class="hint">Cargá un proyecto con su día 0 para ver su plan de contenido.</p>`}
 const cb=$("#cobBox");if(cb){const E=S.eventos.filter(e=>/E1|E2/.test(e.tipo)&&e.nombre);cb.innerHTML=E.length?`<p class="f" style="margin:14px 0 6px;font-size:13px;color:var(--ink2);font-weight:500">Cobertura de eventos</p><div class="scroll"><table><thead><tr><th>Evento</th><th>Antes</th><th>Durante</th><th>Después</th></tr></thead><tbody>${E.map(e=>{const c=cobertura(e);return `<tr><td><b>${esc(e.nombre)}</b><br><small>${esc(e.tipo)}</small></td><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td>${esc(c[2])}</td></tr>`}).join("")}</tbody></table></div>`:""}
 SOC.forEach(([k,l,u])=>{const e=$("#socv_"+k);if(!e)return;const o=socOf()[k]||{},b=nf(o.base),ms=(o.m||[]).map(nf).filter(x=>x),f=k==="total"?nf((o.m||[])[2]):(ms.length?ms.reduce((a,x)=>a+x,0)/ms.length:0);e.title=k==="total"?"Marzo contra hoy":"Promedio mensual de las metas contra el último mes";e.textContent=b&&f?(f>=b?"▲ ":"▼ ")+fmt(Math.abs(f/b-1)*100)+"%":"–";e.className="num "+(b&&f?(f>=b?"okc":"err"):"")});
 const nb=$("#negBox");if(nb)nb.innerHTML=negHTML();
 const as=$("#angSum");if(as){const a=Object.values(S.cont.ang).reduce((s,v)=>s+n(v),0),avg=Math.round((feed(0)+feed(1)+feed(2))/3);as.textContent=a+" / "+avg;as.className="sum "+(a===avg?"okk":"bad")}
 const ue=$("#ue");if(ue){const tk=n(S.pauta.ticket),mg=contrib();ue.innerHTML=mg&&tk?`<div class="kpi"><small>Costo máximo por venta (ticket × margen)</small><b>${money(tk*mg/100)}</b></div><div class="kpi"><small>ROAS de equilibrio (100 ÷ margen)</small><b>${fmt(100/mg,2)}</b></div>`:mg?`<div class="kpi"><small>ROAS de equilibrio</small><b>${fmt(100/mg,2)}</b></div>`:""}
 const E=estim();let w=[];E.forEach((e,i)=>{const r=$("#er"+i),v=$("#ev"+i),o=$("#eo"+i);if(!r)return;r.textContent=e.res?fmt(e.res):"–";v.textContent=e.ventas?money(e.ventas):"–";o.textContent=e.roas?fmt(e.roas,2):"–";
  o.className="num "+(e.roas>8?"warn":e.be&&e.roas&&e.roas<e.be?"err":"");if(e.roas>8)w.push(`${m[i]}: ROAS ${fmt(e.roas,1)} es muy alto, revisá costo objetivo y tasa de conversión.`);if(e.be&&e.roas&&e.roas<e.be)w.push(`${m[i]}: el ROAS estimado queda debajo del equilibrio (${fmt(e.be,2)}).`)});
 const ew=$("#estWarn");if(ew){ew.textContent=w.join(" ");ew.className="hint warn"}
 const cs=$("#cpSum");if(cs){const r=S.cpauta.rows,t=r.reduce((a,x)=>a+n(x.cant),0),ext=r.filter(x=>x.origen!=="Reutiliza orgánico").reduce((a,x)=>a+n(x.cant),0),dis=r.filter(x=>x.origen==="Pedido a diseño").reduce((a,x)=>a+n(x.cant),0),vid=r.filter(x=>/Video|Reel|Story|9:16/.test(x.tipo+x.formato)).reduce((a,x)=>a+n(x.cant),0),obj=Math.round(n(S.cont.creSemana)*4.3);
  cs.innerHTML=`<div class="kpi"><small>Creativos por mes</small><b>${t}</b></div><div class="kpi"><small>Producción extra (no sale del feed)</small><b>${ext}</b></div><div class="kpi"><small>Pedidos a diseño</small><b>${dis}</b></div><div class="kpi"><small>Video / vertical</small><b>${t?Math.round(vid/t*100)+"%":"–"}</b></div>`}
 const sp=$("#splitSum");if(sp){const s=n(S.pauta.split.tst)+n(S.pauta.split.esc)+n(S.pauta.split.prm);sp.textContent=s===100?"Suma 100%.":"Suma "+s+"%: tiene que dar 100%.";sp.className="hint "+(s===100?"okc":"err")}
 (S.proto.sem||[]).forEach((r,i)=>{const o=$("#obs"+i);if(o)o.textContent=semObs(r);const d=$("#dot"+i);if(d){const st=semSt(r,r.hoy);d.className="dot "+st;d.title=st==="r"?"Cortar":st==="a"?"Observar":st==="v"?"Graduar":"Sin dato"}});
 const rg=$("#reglas");if(rg)rg.innerHTML=reglas().map(r=>`<li>${esc(r)}</li>`).join("");
 const oo=$("#onoff");if(oo){const L=onoff();oo.innerHTML=L.length?L.map(r=>`<tr><td><b>${esc(r.nombre)}</b><br><small>${esc(r.fecha)}</small></td><td>${r.d3}</td><td>${r.d1}</td><td>${r.p1}</td><td>${r.p7}</td></tr>`).join(""):`<tr><td colspan="5" class="hint">Cargá eventos con fecha.</td></tr>`}
 if(cur==="cal")renderCal();
 const ck=$("#checks");if(ck){const c=checks();const er=c.filter(x=>x[0]==="err"),rest=c.filter(x=>x[0]!=="err"),li=x=>{const r=REQ.find(q=>q.msg===x[1]);return `<li class="${x[0]}">${r?`<button type="button" class="lnk" data-gofield="${r.k}">${esc(x[1])}</button>`:esc(x[1])}</li>`};
  ck.innerHTML=(er.length?`<p class="rd-h err">${er.length===1?"1 dato frena":`${er.length} datos frenan`} la presentación</p><ul class="chkl">${er.map(li).join("")}</ul>`:`<p class="rd-h ok">✓ Tiene todo lo necesario para presentar.</p>`)+(rest.length?`<details class="mas"><summary>${rest.length} ${rest.length===1?"aviso para revisar":"avisos para revisar"} (no frenan)</summary><div class="mas-b"><ul class="chkl">${rest.map(li).join("")}</ul></div></details>`:"")}}
function funMix(j){const al=S.cont.alloc[j]||{},acc={};let tot=0;S.cont.pil.forEach(p=>{const c=pilCfg(p),fs=c.funnel.length?c.funnel:["Atracción"],q=[...FEED,"Coautoría"].reduce((x,f)=>x+n(al[p]?.[f]),0);fs.forEach(f=>acc[f]=(acc[f]||0)+q/fs.length);tot+=q});const o={};FUN.forEach(f=>o[f]=tot?Math.round((acc[f]||0)/tot*100):0);return o}
const addDays=(d,k)=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()+k);return x};
const ymd=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`;
const ETAPA_D={Sombra:"se adelanta sin mostrar",Revelación:"se muestra por primera vez",Ruta:"se demuestra en uso",Respaldo:"prueba social y dónde comprar",Expectativa:"se anuncia que viene algo",Salida:"sale la campaña",Sostén:"se sostiene con beneficios y testimonios",Cierre:"últimos días",Antes:"convocatoria",Durante:"cobertura en vivo",Después:"recap"};
const projOn=l=>l.nombre&&l.estado!=="Archivado";
function lanzPieces(){const out=[];S.lanz.filter(projOn).forEach(l=>{const q=SEQ[l.tipo]||SEQ.CAP;q.p.forEach(([etapa,off,formato,pilar,angulo,titulo,produccion])=>{const d=l.fecha?addDays(l.fecha,off):null;out.push({lanz:l,etapa,off,formato,pilar,angulo,titulo:`${titulo} · ${l.nombre}`,produccion,fecha:d?ymd(d):"",fechaTxt:d?d.toLocaleDateString("es-AR",{day:"2-digit",month:"2-digit"})+` (${off<0?"T"+off:off===0?"Día 0":"D+"+off})`:(off<0?"T"+off:off===0?"Día 0":"D+"+off),origen:"Lanzamiento"})})});return out}
function cobertura(e){return /E1/.test(e.tipo)?["Pieza de preaviso en el feed e historias con cuenta regresiva y link","Historias en vivo del stand y el producto; fotógrafo y filmmaker registran","Reel recap y coautoría con un creador que estuvo"]:["Convocatoria por historias a la comunidad","Historias en vivo de la gente y el producto","Una pieza posterior con lo mejor del evento"]}
function qMonths(){const q={Q1:0,Q2:3,Q3:6,Q4:9}[S.trimestre];return [0,1,2].map(j=>({y:+S.anio,m:q+j}))}
function calGen(j){if(S.plan&&S.plan.pieces&&S.plan.pieces.length)return calFromPlan(j);const {y,m}=qMonths()[j];return {y,m,days:new Date(y,m+1,0).getDate(),items:[],efem:[],pend:0}}
const CALF=[["","Todo"],["Reel","Reels"],["Carr","Carruseles"],["Estático","Estáticos"],["Coautoría","Coautorías"],["Historia","Historias"]];
const calPass=i=>(!calF||(calF==="Carr"?/^Carrusel/.test(i.formato):i.formato===calF))&&(!calR||(i.plataformas||S.cont.redes||[]).includes(calR));
const dShort=(y,m,d)=>new Date(y,m,d).toLocaleDateString("es-AR",{weekday:"long",day:"numeric"});
function chipTxt(i){return i.formato==="Historia"?(i.htipo||"Historia")+(i.placas>1?" · "+i.placas:"")+" · "+(i.hobj||i.angulo||i.pilar||""):i.origen==="Plan"&&/^Idea a definir|·/.test(i.titulo)&&!i.idea?i.pilar:i.titulo}
function calSide(){const el=$("#calSide");if(!el)return;const j=calMes,P=(S.plan?.pieces||[]).filter(p=>p.j===j&&p.origen!=="Pauta"&&p.estado!=="descartada"),m=meses()[j];
 const hist=P.filter(p=>p.formato==="Historia").length,F=P.filter(p=>p.formato!=="Historia"),apr=F.filter(p=>p.estado==="aprobada"),fin=apr.filter(p=>p.final).length,pend=F.length-apr.length,prox=proximas(3).filter(p=>p.j===j);
 const sig=!P.length?["Armá el mes",`Las piezas de ${m.toLowerCase()} salen solas de la estrategia.`,"plan"]:pend?[`Aprobá ${pend} ${pend===1?"pieza":"piezas"}`,"Solo lo aprobado baja al calendario.","plan"]:fin<apr.length?[`Producir ${apr.length-fin} ${apr.length-fin===1?"pieza":"piezas"}`,"Diseño y audiovisual suben la pieza final en la ficha.","prodq"]:["Todo listo","Todo lo aprobado está producido.","cal"];
 el.innerHTML=`<p class="ov">Este mes</p><h3>${apr.length} ${apr.length===1?"publicación":"publicaciones"} de feed en camino.</h3><div class="cs4">${[[apr.length,"aprobadas"],[pend,"por aprobar"],[fin,"con pieza final"],[hist,"historias"]].map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join("")}</div>
 <div class="csig"><span>Siguiente paso</span><b>${esc(sig[0])}</b><small>${esc(sig[1])}</small><button type="button" class="sm vio" data-gomod="${sig[2]}">Ir</button></div>
 ${prox.length?`<p class="ov" style="margin-top:14px">Próximas</p>${prox.map(p=>`<button type="button" class="cprox" data-gopiece="${esc(p.id)}"><b>${new Date(p.fecha+"T12:00:00").getDate()}</b><span>${esc(p.titulo)}<small>${esc(p.formato)}</small></span></button>`).join("")}`:""}`}
function renderCal(){calSide();const g=$("#calGrid");if(!g)return;const C0=calGen(calMes),C={...C0,items:C0.items.filter(calPass)},first=(new Date(C.y,C.m,1).getDay()+6)%7;const pref=`${C.y}-${String(C.m+1).padStart(2,"0")}`;
 const fer=feriados(C.y).filter(([f])=>f.startsWith(pref)).map(([f,nm])=>({dia:+f.slice(8),nm}));
 const cn=$("#calNote");if(cn)cn.innerHTML=S.plan&&S.plan.pieces&&S.plan.pieces.length?(C0.pend?`<b>${C0.pend===1?"1 pieza del plan de este mes todavía no está aprobada":C0.pend+" piezas del plan de este mes todavía no están aprobadas"}</b> y no aparecen acá. Aprobalas en el plan de contenido para que bajen.`:`<b>Todas las piezas del plan de este mes están en el calendario.</b>`):`<b>${esc(meses()[calMes])} todavía no está armado.</b> El calendario se arma con las piezas aprobadas del mes. <button type="button" class="sm" data-gomod="plan">Ir a Piezas para armarlo</button>`;
 const feedI=C.items.filter(i=>i.formato!=="Historia"),hist=C.items.filter(i=>i.formato==="Historia");
 if($("#calSum"))$("#calSum").innerHTML=`<div class="kpi"><small>Publicaciones</small><b>${feedI.length}</b></div><div class="kpi"><small>Historias</small><b>${hist.length}</b></div><div class="kpi"><small>Con pieza final</small><b>${C.items.filter(i=>i.final&&(i.final.id||i.final.link)).length}</b></div><div class="kpi"><small>Fechas y feriados</small><b>${C.efem.length+fer.length}</b></div>`;
 const pil={},fun={};feedI.forEach(i=>{pil[i.pilar]=(pil[i.pilar]||0)+1;const fs=S.cont.pilCfg?.[i.pilar]?.funnel||[];fs.forEach(f=>fun[f]=(fun[f]||0)+1/fs.length)});const ft=Object.values(fun).reduce((a,b)=>a+b,0);
 $("#calMix").innerHTML=feedI.length?`<div class="mix2"><div><h4>Mix del funnel</h4>${FUN.map(f=>{const v=ft?Math.round((fun[f]||0)/ft*100):0,mt=n(S.cont.funMeta?.[f]);return `<div class="mrow"><span>${f}</span><span class="fbar"><i style="width:${v}%"></i></span><b class="${Math.abs(v-mt)>8?"warn":"okc"}">${v}%</b><small>meta ${mt}%</small></div>`}).join("")}</div><div><h4>Mix de pilares</h4>${Object.entries(pil).sort((a,b)=>b[1]-a[1]).map(([p,q])=>`<div class="mrow"><span>${esc(p)}</span><span class="fbar"><i style="width:${Math.round(q/feedI.length*100)}%"></i></span><b>${q}</b><small>${Math.round(q/feedI.length*100)}%</small></div>`).join("")}</div></div>`:"";
 const canDrag=!!(S.plan&&S.plan.pieces&&S.plan.pieces.length);
 const chip=i=>`<button type="button" class="cchip${i.fecha&&pieceById(i.id)?.movida?" moved":""}" data-popen="${esc(i.id||"")}"${canDrag&&i.id?` draggable="true" data-drag="${esc(i.id)}"`:""} style="border-left-color:${PRODS[i.produccion]?.c||"#9966FF"}" title="${esc(i.pilar+" · "+(i.angulo||""))}"${i.id?"":" disabled"}><b>${esc(i.formato==="Historia"?"Historia":i.formato)}${i.final&&(i.final.id||i.final.link)?" ✓":""}</b>${esc(chipTxt(i))}</button>`;
 if(calV==="agenda"){g.innerHTML=`<div class="agenda">${Array.from({length:C.days},(_,k)=>k+1).filter(d=>C.items.some(i=>i.dia===d)||C.efem.some(e=>e.dia===d)||fer.some(f=>f.dia===d)).map(d=>{const its=C.items.filter(i=>i.dia===d);return `<div class="aday"><div class="adate"><b>${d}</b><span>${esc(dShort(C.y,C.m,d))}</span></div><div class="aposts">${fer.filter(f=>f.dia===d).map(f=>`<div class="aef fer">Feriado · ${esc(f.nm)}</div>`).join("")}${C.efem.filter(e=>e.dia===d).map(e=>`<div class="aef">${esc(e.nombre)}${e.prio==="Alta"?" · prioridad alta":""}</div>`).join("")}${its.map(i=>`<div class="apost"><div class="apv">${i.final&&i.final.id?(/video/.test(i.final.type||"")?`<video src="/_blob/${esc(i.final.id)}" muted></video>`:`<img src="/_blob/${esc(i.final.id)}" alt="Pieza final">`):(i.imgs||[]).length?`<img src="${esc(blobUrl(i.imgs[0]))}" alt="Referencia">`:`<span>${esc(i.formato)}</span>`}</div><div class="abody"><div class="chips" style="margin:0"><span class="tg">${esc(i.formato==="Historia"?"Historia "+(i.htipo||"").toLowerCase():i.formato)}</span>${(i.plataformas||[]).map(r=>`<span class="tg">${esc(r)}</span>`).join("")}<span class="tg" style="background:${PRODS[i.produccion]?.c||"#ccc"};color:${prodInk(i.produccion)};border-color:transparent">${esc(i.produccion||"")}</span>${i.final&&(i.final.id||i.final.link)?`<span class="tg e-aprobada">Pieza final</span>`:""}</div><h4>${esc(i.titulo)}</h4><div class="pa2">${esc(i.pilar)}${i.angulo?" · "+esc(i.angulo):""}${i.funnel?" · "+esc(i.funnel):""}</div>${i.idea?`<p class="hint" style="white-space:pre-wrap;margin:4px 0 0">${esc(i.idea)}</p>`:""}${i.motivo?`<p class="hint" style="margin:4px 0 0">${esc(i.motivo)}</p>`:""}${i.id?`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px"><button type="button" class="sm" data-popen="${esc(i.id)}">Abrir ficha</button>${canDrag?`<label class="hint" style="display:flex;gap:6px;align-items:center">Mover al <input type="date" data-move="${esc(i.id)}" value="${esc(i.fecha)}" style="width:auto;min-height:34px;padding:3px 6px;font-size:14px"></label>`:""}</div>`:""}</div></div>`).join("")}</div></div>`}).join("")||`<p class="hint">No hay piezas este mes con estos filtros.</p>`}</div>`}
 else{let cells="";for(let k=0;k<first;k++)cells+=`<div class="cc out"></div>`;
 for(let d=1;d<=C.days;d++){const its=C.items.filter(i=>i.dia===d),ef=C.efem.filter(e=>e.dia===d),fe=fer.filter(f=>f.dia===d),h=its.filter(i=>i.formato==="Historia").length;
  cells+=`<div class="cc${fe.length?" fer":""}" data-day="${d}"><span class="dn">${d}</span>${fe.map(f=>`<span class="cef fer">${esc(f.nm)}</span>`).join("")}${ef.map(e=>`<span class="cef${e.prio==="Alta"?" hi":""}">${esc(e.nombre)}</span>`).join("")}${its.filter(i=>i.formato!=="Historia"||calF==="Historia").map(chip).join("")}${h&&calF!=="Historia"?`<span class="chist">Historias × ${h}</span>`:""}</div>`}
 g.innerHTML=`<div class="cgrid">${["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(x=>`<div class="dh">${x}</div>`).join("")}${cells}</div><p class="hint">El color de cada pieza es su tipo de producción: ${Object.entries(PRODS).map(([k,v])=>`<span class="dot2" style="background:${v.c}"></span>${k}`).join(" · ")}. Feriados nacionales fijos, Carnaval y Viernes Santo; los trasladables, a confirmar.${canDrag?" <b>Arrastrá una pieza a otro día para moverla.</b> Queda fija en ese día; para que vuelva a acomodarse sola, borrá el día fijo en su ficha.":""}</p>`}
 const LI=calF==="Historia"?hist:calF?feedI:C.items;if($("#calList"))$("#calList").innerHTML=`<div class="scroll"><table><thead><tr><th>Día</th><th>Formato</th><th>Pieza</th><th>Plataformas</th><th>Pilar · ángulo</th><th>Quién la hace</th></tr></thead><tbody>${LI.map(i=>`<tr><td class="num">${i.dia}</td><td>${esc(i.formato==="Historia"?"Historia "+(i.htipo||"").toLowerCase()+(i.placas>1?" ("+i.placas+" placas)":""):i.formato)}</td><td>${i.id?`<button type="button" class="lnk" data-popen="${esc(i.id)}">${esc(i.titulo)}</button>`:esc(i.titulo)}${i.origen!=="Plan"?` <span class="own">${esc(i.origen)}</span>`:""}${i.idea?`<div class="hint" style="white-space:pre-wrap;margin-top:3px">${esc(i.idea.length>220?i.idea.slice(0,220)+"…":i.idea)}</div>`:""}</td><td>${esc((i.plataformas||[]).join(", "))}</td><td>${esc(i.pilar)}${i.angulo?" · "+esc(i.angulo):""}</td><td><span class="dot2" style="background:${PRODS[i.produccion]?.c||"#ccc"}"></span>${esc(i.produccion)}</td></tr>`).join("")}</tbody></table></div>`;
 resolveNames([])}
function movePiece(id,fecha){const p=pieceById(id);if(!p||!fecha)return false;const j=qMonths().findIndex(q=>fecha.startsWith(`${q.y}-${String(q.m+1).padStart(2,"0")}`));if(j<0){toast("Esa fecha está fuera del trimestre.");return false}
 p.fecha=fecha;p.j=j;p.movida=true;p.ed=true;dirty();if(j!==calMes)calMes=j;renderSec("cal");if(drawerId===id)renderDrawer();const dt=new Date(fecha+"T12:00:00"),fer=feriados(dt.getFullYear()).find(f=>f[0]===fecha),noPub=!(S.cont.dias||[]).includes(dt.getDay());toast(`“${p.titulo}” pasó al ${dt.toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"})}.${fer?` Ojo: es feriado (${fer[1]}).`:noPub?" Ojo: ese día la cuenta no publica.":""}`);return true}
let dragId="";
document.addEventListener("dragstart",e=>{const c=e.target.closest&&e.target.closest("[data-drag]");if(!c)return;dragId=c.dataset.drag;e.dataTransfer.effectAllowed="move";try{e.dataTransfer.setData("text/plain",dragId)}catch(er){}c.classList.add("dragging")});
document.addEventListener("dragend",e=>{document.querySelectorAll(".dragging,.cc.over").forEach(x=>x.classList.remove("dragging","over"));dragId=""});
document.addEventListener("dragover",e=>{const c=dragId&&e.target.closest&&e.target.closest(".cc[data-day]");if(!c)return;e.preventDefault();e.dataTransfer.dropEffect="move";document.querySelectorAll(".cc.over").forEach(x=>x!==c&&x.classList.remove("over"));c.classList.add("over")});
document.addEventListener("drop",e=>{const c=dragId&&e.target.closest&&e.target.closest(".cc[data-day]");if(!c)return;e.preventDefault();const C=calGen(calMes);movePiece(dragId,`${C.y}-${String(C.m+1).padStart(2,"0")}-${String(+c.dataset.day).padStart(2,"0")}`);dragId=""});
document.addEventListener("change",e=>{if(e.target.dataset.move)movePiece(e.target.dataset.move,e.target.value)});
async function calIcs(){const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Emisarios//Estrategias//ES","CALSCALE:GREGORIAN"];const e=v=>String(v||"").replace(/\\/g,"\\\\").replace(/[;,]/g,m=>"\\"+m).replace(/\n/g,"\\n");
 [0,1,2].forEach(j=>calGen(j).items.forEach((i,k)=>{const d=i.fecha.replace(/-/g,""),nx=ymd(addDays(i.fecha,1)).replace(/-/g,"");L.push("BEGIN:VEVENT",`UID:${(i.id||"p"+j+"-"+k).replace(/[^\w-]/g,"")}@estrategias.emisarios`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,"").slice(0,15)}Z`,`DTSTART;VALUE=DATE:${d}`,`DTEND;VALUE=DATE:${nx}`,`SUMMARY:${e((i.formato==="Historia"?"Historia":i.formato)+" · "+i.titulo)}`,`DESCRIPTION:${e([i.pilar+(i.angulo?" · "+i.angulo:""),(i.plataformas||[]).join(", "),i.idea].filter(Boolean).join("\n"))}`,"END:VEVENT")}));L.push("END:VCALENDAR");
 if(!dl){toast("La descarga no está disponible en esta vista.");return}try{await dl.save({filename:`Calendario ${S.trimestre} ${S.anio} - ${S.cliente||"cliente"}.ics`,data:L.join("\r\n")});toast("Listo: importalo en Google Calendar desde Configuración → Importar.")}catch(er){toast(er.code==="declined"?"Descarga cancelada.":"No se pudo descargar.")}}
async function calCsv(){const rows=[["Fecha","Formato","Tipo de historia","Placas","Pieza","Idea o guion","Pilar","Ángulo","Funnel","Quién la hace","Origen"]];[0,1,2].forEach(j=>calGen(j).items.forEach(i=>rows.push([i.fecha,i.formato,i.formato==="Historia"?i.htipo||"":"",i.formato==="Historia"?i.placas||"":"",i.titulo,i.idea||"",i.pilar,i.angulo,i.funnel,i.produccion,i.origen])));
 const csv="\ufeff"+rows.map(r=>r.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
 if(!dl){toast("La descarga no está disponible en esta vista.");return}try{await dl.save({filename:`Calendario ${S.trimestre} ${S.anio} - ${S.cliente||"cliente"}.csv`,data:csv});toast("Calendario descargado.")}catch(e){toast(e.code==="declined"?"Descarga cancelada.":"No se pudo descargar.")}}
function prohibHits(){if(!S.ai)return[];const txt=JSON.stringify(S.ai),hits=[];const comp=S.research.competencia.map(c=>c.nombre).filter(x=>x&&!/^marca [a-z]$/i.test(x));
 (S.reglas.prohib||[]).forEach(k=>{const d=PROHIB.find(x=>x[0]===k);if(!d)return;let re=d[2];if(k==="comp"){if(!comp.length)return;re=new RegExp("\\b("+comp.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\b","i")}if(re.test(txt))hits.push(d[1])});return hits}
function negCalc(){const ct=contrib()/100,tk=n(S.pauta.ticket),E=estim();return [0,1,2].map(j=>{const pauta=n(S.pauta.inv[j]),eq=ct>0?pauta/ct:0;return {pauta,costos:pauta,eq,ventasEq:tk?eq/tk:0,roasNec:pauta?eq/pauta:0,resultado:E[j].ventas?E[j].ventas*ct-pauta:null}})}
function negHTML(){const ct=contrib(),tk=n(S.pauta.ticket);if(!(ct>0))return `<p class="hint">Cargá el margen para ver el cálculo.</p>`;const R=negCalc(),m=meses();
 return `<div class="kpis"><div class="kpi"><small>Costo máximo por venta</small><b>${tk?money(tk*ct/100):"–"}</b></div><div class="kpi"><small>ROAS de equilibrio</small><b>${fmt(100/ct,2)}</b></div></div>
 <div class="scroll"><table><thead><tr><th></th>${m.map(x=>`<th class="num">${x}</th>`).join("")}</tr></thead><tbody>
 <tr><td><b>Ventas para cubrir la inversión</b></td>${R.map(r=>`<td class="num"><b>${r.eq?money(r.eq):"–"}</b></td>`).join("")}</tr>
 <tr><td>Cantidad de ventas</td>${R.map(r=>`<td class="num">${r.ventasEq?fmt(Math.ceil(r.ventasEq)):"–"}</td>`).join("")}</tr>
 <tr><td>Resultado con lo que estima la pauta</td>${R.map(r=>`<td class="num ${r.resultado==null?"":r.resultado>=0?"okc":"err"}">${r.resultado==null?"–":(r.resultado>=0?"▲ ":"▼ ")+money(Math.abs(r.resultado))}</td>`).join("")}</tr>
 </tbody></table></div><p class="hint">Costo máximo por venta = ticket × margen: si una venta cuesta más que eso en pauta, se pierde plata. ROAS de equilibrio = 100 ÷ margen.</p>`}
const EV_U={"Compra":["costo por compra","compras",1],"Agregado al carrito":["costo por carrito","carritos",0],"Inicio de pago":["costo por inicio de pago","inicios de pago",0],"Agregado al carrito → Compra":["costo por compra","compras",1],"Conversaciones de WhatsApp":["costo por conversación","conversaciones",0],"Clientes potenciales":["costo por lead","leads",0],"Conversaciones de WhatsApp / Leads":["costo por conversación","conversaciones",0],"Clics en el enlace / visitas a la landing":["costo por clic","clics",0],"Llamadas":["costo por llamada","llamadas",0],"Alcance":["CPM","miles de personas",0],"ThruPlay (reproducción de video)":["costo por ThruPlay","reproducciones",0],"Visitas al perfil / seguidores":["costo por seguidor","seguidores",0],"Mensajes / Visitas al perfil / Cómo llegar":["costo por mensaje","mensajes",0],"Alcance / Seguidores (leads si vende servicio)":["costo por seguidor","seguidores",0]};
const evPrin=()=>(S.pauta.eventos&&S.pauta.eventos[0])||S.pauta.evento||TIPOS[S.tipo].evento;const evU=()=>EV_U[evPrin()]||[TIPOS[S.tipo].unidad,TIPOS[S.tipo].res,0];
function estim(){const mg=contrib(),U=evU();return [0,1,2].map(i=>{const inv=n(S.pauta.inv[i]),c=n(S.pauta.cpr[i]),res=c?inv/c:0,tk=n(S.pauta.ticket),ventas=U[2]?res*tk:0;return{inv,c,res,ventas,roas:inv&&ventas?ventas/inv:0,be:mg?100/mg:0}})}
function reglas(){const t=TIPOS[S.tipo],u=S.proto.u,M=v=>v===""||v==null?"(a definir)":money(n(v));return [
 `Estructura: Testing ABO ${S.pauta.split.tst}% · Escalado CBO ${S.pauta.split.esc}% · Promos ABO ${S.pauta.split.prm}% de la inversión.`,
 `Eventos de optimización: ${(S.pauta.eventos&&S.pauta.eventos.length?S.pauta.eventos:[S.pauta.evento||t.evento]).join(", ")} (principal: ${evPrin()}).`,
 `Ningún anuncio se evalúa antes de ${M(u.aprendMonto)} invertidos o ${u.aprendEventos||"(a definir)"} ${t.res}, y ${u.dias||5} días.`,
 `Se apaga si el ${t.unidad} supera ${M(u.corte)} una vez cumplido el aprendizaje.`,
 `Pasa a escalado si el ${t.unidad} queda debajo de ${M(u.graduar)} con el aprendizaje cumplido.`,
 `Entre los dos umbrales se observa 3 días más. El resto de los KPIs se lee con el semáforo. Después de cualquier cambio, no se toca por 72 horas.`,
 `Escalado en escalones de hasta 20% de presupuesto por día. Nunca se duplica de golpe.`,
 `Fatiga: frecuencia mayor a 3 o caída del CTR de 30% respecto de su primera semana. Se rota creativo, no audiencia.`,
 `Sin descuentos apilados entre campañas de promo y campañas siempre activas.`,
 `Nomenclatura TST/ESC/PRM y UTMs en todos los anuncios. Cruce mensual de resultados de Meta contra ${S.tipo==="ecommerce"?"la tienda online":"el CRM o registro de ventas del cliente"}.`]}
function onoff(){const add=(d,k)=>{const x=new Date(d+"T12:00:00");x.setDate(x.getDate()+k);return x.toLocaleDateString("es-AR",{day:"2-digit",month:"2-digit"})};
 return S.eventos.filter(e=>e.fecha&&e.nombre&&(e.descuento||/comercial|E1/.test(e.tipo||"Fecha comercial"))).sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(e=>({nombre:e.nombre,fecha:new Date(e.fecha+"T12:00:00").toLocaleDateString("es-AR",{day:"2-digit",month:"long"}),
  d3:`${add(e.fecha,-3)} · anuncios aprobados y en pausa`,d1:`${add(e.fecha,-1)} · encender promo, rampa ≤20%/día`,p1:`${add(e.fecha,1)} · apagar promo, volver a base`,p7:`${add(e.fecha,7)} · medir piso de ventas post evento`}))}
function checks(){const c=[],t=S.tipo;
 REQ.filter(r=>reqOn(r)&&!r.ok()).forEach(r=>c.push(["err",r.msg]));
 {const E=estim(),U=evU();meses().forEach((mm,j)=>{const meta=metaNum(S.obj.meses[j].meta),est=Math.round(E[j].res||0);if(meta&&est&&est<meta*.9)c.push(["warn",`En ${mm.toLowerCase()} la pauta estima ${est} ${U[1]} y la meta es ${meta}: revisá inversión o costo objetivo, o ajustá la meta.`])})}
 if(contrib()>0){const E=estim(),be=E[0].be;E.forEach((e,j)=>{if(e.roas>0&&e.roas<be)c.push(["err",`La estimación de ${meses()[j].toLowerCase()} da ROAS ${fmt(e.roas,2)}, debajo del equilibrio (${fmt(be,2)}): con esos números la pauta pierde plata. Revisá inversión, costo por resultado, conversión o ticket.`])})}
 [0,1,2].forEach(j=>{const al=S.cont.alloc[j]||{};FMTS.forEach(f=>{const a=S.cont.pil.reduce((s,p)=>s+n(al[p]?.[f]),0);if(a!==n(S.cont.tot[f][j]))c.push(["warn",`${meses()[j]}: ${f} tiene ${a} asignados a pilares y el plan dice ${n(S.cont.tot[f][j])}.`])})});
 S.cont.pil.forEach(p=>{if(!Object.keys(pilCfg(p).ang).length)c.push(["warn",`El pilar ${p} no tiene ángulos.`])});
 const mx=funMix(0);FUN.forEach(f=>{if(Math.abs((mx[f]||0)-n(S.cont.funMeta?.[f]))>15)c.push(["warn",`Mix del funnel de ${meses()[0]}: ${f} queda en ${mx[f]}% y la meta es ${n(S.cont.funMeta?.[f])}%.`])});

 S.lanz.filter(l=>l.nombre&&!l.fecha).forEach(l=>c.push(["warn",`El lanzamiento ${l.nombre} no tiene día 0.`]));
 S.eventos.filter(e=>e.nombre&&!e.fecha).forEach(e=>c.push(["warn",`La fecha ${e.nombre} no tiene día.`]));
 if(S.plan&&S.plan.pieces){const h=S.plan.pieces.filter(p=>p.huerfana).length;if(h)c.push(["warn",`Hay ${h} piezas del plan que ya no están en la estrategia.`]);}
 if(n(S.cont.capacidad)){[0,1,2].forEach(j=>{const sem=(FEED.reduce((x,f)=>x+n(S.cont.tot[f][j]),0)+n(S.cont.tot["Coautoría"][j]))/4.3;if(sem>n(S.cont.capacidad)+.5)c.push(["warn",`${meses()[j]}: el plan pide unas ${Math.round(sem)} piezas por semana y el equipo puede producir ${n(S.cont.capacidad)}.`])})}
 prohibHits().forEach(h=>c.push(["err",`El borrador de IA tiene algo prohibido por las reglas de la cuenta: ${h.toLowerCase()}.`]));
 if(!S.crea.matriz.length&&S.crea.creadores.filter(x=>x.nombre).length>2)c.push(["sug","Hay más de dos creadores: conviene armar la matriz de diversidad creativa para no repetir caras y mensajes."]);
 if(!S.cpauta.rows.some(r=>n(r.cant)))c.push(["warn","No hay creativos para pauta cargados."]);
 const sp=n(S.pauta.split.tst)+n(S.pauta.split.esc)+n(S.pauta.split.prm);if(sp!==100)c.push(["warn","La estructura de campañas no suma 100%."]);
 if((S.proto.sem||[]).some(r=>r.kpi&&(r.rojo===""||r.verde==="")))c.push(["warn","Hay KPIs del semáforo sin valores de corte o graduación."]);
 return c}

/* ---------- eventos ---------- */
document.addEventListener("input",e=>{const el=e.target;
 if(el.dataset.k){let v=el.type==="checkbox"?el.checked:el.value;
  if((el.dataset.k==="trimestre"||el.dataset.k==="anio")&&S.plan?.pieces?.length){const q=el.dataset.k==="trimestre"?v:S.trimestre,a=el.dataset.k==="anio"?v:S.anio;if(el.dataset.k==="anio"&&String(v).length<4)return;el.value=S[el.dataset.k];confirmar(`Esta estrategia ya tiene contenido armado para ${S.trimestre} ${S.anio}. Para ${q} ${a} se crea una estrategia nueva a partir de esta, con lo aprendido en los cierres. ¿La duplicamos?`,()=>duplicarEst(q,a));return}
  set(S,el.dataset.k,v);if(el.dataset.k.startsWith("cont.")&&S.cont.planBase)delete S.cont.planBase.nuevo;
  if(["trimestre","tipo2","moneda"].includes(el.dataset.k)){renderAll()}
  if(el.dataset.k.startsWith("proto.sem.0.")){S.proto.u.corte=S.proto.sem[0].rojo;S.proto.u.graduar=S.proto.sem[0].verde}
  if(el.dataset.k.startsWith("crea.creadores")&&el.dataset.k.endsWith("nombre")){}
 }else if(el.dataset.al){const [p,f]=el.dataset.al.split("|");const al=S.cont.alloc[mesSel];al[p]=al[p]||{};al[p][f]=el.value===""?"":n(el.value)}
 else if(el.dataset.pd!=null){S.cont.pilDesc[el.dataset.pd]=el.value}
 else if(el.dataset.pangn!=null){const [p,a]=el.dataset.pangn.split("|");pilCfg(p).ang[a]=n(el.value)}
 else if(el.dataset.prod!=null){const [k,j]=el.dataset.prod.split("|");S.cont.prodMes[k]=S.cont.prodMes[k]||["","",""];S.cont.prodMes[k][+j]=el.value===""?"":n(el.value)}
 else if(el.dataset.an!=null){S.cont.ang[el.dataset.an]=n(el.value)}
 else if(el.dataset.ok){S.ok[el.dataset.ok]=el.checked;renderSide()}
 else if(el.dataset.ai){setAI(el.dataset.ai,el.value,el.dataset.lines)}
 else return;
 derive();dirty();clearTimeout(window._rs);window._rs=setTimeout(renderSide,400)});
document.addEventListener("change",e=>{const k=e.target.dataset.k||"",t=e.target;if(t.dataset.newang!=null){const v=t.value.trim(),p=t.dataset.newang;if(v){pilCfg(p).ang[v]=1;renderSec("cont");derive();dirty()}return}
 if(/^cont\.tot\.[^.]+(\.[^.]+)?\.\d$/.test(k)){repartirMes(+k.slice(-1));S.cont.pil.forEach(angRescale);dirty();renderSec("cont");derive();return}
 if(t.dataset.ppeso!=null){S.cont.pilPeso=S.cont.pilPeso||{};S.cont.pil.forEach(p=>{if(S.cont.pilPeso[p]==null||S.cont.pilPeso[p]==="")S.cont.pilPeso[p]=Math.round(pesoDe()[p])});{const pk=t.dataset.ppeso,v=Math.min(100,Math.max(0,n(t.value))),rest=S.cont.pil.filter(q=>q!==pk),rw=rest.reduce((a,q)=>a+n(S.cont.pilPeso[q]),0)||1;S.cont.pilPeso[pk]=v;const L=lr(100-v,rest.map(q=>n(S.cont.pilPeso[q])||1));rest.forEach((q,i)=>S.cont.pilPeso[q]=L[i])}repartir();dirty();renderSec("cont");derive();return}
 if(t.dataset.ppz!=null){const [p,j]=t.dataset.ppz.split("|"),FF=[...FEED,"Coautoría"],ft=FF.reduce((a,f)=>a+n((S.cont.tot[f]||[])[+j]),0)||1,W=pesoDe();S.cont.pilPeso={};S.cont.pil.forEach(q=>S.cont.pilPeso[q]=q===p?Math.round(n(t.value)/ft*100):Math.round(W[q]));const rest=S.cont.pil.filter(q=>q!==p),rw=rest.reduce((a,q)=>a+S.cont.pilPeso[q],0)||1,left=Math.max(0,100-S.cont.pilPeso[p]);rest.forEach(q=>S.cont.pilPeso[q]=Math.round(S.cont.pilPeso[q]/rw*left));repartir();dirty();renderSec("cont");derive();return}
 if(t.id==="addPilSel"&&t.value){S.cont.pil.push(t.value);pilCfg(t.value);repartir();dirty();renderSec("cont");derive();return}if(/^(lanz|eventos)\./.test(k)){derive()}if(/^proto\.sem\.\d+\.(dir|u)$/.test(k)){renderSec("proto");derive()}if(k.startsWith("crea.creadores"))renderSec("crea")});
document.addEventListener("click",e=>{if(e.target.id==="dscrim"){drawerId=null;curaRes=null;renderDrawer();return}const b=e.target.closest("button");if(!b)return;const d=b.dataset;if(b.closest(".mods"))return;if(planClick(b)||adsClick(b)||mesClick(b))return;
 if(d.add){const arr=get(S,d.add);arr.push(JSON.parse(d.new));rerender(d.add)}
 else if(d.del){get(S,d.del).splice(+d.i,1);rerender(d.del)}
 else if(d.tipo){S.tipo=d.tipo;if(S.tipo2===d.tipo)S.tipo2="";applyPreset();if((contVacio()||(S.cont.planBase&&S.cont.planBase.nuevo))&&!S.plan?.pieces?.length){aplicarPlan("estandar");S.cont.planBase.nuevo=true;if(S.tipo==="servicios"&&S.moneda==="ARS"){S.moneda="USD";S.proto.sem=semPreset(S.tipo,"USD")}toast(`Cargamos el plan base de ${TIPOS[S.tipo].l}${S.tipo==="servicios"?", con el protocolo de pauta de referencia en USD (si la cuenta factura en pesos, cambialo en Datos)":""}. Lo ajustás en Lineamientos de contenido.`)}else if(S.cont.planBase&&S.cont.planBase.tipo!==S.tipo)toast(`El plan de contenido sigue armado para ${TIPOS[S.cont.planBase.tipo].l}. Podés cargar el de ${TIPOS[S.tipo].l} en Plan de contenido.`);renderAll()}
 else if(d.pnivel){pbNivel=d.pnivel;pbAsk=false;renderSec("cont")}
 else if(b.id==="pbApply"){const nv=pbNivel||S.cont.planBase?.nivel||"estandar";if(contVacio()){aplicarPlan(nv);renderSec("cont");derive();toast("Plan base aplicado.")}else{pbAsk=true;renderSec("cont")}}
 else if(b.id==="pbOk"){aplicarPlan(pbNivel||S.cont.planBase?.nivel||"estandar");pbAsk=false;renderSec("cont");derive();toast("Plan base aplicado. Regenerá el plan de contenido para bajarlo a piezas.")}
 else if(b.id==="pbNo"){pbAsk=false;renderSec("cont")}
 else if(b.id==="aprEst"){if(!isPM()||checks().some(x=>x[0]==="err"))return;myId().then(()=>{S.aprobada={ts:Date.now(),por:meName||""};S.version=S.version||1;dirty();if(db&&!S.ejemplo){const snap={};keysOf().filter(k=>!["ciclo","creativos"].includes(k)).forEach(k=>snap[k]=S[k]);db.doc(`estrategias/${docId()}/versiones/v${S.version}`).set({ts:Date.now(),por:meName||"",S:JSON.parse(J(snap))}).catch(()=>{})}STEP_IDS.forEach(renderSec);renderSide();toast(`Estrategia aprobada como versión ${S.version}.`)})}
 else if(b.id==="nuevaVer"){if(!isPM()){toast(`Solo ${S.equipo.pm} puede abrir una versión nueva.`);return}S.aprobada=null;S.version=(S.version||1)+1;dirty();STEP_IDS.forEach(renderSec);renderSide();toast(`Abriste la versión ${S.version}. Cuando esté lista, volvé a aprobarla.`)}
 else if(d.evento!=null){const L=S.pauta.eventos=S.pauta.eventos||[];const i=L.indexOf(d.evento);i>=0?L.splice(i,1):L.push(d.evento);dirty();renderSec("pauta");derive()}
 else if(d.pil){const i=S.cont.pil.indexOf(d.pil);if(i<0){S.cont.pil.push(d.pil);pilCfg(d.pil)}else{S.cont.pil.splice(i,1);if(S.cont.pilPeso)delete S.cont.pilPeso[d.pil]}repartir();renderSec("cont");derive()}
 else if(d.fun){const [p,f]=d.fun.split("|");const c=pilCfg(p);const k=c.funnel.indexOf(f);k<0?c.funnel.push(f):c.funnel.splice(k,1);b.setAttribute("aria-pressed",k<0)}
 else if(d.pang){const [p,a]=d.pang.split("|");const c=pilCfg(p);a in c.ang?delete c.ang[a]:c.ang[a]=1;renderSec("cont")}
 else if(d.prohib){const r=S.reglas.prohib;const k=r.indexOf(d.prohib);k<0?r.push(d.prohib):r.splice(k,1);b.setAttribute("aria-pressed",k<0)}
 else if(d.soctab){socTab=d.soctab;renderSec("obj")}
 else if(d.calmes){setMes(+d.calmes);renderSec("cal")}
 else if(d.calf!=null){calF=d.calf;renderSec("cal")}
 else if(d.ang){d.ang in S.cont.ang?delete S.cont.ang[d.ang]:S.cont.ang[d.ang]=1;renderSec("cont");renderSec("crea")}
 else if(d.obj){S.pauta.objs=S.pauta.objs||[];const i=S.pauta.objs.indexOf(d.obj);i<0?S.pauta.objs.push(d.obj):S.pauta.objs.splice(i,1);b.setAttribute("aria-pressed",i<0)}
 else if(d.dia!=null){const v=+d.dia;S.cont.dias=S.cont.dias||[];const k=S.cont.dias.indexOf(v);k<0?S.cont.dias.push(v):S.cont.dias.splice(k,1);b.setAttribute("aria-pressed",k<0)}
 else if(d.red){S.cont.redes=S.cont.redes||[];const i=S.cont.redes.indexOf(d.red);i<0?S.cont.redes.push(d.red):S.cont.redes.splice(i,1);b.setAttribute("aria-pressed",i<0);renderSec("obj");renderSec("cont")}
 else if(d.plat){const i=S.pauta.plats.indexOf(d.plat);i<0?S.pauta.plats.push(d.plat):S.pauta.plats.splice(i,1);b.setAttribute("aria-pressed",i<0)}
 else if(d.mes){mesSel=+d.mes;renderSec("cont")}
 else if(b.id==="copyMes"){const src=JSON.stringify(S.cont.alloc[mesSel]);[0,1,2].forEach(j=>{if(j!==mesSel)S.cont.alloc[j]=JSON.parse(src)});toast("Reparto copiado a los otros meses.")}
 else if(b.id==="addPil"){const v=($("#newPil").value.trim()||$("#addPilSel").value);if(v&&!S.cont.pil.includes(v)){S.cont.pil.push(v);pilCfg(v);repartir()}renderSec("cont");derive()}
 else if(b.id==="addAng"){const v=$("#newAng").value.trim();if(v&&!(v in S.cont.ang))S.cont.ang[v]=1;renderSec("cont");renderSec("crea")}
 else if(b.id==="xlImp"){importXL();return}
 else if(b.id==="calCsv"){calCsv();return}
 else if(b.id==="semReset"){S.proto.sem=semPreset(S.tipo,S.moneda);syncU();renderSec("proto")}
 else if(b.id==="sugMat"){sugerirMatriz();renderSec("crea")}
 else if(b.id==="bNew"){const nueva=()=>nuevaModal(async(cli,tipo,q,anio)=>{if(hayPend())await save(false);unsubscribe();S=blank();Object.assign(S,{cliente:cli,tipo,trimestre:q,anio:+anio||S.anio});saved={};savedP={};savedMeta="";applyPreset();aplicarPlan("estandar");S.cont.planBase.nuevo=true;mesSel=0;planMes=0;calMes=0;mesV=0;drawerId=null;COM=[];cur="mapa";renderAll();go("mapa");toast(`Creaste ${cli}. El plan base de ${TIPOS[tipo].l.toLowerCase()} ya está aplicado: completá lo que sabemos de la marca.`)});hayPend()?confirmar("Tenés cambios sin guardar en esta estrategia. Se guardan antes de empezar una nueva.",nueva):nueva();return}
 else if(b.id==="bSave"){save(true);return}
 else if(b.id==="bAI"){redactar();return}
 else if(b.id==="bPPT"){pptx();return}
 else if(b.id==="bAnexo"){pptx("interno");return}
 else if(b.id==="bSlides"){toSlides();return}
 else if(b.id==="bCom"){comments();return}
 else if(b.id==="rLinkGo"){researchLink();return}
 else return;
 derive();dirty()});
function rerender(key){if(key==="cont.series"){renderSec("plan");return}if(key==="cont.jornadas"){renderSec("crea");return}const top=key.split(".")[0];const map={research:"research",productos:"prod",eventos:"prod",crea:"crea",pend:"pend",cpauta:"cpauta",lanz:"lanz",cont:"cont"};renderSec(map[top]||top);if(key==="crea.creadores")renderSec("crea")}
function syncU(){const r=(S.proto.sem||[])[0];if(r){S.proto.u.corte=r.rojo;S.proto.u.graduar=r.verde}}
function applyPreset(){S.proto.sem=semPreset(S.tipo,S.moneda);const p=TIPOS[S.tipo].u[S.moneda]||{};const u=S.proto.u;Object.keys(p).forEach(k=>{if(u[k]===""||u[k]==null||!S._userU)u[k]=p[k]});if(!Object.keys(p).length){["corte","graduar","aprendMonto","aprendEventos"].forEach(k=>u[k]="")}S.pauta.evento=TIPOS[S.tipo].evento;syncU()}
function sugerirMatriz(){const angs=narrList().map(a=>[a,1]);const cr=S.crea.creadores.filter(c=>c.nombre||c.tipo);if(!angs.length||!cr.length){toast("Cargá al menos un creador y los ángulos de los pilares o de los creativos de pauta.");return}
 const pref={"Founder a cámara":"Founder / dueño","Pedido real / unboxing":"Founder / dueño","Prueba social real":"UGC orgánico (clientes)","Demostración de uso":"UGC pago","Lifestyle":"Periférica (nicho)","Objeciones y comparativas":"Medios y expertos","Detrás de escena":"Equipo del cliente","Oferta de producto":"Sin persona (producto)"};
 let k=0;S.crea.matriz=angs.map(([a],i)=>{let c=cr.find(x=>x.tipo===pref[a]);if(!c){c=cr[k%cr.length];k++}return{creador:c.nombre||c.tipo,angulo:a,formato:ANG_FMT[a]||"Reel",prio:i<3?"P1":i<6?"P2":"P3",hook:""}});toast("Matriz sugerida. Ajustala si hace falta.")}

/* ---------- plan de contenido ---------- */
const DIAS=["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];
const DIAS_L=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const conIdea=p=>p.formato==="Historia"||(p.idea||"").trim().length>=8;
const P_EST={propuesta:"Propuesta",pedida:"Aprobación pedida",aprobada:"Aprobada",cambios:"Con cambios",descartada:"Descartada"};
const DESTS=["Orgánico","Orgánico + pauta","Solo pauta"];
let planMes=0,calF="",calR="",calV=innerWidth<700?"agenda":"mes",planV="pub",planG="pilar",planArch=false,assets=null,adsMes=0,adsSrc="cal",adsF="",planF={estado:"",pilar:"",formato:"",prod:"",red:""},drawerId=null,COM=[],comUnsub=null,comKey="",user=null,names={},curaRes=null;
const narrList=()=>[...new Set([...(S.cpauta?.rows||[]).map(r=>r.angulo).filter(Boolean),...(S.cont.pil||[]).flatMap(p=>Object.keys(pilCfg(p).ang)),...Object.keys(S.cont.ang||{})])];
const angsOf=p=>[...new Set([...angLib(p),...Object.keys(S.cont.pilCfg?.[p]?.ang||{})])];
function seriesDates(sr,j){const {y,m}=qMonths()[j],days=new Date(y,m+1,0).getDate(),wd=DIAS_L.indexOf(sr.dia),out=[];if(wd<0)return out;let k=0;
 for(let d=1;d<=days;d++){if(new Date(y,m,d).getDay()!==wd)continue;if(sr.frec==="Semanal"||(sr.frec==="Quincenal"&&k%2===0)||(sr.frec==="Mensual"&&k===0))out.push(d);k++}return out.map(d=>`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`)}
let planAvisos=[];
const pieceTitle=(p,a)=>{const st=(S.productos||[]).find(x=>x.nombre)?.nombre;return a?(/Producto|Conversión/.test(p)&&st&&!/consulta|cupo|agenda|reserva/i.test(a)?`${a} · ${st}`:a):p};
function planGen(js=[0,1,2]){const out=[];planAvisos=[];js.forEach(j=>{const {y,m}=qMonths()[j],pref=`${y}-${String(m+1).padStart(2,"0")}`,al=allocMes(j);
 const bucket={};S.cont.pil.forEach(p=>[...FEED,"Coautoría","Historia"].forEach(f=>{const q=n(al[p]?.[f]);if(q)bucket[p+"|"+f]=q}));
 const take=(p,f)=>{const k=p+"|"+f;if(bucket[k]>0){bucket[k]--;return true}const alt=Object.keys(bucket).find(x=>x.endsWith("|"+f)&&bucket[x]>0);if(alt){bucket[alt]--;return true}return false};
 let aud=(S.cont.jornadas||[]).filter(r=>r.mes===meses()[j]&&(PROD_OLD[r.tipo]||r.tipo)==="Audiovisual").reduce((a,r)=>a+n(r.piezas),0);let raf=n((S.cont.rafagas||[])[j]);
 const useProd=(pr,f)=>{pr=PROD_OLD[pr]||pr||prodDefOf(f)||"Social";if((f==="Reel"||f==="Carrusel")&&pr!=="Audiovisual"&&aud>0){aud--;return "Audiovisual"}return pr};
 lanzPieces().filter(p=>p.fecha.startsWith(pref)).forEach((p,k)=>{take(p.pilar,p.formato);if(p.formato==="Historia")raf--;out.push({id:`L-${p.lanz.nombre}-${p.off}-${k}`.replace(/\s+/g,"_"),j,formato:p.formato,pilar:p.pilar,angulo:p.angulo,produccion:useProd(p.produccion,p.formato),destino:p.etapa==="Revelación"&&p.formato!=="Historia"?"Orgánico + pauta":"Orgánico",titulo:p.titulo,idea:"",como:"",origen:"Lanzamiento",proyecto:p.lanz.nombre,etapa:p.etapa,fecha:p.fecha,htipo:"Ráfaga",placas:4})});
 S.eventos.filter(e=>e.fecha&&e.fecha.startsWith(pref)&&e.nombre&&e.prio!=="Baja").forEach(e=>{const f=e.pieza||"Reel",p=S.cont.pil.find(x=>/conversi|venta/i.test(x)&&/E1|comercial/i.test(e.tipo))||S.cont.pil.find(x=>/comunidad|social/i.test(x))||S.cont.pil[0]||"";take(p,f);if(f==="Historia")raf--;
  out.push({id:`F-${e.fecha}-${e.nombre}`.replace(/\s+/g,"_"),j,formato:f,pilar:p,angulo:angsOf(p)[0]||"",produccion:useProd(prodDefOf(f),f),destino:e.descuento?"Orgánico + pauta":"Orgánico",titulo:e.nombre,idea:e.accion||"",como:"",origen:"Fecha",proyecto:e.tipo,etapa:"Prioridad "+(e.prio||"").toLowerCase(),fecha:e.fecha,htipo:"Ráfaga",placas:4})});
 (S.cont.series||[]).filter(sr=>sr.nombre).forEach(sr=>seriesDates(sr,j).forEach((fe,k)=>{if(!take(sr.pilar,sr.formato)){planAvisos.push(`La serie “${sr.nombre}” pide más ${sr.formato.toLowerCase()} de los que hay en ${meses()[j].toLowerCase()}: se dejó afuera la del ${fe.slice(8)}/${fe.slice(5,7)}.`);return}out.push({id:`S-${sr.nombre}-${j}-${k}`.replace(/\s+/g,"_"),j,formato:sr.formato,pilar:sr.pilar,angulo:sr.angulo,produccion:useProd(prodDefOf(sr.formato),sr.formato),destino:"Orgánico",titulo:`${sr.nombre} #${k+1}`,idea:"",como:"",origen:"Serie",proyecto:sr.nombre,etapa:sr.frec,fecha:fe,...(sr.formato==="Historia"?{htipo:"Ráfaga",placas:4}:{})})}));
 const pc={},pi={};S.cont.pil.forEach(p=>{pc[p]=Object.entries(pilCfg(p).ang).flatMap(([a,q])=>Array(Math.max(1,n(q))).fill(a))});
 const hord=[...S.cont.pil].sort((a,b)=>(/conversi|venta|producto/i.test(b)?1:0)-(/conversi|venta|producto/i.test(a)?1:0));
 let any=true,cnt={};while(any){any=false;S.cont.pil.forEach(p=>[...FEED,"Coautoría","Historia"].forEach(f=>{const k=p+"|"+f;if(bucket[k]>0){bucket[k]--;any=true;pi[p]=pi[p]||0;const a=pc[p].length?pc[p][pi[p]++%pc[p].length]:"";cnt[k]=(cnt[k]||0)+1;
  if(f==="Historia"){out.push({id:`H-${j}-${p}-${cnt[k]}`.replace(/\s+/g,"_"),j,formato:"Historia",pilar:p,angulo:a,produccion:"Formato corto",destino:"Orgánico",titulo:"",idea:"",como:"",origen:"Plan",proyecto:p,etapa:"",fecha:"",htipo:"Convencional",placas:1});return}
  const prod=useProd(prodDefOf(f),f);
  out.push({id:`P-${j}-${p}-${f}-${cnt[k]}`.replace(/\s+/g,"_"),j,formato:f,pilar:p,angulo:a,produccion:prod,destino:"Orgánico",titulo:pieceTitle(p,a),idea:"",como:"",origen:"Plan",proyecto:p,etapa:"",fecha:""})}}))}});
 js.forEach(j=>{let raf=n((S.cont.rafagas||[])[j])-out.filter(p=>p.j===j&&p.formato==="Historia"&&p.htipo==="Ráfaga").length;const gen=out.filter(p=>p.j===j&&p.formato==="Historia"&&p.origen==="Plan");const ord=[...gen.filter(p=>/conversi|venta|producto/i.test(p.pilar)),...gen.filter(p=>!/conversi|venta|producto/i.test(p.pilar))];ord.forEach(p=>{if(raf>0){p.htipo="Ráfaga";p.placas=4;raf--}p.titulo=`Historia ${p.htipo.toLowerCase()} · ${p.angulo||p.pilar}`})});
 out.forEach(p=>{p.estado="propuesta";p.ed=false});return out}
function genPlan(){armarMes(planMes)}

/* ---------- mes a mes: armado mensual, cierre con resultados y escaneo del perfil ---------- */
const FMT_IG={REELS:"Reel",VIDEO:"Reel",CAROUSEL_ALBUM:"Carrusel",IMAGE:"Estático"};
const CAMBIOS=["Producto o servicio nuevo","Cambio de precios","Problema de stock","Comentarios negativos o crisis","Cambio de objetivo","Fecha o evento nuevo","Cambios en el equipo del cliente"];
const FRANJAS=[[0,9,"Madrugada y temprano"],[9,13,"Mañana"],[13,17,"Tarde"],[17,21,"Final de la tarde"],[21,24,"Noche"]];
let mesV=0,opsCuentas=null,mesBusy="";
function ciclo(j){if(!Array.isArray(S.ciclo))S.ciclo=[{},{},{}];const c=S.ciclo[j]=S.ciclo[j]||{};["cambios","posts","ajustes","aprendOk"].forEach(k=>{if(!Array.isArray(c[k]))c[k]=[]});["novedades","cliente","notas"].forEach(k=>{if(c[k]==null)c[k]=""});return c}
const armado=j=>!!(ciclo(j).armado||(S.plan?.pieces||[]).some(p=>p.j===j&&p.origen!=="Pauta"));
const estadoMes=j=>ciclo(j).cerrado?"Cerrado":armado(j)?"Armado":"Por armar";
const nfm=v=>v==null||v===""?"—":Math.round(v).toLocaleString("es-AR");
const pct=v=>v==null||!isFinite(v)?"—":(v*100).toLocaleString("es-AR",{maximumFractionDigits:1})+"%";
function normPost(p){const ts=String(p.timestamp||"").replace(/([+-]\d\d)(\d\d)$/,"$1:$2"),d=new Date(Date.parse(ts)-3*3600e3),ok=!isNaN(d);
 const reach=+p.media_reach||0,eng=p.media_engagement!=null?+p.media_engagement:(+p.media_like_count||0)+(+p.media_comments_count||0)+(+p.media_saved||0)+(+p.media_shares||0);
 return {id:String(p.media_id||p.id||Math.random()),fecha:ok?d.toISOString().slice(0,10):"",hora:ok?d.getUTCHours():null,formato:FMT_IG[p.media_product_type==="REELS"?"REELS":p.media_type]||"Estático",reach,views:+p.media_views||0,eng,saves:+p.media_saved||0,shares:+p.media_shares||0,link:/^https:\/\//.test(p.media_permalink||"")?p.media_permalink:"",thumb:[p.media_thumbnail_url,p.thumbnail_url,p.media_url].find(u=>/^https:\/\//.test(u||"")&&!/\.mp4/i.test(u))||"",pieza:"",pilar:""}}
const erOf=p=>p.reach>0?p.eng/p.reach:null;
function grupos(posts,keyFn){const val=posts.filter(p=>p.reach>0);if(!val.length)return[];const R0=val.reduce((a,p)=>a+p.reach,0)/val.length,E0=val.reduce((a,p)=>a+erOf(p),0)/val.length;const g={};val.forEach(p=>{const k=keyFn(p);if(!k)return;(g[k]=g[k]||[]).push(p)});
 return Object.entries(g).map(([k,a])=>{const r=a.reduce((s,p)=>s+p.reach,0)/a.length,e=a.reduce((s,p)=>s+erOf(p),0)/a.length,ir=R0?r/R0*100:100,ie=E0?e/E0*100:100;return {k,n:a.length,r,e,ir,ie,sc:Math.round((ir+ie)/2)}}).sort((a,b)=>b.sc-a.sc)}
const dowOf=f=>new Date(f+"T12:00:00").getDay();
function feedMes(j){try{return calGen(j).items.filter(i=>i.id&&i.formato!=="Historia")}catch(e){return[]}}
const compat=(a,b)=>a===b||(b==="IA generativa"&&a!=="Coautoría")||(a==="Coautoría"&&b==="Reel")||(a==="Carrusel"&&b==="Carrusel dinámico")||(a==="Reel"&&b==="Coautoría")||(a==="Carrusel"&&b==="Coautoría");
function matchPosts(j){const c=ciclo(j),items=feedMes(j),used=new Set(c.posts.filter(p=>p.manual&&p.pieza).map(p=>p.pieza));
 const byLink=new Map(items.filter(i=>{const q=pieceById(i.id);return q&&q.final&&q.final.link}).map(i=>[pieceById(i.id).final.link.split("?")[0].replace(/\/$/,""),i]));
 c.posts.forEach(p=>{const lk=(p.link||"").split("?")[0].replace(/\/$/,"");if(!p.manual&&lk&&byLink.has(lk)&&!used.has(byLink.get(lk).id)){const it=byLink.get(lk);used.add(it.id);p.pieza=it.id;p.pilar=it.pilar;p.porLink=true;return}if(p.manual){const it=items.find(i=>i.id===p.pieza);p.pilar=it?it.pilar:(p.pilar||"");return}p.pieza="";p.pilar="";let best=null,bd=9;items.forEach(i=>{if(used.has(i.id)||!compat(p.formato,i.formato))return;const dd=Math.abs((Date.parse(i.fecha)-Date.parse(p.fecha))/864e5);if(dd<=1&&dd<bd){bd=dd;best=i}});if(best){used.add(best.id);p.pieza=best.id;p.pilar=best.pilar}})}
function aprendizajes(j){const c=ciclo(j),P=c.posts,out=[];if(!P.length)return out;const items=feedMes(j),hechas=new Set(P.map(p=>p.pieza).filter(Boolean));
 if(items.length)out.push(`Salieron ${hechas.size} de ${items.length} piezas de feed planificadas${P.filter(p=>!p.pieza).length?` y ${P.filter(p=>!p.pieza).length} publicaciones que no estaban en el plan`:""}.`);
 const gp=grupos(P,p=>p.pilar).filter(g=>g.n>=3),gf=grupos(P,p=>p.formato).filter(g=>g.n>=3),gd=grupos(P,p=>p.fecha&&DIAS_L[dowOf(p.fecha)]).filter(g=>g.n>=3);
 if(gp[0]&&gp[0].sc>=115)out.push(`${gp[0].k} fue el pilar que mejor rindió (${gp[0].sc} contra 100 de promedio): conviene sumarle piezas.`);
 const wp=gp[gp.length-1];if(wp&&gp.length>1&&wp.sc<=85)out.push(`${wp.k} rindió ${wp.sc}: revisar sus ángulos o bajarle volumen.`);
 if(gf[0]&&gf[0].sc>=115)out.push(`El formato que mejor funcionó fue ${gf[0].k.toLowerCase()} (${gf[0].sc}).`);
 const wf=gf[gf.length-1];if(wf&&gf.length>1&&wf.sc<=85)out.push(`${wf.k} quedó en ${wf.sc}: menos piezas o cambiar cómo se hace.`);
 if(gd[0]&&gd[0].sc>=120)out.push(`Los ${gd[0].k.toLowerCase().replace(/([^s])$/,"$1s")} fueron el mejor día (${gd[0].sc}).`);
 const top=[...P].sort((a,b)=>b.reach-a.reach)[0];if(top){const it=pieceById(top.pieza);out.push(`La publicación con más alcance fue ${it?`“${it.titulo}”`:`un ${top.formato.toLowerCase()} del ${top.fecha.slice(8)}/${top.fecha.slice(5,7)}`} (${nfm(top.reach)} cuentas, ${pct(erOf(top))} de interacción).`)}
 return out}
function ajustesDe(j){const c=ciclo(j),P=c.posts,nx=j+1,out=[];if(nx>2||!P.length)return out;const al=S.cont.alloc[nx]||{};
 const gp=grupos(P,p=>p.pilar).filter(g=>g.n>=3&&S.cont.pil.includes(g.k)),gf=grupos(P,p=>p.formato).filter(g=>g.n>=3);const fsc=f=>(gf.find(g=>g.k===f)||{}).sc??100;
 const feedOf=p=>[...FEED,"Coautoría"].filter(f=>n(al[p]?.[f])>0);
 for(let k=0;k<2;k++){const r=gp[k],d=gp[gp.length-1-k];if(!r||!d||r===d||gp.indexOf(r)>=gp.indexOf(d)||r.sc<115||d.sc>92)break;const fd=feedOf(d.k).sort((a,b)=>fsc(a)-fsc(b))[0];if(!fd)continue;const fr=([...FEED].sort((a,b)=>fsc(b)-fsc(a)).find(f=>n(al[r.k]?.[f])>0))||fd;
  out.push({tipo:"mover",de:[d.k,fd],a:[r.k,fr],on:true,txt:`Pasar 1 ${fd.toLowerCase()} de ${d.k} (rindió ${d.sc}) a 1 ${fr.toLowerCase()} de ${r.k} (rindió ${r.sc}).`})}
 const bf=gf[0],wf=gf[gf.length-1];if(bf&&wf&&bf!==wf&&bf.sc>=115&&wf.sc<=85&&FMTS.includes(wf.k)&&FMTS.includes(bf.k)){const p=S.cont.pil.filter(p=>n(al[p]?.[wf.k])>0).sort((a,b)=>n(al[b]?.[wf.k])-n(al[a]?.[wf.k]))[0];if(p)out.push({tipo:"mover",de:[p,wf.k],a:[p,bf.k],on:true,txt:`En ${p}, cambiar 1 ${wf.k.toLowerCase()} (rindió ${wf.sc}) por 1 ${bf.k.toLowerCase()} (rindió ${bf.sc}).`})}
 const hechas=new Set(P.map(p=>p.pieza).filter(Boolean)),no=feedMes(j).filter(i=>!hechas.has(i.id)&&new Date(i.fecha+"T23:59:00")<new Date());if(no.length)out.push({tipo:"pasar",ids:no.map(i=>i.id),on:true,txt:`Pasar a ${meses()[nx]} ${no.length===1?"la pieza aprobada que no salió":`las ${no.length} piezas aprobadas que no salieron`} (${no.slice(0,4).map(i=>i.titulo).join(", ")}${no.length>4?"…":""}). Ocupan lugares del mes siguiente.`});
 return out}
function cierreCtx(j){if(j<1)return S.scan?{perfil90dias:{formatos:grupos(S.scan.posts,p=>p.formato).map(g=>`${g.k}: ${g.sc}`),dias:grupos(S.scan.posts,p=>p.fecha&&DIAS_L[dowOf(p.fecha)]).slice(0,3).map(g=>`${g.k}: ${g.sc}`)}}:null;const c=ciclo(j-1);if(!c.cerrado&&!c.novedades&&!c.posts.length)return null;
 const top=[...c.posts].sort((a,b)=>b.reach-a.reach).slice(0,3).map(p=>{const it=pieceById(p.pieza);return {formato:p.formato,pilar:p.pilar,titulo:it?.titulo||"",idea:it?.idea||"",alcance:p.reach}});
 return {mesAnterior:meses()[j-1],novedades:c.novedades,feedbackCliente:c.cliente,cambios:c.cambios,aprendizajes:[...c.aprendOk,c.notas].filter(Boolean),mejoresPublicaciones:top}}
function armarMes(j,quiet){const prev=j>0?ciclo(j-1):null,aplic=[],delta={};
 if(prev&&prev.cerrado)prev.ajustes.filter(a=>a.on).forEach(a=>{if(a.tipo==="mover"){const al=allocMes(j);const de=a.de.join("|"),ad=a.a.join("|");if(n(al[a.de[0]]?.[a.de[1]])+(delta[de]||0)<1)return;delta[de]=(delta[de]||0)-1;delta[ad]=(delta[ad]||0)+1;aplic.push(a.txt)}
  else if(a.tipo==="pasar"){let k=0;a.ids.forEach(id=>{const p=pieceById(id);if(p&&p.j===j-1){p.j=j;if(!p.origen||p.origen==="Plan"){p.fecha="";p.movida=false}p.pasada=meses()[j-1];p.ed=true;k++}});if(k)aplic.push(a.txt)}});
 const c=ciclo(j);c.delta=delta;
 const fresh=planGen([j]),old=(S.plan?.pieces||[]),otros=old.filter(p=>p.j!==j),mine=old.filter(p=>p.j===j);
 const keep=mine.filter(p=>p.origen==="Manual"||p.origen==="Pauta"||p.ed||p.ideaIA||p.estado!=="propuesta");let pool=[...fresh];
 const kept=keep.map(p=>{let i=pool.findIndex(x=>x.id===p.id);if(i<0)i=pool.findIndex(x=>x.pilar===p.pilar&&x.formato===p.formato&&x.origen===(p.origen||"Plan"));if(i<0&&p.pasada)i=pool.findIndex(x=>x.formato===p.formato&&x.origen==="Plan");if(i>=0){pool.splice(i,1);return {...p,huerfana:false}}return {...p,huerfana:p.origen!=="Manual"&&p.origen!=="Pauta"&&!p.pasada}});
 S.plan={...(S.plan||{}),pieces:[...otros,...kept,...pool],generado:new Date().toLocaleString("es-AR")};
 c.armado=Date.now();c.aplicado=aplic;c.avisos=[...planAvisos];dirty();setMes(j);renderSec("plan");renderSec("cal");renderSec("mes");renderSide();
 if(!quiet)toast(`${meses()[j]} armado: ${S.plan.pieces.filter(p=>p.j===j&&p.estado!=="descartada").length} piezas${aplic.length?` con ${aplic.length} ${aplic.length===1?"ajuste":"ajustes"} del cierre`:""}${kept.length?`; se conservaron ${kept.length} trabajadas`:""}. Revisalas y aprobalas.`)}
let opsClientes=null;
async function opsList(){if(opsCuentas)return opsCuentas;const r=await mcp.callTool("Emisarios Ops","list_ad_accounts",{});const p=payloadOf(r)||{};opsClientes=(p.clients||[]).map(c=>({id:c.id,name:c.name}));opsCuentas=(p.clients||[]).flatMap(c=>(c.accounts||[]).filter(a=>a.kind==="instagram"&&a.active!==false).map(a=>({id:a.id,label:`${c.name} · ${a.title}`,client:c.id})));
 if(!S.ig&&S.cliente){const nm=S.cliente.toLowerCase().split(/[\s·]+/).filter(w=>w.length>3);const hit=opsCuentas.find(a=>nm.some(w=>a.label.toLowerCase().includes(w)));if(hit)S.ig={...hit}}return opsCuentas}
async function opsPosts(from,to){const r=await mcp.callTool("Emisarios Ops","organic_content",{account:S.ig.id,from,to,limit:200});const p=payloadOf(r)||{};if(p.ok===false)throw{message:p.error||"Ops no devolvió publicaciones"};return {posts:(p.posts||[]).map(normPost).filter(x=>x.fecha),readAt:p.readAt}}
async function traerMes(j){if(!mcp){toast("La conexión con Ops no está disponible en esta vista. Subí un CSV.");return}if(!S.ig){toast("Elegí la cuenta de Instagram del cliente.");return}
 const {y,m}=qMonths()[j],from=ymd(new Date(y,m,1)),last=new Date(y,m+1,0),to=ymd(last<new Date()?last:new Date());if(from>to){toast("Ese mes todavía no empezó.");return}
 mesBusy="mes";renderSec("mes");const c=ciclo(j);
 try{const {posts,readAt}=await opsPosts(from,to);const man=Object.fromEntries(c.posts.filter(p=>p.manual).map(p=>[p.id,p]));c.posts=posts.map(p=>man[p.id]?{...p,pieza:man[p.id].pieza,pilar:man[p.id].pilar,manual:true}:p);c.fuente="Ops";c.leido=readAt||new Date().toISOString();
  try{const t=await mcp.callTool("Emisarios Ops","client_performance",{client:S.ig.client,from,to});const tp=payloadOf(t)||{};const acc=(tp.accounts||[]).find(a=>a.id===S.ig.id);c.totales=acc&&acc.totals||null}catch(e){c.totales=null}
  matchPosts(j);dirty();toast(`${posts.length} publicaciones de ${meses()[j]} traídas de Ops.`)}
 catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar Ops.":"No se pudieron traer los datos: "+(e.message||e.code))}mesBusy="";renderSec("mes")}
async function escanear(){if(!mcp){toast("La conexión con Ops no está disponible en esta vista.");return}if(!S.ig){toast("Elegí la cuenta de Instagram del cliente.");return}
 const to=new Date(),from=new Date(Date.now()-90*864e5);mesBusy="scan";renderSec("mes");
 try{const {posts,readAt}=await opsPosts(ymd(from),ymd(to));S.scan={cuenta:S.ig.label,from:ymd(from),to:ymd(to),posts,leido:readAt||new Date().toISOString()};dirty();toast(`Perfil escaneado: ${posts.length} publicaciones de los últimos 90 días.`)}
 catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar Ops.":"No se pudo escanear: "+(e.message||e.code))}mesBusy="";renderSec("mes")}
function csvPosts(rows){const pick=(o,re)=>{const k=Object.keys(o).find(k=>re.test(k.toLowerCase()));return k?o[k]:""};const num=v=>+String(v??"").replace(/\./g,"").replace(",",".")||0;
 return rows.map((o,i)=>{let f=pick(o,/fecha|date|publicad/);if(typeof f==="number"){const d=new Date(Math.round((f-25569)*864e5));f=d.toISOString().slice(0,10)}else{f=String(f||"").trim();const mm=f.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})/);if(mm)f=`${mm[3].length===2?"20"+mm[3]:mm[3]}-${mm[2].padStart(2,"0")}-${mm[1].padStart(2,"0")}`;else f=f.slice(0,10)}
  const t=String(pick(o,/formato|tipo|type/)).toLowerCase(),link=String(pick(o,/link|url|permalink|enlace/)||"");
  const reach=num(pick(o,/alcance|reach/)),likes=num(pick(o,/me gusta|likes/)),com=num(pick(o,/coment/)),sv=num(pick(o,/guardad|saved/)),sh=num(pick(o,/compart|shares/)),en=num(pick(o,/interacc|engagement/));
  return {id:"csv-"+i+"-"+f,fecha:/^\d{4}-\d\d-\d\d$/.test(f)?f:"",hora:null,formato:/coaut|collab/.test(t)?"Coautoría":/reel|video/.test(t)?"Reel":/carr|album|carousel/.test(t)?"Carrusel":"Estático",reach,views:num(pick(o,/vistas|views|reproduc|impres/)),eng:en||likes+com+sv+sh,saves:sv,shares:sh,link:/^https:\/\//.test(link)?link:"",pieza:"",pilar:""}}).filter(p=>p.fecha)}
function barsG(gs,lbl){if(!gs.length)return `<p class="hint">Sin datos suficientes.</p>`;const mx=Math.max(150,...gs.map(g=>g.sc));return `<div class="idx">${gs.map(g=>`<div><span>${esc(lbl?lbl(g.k):g.k)}<small>${g.n} ${g.n===1?"publicación":"publicaciones"}${g.n<3?" · pocos datos":""}</small></span><i><b style="width:${Math.min(100,g.sc/mx*100)}%" class="${g.sc>=115?"up":g.sc<=85?"dn":""}"></b><u style="left:${100/mx*100}%"></u></i><em class="${g.sc>=115?"up":g.sc<=85?"dn":""}">${g.sc>=115?"▲ ":g.sc<=85?"▼ ":""}${g.sc}</em></div>`).join("")}</div>`}
function cuentaHTML(){if(!mcp)return `<p class="hint">La conexión con Ops no está disponible en esta vista: se pueden subir las métricas en CSV o Excel. En Ops esto se trae solo.</p>`;
 return `<div class="row" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="hint">Cuenta de Instagram en Ops:</span>${opsCuentas?`<select data-opsacc="1" aria-label="Cuenta de Instagram" style="width:auto;min-width:240px"><option value="">Elegí la cuenta</option>${opsCuentas.map(a=>`<option value="${esc(a.id)}"${S.ig&&S.ig.id===a.id?" selected":""}>${esc(a.label)}</option>`).join("")}</select>`:S.ig?`<b>${esc(S.ig.label)}</b> <button type="button" class="sm" data-opsload="1">Cambiar</button>`:`<button type="button" class="sm" data-opsload="1">Elegir cuenta</button>`}</div>`}
R.mes=()=>{const M=meses(),j=mesV,c=ciclo(j);if(c.posts.length)matchPosts(j);const items=feedMes(j),P=c.posts;
 const gp=grupos(P,p=>p.pilar),gf=grupos(P,p=>p.formato),gd=grupos(P,p=>p.fecha&&DIAS_L[dowOf(p.fecha)]);const T=c.totales||{};
 const sumR=P.reduce((a,p)=>a+p.reach,0),sumV=P.reduce((a,p)=>a+p.views,0),erP=P.filter(p=>p.reach>0).reduce((a,p,_,A)=>a+erOf(p)/A.length,0);
 const opts=`<option value="">Sin pieza del plan</option>${items.map(i=>`<option value="${esc(i.id)}">${i.dia}/${String(qMonths()[j].m+1).padStart(2,"0")} · ${esc(i.formato)} · ${esc(i.pilar)}</option>`).join("")}`;
 const tabla=P.length?`<div class="tblw"><table class="mtab"><thead><tr><th>Fecha</th><th>Formato</th><th class="r">Alcance</th><th class="r">Vistas</th><th class="r">Interacción</th><th class="r">Guardados</th><th class="r">Compartidos</th><th>Pieza del plan</th><th></th></tr></thead><tbody>${[...P].sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(p=>`<tr><td>${p.fecha.slice(8)}/${p.fecha.slice(5,7)}</td><td>${esc(p.formato)}</td><td class="r">${nfm(p.reach)}</td><td class="r">${nfm(p.views)}</td><td class="r">${pct(erOf(p))}</td><td class="r">${nfm(p.saves)}</td><td class="r">${nfm(p.shares)}</td><td><select data-mpz="${esc(p.id)}">${opts.replace(`value="${esc(p.pieza)}"`,`value="${esc(p.pieza)}" selected`)}</select>${!p.pieza?`<select data-mpil="${esc(p.id)}" style="margin-top:4px"><option value="">¿Qué pilar es?</option>${S.cont.pil.map(x=>`<option${p.pilar===x?" selected":""}>${esc(x)}</option>`).join("")}</select>`:""}</td><td>${p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">Ver</a>`:""}</td></tr>`).join("")}</tbody></table></div>`:"";
 const auto=aprendizajes(j),hechas=new Set(P.map(p=>p.pieza).filter(Boolean));
 const kp=(l,v,sub,acc)=>`<div class="rk${acc?" acc":""}"><span>${l}</span><b>${v}</b><small>${sub||"&nbsp;"}</small></div>`;
 const kpis=`<div class="rkpis">${kp("Publicadas",P.length?P.length:"—",P.length&&items.length?`${hechas.size} de ${items.length} planificadas`:items.length?`${items.length} planificadas`:"",1)}${kp("Alcance",P.length?nfm(T.reach??sumR):"—",T.reach!=null?"total del mes":P.length?"suma de publicaciones":"")}${kp("Vistas",P.length?nfm(T.views??sumV):"—",T.interactions!=null?`${nfm(T.interactions)} interacciones`:"")}${kp("Interacción",P.length?pct(erP):"—",T.followers!=null?`${nfm(T.followers)} seguidores`:P.length?"promedio sobre alcance":"")}</div>`;
 const rank=(arr,t)=>`<div class="rtop"><h4>${t}</h4>${arr.map(p=>{const it=pieceById(p.pieza);return `<div class="rti">${p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">`:"<span>"}<b>${esc(it?it.titulo:p.formato+" del "+p.fecha.slice(8)+"/"+p.fecha.slice(5,7))}</b>${p.link?"</a>":"</span>"}<small>${esc(p.formato)}${it?" · "+esc(it.pilar):""} · ${nfm(p.reach)} de alcance · ${pct(erOf(p))}</small></div>`}).join("")}</div>`;
 const srt=[...P].filter(p=>p.reach>0).sort((a,b)=>(b.reach*(1+20*erOf(b)))-(a.reach*(1+20*erOf(a))));
 const fuente=`<div class="rsrc">${cuentaHTML()}<div class="mbtn" style="margin:0">${mcp?`<button type="button" class="sm${P.length?"":" vio"}" id="mesOps"${mesBusy==="mes"?" disabled":""}>${mesBusy==="mes"?"Trayendo…":`${P.length?"Volver a traer":"Traer"} ${esc(M[j].toLowerCase())} de Ops`}</button>`:""}<label class="sm btnf${!mcp&&!P.length?" vio":""}">Subir CSV o Excel<input type="file" id="mesFile" accept=".csv,.xlsx,.xls" hidden></label></div><p class="hint" style="margin:6px 0 0">${P.length?`${P.length} publicaciones · ${esc(c.fuente||"")}${c.leido?` · leído el ${new Date(c.leido).toLocaleString("es-AR",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"})}`:""} · `:"El CSV necesita fecha, formato y alcance; suma vistas, interacciones, guardados, compartidos y link si los tiene. "}Las historias no entran: Instagram no guarda sus números después de 24 horas.</p></div>`;
 const rinde=P.length?`${metaHTML(j,T,P,items)}${funcionaHTML(j,P)}<details class="fino"><summary>Ver todos los números del mes</summary>${kpis}</details><div class="g3m" style="margin-top:18px"><div><h4>Por pilar</h4>${barsG(gp)}</div><div><h4>Por formato</h4>${barsG(gf)}</div><div><h4>Por día</h4>${barsG(gd)}</div></div><p class="hint" style="margin-top:6px">100 es el promedio de la cuenta en el mes: combina alcance e interacción sobre alcance.</p>
 <details class="fino" style="margin-top:12px"><summary>Ver todas las publicaciones y a qué pieza del plan corresponden (${P.length})</summary>${tabla}</details>${fuente}`
 :`${kpis}<div class="rghost" aria-hidden="true"><div>${[70,52,40,28].map(w=>`<i style="width:${w}%"></i>`).join("")}</div><div>${[64,48,36].map(w=>`<i style="width:${w}%"></i>`).join("")}</div><div>${[58,44,30,22,16].map(w=>`<i style="width:${w}%"></i>`).join("")}</div></div>
 <div class="rempty"><b>${armado(j)?`Cargá las métricas de ${esc(M[j].toLowerCase())} para ver qué funcionó.`:`${esc(M[j])} todavía no tiene contenido armado.`}</b><p>${armado(j)?"Vas a ver el rendimiento por pilar, formato y día, las publicaciones que más y menos rindieron, y los ajustes que propone para el mes siguiente.":"Cuando el mes esté armado y publicado, acá se cierra con sus métricas."}</p>${armado(j)?"":`<button type="button" class="sm vio" data-gomod="plan" data-setmes="${j}">Ir a Contenido</button>`}</div>${armado(j)?fuente:""}`;
 const cie=`<div class="mblk"><div class="rhd"><h2 class="mh">Lo que funciona.</h2>${c.cerrado?`<span class="tg e-aprobada">Cerrado el ${new Date(c.cerrado).toLocaleDateString("es-AR")}</span>`:""}</div>${rinde}</div>
 ${!armado(j)&&!P.length&&!c.novedades?"":`<div class="mblk"><h2 class="mh">Qué pasó y qué aprendimos.</h2>
 <div class="chips" style="margin-bottom:8px">${CAMBIOS.map(t=>`<button type="button" class="chip" data-cambio="${esc(t)}" aria-pressed="${c.cambios.includes(t)}">${esc(t)}</button>`).join("")}</div>
 <div class="g2">${ta("Novedades de la cuenta",`ciclo.${j}.novedades`,{ph:"Qué cambió, qué se habló con el cliente, qué hay que tener en cuenta el mes que viene"})}${ta("Feedback del cliente",`ciclo.${j}.cliente`,{ph:"Qué le gustó, qué pidió cambiar, qué no quiere repetir"})}</div>
 ${auto.length?`<h4 style="margin-top:12px">Aprendizajes sugeridos</h4><div class="majs">${auto.map(t=>`<label><input type="checkbox" data-apr="${esc(t)}"${c.aprendOk.includes(t)?" checked":""}> <span>${esc(t)}</span></label>`).join("")}</div><p class="hint">Marcá los que valen para el mes siguiente: van como contexto a la IA.</p>`:""}
 ${ta("Otras conclusiones del equipo",`ciclo.${j}.notas`,{ph:"Lo que vimos y los números no dicen"})}
 <div class="mbtn">${c.cerrado?`${j<2?`<button type="button" class="sm vio" data-gomod="plan" data-setmes="${j+1}">Armar ${esc(M[j+1].toLowerCase())} en Contenido</button>`:""}<button type="button" class="sm" data-reabrir="${j}">Reabrir el cierre</button>`:`<button type="button" class="pri" data-cerrar="${j}"${P.length||c.novedades?"":" disabled"}>Cerrar ${esc(M[j].toLowerCase())}${j<2?` y preparar ${esc(M[j+1].toLowerCase())}`:""}</button>${P.length||c.novedades?"":`<span class="hint">Para cerrar, cargá las métricas o escribí las novedades.</span>`}`}</div></div>`}`;
 const sc=S.scan,sp=sc?sc.posts:[];
 const scan=`<details class="mblk"><summary><b>Perfil: qué funcionó en los últimos 90 días</b> <span class="hint">${sc?`${sp.length} publicaciones · ${esc(sc.cuenta||"")} · escaneado el ${new Date(sc.leido).toLocaleDateString("es-AR")}`:"Sin escanear"}</span></summary>
 <p class="lead" style="margin:8px 0">Lee todas las publicaciones de la cuenta en Ops y muestra qué formatos, días y horarios rinden más. Sirve para el primer mes y para revisar la estrategia.</p>${cuentaHTML()}
 <div class="mbtn">${mcp?`<button type="button" class="sm vio" id="scanGo"${mesBusy==="scan"?" disabled":""}>${mesBusy==="scan"?"Escaneando…":sc?"Volver a escanear":"Escanear perfil"}</button>`:""}</div>
 ${sp.length?`<div class="g3m"><div><h4>Por formato</h4>${barsG(grupos(sp,p=>p.formato))}</div><div><h4>Por día</h4>${barsG(grupos(sp,p=>p.fecha&&DIAS_L[dowOf(p.fecha)]))}</div><div><h4>Por horario</h4>${barsG(grupos(sp,p=>{if(p.hora==null)return "";const f=FRANJAS.find(([a,b])=>p.hora>=a&&p.hora<b);return f?f[2]:""}))}</div></div>
 <h4 style="margin-top:14px">Las 6 que más rindieron</h4><div class="tblw"><table class="mtab"><thead><tr><th>Fecha</th><th>Formato</th><th class="r">Alcance</th><th class="r">Interacción</th><th class="r">Guardados</th><th class="r">Compartidos</th><th></th></tr></thead><tbody>${[...sp].filter(p=>p.reach>0).sort((a,b)=>(b.reach*(1+20*erOf(b)))-(a.reach*(1+20*erOf(a)))).slice(0,6).map(p=>`<tr><td>${p.fecha.slice(8)}/${p.fecha.slice(5,7)}</td><td>${esc(p.formato)}</td><td class="r">${nfm(p.reach)}</td><td class="r">${pct(erOf(p))}</td><td class="r">${nfm(p.saves)}</td><td class="r">${nfm(p.shares)}</td><td>${p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">Ver</a>`:""}</td></tr>`).join("")}</tbody></table></div><p class="hint">Abrí las que más rindieron para entender por qué: gancho, tema, quién aparece. Lo que se repita va como ángulo al plan.</p>`:""}</details>`;
 return `<div class="shd"><p class="ov">Resultados · mensual</p><h1>Resultados de ${esc(M[j].toLowerCase())}.</h1><div class="meta"><span class="own">Responsable: Social + Paid</span>${c.cerrado?'<span class="own" style="background:#E6F6EC;color:#0E7C3E">Cerrado</span>':""}</div><p class="lead">Al terminar el mes se mira cómo rindió y qué pasó. El cierre propone los ajustes para armar el mes siguiente, sin tocar la estrategia aprobada.</p></div><!--/head-->${cie}${scan}`}
async function mesFile(f,j){try{const wb=/\.csv$/i.test(f.name)?XLSX.read(await f.text(),{type:"string",raw:true}):XLSX.read(await f.arrayBuffer(),{type:"array"});const rows=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:""});const posts=csvPosts(rows);if(!posts.length){toast("No encontré filas con fecha. Revisá que haya una columna Fecha.");return}const c=ciclo(j);c.posts=posts;c.fuente=f.name;c.leido=new Date().toISOString();c.totales=null;matchPosts(j);dirty();renderSec("mes");toast(`${posts.length} publicaciones cargadas.`)}catch(e){toast("No pude leer el archivo: "+(e.message||e))}}
function mesClick(b){const d=b.dataset;
 if(d.mesv!=null){setMes(+d.mesv);renderSec("mes");window.scrollTo({top:0,behavior:"smooth"});return true}
 if(d.armar!=null){armarMes(+d.armar);return true}
 if(d.irplan!=null){setMes(+d.irplan);go("plan");renderSec("plan");return true}
 if(d.ircal!=null){setMes(+d.ircal);go("cal");renderSec("cal");return true}
 if(d.cerrar!=null){const j=+d.cerrar,c=ciclo(j);c.cerrado=Date.now();c.ajustes=ajustesDe(j);dirty();if(j<2){setMes(j+1);renderSide();toast(`${meses()[j]} cerrado. ${c.ajustes.length?`El cierre propone ${c.ajustes.length} ${c.ajustes.length===1?"ajuste":"ajustes"} para ${meses()[j+1].toLowerCase()}.`:`Ya podés armar ${meses()[j+1].toLowerCase()} en Contenido.`}`)}else toast(`${meses()[j]} cerrado.`);renderSec("mes");return true}
 if(d.reabrir!=null){const c=ciclo(+d.reabrir);c.cerrado=0;dirty();renderSec("mes");return true}
 if(d.cambio!=null){const c=ciclo(mesV),i=c.cambios.indexOf(d.cambio);i>=0?c.cambios.splice(i,1):c.cambios.push(d.cambio);b.setAttribute("aria-pressed",i<0);dirty();return true}
 if(b.id==="mesOps"){traerMes(mesV);return true}
 if(b.id==="scanGo"){escanear();return true}
 if(b.dataset.opsload){if(!mcp){toast("La conexión con Ops no está disponible en esta vista.");return true}b.disabled=true;opsList().then(()=>renderSec("mes")).catch(e=>{toast(e.code==="not_granted"?"No se dio permiso para usar Ops.":"No pude leer las cuentas de Ops: "+(e.message||e.code));b.disabled=false});return true}
 return false}
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.opsacc){const a=(opsCuentas||[]).find(x=>x.id===t.value);S.ig=a?{...a}:null;dirty();renderSec("mes");return}
 if(t.id==="mesFile"&&t.files[0]){mesFile(t.files[0],mesV);return}
 if(t.dataset.aj!=null){const c=ciclo(planMes-1);if(c.ajustes[+t.dataset.aj])c.ajustes[+t.dataset.aj].on=t.checked;dirty();renderSec("plan");return}
 if(t.dataset.apr!=null){const c=ciclo(mesV),i=c.aprendOk.indexOf(t.dataset.apr);if(t.checked&&i<0)c.aprendOk.push(t.dataset.apr);if(!t.checked&&i>=0)c.aprendOk.splice(i,1);dirty();return}
 if(t.dataset.mpz!=null){const c=ciclo(mesV),p=c.posts.find(x=>x.id===t.dataset.mpz);if(p){p.pieza=t.value;p.manual=true;matchPosts(mesV);dirty();renderSec("mes")}return}
 if(t.dataset.mpil!=null){const c=ciclo(mesV),p=c.posts.find(x=>x.id===t.dataset.mpil);if(p){p.pilar=t.value;p.manual=true;dirty();renderSec("mes")}return}});

/* ---------- Contenido: mes, armado, bandeja y producción ---------- */
const isPM=()=>{const pm=(S.equipo?.pm||"").trim().toLowerCase();if(!pm||S.ejemplo)return true;const me=(meName||"").trim().toLowerCase();return !!me&&(pm.includes(me.split(" ")[0])||me.includes(pm.split(" ")[0]))};
function allocMes(j){const a=JSON.parse(JSON.stringify(S.cont.alloc[j]||{}));const d=ciclo(j).delta||{};Object.entries(d).forEach(([k,v])=>{const [p,f]=k.split("|");a[p]=a[p]||{};a[p][f]=Math.max(0,n(a[p][f])+v)});return a}
const volMes=j=>{const a=allocMes(j),o={};FMTS.forEach(f=>o[f]=S.cont.pil.reduce((s,p)=>s+n(a[p]?.[f]),0));return o};
function contTabs(){const M=meses();return `<div class="ctop"><span></span>
<nav class="subtabs" aria-label="Vistas de contenido">${[["insp","Inspiraciones"],["estr","Estrategia del mes"],["plan","Piezas"],["cal","Calendario"],["prodq","Producción"],["ads","Pauta"]].map(([k,l])=>`<button type="button" class="sm${cur===k?" vio":""}" data-gomod="${k}"${cur===k?' aria-current="page"':""}>${l}</button>`).join("")}</nav></div>`}
function armHTML(j){const M=meses(),prev=j>0?ciclo(j-1):null,aj=prev&&prev.cerrado?prev.ajustes:[],v=volMes(j),feed=[...FEED,"Coautoría"].reduce((a,f)=>a+v[f],0);
 return `<div class="mblk arm"><p class="ov">${esc(M[j])} todavía no está armado</p><h2 class="mh">Armar ${esc(M[j].toLowerCase())}.</h2>
<p>La estrategia prevé para ${esc(M[j].toLowerCase())} <b>${feed} piezas de feed</b> (${[...FEED,"Coautoría"].filter(f=>v[f]).map(f=>`${v[f]} ${f.toLowerCase()}`).join(", ")}) y <b>${v.Historia} historias</b>. Al armarlo se crean las piezas del mes con sus lanzamientos, fechas y series.</p>

${aj.length?`<p style="margin:12px 0 6px">El cierre de ${esc(M[j-1].toLowerCase())} propone estos ajustes. Se aplican solo a este mes: la estrategia aprobada no cambia.</p><div class="majs">${aj.map((a,i)=>`<label><input type="checkbox" data-aj="${i}"${a.on?" checked":""}> <span>${esc(a.txt)}</span></label>`).join("")}</div>`:""}
${prev&&(prev.novedades||prev.cliente||prev.cambios.length)?`<p class="hint" style="margin:10px 0 4px">Contexto del cierre que usa la IA para las ideas:</p><ul class="mul">${prev.cambios.map(t=>`<li>${esc(t)}</li>`).join("")}${prev.novedades?`<li>${esc(prev.novedades)}</li>`:""}${prev.cliente?`<li>Cliente: ${esc(prev.cliente)}</li>`:""}</ul>`:""}
<div class="mbtn"><button type="button" class="pri" data-armar="${j}">Armar ${esc(M[j].toLowerCase())}${aj.filter(a=>a.on).length?` con ${aj.filter(a=>a.on).length} ${aj.filter(a=>a.on).length===1?"ajuste":"ajustes"}`:""}</button></div></div>`}
function bandeja(){const j=planMes,P=(S.plan?.pieces||[]).filter(p=>p.j===j),me=(meName||"").split(" ")[0].toLowerCase(),out=[];
 if(isPM())P.filter(p=>p.estado==="pedida").forEach(p=>out.push([p.id,`Te piden aprobar “${p.titulo}”`]));
 if(me)COM.filter(c=>!c.resuelto&&c.pieza&&(c.texto||"").toLowerCase().includes("@"+me)).forEach(c=>{const p=pieceById(c.pieza);if(p&&p.j===j)out.push([p.id,`Te mencionaron en “${p.titulo}”`])});
 P.filter(p=>p.estado==="cambios").forEach(p=>out.push([p.id,`“${p.titulo}” tiene cambios pedidos`]));
 const seen=new Set(),L=out.filter(([id,t])=>!seen.has(id+t)&&seen.add(id+t));
 return L.length?`<div class="bandeja"><b>Para revisar · ${L.length}</b><ul>${L.slice(0,8).map(([id,t])=>`<li><button type="button" class="lnk" data-popen="${esc(id)}">${esc(t)}</button></li>`).join("")}</ul>${L.length>8?`<p class="hint">Y ${L.length-8} más.</p>`:""}</div>`:""}
R.prodq=()=>`<div class="shd"><p class="ov">Contenido · mensual</p><h1>Producción de ${esc(meses()[planMes].toLowerCase())}.</h1><div class="meta"><span class="own">Diseño y producción</span></div><p class="lead">Lo que hay que producir del mes, por semana de publicación, con su tipo de producción y si ya tiene la pieza final. Se descarga en CSV para importar en Trello.</p></div><!--/head-->${contTabs()}<div id="pqBox"></div>`;
function prodRows(){const C=calGen(planMes);const items=(C.items||[]).filter(i=>i.id);const off=(new Date(C.y,C.m,1).getDay()+6)%7;
 return items.filter(i=>i.formato!=="Historia"||i.htipo==="Ráfaga").map(i=>{const p=pieceById(i.id)||i;return {i,p,sem:Math.floor((i.dia-1+off)/7)+1,final:!!(p.final&&(p.final.id||p.final.link))}})}
let prodF="";const personOf=k=>({Social:S.equipo.social,"Diseño":S.equipo.diseno,Audiovisual:S.equipo.audiovisual,Cliente:"El cliente",Creador:"Creadores"})[k]||"";
function renderProdq(){const box=$("#pqBox");if(!box)return;if(!armado(planMes)){box.innerHTML=`<p class="hint">Cuando el mes esté armado y aprobado, acá aparece la cola de producción.</p>`;return}const R2=prodRows();if(!R2.length){box.innerHTML=`<p class="hint">No hay piezas aprobadas en ${esc(meses()[planMes].toLowerCase())}. Se aprueban en Piezas.</p>`;return}
 const prodN={};R2.forEach(r=>prodN[r.p.produccion]=(prodN[r.p.produccion]||0)+1);const RF=prodF?R2.filter(r=>r.p.produccion===prodF):R2;const by={};RF.forEach(r=>(by[r.sem]=by[r.sem]||[]).push(r));
 box.innerHTML=`<div class="seg2" role="group" aria-label="Quién la hace" style="margin-bottom:12px"><button type="button" class="sm" data-prodf="" aria-pressed="${!prodF}">Todos · ${R2.length}</button>${Object.entries(prodN).map(([k,v])=>`<button type="button" class="sm" data-prodf="${esc(k)}" aria-pressed="${prodF===k}">${esc(k)}${personOf(k)?" ("+esc(personOf(k))+")":""} · ${v}</button>`).join("")}</div><p class="hint">Con pieza final: ${RF.filter(r=>r.final).length} de ${RF.length}.</p>
 <div class="mbtn" style="margin:0 0 12px"><button type="button" class="sm" id="pqCsv">Descargar CSV para Trello</button></div>
 ${Object.keys(by).sort((a,b)=>a-b).map(w=>`<h3 class="x">Semana ${w}</h3><div class="tblw"><table class="mtab"><thead><tr><th>Publica</th><th>Pieza</th><th>Formato</th><th>Quién la hace</th><th>Pilar</th><th>Pieza final</th></tr></thead><tbody>${by[w].map(r=>`<tr><td>${r.i.dia}/${String(qMonths()[planMes].m+1).padStart(2,"0")}</td><td><button type="button" class="lnk" data-popen="${esc(r.i.id)}">${esc(r.p.titulo)}</button></td><td>${esc(r.p.formato)}${r.p.formato==="Historia"?" ráfaga":""}</td><td><span class="dot2" style="background:${PRODS[r.p.produccion]?.c||"#ccc"}"></span>${esc(r.p.produccion)}${personOf(r.p.produccion)?`<div class="hint">${esc(personOf(r.p.produccion))}</div>`:""}</td><td>${esc(r.p.pilar)}</td><td>${r.final?'<span class="tg e-aprobada">Cargada</span>':'<span class="tg e-propuesta">Falta</span>'}</td></tr>`).join("")}</tbody></table></div>`).join("")}`}
async function prodCsv(){const R2=prodRows(),{y,m}=qMonths()[planMes];const q=v=>`"${String(v??"").replace(/"/g,'""')}"`;
 const lines=[["Card Name","Card Description","Due Date","Labels","Members"].join(",")].concat((prodF?R2.filter(r=>r.p.produccion===prodF):R2).map(r=>{const d=new Date(y,m,r.i.dia-3);return [q(`${r.p.formato} · ${r.p.titulo}`),q(`Pilar: ${r.p.pilar}\nÁngulo: ${r.p.angulo||""}\nProducción: ${r.p.produccion}\nPublica: ${r.i.dia}/${m+1}\n\n${r.p.idea||""}\n${r.p.como||""}`),q(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`),q(r.p.produccion),q(personOf(r.p.produccion))].join(",")}));
 const name=`Producción ${meses()[planMes]} - ${S.cliente||"cliente"}.csv`;
 if(!dl){toast("La descarga no está disponible en esta vista.");return}try{await dl.save({filename:name,data:"\ufeff"+lines.join("\n")});toast("CSV descargado. La fecha de entrega es 3 días antes de publicar.")}catch(e){toast("No se pudo descargar.")}}
document.addEventListener("click",e=>{const pf=e.target.closest("[data-prodf]");if(pf){prodF=pf.dataset.prodf;renderProdq();return}const b=e.target.closest("[data-gomod],[data-setmes],#pqCsv");if(!b)return;if(b.id==="pqCsv"){prodCsv();return}if(b.dataset.setmes!=null){setMes(+b.dataset.setmes)}if(b.dataset.gomod)go(b.dataset.gomod);else renderSec(cur);renderSide()});

const pieceById=id=>(S.plan?.pieces||[]).find(p=>p.id===id);
const comOf=id=>COM.filter(c=>c.pieza===id).sort((a,b)=>(a.ts||0)-(b.ts||0));
const openCom=id=>comOf(id).filter(c=>!c.resuelto).length;
const PUBBLOCK=()=>`<label class="f"><span>Días en que se publica en el feed</span></label><div class="chips">${[1,2,3,4,5,6,0].map(d=>`<button type="button" class="chip" data-dia="${d}" aria-pressed="${(S.cont.dias||[]).includes(d)}">${DIAS_L[d]}</button>`).join("")}</div>
${semHTML()}
<div class="g2">${fi("Horarios","cont.horario",{ph:"Ej. feed a las 19 h; historias durante el día"})}${fi("Piezas por semana que puede producir el equipo","cont.capacidad",{t:"number",h:"Se compara con el plan: si el plan pide más, avisa."})}</div>
<p class="f" style="margin:10px 0 6px;font-size:13px;color:var(--ink2);font-weight:500">Series o piezas fijas que se repiten</p>${rows("cont.series",[["Serie","nombre"],["Formato","formato","sel",FMTS],["Pilar","pilar","sel",S.cont.pil],["Ángulo","angulo","sel",["",...new Set(S.cont.pil.flatMap(p=>angsOf(p)))]],["Frecuencia","frec","sel",["Semanal","Quincenal","Mensual"]],["Día","dia","sel",DIAS_L.slice(1).concat(DIAS_L[0])]],{nombre:"",formato:"Reel",pilar:S.cont.pil[0]||"",angulo:"",frec:"Semanal",dia:"Martes"})}
`;
R.plan=()=>{const m=meses(),j=planMes,P=(S.plan?.pieces||[]).filter(p=>p.j===j&&p.origen!=="Pauta");const cnt=k=>P.filter(p=>p.estado===k).length,prop=P.filter(p=>(p.estado==="propuesta"||(isPM()&&p.estado==="pedida"))&&conIdea(p)).length,sinIdea=P.filter(p=>p.estado!=="descartada"&&p.estado!=="aprobada"&&!conIdea(p)).length;
 const pm=S.equipo?.pm;return `<div class="shd"><p class="ov">Mes</p><h1>Contenido de ${esc(m[j].toLowerCase())}.</h1><div class="meta"><span class="own">Arma: Social</span><span class="own">Aprueba: ${esc(pm||"PM")}</span>${S.plan?.generado?`<span class="own" style="background:#F1F0F4;color:var(--ink2)">Actualizado ${esc(S.plan.generado)}</span>`:""}</div><p class="lead">Escribí la idea de cada pieza y pedí la aprobación: solo lo aprobado baja al calendario.</p></div><!--/head-->
${contTabs()}
${prevMesChk(j).length?`<div class="tip prevchk"><b>Antes de seguir, chequeá la instancia anterior.</b><ul>${prevMesChk(j).map(x=>`<li>${esc(x[1])}</li>`).join("")}</ul>${j>0?`<button type="button" class="sm" data-setmes="${j-1}" data-gomod="plan">Ir a ${esc(m[j-1].toLowerCase())}</button>`:`<button type="button" class="sm" data-gostep="prev">Ir a De dónde venimos</button>`}</div>`:""}
${!armado(j)?armHTML(j):`${bandeja()}<p class="psum"><b>${P.length} piezas</b> · <span class="okc">${cnt("aprobada")} aprobadas</span> · ${cnt("propuesta")+cnt("pedida")} por aprobar${cnt("cambios")?` · <span class="warn">${cnt("cambios")} con cambios</span>`:""}${COM.filter(c=>!c.resuelto&&c.pieza&&pieceById(c.pieza)?.j===j).length?` · ${COM.filter(c=>!c.resuelto&&c.pieza&&pieceById(c.pieza)?.j===j).length} comentarios abiertos`:""}</p>
${(ciclo(j).avisos||[]).map(t=>`<p class="tip">${esc(t)}</p>`).join("")}${(ciclo(j).aplicado||[]).length?`<p class="hint">Armado con ${ciclo(j).aplicado.length} ${ciclo(j).aplicado.length===1?"ajuste":"ajustes"} del cierre anterior: ${ciclo(j).aplicado.map(esc).join(" ")}</p>`:""}
<div class="ptool"><div class="seg2">${[["pub","Publicaciones"],["hist","Historias"]].map(([k,l])=>`<button type="button" class="sm" data-planv="${k}" aria-pressed="${planV===k}">${l}</button>`).join("")}</div>
<label class="inl">Agrupar por <select id="pfG">${[["produccion","Quién la hace"],["pilar","Pilar"],["formato","Formato"],["proyecto","Proyecto"]].map(([k,l])=>`<option value="${k}"${planG===k?" selected":""}>${l}</option>`).join("")}</select></label>${planG==="proyecto"?`<label class="inl"><input type="checkbox" id="pfA"${planArch?" checked":""}> Ver archivados</label>`:""}
<details class="dd"><summary class="sm">Filtrar${Object.values(planF).filter(Boolean).length?` (${Object.values(planF).filter(Boolean).length})`:""}</summary><div class="ddin">
<select id="pfE" aria-label="Estado"><option value="">Todos los estados</option>${Object.entries(P_EST).map(([k,v])=>`<option value="${k}"${planF.estado===k?" selected":""}>${v}</option>`).join("")}</select>
<select id="pfF" aria-label="Formato"><option value="">Todos los formatos</option>${FMTS.map(f=>`<option value="${f}"${planF.formato===f?" selected":""}>${f==="Historia"?"Historias":f}</option>`).join("")}</select>
<select id="pfPr" aria-label="Quién la hace"><option value="">Todos los equipos</option>${Object.keys(PRODS).map(f=>`<option${planF.prod===f?" selected":""}>${f}</option>`).join("")}</select>
<select id="pfR" aria-label="Plataforma"><option value="">Todas las plataformas</option>${(S.cont.redes||[]).map(f=>`<option${planF.red===f?" selected":""}>${esc(f)}</option>`).join("")}</select>
<select id="pfP" aria-label="Pilar"><option value="">Todos los pilares</option>${S.cont.pil.map(p=>`<option${planF.pilar===p?" selected":""}>${esc(p)}</option>`).join("")}</select></div></details>
<span style="flex:1"></span>
<details class="dd"><summary class="sm">Más acciones</summary><div class="ddin col"><button type="button" class="sm" id="pChk">Chequear el mes</button><button type="button" class="sm" id="pIdeas">Proponer ideas con IA</button><button type="button" class="sm" id="pAdd">+ Pieza nueva</button><button type="button" class="sm" id="pProy">+ Proyecto nuevo</button><button type="button" class="sm" id="pGen">Rehacer ${esc(m[j].toLowerCase())} desde la estrategia</button><span class="hint">Rehacer conserva las piezas aprobadas, editadas o con idea, y repone el resto.</span></div></details>
${sinIdea?`<button type="button" class="sm vio" data-clk="pIdeas">Proponer ideas con IA para ${sinIdea}</button>`:""}${prop?`<button type="button" class="sm ${sinIdea?"":"pri"}" id="pAprMes">${isPM()?`Aprobar las ${prop} con idea`:`Pedir aprobación de ${prop}`}</button>`:""}</div>
<p class="hint" id="pSt"></p><div id="pBoard"></div>`}`};
const projKey=p=>p.origen==="Lanzamiento"||p.origen==="Serie"?p.proyecto:p.origen==="Fecha"?"Fechas y efemérides":p.origen==="Pauta"?"Solo pauta":(p.proyecto&&p.proyecto!==p.pilar?p.proyecto:"Siempre activo");
const P_PROY={desarrollo:"En desarrollo",terminado:"Terminado",archivado:"Archivado"};
const P_PROY_L={"En desarrollo":"desarrollo",Terminado:"terminado",Archivado:"archivado"};const projEst=k=>{const l=S.lanz.find(x=>x.nombre===k);return l?P_PROY_L[l.estado||"En desarrollo"]:((S.plan?.proy||{})[k]||"desarrollo")};
function setProjEst(k,v){const l=S.lanz.find(x=>x.nombre===k);if(l)l.estado=P_PROY[v];else{S.plan.proy=S.plan.proy||{};S.plan.proy[k]=v}dirty()}
function piecePass(p){return p.j===planMes&&(planV==="all"||(planV==="hist"?p.formato==="Historia":p.formato!=="Historia"))&&(!planF.estado||p.estado===planF.estado)&&(!planF.pilar||p.pilar===planF.pilar)&&(!planF.formato||p.formato===planF.formato)&&(!planF.prod||p.produccion===planF.prod)&&(!planF.red||(p.plataformas||[]).includes(planF.red))&&p.origen!=="Pauta"}
function renderPlan(){const box=$("#pBoard");if(!box)return;fixPieces();const P=(S.plan?.pieces||[]).filter(piecePass);
 const key=p=>planG==="proyecto"?projKey(p):planG==="pilar"?p.pilar:planG==="formato"?(p.formato==="Historia"?"Historias "+(p.htipo||"").toLowerCase()+"s":p.formato):p.produccion;
 const groups={};P.forEach(p=>{const k=key(p);if(planG==="proyecto"&&!planArch&&projEst(k)==="archivado")return;(groups[k]=groups[k]||[]).push(p)});
 const order=Object.keys(groups).sort((a,b)=>planG==="pilar"?(S.cont.pil.indexOf(a)+1||99)-(S.cont.pil.indexOf(b)+1||99):((a==="Siempre activo")-(b==="Siempre activo")||(a==="Solo pauta")-(b==="Solo pauta")));
 box.innerHTML=order.length?order.map(t=>{const ps=groups[t],pe=planG==="proyecto"?projEst(t):"";return `<div class="pgh"><h3>${esc(t)} <small>${ps.length}</small></h3>${pe&&!["Siempre activo","Solo pauta","Fechas y efemérides"].includes(t)?`<select class="pest" data-proyest="${esc(t)}" aria-label="Estado de ${esc(t)}">${Object.entries(P_PROY).map(([k,v])=>`<option value="${k}"${pe===k?" selected":""}>${v}</option>`).join("")}</select>`:""}</div><div class="pcards">${ps.sort((a,b)=>(a.fecha||"9").localeCompare(b.fecha||"9")).map(pcard).join("")}</div>`}).join(""):`<p class="hint">No hay piezas con estos filtros.</p>`}
function pcard(p){const oc=openCom(p.id),tc=comOf(p.id).length,pr=PRODS[p.produccion],fd=p.fecha?new Date(p.fecha+"T12:00:00").toLocaleDateString("es-AR",{day:"numeric",month:"short"}):"";
 const fmt=p.formato==="Historia"?"Historia "+(p.htipo||"").toLowerCase()+(p.placas>1?` · ${p.placas} placas`:""):p.formato;
 return `<article class="pk ${p.estado}${p.huerfana?" orph":""}" data-pid="${esc(p.id)}">
<button type="button" class="pkopen" data-popen="${esc(p.id)}" aria-label="Abrir ${esc(p.titulo)}"><span class="pkmeta">${esc(fmt)}${fd?" · "+esc(fd):""}${pr?` · <i style="background:${pr.c}"></i>${esc(p.produccion)}`:""}${p.pauta&&p.pauta.on?" · Pauta":""}</span>
<h4>${esc(p.titulo)}</h4>${(()=>{const sub=planG==="pilar"?(p.angulo&&!(p.titulo||"").includes(p.angulo)?p.angulo:""):[p.pilar,p.angulo&&!(p.titulo||"").includes(p.angulo)?p.angulo:""].filter(Boolean).join(" · ");return sub?`<span class="pa2">${esc(sub)}</span>`:""})()}
${p.idea?`<span class="cl">${esc(p.idea)}</span>`:`<span class="hint">Sin idea todavía</span>`}</button>
${p.huerfana?`<p class="warnf">Quedó fuera del volumen del mes: revisá si se mantiene.</p>`:""}
<div class="pft"><span class="tg e-${p.estado}">${P_EST[p.estado]}</span>${tc?`<span class="hint">${tc} comentario${tc>1?"s":""}${oc?` · ${oc} abierto${oc>1?"s":""}`:""}</span>`:""}${p.final&&(p.final.id||p.final.link)?`<span class="okc" title="Tiene la pieza final">✓ Final</span>`:""}<span style="flex:1"></span>${p.estado!=="aprobada"?`<button type="button" class="sm okb2" data-pst="${esc(p.id)}|aprobada">${isPM()?"Aprobar":"Pedir aprobación"}</button>`:""}</div></article>`}
const refsOf=p=>String(p.refs||"").split(/\s+/).filter(u=>/^https:\/\//i.test(u));
const blobUrl=im=>im&&im.id?"/_blob/"+im.id:(im&&/^https:\/\//i.test(im.url||"")?im.url:"");
const H_OBJ=["Interacción","Promoción","Conversión","Comunidad"];
function fixPieces(){(S.plan?.pieces||[]).forEach(p=>{if(!p.plataformas)p.plataformas=[...(S.cont.redes||[])];if(p.formato==="Historia"&&!p.hobj){const f=(S.cont.pilCfg?.[p.pilar]?.funnel||[])[0];p.hobj=f==="Conversión"?"Conversión":/producto|conversi|venta/i.test(p.pilar)?"Promoción":f==="Comunidad"?"Comunidad":"Interacción"}});if(S.plan&&!S.plan.proy)S.plan.proy={}}
function renderDrawer(){const d=$("#drawer");if(!d)return;const p=pieceById(drawerId);if(!p){d.classList.remove("on");$("#dscrim").classList.remove("on");return}
 const wasOn=d.classList.contains("on");d.classList.add("on");$("#dscrim").classList.add("on");if(!wasOn)setTimeout(()=>{const f=d.querySelector("button");if(f&&!d.contains(document.activeElement))f.focus()},30);const cs=comOf(p.id).filter(c=>!c.parent);
 const sel=(k,opts)=>`<select data-pp="${k}">${opts.map(o=>`<option${p[k]===o?" selected":""}>${esc(o)}</option>`).join("")}</select>`;
 const ap=p.aprob&&p.estado==="aprobada"?`<p class="hint okc" style="margin:0">Aprobada por <b data-uid="${esc(p.aprob.by||"")}">${esc(names[p.aprob.by]||"alguien del equipo")}</b> el ${esc(new Date(p.aprob.ts).toLocaleDateString("es-AR",{day:"numeric",month:"short"}))}.</p>`:"";
 d.innerHTML=`<div class="dhd"><div><p class="ov">${esc(p.origen)} · ${esc(projKey(p))}</p><h3>${esc(p.titulo)}</h3></div><button type="button" class="sm" id="dClose" aria-label="Cerrar">×</button></div>
<div class="dbd"><div class="dst"><span class="tg e-${p.estado}">${P_EST[p.estado]}</span><span style="flex:1"></span>${p.estado==="aprobada"?`<button type="button" class="sm" data-pst="${esc(p.id)}|propuesta">Reabrir</button>`:p.estado==="descartada"?`<button type="button" class="sm" data-pst="${esc(p.id)}|propuesta">Recuperar</button>`:`<button type="button" class="sm okb2" data-pst="${esc(p.id)}|aprobada">${isPM()?"Aprobar":"Pedir aprobación"}</button>${p.estado!=="cambios"?`<button type="button" class="sm" data-pst="${esc(p.id)}|cambios">Pedir cambios</button>`:""}<button type="button" class="sm" data-pst="${esc(p.id)}|descartada">Descartar</button>`}</div>${ap}

<label class="f"><span>Título</span><input data-pp="titulo" value="${esc(p.titulo)}"></label>
<label class="f"><span>${p.formato==="Historia"?"Guion (una línea por placa)":"Idea"}</span><textarea data-pp="idea" rows="${p.formato==="Historia"?4:3}" placeholder="${p.formato==="Historia"?"Placa 1: … / Placa 2: …":"Qué cuenta la pieza, con gancho, desarrollo y cierre"}">${esc(p.idea)}</textarea></label>
<label class="f"><span>Cómo se produce</span><textarea data-pp="como" rows="2">${esc(p.como)}</textarea></label>
<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="sm vio" id="cTono">Mejorar redacción con IA</button><span class="hint" style="align-self:center">Según el tono y la personalidad de la marca.</span></div>
<p class="dsub2">Formato y quién la hace</p><div class="g2"><label class="f"><span>Formato</span>${sel("formato",FMTS)}</label><label class="f"><span>Quién la hace</span>${sel("produccion",Object.keys(PRODS))}</label><label class="f"><span>Pilar</span>${sel("pilar",S.cont.pil)}</label><label class="f"><span>Ángulo</span>${sel("angulo",["",...angsOf(p.pilar)])}</label></div>
${p.formato==="Historia"?`<div class="g2"><label class="f"><span>Tipo de historia</span>${sel("htipo",H_TIPOS)}</label><label class="f"><span>Placas</span><input type="number" min="1" max="15" data-pp="placas" value="${esc(p.placas||1)}"></label><label class="f"><span>Objetivo de la historia</span>${sel("hobj",H_OBJ)}</label></div>`:""}
<details class="fino"><summary>Mes, día fijo, plataformas, campaña y destino</summary><div class="g2"><label class="f"><span>Mes</span><select data-pp="j">${meses().map((x,j)=>`<option value="${j}"${p.j===j?" selected":""}>${x}</option>`).join("")}</select></label><label class="f"><span>Día fijo (opcional)</span><input type="date" data-pp="fecha" value="${esc(p.fecha)}"></label><label class="f"><span>Campaña o serie</span><input data-pp="proyecto" value="${esc(p.proyecto&&p.proyecto!==p.pilar?p.proyecto:"")}" placeholder="Siempre activo"></label><label class="f"><span>Destino</span>${sel("destino",DESTS)}</label></div>
<p class="hint" style="margin:8px 0 4px">Plataformas</p><div class="chips" style="margin:0">${(S.cont.redes||[]).map(r=>`<button type="button" class="chip" data-pred="${esc(r)}" aria-pressed="${(p.plataformas||[]).includes(r)}">${esc(r)}</button>`).join("")}</div></details>
<h4 class="dsub">Referencias</h4>
<label class="f"><span>Links de referencia (uno por línea)</span><textarea data-pp="refs" rows="2" placeholder="https://www.instagram.com/p/…">${esc(p.refs||"")}</textarea></label>
<div class="reflinks">${refsOf(p).map((u,i)=>`<a href="${esc(u)}" target="_blank" rel="noopener">Referencia ${i+1} ↗</a>`).join("")}</div>
<div class="thumbs big">${(p.imgs||[]).map((im,i)=>`<figure><img src="${esc(blobUrl(im))}" alt="Imagen de referencia"><button type="button" class="sm" data-imgdel="${i}" aria-label="Quitar imagen">×</button></figure>`).join("")}</div>
${assets?`<label class="sm upl">Subir imágenes de referencia<input type="file" id="imgUp" accept="image/*" multiple hidden></label>`:`<p class="hint">Subir imágenes se activa en Claude o en Ops, para quien tiene permiso de edición.</p>`}
<h4 class="dsub">Pieza final</h4>
<label class="done"><input type="checkbox" data-ppc="desarrollada" ${p.desarrollada?"checked":""}>Desarrollada (la idea ya está producida)</label>
${p.final&&p.final.id?`<div class="thumbs big"><figure>${/video/.test(p.final.type||"")?`<video src="/_blob/${esc(p.final.id)}" controls muted></video>`:`<img src="/_blob/${esc(p.final.id)}" alt="Pieza final">`}<button type="button" class="sm" id="finDel" aria-label="Quitar pieza final">×</button></figure></div>`:""}
<div class="g2">${assets?`<label class="sm upl" style="align-self:end">Subir la pieza final<input type="file" id="finUp" accept="image/*,video/*,application/pdf" hidden></label>`:""}<label class="f"><span>O link de la pieza (Drive, Figma)</span><input data-ppf="link" value="${esc(p.final?.link||"")}" placeholder="https://…"></label></div>
${p.origen==="Manual"?`<button type="button" class="sm" data-pdel="${esc(p.id)}" style="color:var(--err)">Eliminar pieza</button>`:""}
<h4 class="dsub">Comentarios</h4><p class="hint" style="margin:0 0 8px">Los ve todo el equipo. Escribí @ y el nombre para avisarle a alguien.</p>
<div class="clist">${cs.length?cs.map(c=>cmHTML(c,{res:true})).join(""):`<p class="hint">Sin comentarios.</p>`}</div>
${db?`<textarea id="cTxt" rows="2" aria-label="Comentario" placeholder="Comentario o pedido de cambio. Escribí @ y el nombre para avisarle a alguien"></textarea><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="sm pri" id="cAdd">Comentar</button><button type="button" class="sm vio" id="cAI"${openCom(p.id)?"":" disabled"}>Aplicar comentarios abiertos con IA</button></div>`:`<p class="hint">Los comentarios se activan cuando la herramienta está conectada a la base compartida (en Claude o en Ops).</p>`}
<div id="cura"></div></div>`;
 resolveNames([...comOf(p.id).map(c=>c.autor),p.aprob?.by]);if(curaRes&&curaRes.id===p.id)renderCura()}
/* ---------- comentarios públicos, likes y respuestas ---------- */
let ALLC=[],ME="",comV="todo",comSort="recientes",replyTo="";
const ago=ts=>{const s=(Date.now()-ts)/1000;return s<60?"recién":s<3600?`hace ${Math.floor(s/60)} min`:s<86400?`hace ${Math.floor(s/3600)} h`:new Date(ts).toLocaleDateString("es-AR",{day:"numeric",month:"short"})};
const ini=id=>((names[id]||"?").trim()[0]||"?").toUpperCase();
const mention=t=>esc(t).replace(/(^|\s)@([A-Za-zÁÉÍÓÚÑáéíóúñ]+)/g,'$1<b class="men">@$2</b>');
function cmHTML(c,o={}){const lk=c.likes||[],me=ME&&lk.includes(ME),reps=ALLC.filter(x=>x.parent===c.id).sort((a,b)=>a.ts-b.ts);
 return `<div class="cm${c.resuelto?" res":""}"><div class="cmh"><span class="av" data-uidav="${esc(c.autor||"")}">${esc(ini(c.autor))}</span><b data-uid="${esc(c.autor||"")}">${esc(names[c.autor]||"Alguien del equipo")}</b><span>${esc(ago(c.ts))}</span></div>${o.ctx?o.ctx:""}<p>${mention(c.texto)}</p>
<div class="cma"><button type="button" class="lnk" data-reply="${esc(c.id)}">Responder${reps.length?` · ${reps.length}`:""}</button>${o.res&&c.pieza?`<button type="button" class="lnk" data-cres="${esc(c.id)}">${c.resuelto?"Reabrir":"Marcar resuelto"}</button>`:""}</div>
${reps.length?`<div class="reps">${reps.map(r=>`<div class="rep"><div class="cmh"><span class="av">${esc(ini(r.autor))}</span><b data-uid="${esc(r.autor||"")}">${esc(names[r.autor]||"Alguien del equipo")}</b><span>${esc(ago(r.ts))}</span></div><p>${mention(r.texto)}</p></div>`).join("")}</div>`:""}
${replyTo===c.id?`<div class="rbox"><textarea id="rTxt" rows="2" placeholder="Tu respuesta"></textarea><button type="button" class="sm pri" data-rsend="${esc(c.id)}">Responder</button></div>`:""}</div>`}
async function resolveNames(ids){if(!user||!user.profiles)return;ids=[...new Set(ids.filter(x=>x&&names[x]===undefined))];if(!ids.length)return;try{const ps=await user.profiles(ids);ids.forEach(i=>names[i]=(ps&&ps[i]&&ps[i].name)||"");document.querySelectorAll("[data-uid]").forEach(b=>{const v=names[b.dataset.uid];if(v)b.textContent=v});document.querySelectorAll("[data-uidav]").forEach(b=>{const v=names[b.dataset.uidav];if(v)b.textContent=v[0].toUpperCase()})}catch(e){}}
function subCom(){if(!db||comUnsub)return;try{comUnsub=db.collection("comentarios").onSnapshot(sn=>{ALLC=sn.docs.map(d=>({id:d.id,...d.data()}));COM=ALLC.filter(c=>c.est===docId());const nb=$("#comBadge");if(nb){const n7=ALLC.filter(c=>!c.parent&&Date.now()-c.ts<7*864e5).length;nb.textContent=n7||"";}
 if(cur==="plan")renderPlan();renderDrawer()},()=>{})}catch(e){}}
async function myId(){if(ME)return ME;try{ME=user?await user.id():"";if(ME&&user.profiles){const ps=await user.profiles([ME]);meName=(ps&&ps[ME]&&ps[ME].name)||"";names[ME]=meName}}catch(e){}return ME}
async function addCom(){const t=$("#cTxt").value.trim();if(!t||!drawerId)return;await myId();
 const p=pieceById(drawerId);if(p&&p.estado==="aprobada"){p.estado="cambios";dirty()}try{await db.collection("comentarios").add({tipo:"pieza",est:docId(),cliente:S.cliente,pieza:drawerId,piezaTitulo:p?.titulo||"",texto:t.slice(0,2000),autor:ME,ts:Date.now(),resuelto:false,likes:[]});$("#cTxt").value="";renderPlan()}catch(e){toast("No se pudo comentar: "+(e.message||e.code))}}
async function resCom(id){const c=ALLC.find(x=>x.id===id);if(!c)return;try{await db.doc("comentarios/"+id).update({resuelto:!c.resuelto})}catch(e){toast("No se pudo actualizar el comentario.")}}
async function likeCom(id){if(!db)return;await myId();if(!ME){toast("Para reaccionar tenés que estar dentro de Claude u Ops.");return}const c=ALLC.find(x=>x.id===id);if(!c)return;const lk=new Set(c.likes||[]);lk.has(ME)?lk.delete(ME):lk.add(ME);try{await db.doc("comentarios/"+id).update({likes:[...lk]})}catch(e){toast("No se pudo reaccionar.")}}
async function sendReply(id){const t=($("#rTxt")?.value||"").trim();if(!t)return;await myId();const c=ALLC.find(x=>x.id===id);try{await db.collection("comentarios").add({tipo:"respuesta",parent:id,est:c?.est||"",pieza:"",texto:t.slice(0,2000),autor:ME,ts:Date.now(),likes:[]});replyTo="";renderDrawer()}catch(e){toast("No se pudo responder.")}}
/* ---------- feedback de la herramienta ---------- */
function askFeedback(paso,force){if(!db){if(force)toast("El feedback se activa dentro de Claude u Ops.");return}const k=`fb-${docId()}-${paso}`;try{if(!force&&localStorage.getItem(k))return;localStorage.setItem(k,"1")}catch(e){}
 const fb=ALLC.filter(c=>c.tipo==="feedback").sort((a,b)=>b.ts-a.ts).slice(0,15);const m=$("#fbM");m.innerHTML=`<div class="modal wide"><h3>¿Qué mejorarías de la herramienta?</h3><p class="hint">${paso?"Estás en "+esc(paso)+". ":""}Lo lee el equipo que la mantiene.</p><textarea id="fbTxt" rows="4" aria-label="Feedback" placeholder="Qué mejorarías, qué te costó, qué falta"></textarea><div class="mbtn"><button type="button" class="pri" id="fbSend" data-paso="${esc(paso||"")}">Enviar</button><button type="button" id="fbNo">Cancelar</button></div>
${fb.length?`<details><summary class="hint" style="cursor:pointer">Feedback del equipo (${fb.length})</summary><ul class="mul" style="margin-top:8px">${fb.map(c=>`<li><b>${esc(c.paso||"General")}</b> · ${esc(ago(c.ts))}: ${esc(c.texto)}</li>`).join("")}</ul></details>`:""}</div>`;m.hidden=false}
async function sendFeedback(paso){const t=($("#fbTxt")?.value||"").trim();if(!t)return;await myId();try{await db.collection("comentarios").add({tipo:"feedback",paso,est:docId(),cliente:S.cliente,texto:t.slice(0,2000),autor:ME,ts:Date.now(),likes:[]});$("#fbM").hidden=true;toast("Gracias: el feedback quedó en Comunidad.")}catch(e){toast("No se pudo enviar.")}}
/* ---------- chequeos ---------- */
function showChecks(title,items){const m=$("#fbM");const by=k=>items.filter(i=>i[0]===k).length;m.innerHTML=`<div class="modal wide"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><h3>${esc(title)}</h3><button type="button" class="sm" id="fbNo" aria-label="Cerrar">×</button></div><div class="chips" style="margin:6px 0 10px"><span class="tg" style="background:#FDECEC;color:#C0272C">${by("err")} errores</span><span class="tg e-cambios">${by("warn")} advertencias</span><span class="tg e-propuesta">${by("sug")} sugerencias</span></div>${items.length?`<ul class="chkl">${items.map(([k,t])=>`<li class="${k}">${esc(t)}</li>`).join("")}</ul>`:`<p class="okc"><b>Todo en orden.</b></p>`}</div>`;m.hidden=false}
function textHits(t){const hits=[];const comp=S.research.competencia.map(c=>c.nombre).filter(x=>x&&!/^marca [a-z]$/i.test(x));(S.reglas.prohib||[]).forEach(k=>{const d=PROHIB.find(x=>x[0]===k);if(!d)return;let re=d[2];if(k==="comp"){if(!comp.length)return;re=new RegExp("\\b("+comp.map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\b","i")}if(re&&re.test(t))hits.push(d[1])});return hits}
function prevMesChk(j){const m=meses(),it=[];if(j===0){if(S.origen&&!S.prev.funciono)it.push(["warn",`Esta estrategia sale de ${S.origen.label}: revisá en Punto de partida qué dejó la anterior antes de armar ${m[0].toLowerCase()}.`]);return it}
 if(!armado(j-1))return it;const c=ciclo(j-1),pend=(S.plan?.pieces||[]).filter(p=>p.j===j-1&&p.origen!=="Pauta"&&["propuesta","pedida","cambios"].includes(p.estado));
 if(pend.length)it.push(["warn",`${m[j-1]} dejó ${pend.length} ${pend.length===1?"pieza":"piezas"} sin aprobar: pasalas a ${m[j].toLowerCase()} desde el cierre o descartalas.`]);
 return it}
function checkPlan(){const it=[],P=(S.plan?.pieces||[]).filter(p=>p.estado!=="descartada"),m=meses();
 [0,1,2].forEach(j=>{const al=S.cont.alloc[j]||{},PJ=P.filter(p=>p.j===j&&p.origen!=="Pauta");
  S.cont.pil.forEach(pl=>FMTS.forEach(f=>{const plan=n(al[pl]?.[f]),real=PJ.filter(p=>p.pilar===pl&&p.formato===f).length;if(plan!==real)it.push(["warn",`${m[j]} · ${pl} · ${f}: la estrategia pide ${plan} y el plan tiene ${real}.`])}));
  const mx={};let tot=0;PJ.filter(p=>p.formato!=="Historia").forEach(p=>{const fs=S.cont.pilCfg?.[p.pilar]?.funnel||["Atracción"];fs.forEach(f=>mx[f]=(mx[f]||0)+1/fs.length);tot++});FUN.forEach(f=>{const v=tot?Math.round((mx[f]||0)/tot*100):0,meta=n(S.cont.funMeta?.[f]);if(Math.abs(v-meta)>8)it.push(["warn",`${m[j]}: el funnel del plan da ${f} ${v}% y la meta es ${meta}%.`])});
  (S.cont.redes||[]).forEach(r=>{if(!PJ.some(p=>(p.plataformas||[]).includes(r)))it.push(["err",`${m[j]}: no hay ninguna pieza para ${r}, que es una plataforma contratada.`])});
  const sinIdea=PJ.filter(p=>!p.idea).length;if(sinIdea)it.push(["sug",`${m[j]}: ${sinIdea} piezas todavía no tienen idea.`]);
  const prop=PJ.filter(p=>p.estado!=="aprobada").length;if(prop)it.push(["sug",`${m[j]}: ${prop} piezas sin aprobar no van a bajar al calendario.`])});
 S.cont.pil.forEach(pl=>Object.keys(pilCfg(pl).ang).forEach(a=>{if(!P.some(p=>p.pilar===pl&&p.angulo===a))it.push(["sug",`El ángulo ${a} (${pl}) no tiene ninguna pieza en el trimestre.`])}));
 S.lanz.filter(l=>l.nombre).forEach(l=>{if(!P.some(p=>p.proyecto===l.nombre))it.push(["err",`El lanzamiento ${l.nombre} no tiene piezas en el plan.`])});
 P.forEach(p=>{const h=textHits(`${p.titulo} ${p.idea} ${p.como}`);if(h.length)it.push(["err",`“${p.titulo}”: rompe las reglas de la cuenta (${h.join(", ").toLowerCase()}).`]);if(p.huerfana)it.push(["warn",`“${p.titulo}” ya no está en la estrategia.`])});
 const sinObj=P.filter(p=>p.formato==="Historia"&&!p.hobj).length;if(sinObj)it.push(["sug",`${sinObj} historias sin objetivo.`]);
 return it.sort((a,b)=>"err warn sug".indexOf(a[0])-"err warn sug".indexOf(b[0]))}
function checkCal(){const it=[],m=meses(),cap=n(S.cont.capacidad);[calMes].forEach(j=>{const C=calGen(j),F=C.items.filter(i=>i.formato!=="Historia");
 if(C.pend)it.push(["warn",`${m[j]}: ${C.pend} piezas del plan no están aprobadas y faltan en el calendario.`]);
 const byD={};F.forEach(i=>byD[i.dia]=(byD[i.dia]||0)+1);Object.entries(byD).filter(([d,q])=>q>2).forEach(([d,q])=>it.push(["warn",`${m[j]} ${d}: ${q} publicaciones el mismo día.`]));
 if(cap){const wk={};F.forEach(i=>{const w=Math.floor((i.dia-1)/7);wk[w]=(wk[w]||0)+1});Object.entries(wk).filter(([w,q])=>q>cap).forEach(([w,q])=>it.push(["warn",`${m[j]}, semana ${+w+1}: ${q} piezas y el equipo puede producir ${cap}.`]))}
 S.eventos.filter(e=>e.fecha&&e.prio==="Alta"&&e.fecha.startsWith(`${C.y}-${String(C.m+1).padStart(2,"0")}`)).forEach(e=>{const d=+e.fecha.slice(8);if(!C.items.some(i=>Math.abs(i.dia-d)<=1)){const pend=(S.plan?.pieces||[]).find(p=>p.j===j&&p.estado!=="aprobada"&&p.estado!=="descartada"&&(p.titulo===e.nombre||p.fecha===e.fecha));it.push(["err",pend?`${e.nombre} (prioridad alta): la pieza existe (“${pend.titulo}”) pero falta aprobarla.`:`${e.nombre} (prioridad alta) no tiene ninguna pieza cerca de su fecha. Falta crearla.`])}});
 feriados(C.y).filter(([f])=>f.startsWith(`${C.y}-${String(C.m+1).padStart(2,"0")}`)).forEach(([f,nm])=>{if(F.some(i=>i.dia===+f.slice(8)))it.push(["sug",`${m[j]} ${+f.slice(8)} es feriado (${nm}): revisá si conviene publicar ese día.`])});
 (S.cont.redes||[]).forEach(r=>{if(F.length&&!F.some(i=>(i.plataformas||S.cont.redes).includes(r)))it.push(["warn",`${m[j]}: ${r} no tiene publicaciones en el calendario.`])});
 const Fs=[...F].sort((a,b)=>a.dia-b.dia);let rp=0,rv=0;for(let k=1;k<Fs.length;k++){if(Fs[k].pilar===Fs[k-1].pilar)rp++;if(isVenta(Fs[k])&&isVenta(Fs[k-1]))rv++}
 if(rp)it.push(["sug",`${m[j]}: ${rp} veces quedan dos piezas seguidas del mismo pilar.`]);if(rv)it.push(["warn",`${m[j]}: ${rv} veces quedan dos piezas de venta seguidas. La metodología pide algo de valor en el medio.`]);
 for(let k=1;k<Fs.length;k++){const g=Fs[k].dia-Fs[k-1].dia;if(g>4){it.push(["sug",`${m[j]}: ${g-1} días sin feed entre el ${Fs[k-1].dia} y el ${Fs[k].dia}.`]);break}}
 const semT=S.cont.semana||{},fuera=F.filter(i=>{const r=semT[new Date(C.y,C.m,i.dia).getDay()];return r&&!funOf(i).includes(r)}).length;if(F.length&&fuera/F.length>.5)it.push(["sug",`${m[j]}: ${fuera} de ${F.length} piezas no coinciden con el rol de su día en la semana tipo.`]);
 const sinFinal=C.items.filter(i=>i.id&&!(i.final&&(i.final.id||i.final.link))).length;if(sinFinal&&S.plan?.pieces?.length)it.push(["sug",`${m[j]}: ${sinFinal} piezas todavía no tienen la pieza final cargada.`])});
 return it.sort((a,b)=>"err warn sug".indexOf(a[0])-"err warn sug".indexOf(b[0]))}
async function curaIA(mode){const p=pieceById(drawerId);if(!p)return;if(!sample){toast("La IA no está disponible en esta vista.");return}const tono=mode==="tono";const abiertos=tono?[]:comOf(p.id).filter(c=>!c.resuelto&&!c.parent);const b=$(tono?"#cTono":"#cAI");const lb=b.textContent;b.disabled=true;b.textContent="Reformulando…";
 const ctx={cliente:S.cliente,tipo:TIPOS[S.tipo].l,reglas:S.reglas,tono:S.research.tono,personalidad:S.research.personalidad,nodecir:S.research.nodecir,publico:S.research.publico,pilar:{nombre:p.pilar,...pilCfg(p.pilar)},angulosDelPilar:angsOf(p.pilar),formatos:FMTS,producciones:Object.keys(PRODS)};
 const prompt=`Sos estratega de contenido de Emisarios, agencia argentina. ${tono?"Mejorá la redacción del título, la idea y el cómo se produce de una pieza del plan para que suenen a la marca: respetá su personalidad y su tono de voz, con gancho, desarrollo y cierre claros. No cambies formato, ángulo, producción ni destino.":"Reformulá una pieza del plan de contenido aplicando los comentarios del equipo. Cambiá solo lo que los comentarios piden; lo demás queda igual."} Español rioplatense con voseo, concreto, sin superlativos ni emojis. Respetá las reglas de la cuenta. No inventes datos.
Contexto: ${JSON.stringify(ctx)}
Pieza actual: ${JSON.stringify({titulo:p.titulo,idea:p.idea,como:p.como,formato:p.formato,angulo:p.angulo,produccion:p.produccion,destino:p.destino})}
${tono?"":"Comentarios a aplicar: "+JSON.stringify(abiertos.map(c=>c.texto))}
Devolvé SOLO un JSON: {"titulo":"","idea":"","como":"","formato":"","angulo":"","produccion":"","destino":"","notas":["qué cambiaste, máximo 3"]}. "formato" de ${JSON.stringify(FMTS)}, "angulo" de ${JSON.stringify(angsOf(p.pilar))}, "produccion" de ${JSON.stringify(Object.keys(PRODS))}, "destino" de ${JSON.stringify(DESTS)}.`;
 try{const r=await sample.json(prompt,{modelTier:"default",cache:false});curaRes={id:p.id,r,coms:abiertos.map(c=>c.id)};renderCura()}catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar la IA.":"No se pudo reformular: "+(e.message||e.code))}finally{b.disabled=false;b.textContent=lb}}
const CURA_F={titulo:"Título",idea:"Idea",como:"Cómo se produce",formato:"Formato",angulo:"Ángulo",produccion:"Quién la hace",destino:"Destino"};
function renderCura(){const box=$("#cura"),p=pieceById(curaRes?.id);if(!box||!p)return;const r=curaRes.r||{};const ks=Object.keys(CURA_F).filter(k=>r[k]!=null&&String(r[k]).trim()&&String(r[k]).trim()!==String(p[k]||"").trim());
 box.innerHTML=`<div class="cura"><div class="cura-h"><b>${ks.length?`La IA propone cambios en ${ks.length} campo${ks.length>1?"s":""}`:"La IA no encontró nada para cambiar"}</b>${ks.length?`<button type="button" class="sm pri" id="curaAll">Usar todo</button>`:""}<button type="button" class="sm" id="curaX">Cerrar</button></div>${(r.notas||[]).length?`<ul class="cura-n">${r.notas.slice(0,3).map(()=>"<li></li>").join("")}</ul>`:""}${ks.map(k=>`<div class="cura-f"><span class="cura-l">${CURA_F[k]}</span><p class="cura-a"></p><p class="cura-b"></p><button type="button" class="sm" data-cura="${k}">Usar este cambio</button></div>`).join("")}</div>`;
 box.querySelectorAll(".cura-n li").forEach((li,i)=>li.textContent=String(r.notas[i]));box.querySelectorAll(".cura-f").forEach((f,i)=>{f.querySelector(".cura-a").textContent=String(p[ks[i]]||"—");f.querySelector(".cura-b").textContent=String(r[ks[i]])})}
async function applyCura(keys){const p=pieceById(curaRes.id);if(!p)return;keys.forEach(k=>{if(CURA_F[k])p[k]=String(curaRes.r[k])});p.ed=true;if(p.estado==="aprobada")p.estado="cambios";const all=!$("#cura [data-cura]")||keys.length>1;dirty();
 if(all&&db){for(const id of curaRes.coms){try{await db.doc("comentarios/"+id).update({resuelto:true})}catch(e){}}}if(all)curaRes=null;renderPlan();renderDrawer();toast(all?"Cambios aplicados y comentarios resueltos.":"Cambio aplicado.")}
async function ideasIA(){if(!sample){toast("La IA no está disponible en esta vista.");return}const all=(S.plan?.pieces||[]).filter(p=>p.j===planMes&&!p.idea&&p.estado!=="descartada").slice(0,75);if(!all.length){toast("Todas las piezas del mes ya tienen idea.");return}let tot=0;for(let ofs=0;ofs<all.length;ofs+=25){const ps=all.slice(ofs,ofs+25);
 const st=$("#pSt"),b=$("#pIdeas");b.disabled=true;st.textContent=`La IA está proponiendo ideas: ${ofs+ps.length} de ${all.length} piezas…`;
 const ctx={cliente:S.cliente,tipo:TIPOS[S.tipo].l,mes:meses()[planMes],foco:S.obj.meses[planMes],producto:S.research.producto,publico:S.research.publico,personas:S.research.personas,tono:S.research.tono,reglas:S.reglas,productos:S.productos.filter(p=>p.nombre),lanzamientos:S.lanz,creadores:S.crea.creadores.filter(c=>c.nombre),loQueAprendimos:cierreCtx(planMes),pilares:S.cont.pil.map(p=>({nombre:p,...pilCfg(p),queCuenta:S.cont.pilDesc[p]||""})),notas:S.notas};
 const prompt=`Sos estratega de contenido de Emisarios, agencia argentina. Para cada pieza del plan, proponé una idea concreta y específica para este cliente: título corto, la idea (gancho, desarrollo y cierre en 2 o 3 oraciones) y cómo se produce (una oración, coherente con la producción asignada). En las historias, "idea" es el guion: una línea por placa con el formato "Placa 1: …" (una sola placa si es convencional, la cantidad indicada si es ráfaga; usá stickers como encuesta, pregunta o link cuando sumen). Respetá pilar, ángulo y formato de cada pieza y las reglas de la cuenta. Si el formato es "IA generativa", proponé una imagen o video hecho con IA a partir de fotos reales del producto o de la marca (escenarios, conceptos, composiciones imposibles de producir), nunca el producto en uso ni datos técnicos, y decí con qué herramienta y qué referencias necesita Diseño. Si el contexto trae "loQueAprendimos", usalo: repetí lo que funcionó (temas, ganchos, formatos), evitá lo que no y tené en cuenta las novedades y el feedback del cliente. Español rioplatense con voseo, sin superlativos ni emojis. No repitas ideas entre piezas. No inventes datos técnicos ni precios.
Contexto: ${JSON.stringify(ctx)}
Piezas: ${JSON.stringify(ps.map(p=>({id:p.id,formato:p.formato,historia:p.formato==="Historia"?{tipo:p.htipo,placas:p.placas}:undefined,pilar:p.pilar,angulo:p.angulo,produccion:p.produccion,destino:p.destino,origen:p.origen,referencia:p.origen!=="Plan"?p.titulo:""})))}
Devolvé SOLO un JSON: {"piezas":[{"id":"","titulo":"","idea":"","como":""}]}`;
 try{const r=await sample.json(prompt,{modelTier:"default",cache:false});let k=0;(r.piezas||[]).forEach(x=>{const p=pieceById(x.id);if(p&&!p.idea){if(x.titulo&&p.origen==="Plan")p.titulo=String(x.titulo);p.idea=String(x.idea||"");p.como=String(x.como||"");p.ideaIA=true;k++}});tot+=k;dirty();renderPlan()}
 catch(e){st.textContent=e.code==="not_granted"?"No se dio permiso para usar la IA.":"No se pudieron proponer ideas: "+(e.message||e.code);b.disabled=false;return}}
 st.textContent=`Listo: ${tot} ideas propuestas. Revisalas, comentalas y aprobalas.`;b.disabled=false}
function planClick(b){const d=b.dataset;
 if(d.planv){planV=d.planv;renderSec("plan");return true}
 if(b.id==="pChk"||b.id==="cChk"){fixPieces();showChecks(`Chequeo de ${meses()[planMes].toLowerCase()}: piezas y calendario`,[...prevMesChk(planMes),...checkPlan().filter(x=>!/^(Enero|Febrero|Marzo|Abril|Mayo|Junio|Julio|Agosto|Septiembre|Octubre|Noviembre|Diciembre)/.test(x[1])||x[1].startsWith(meses()[planMes])),...checkCal()]);return true}
 if(b.id==="calIcs"){calIcs();return true}
 if(d.calv){calV=d.calv;renderSec("cal");return true}
 if(d.pred){const p=pieceById(drawerId);if(p){p.plataformas=p.plataformas||[];const k=p.plataformas.indexOf(d.pred);k<0?p.plataformas.push(d.pred):p.plataformas.splice(k,1);p.ed=true;dirty();renderDrawer();renderPlan()}return true}
 if(d.imgdel!=null){const p=pieceById(drawerId);if(p){p.imgs.splice(+d.imgdel,1);dirty();renderDrawer();renderPlan()}return true}
 if(b.id==="finDel"){const p=pieceById(drawerId);if(p){p.final={link:p.final?.link||""};dirty();renderDrawer()}return true}
 if(b.id==="cTono"){curaIA("tono");return true}
 if(d.like){likeCom(d.like);return true}
 if(d.reply){replyTo=replyTo===d.reply?"":d.reply;renderDrawer();setTimeout(()=>$("#rTxt")?.focus(),0);return true}
 if(d.rsend){sendReply(d.rsend);return true}
 if(d.gopiece){go("plan");const p=pieceById(d.gopiece);if(p){planMes=p.j;renderSec("plan")}drawerId=d.gopiece;renderDrawer();return true}
 if(b.id==="fbSi"){$("#fbStep1").hidden=true;$("#fbStep2").hidden=false;$("#fbTxt").focus();return true}
 if(b.id==="fbNo"){$("#fbM").hidden=true;return true}
 if(b.id==="fbSend"){sendFeedback(d.paso);return true}
 if(b.id==="bFb"){askFeedback(MODS.includes(cur)?({plan:"Contenido · piezas",cal:"Contenido · calendario",prodq:"Contenido · producción",ads:"Pauta",mes:"Resultados"})[cur]:STEPS.find(x=>x[0]===cur)?.[1]||"",true);return true}
 if(b.id==="pGen"){genPlan();return true}
 if(b.id==="pIdeas"){ideasIA();return true}
 if(b.id==="pAprMes"){if(!isPM()){let k=0;(S.plan?.pieces||[]).forEach(p=>{if(p.j===planMes&&p.estado==="propuesta"&&p.origen!=="Pauta"&&conIdea(p)){p.estado="pedida";k++}});dirty();renderSec("plan");toast(`Le pediste a ${S.equipo.pm} que apruebe ${k} piezas. Le aparecen en Para revisar.`);return true}let k=0;const ts=Date.now();(S.plan?.pieces||[]).forEach(p=>{if(p.j===planMes&&(p.estado==="propuesta"||p.estado==="pedida")&&p.origen!=="Pauta"&&conIdea(p)){p.estado="aprobada";p.aprob={by:ME,ts};k++}});const si=(S.plan?.pieces||[]).filter(p=>p.j===planMes&&p.estado!=="aprobada"&&p.estado!=="descartada"&&!conIdea(p)).length;dirty();renderSec("plan");renderSide();toast(`${k} piezas de ${meses()[planMes].toLowerCase()} aprobadas.${si?` ${si} siguen sin idea: no se aprueban vacías.`:""}`);return true}
 if(b.id==="pAdd"){const p={id:"M-"+Date.now().toString(36),j:planMes,formato:"Reel",pilar:S.cont.pil[0]||"",angulo:"",produccion:"Formato corto",destino:"Orgánico",titulo:"Pieza nueva",idea:"",como:"",origen:"Manual",proyecto:"",etapa:"",fecha:"",estado:"propuesta",ed:true};S.plan.pieces.push(p);dirty();renderPlan();drawerId=p.id;renderDrawer();return true}
 if(d.planmes){setMes(+d.planmes);renderSec("plan");return true}
 if(d.popen){drawerId=d.popen;curaRes=null;renderDrawer();return true}
 if(d.pst){let [id,st]=d.pst.split("|");const p=pieceById(id);if(p&&(st==="aprobada"||st==="pedida")&&!conIdea(p)){toast("Escribí la idea antes de aprobarla: no se aprueban piezas vacías.");return true}if(p){if(st==="aprobada"&&!isPM()){st="pedida";toast(`Solo ${S.equipo.pm} aprueba: le pediste la aprobación.`)}p.estado=st;if(st==="aprobada"){myId().then(()=>{p.aprob={by:ME,ts:Date.now()};dirty();renderDrawer()})}dirty();renderSec("plan");renderDrawer()}return true}
 if(d.pdel){S.plan.pieces=S.plan.pieces.filter(p=>p.id!==d.pdel);drawerId=null;dirty();renderSec("plan");renderDrawer();return true}
 if(b.id==="dClose"){drawerId=null;curaRes=null;renderDrawer();return true}
 if(b.id==="cAdd"){addCom();return true}
 if(d.cres){resCom(d.cres);return true}
 if(b.id==="cAI"){curaIA();return true}
 if(b.id==="curaAll"){const r=curaRes.r;applyCura(Object.keys(CURA_F).filter(k=>r[k]!=null&&String(r[k]).trim()));return true}
 if(d.cura){applyCura([d.cura]);return true}
 if(b.id==="curaX"){curaRes=null;$("#cura").innerHTML="";return true}
 return false}
document.addEventListener("input",e=>{const el=e.target;if(el.dataset.pp==null)return;const p=pieceById(drawerId);if(!p)return;const k=el.dataset.pp;p[k]=k==="j"||k==="placas"?+el.value:el.value;if(k==="htipo"&&p.htipo==="Ráfaga"&&(p.placas||1)<3)p.placas=4;if(k==="formato"||k==="htipo"){renderDrawer()}p.ed=true;if(k==="pilar"){p.angulo="";renderDrawer()}if(k==="j"&&p.fecha&&!p.fecha.startsWith(`${qMonths()[p.j].y}-${String(qMonths()[p.j].m+1).padStart(2,"0")}`))p.fecha="";dirty();clearTimeout(window._rp);window._rp=setTimeout(renderPlan,350)});
document.addEventListener("change",async e=>{const t=e.target;
 if(t.id==="pfG"){planG=t.value;renderPlan()}if(t.id==="pfPr"){planF.prod=t.value;renderPlan()}if(t.id==="pfR"){planF.red=t.value;renderPlan()}if(t.id==="pfA"){planArch=t.checked;renderPlan()}
 if(t.id==="calR"){calR=t.value;renderCal()}
 if(t.dataset.proy){S.plan.proy=S.plan.proy||{};S.plan.proy[t.dataset.proy]=t.value;dirty();renderPlan()}
 if(t.dataset.ppc){const p=pieceById(drawerId);if(p){p[t.dataset.ppc]=t.checked;dirty();renderPlan()}}
 if((t.id==="imgUp"||t.id==="finUp")&&t.files.length&&assets){const p=pieceById(drawerId);if(!p)return;toast("Subiendo…");try{for(const f of [...t.files]){const r=await assets.upload(f);if(t.id==="imgUp"){p.imgs=p.imgs||[];p.imgs.push({id:r.id})}else{p.final={...(p.final||{}),id:r.id,type:r.contentType||f.type};p.desarrollada=true}}dirty();renderDrawer();renderPlan();toast("Listo.")}catch(er){toast(er.message||"No se pudo subir el archivo.")}}
});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.ppf){const p=pieceById(drawerId);if(p){p.final={...(p.final||{}),[t.dataset.ppf]:t.value};dirty()}}});
document.addEventListener("change",e=>{if(e.target.id==="pfF"){planF.formato=e.target.value;renderPlan()}if(e.target.id==="adsF"){adsF=e.target.value;renderAds()}if(e.target.id==="pfE"){planF.estado=e.target.value;renderPlan()}if(e.target.id==="pfP"){planF.pilar=e.target.value;renderPlan()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&drawerId){drawerId=null;renderDrawer()}});

/* calendario desde el plan aprobado */
let pbNivel="",pbAsk=false;
function pbHTML(){const P=PLANES[S.tipo],T=TIPOS[S.tipo],pb=S.cont.planBase,nv=pbNivel||(pb&&pb.tipo===S.tipo?pb.nivel:"estandar"),vol=volPM(nv),feed=FEED.concat("Coautoría").reduce((a,f)=>a+vol[f],0);
 const curFeed=FEED.concat("Coautoría").reduce((a,f)=>a+n((S.cont.tot[f]||[])[0]),0),aplicado=pb&&pb.tipo===S.tipo;
 return `<div class="pbase"><div class="pbh"><div><p class="ov" style="margin:0">Plan base Emisarios</p><h3 style="margin:2px 0 4px">${esc(T.l)}.</h3></div>${aplicado?`<span class="tg e-aprobada">Aplicado · ${NIVELES[pb.nivel].l}</span>`:`<span class="tg e-propuesta">Sin aplicar</span>`}</div>
<p style="margin:0 0 10px;color:var(--ink2)">${esc(P.foco)}</p>
<div class="chips" style="margin-bottom:10px">${Object.entries(NIVELES).map(([k,v])=>`<button type="button" class="chip" data-pnivel="${k}" aria-pressed="${k===nv}"><b>${v.l}</b>&nbsp;· ${v.d}</button>`).join("")}</div>
<div class="pbg"><div><span class="hint">Feed por mes${isPM()?" · lo define la PM":""}</span>${isPM()?`<input type="number" min="1" class="pbfeed" id="pbFeed" value="${feed}" aria-label="Piezas de feed por mes">`:`<b>${feed}</b>`}<small>${FEED.concat("Coautoría").filter(f=>vol[f]).map(f=>`${vol[f]} ${f.toLowerCase()}`).join(" · ")}</small></div><div><span class="hint">Historias por mes</span><b>${vol.Historia}</b><small>${Math.round(P.raf*NIVELES[nv].x)} ráfagas</small></div><div><span class="hint">Publica</span><b>${P.dias.length} días</b><small>${[1,2,3,4,5,6,0].filter(d=>P.dias.includes(d)).map(d=>DIAS_L[d].slice(0,2)).join(" ")}</small></div><div><span class="hint">Hoy cargado</span><b>${curFeed}</b><small>piezas de feed en ${meses()[0]}</small></div></div>
<p class="f" style="margin:14px 0 6px;font-size:13px;color:var(--ink2);font-weight:500">Pilares: vienen sugeridos por el tipo de marca. Tocá para sacar o sumar.</p><div class="chips">${[...new Set([...Object.keys(P.pil),...PILARES,...S.cont.pil])].map(p=>`<button type="button" class="chip" data-pil="${esc(p)}" aria-pressed="${S.cont.pil.includes(p)}">${esc(p)}${P.pil[p]?` <small>${P.pil[p]}%</small>`:""}</button>`).join("")}</div><p class="hint" style="margin:6px 0 0">Al aplicar el plan base se reparte el volumen entre los pilares elegidos.${pb&&pb.tipo===S.tipo?" Volver a aplicar conserva tu elección.":""}</p>
<details style="margin-top:10px"><summary class="hint" style="cursor:pointer">Reglas del calendario para ${esc(T.l.toLowerCase())}</summary>
<ul style="margin:8px 0 0;padding-left:18px;font-size:13.5px;color:var(--ink2)">${P.reglas.map(r=>`<li>${esc(r)}</li>`).join("")}</ul><p class="hint" style="margin-top:8px">Horario sugerido: ${esc(P.horario)}.</p></details>
<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:12px">${pbAsk?`<span class="hint" style="color:var(--err,#C0272C)">Reemplaza cantidades, pilares, reparto, días y semana tipo. Las piezas del plan que ya trabajaste se conservan.</span><button type="button" class="sm vio" id="pbOk">Sí, aplicar</button><button type="button" class="sm" id="pbNo">Cancelar</button>`:`<button type="button" class="sm vio" id="pbApply">${aplicado?"Volver a aplicar":"Aplicar plan base"} ${NIVELES[nv].l.toLowerCase()}</button><span class="hint">Después se ajusta todo a mano: es un punto de partida.</span>`}</div></div>`}
function semHTML(){const sem=S.cont.semana||{},pub=S.cont.dias||[];return `<p class="f" style="margin:10px 0 6px;font-size:13px;color:var(--ink2);font-weight:500">Semana tipo: el rol de cada día</p><p class="hint" style="margin:0 0 6px">El calendario ubica cada pieza en el día cuyo rol coincide con la etapa de su pilar. Solo cuentan los días en que se publica.</p>
<div class="semt ed">${[1,2,3,4,5,6,0].map(d=>`<label class="${pub.includes(d)?"":"off"}"><span>${DIAS_L[d].slice(0,3)}</span><select data-k="cont.semana.${d}">${FUN.map(f=>`<option${sem[d]===f?" selected":""}>${f}</option>`).join("")}</select></label>`).join("")}</div>`}
const isVenta=p=>funOf(p)[0]==="Conversión";
function funOf(p){const c=S.cont.pilCfg?.[p.pilar];return (c&&c.funnel.length)?c.funnel:(PIL_LIB[p.pilar]?.funnel||["Atracción"])}
function calFromPlan(j){const {y,m}=qMonths()[j],days=new Date(y,m+1,0).getDate(),pref=`${y}-${String(m+1).padStart(2,"0")}`;
 const ferD=new Set(feriados(y).filter(f=>f[0].startsWith(pref)).map(f=>+f[0].slice(8)));
 const ps=S.plan.pieces.filter(p=>p.j===j&&p.estado==="aprobada"&&p.destino!=="Solo pauta");const items=[];
 const why0=p=>p.movida?"Movida a mano":p.origen==="Lanzamiento"?"Fecha del lanzamiento":p.origen==="Fecha"?"Fecha comercial":p.origen==="Serie"?"Serie fija":"Día fijo";
 ps.filter(p=>p.fecha&&p.fecha.startsWith(pref)).forEach(p=>items.push({...p,dia:+p.fecha.slice(8),motivo:why0(p)}));
 const rest=ps.filter(p=>!(p.fecha&&p.fecha.startsWith(pref)));
 const P=PLANES[S.tipo]||PLANES.ecommerce,sem=S.cont.semana||P.semana;
 const dias=(S.cont.dias&&S.cont.dias.length)?S.cont.dias:[1,2,3,4,5];let cand=[];for(let d=1;d<=days;d++)if(dias.includes(new Date(y,m,d).getDay()))cand.push(d);if(!cand.length)for(let d=1;d<=days;d++)cand.push(d);
 const order=[];const byP={};rest.filter(p=>p.formato!=="Historia").forEach(p=>(byP[p.pilar]=byP[p.pilar]||[]).push(p));let any=true;while(any){any=false;Object.values(byP).forEach(a=>{if(a.length){order.push(a.shift());any=true}})}
 const off=(new Date(y,m,1).getDay()+6)%7,wk=d=>Math.floor((d-1+off)/7);
 const placed=items.filter(i=>i.formato!=="Historia"),total=placed.length+order.length,cap=Math.max(1,Math.ceil(total/cand.length));
 const load={},wl={},wc={};placed.forEach(i=>{load[i.dia]=(load[i.dia]||0)+1;wl[wk(i.dia)]=(wl[wk(i.dia)]||0)+1});cand.forEach(d=>wc[wk(d)]=(wc[wk(d)]||0)+1);
 order.forEach((p,k)=>{const fun=funOf(p),ideal=cand[Math.min(cand.length-1,Math.floor((k+.5)*cand.length/order.length))];let best=null,bs=-1e9,bw=[];
  [cand.filter(d=>(load[d]||0)<cap),cand].find(L=>L.length).forEach(d=>{const dow=new Date(y,m,d).getDay(),role=sem[dow],w=wk(d),why=[];let s=-(load[d]||0)*3;if(ferD.has(d))s-=8;
   if(role&&fun.includes(role)){s+=4;why.push(`${DIAS_L[dow]}: día de ${role.toLowerCase()} en la semana tipo`)}
   if(P.cobro&&isVenta(p)){if(d<=10){s+=2;why.push("semana de cobro")}else s-=.5}
   placed.forEach(q=>{const g=Math.abs(q.dia-d);if(g>2)return;const f=g===0?1.5:g===1?1:.5;if(q.pilar===p.pilar)s-=4*f;if(q.formato===p.formato)s-=1.5*f;if(isVenta(p)&&isVenta(q))s-=4*f});
   s-=Math.max(0,(wl[w]||0)+1-total*(wc[w]||0)/cand.length)*3;s-=Math.abs(d-ideal)*.15;
   if(s>bs){bs=s;best=d;bw=why}});
  const it={...p,dia:best,motivo:bw.length?bw.join(" · "):"Reparto parejo en los días de publicación"};items.push(it);placed.push(it);load[best]=(load[best]||0)+1;wl[wk(best)]=(wl[wk(best)]||0)+1});
 const restH=rest.filter(p=>p.formato==="Historia"),raf=restH.filter(p=>p.htipo==="Ráfaga"),conv=restH.filter(p=>p.htipo!=="Ráfaga");
 const hot=[...new Set(placed.filter(i=>isVenta(i)||i.origen==="Lanzamiento"||i.origen==="Fecha").map(i=>i.dia))].sort((a,b)=>a-b);
 raf.forEach((p,k)=>{const d=hot.length?hot[Math.floor((k+.5)*hot.length/raf.length)]:Math.min(days,1+Math.floor((k+.5)*days/raf.length));items.push({...p,dia:d,motivo:hot.length?"Ráfaga junto a una pieza de venta o lanzamiento":"Ráfaga repartida en el mes"})});
 conv.forEach((p,k)=>items.push({...p,dia:Math.min(days,1+Math.floor((k+.5)*days/conv.length)),motivo:"Historias repartidas en todo el mes"}));
 const efem=S.eventos.filter(e=>e.fecha&&e.fecha.startsWith(pref)&&e.nombre).map(e=>({dia:+e.fecha.slice(8),nombre:e.nombre,prio:e.prio}));
 items.forEach(it=>{const c=S.cont.pilCfg?.[it.pilar];it.funnel=(c&&c.funnel[0])||"";it.fecha=`${pref}-${String(it.dia).padStart(2,"0")}`});
 items.sort((a,b)=>a.dia-b.dia||(a.formato==="Historia")-(b.formato==="Historia"));return {y,m,days,items,efem,pend:S.plan.pieces.filter(p=>p.j===j&&p.estado!=="aprobada"&&p.estado!=="descartada").length}}

/* ---------- pauta ---------- */
const CRE_EST=["Pedido","En producción","Listo","En pauta","Pausado"];
const slug3=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9]+/g,"").toUpperCase();
const FMT_COD={Reel:"VID","Carrusel":"CAR","Carrusel dinámico":"CAT","Estático":"IMG","IA generativa":"GEN","Coautoría":"COA",Historia:"STO"};
const creMes=j=>(S.creativos||[]).filter(c=>c.j===j);
function adsPieces(){const P=(S.plan?.pieces||[]).filter(p=>p.j===adsMes&&p.estado==="aprobada"&&p.origen!=="Pauta");return P.filter(p=>(adsSrc==="hist"||p.formato!=="Historia")&&(adsSrc!=="on"||(p.pauta&&p.pauta.on))&&(!adsF||p.formato===adsF))}
function cpFmt(r){return /Video|Reel|founder|testimonio|voz/i.test(r.tipo)?"Reel":/Carrusel/i.test(r.tipo)?"Carrusel":/Story/i.test(r.tipo)?"Historia":"Estático"}
function cpUbic(f){return f==="9:16"?"Historias y reels 9:16":f==="1:1"?"Cuadrado 1:1":f==="16:9"?"Horizontal 16:9":"Feed 4:5"}
function addCP(){S.creativos=S.creativos||[];let k=0;(S.cpauta.rows||[]).forEach((r,ri)=>{if(r.origen==="Reutiliza orgánico")return;for(let x=0;x<n(r.cant);x++){const id=`A-${adsMes}-${ri}-${x}`;if(S.creativos.some(c=>c.id===id))continue;const f=cpFmt(r);
 S.creativos.push({id,j:adsMes,formato:f,titulo:`${r.tipo}${r.angulo?" · "+r.angulo:""} #${x+1}`,nota:r.nota||"",origen:r.origen,estado:"Pedido",pauta:{on:true,campana:"TST · Testing",ubic:cpUbic(r.formato),narrativa:r.angulo||"",cta:"",nota:""}});k++}});
 dirty();renderSec("ads");toast(k?`${k} creativos sumados a la pauta de ${meses()[adsMes].toLowerCase()}.`:"Ya están todos los creativos pedidos para este mes.")}
function adsRows(){const on=(S.plan?.pieces||[]).filter(p=>p.j===adsMes&&p.pauta&&p.pauta.on&&p.estado!=="descartada"&&p.origen!=="Pauta").map(p=>({k:"p",x:p})),cr=creMes(adsMes).filter(c=>c.pauta&&c.pauta.on&&c.estado!=="Pausado").map(c=>({k:"c",x:c}));return [...on,...cr]}
function adName(r,i){const {y,m}=qMonths()[adsMes],a=r.x.pauta||{};return [slug3(S.cliente).slice(0,6)||"CLI",(a.campana||"TST").slice(0,3),`${y}${String(m+1).padStart(2,"0")}`,FMT_COD[r.x.formato]||"IMG",slug3(a.narrativa||r.x.angulo||r.x.pilar).slice(0,14)||"GEN",String(i+1).padStart(2,"0")].join("_")}
function presup(){const inv=n(S.pauta.inv[adsMes]),sp={"TST · Testing":n(S.pauta.split.tst),"ESC · Escalado":n(S.pauta.split.esc),"PRM · Promo":n(S.pauta.split.prm)},rows=adsRows(),out={};CAMP.forEach(c=>{const k=rows.filter(r=>(r.x.pauta.campana||"")===c).length;out[c]={pct:sp[c],monto:inv*sp[c]/100,n:k,por:k?inv*sp[c]/100/k:0}});return out}
function renderAds(){const L=$("#adsList");if(!L)return;const P=adsPieces(),rows=adsRows(),pr=presup(),cur$=S.moneda,M=meses()[adsMes].toLowerCase();
 $("#adsSum").innerHTML=`<div class="kpis"><div class="kpi"><small>Inversión de ${esc(M)}</small><b>${n(S.pauta.inv[adsMes])?cur$+" "+nfm(S.pauta.inv[adsMes]):"–"}</b></div><div class="kpi"><small>Anuncios del orgánico</small><b>${rows.filter(r=>r.k==="p").length}</b></div><div class="kpi"><small>Creativos exclusivos</small><b>${rows.filter(r=>r.k==="c").length}</b></div><div class="kpi"><small>Creativos listos</small><b>${creMes(adsMes).filter(c=>c.estado==="Listo"||c.estado==="En pauta").length} de ${creMes(adsMes).length}</b></div></div>
 <div class="scroll"><table class="mtab"><thead><tr><th>Campaña</th><th class="r">% de la inversión</th><th class="r">Presupuesto del mes</th><th class="r">Anuncios</th><th class="r">Por anuncio</th></tr></thead><tbody>${CAMP.map(c=>`<tr><td>${c}</td><td class="r">${pr[c].pct}%</td><td class="r">${pr[c].monto?cur$+" "+nfm(Math.round(pr[c].monto)):"–"}</td><td class="r">${pr[c].n}</td><td class="r">${pr[c].por?cur$+" "+nfm(Math.round(pr[c].por)):"–"}</td></tr>`).join("")}</tbody></table></div><p class="hint">El presupuesto sale de la inversión del mes y del reparto por campaña de la estrategia. Es una estimación para planificar: se ajusta en el administrador de anuncios.</p>`;
 const sel=(key,k,opts,v)=>`<select data-ad="${key}|${k}" aria-label="${k}">${opts.map(o=>`<option${(v||"")===o?" selected":""}>${esc(o)}</option>`).join("")}</select>`;
 const NARR=["",...new Set([...S.cont.pil.flatMap(p=>Object.keys(pilCfg(p).ang)),...ANGULOS])];
 const row=(r,key,i)=>{const a=r.pauta||{};return `<td>${a.on?sel(key,"campana",CAMP,a.campana):""}</td><td>${a.on?sel(key,"ubic",UBIC,a.ubic):""}</td><td>${a.on?sel(key,"narrativa",NARR,a.narrativa):""}</td><td>${a.on?sel(key,"cta",CTAS,a.cta):""}</td>`};
 const idx=new Map(rows.map((r,i)=>[r.x.id,i]));
 L.innerHTML=`<h3 class="x">Del contenido aprobado</h3><p class="hint">Piezas aprobadas de ${esc(M)} que también van a pauta. Si una pieza no está aprobada, no se puede pautar todavía.</p>${P.length?`<div class="scroll"><table class="rows adt"><thead><tr><th>Pauta</th><th>Pieza</th><th>Campaña</th><th>Ubicación</th><th>Ángulo</th><th>Botón</th><th>Nombre del anuncio</th></tr></thead><tbody>${P.map(p=>{const a=p.pauta||{};return `<tr class="${a.on?"on":""}"><td><input type="checkbox" data-adon="${esc(p.id)}" ${a.on?"checked":""} style="width:22px;min-height:22px;accent-color:#9966FF" aria-label="Va a pauta: ${esc(p.titulo)}"></td><td><button type="button" class="lnk" data-popen="${esc(p.id)}"><b>${esc(p.titulo)}</b></button><div class="hint">${esc(p.formato==="Historia"?"Historia "+(p.htipo||"").toLowerCase():p.formato)} · ${esc(p.pilar)}${p.fecha?" · "+esc(new Date(p.fecha+"T12:00:00").toLocaleDateString("es-AR",{day:"numeric",month:"short"})):""}</div></td>${row(p,"p:"+esc(p.id))}<td>${a.on?`<code>${esc(adName({x:p},idx.get(p.id)??0))}</code>`:""}</td></tr>`}).join("")}</tbody></table></div>`:`<p class="hint">No hay piezas aprobadas en ${esc(M)}${adsSrc==="hist"?"":" (sin contar historias)"}. Se aprueban en Contenido.</p>`}
 <h3 class="x" style="margin-top:20px">Creativos exclusivos de pauta</h3><p class="hint">Los que se pidieron en la estrategia (Creativos para pauta y Diversidad creativa). No entran al plan orgánico ni al calendario: tienen su propio estado.</p>
 ${creMes(adsMes).length?`<div class="scroll"><table class="rows adt"><thead><tr><th>Estado</th><th>Creativo</th><th>Campaña</th><th>Ubicación</th><th>Ángulo</th><th>Botón</th><th>Nombre del anuncio</th><th></th></tr></thead><tbody>${creMes(adsMes).map(c=>`<tr class="on"><td>${sel("c:"+esc(c.id),"estado",CRE_EST,c.estado)}</td><td><input data-ad="c:${esc(c.id)}|titulo" value="${esc(c.titulo)}" aria-label="Creativo"><div class="hint">${esc(c.formato)}${c.origen?" · "+esc(c.origen):""}${c.nota?" · "+esc(c.nota):""}</div></td>${row(c,"c:"+esc(c.id))}<td><code>${esc(adName({x:c},idx.get(c.id)??0))}</code></td><td><button type="button" class="sm" data-credel="${esc(c.id)}" aria-label="Quitar creativo">Quitar</button></td></tr>`).join("")}</tbody></table></div>`:`<p class="hint">Todavía no hay creativos exclusivos para ${esc(M)}.</p>`}`;
 const oo=onoff().filter(r=>{const e=S.eventos.find(x=>x.nombre===r.nombre);return e&&e.fecha&&qMonths()[adsMes]&&+e.fecha.slice(5,7)===qMonths()[adsMes].m+1});
 $("#adsOn").innerHTML=oo.length?`<h3 class="x" style="margin:18px 0 6px">Encendido y apagado de promos del mes</h3><div class="scroll"><table class="mtab"><thead><tr><th>Evento</th><th>D-3</th><th>D-1</th><th>D+1</th><th>D+7</th></tr></thead><tbody>${oo.map(r=>`<tr><td><b>${esc(r.nombre)}</b></td><td>${r.d3}</td><td>${r.d1}</td><td>${r.p1}</td><td>${r.p7}</td></tr>`).join("")}</tbody></table></div>`:""}
async function adsCsv(){const rows=adsRows(),pr=presup(),{y,m}=qMonths()[adsMes];const q=v=>`"${String(v??"").replace(/"/g,'""')}"`;
 const L=[["Campaña","Conjunto","Nombre del anuncio","Formato","Ubicación","Ángulo","Botón","Presupuesto estimado","Origen","Pieza o creativo","Publica"].join(",")].concat(rows.map((r,i)=>{const a=r.x.pauta||{};return [q(`${slug3(S.cliente).slice(0,6)}_${(a.campana||"").slice(0,3)}_${y}${String(m+1).padStart(2,"0")}`),q(a.ubic),q(adName(r,i)),q(r.x.formato),q(a.ubic),q(a.narrativa),q(a.cta),q(Math.round(pr[a.campana]?.por||0)),q(r.k==="p"?"Orgánico":"Exclusivo de pauta"),q(r.x.titulo),q(r.x.fecha||"")].join(",")}));
 if(!dl){toast("La descarga no está disponible en esta vista.");return}try{await dl.save({filename:`Pauta ${meses()[adsMes]} - ${S.cliente||"cliente"}.csv`,data:"\ufeff"+L.join("\n")});toast("CSV de pauta descargado.")}catch(e){toast("No se pudo descargar.")}}
function adsClick(b){const d=b.dataset;
 if(d.adsmes!=null){setMes(+d.adsmes);renderSec("ads");renderSide();return true}
 if(d.adssrc){adsSrc=d.adssrc;renderSec("ads");return true}
 if(b.id==="adsCP"){addCP();return true}
 if(b.id==="adsCsv"){adsCsv();return true}
 if(d.credel){S.creativos=(S.creativos||[]).filter(c=>c.id!==d.credel);dirty();renderAds();return true}
 if(b.id==="adsAdd"){S.creativos=S.creativos||[];S.creativos.push({id:"A-M-"+Date.now().toString(36),j:adsMes,formato:"Reel",titulo:"Creativo de pauta nuevo",nota:"",origen:"",estado:"Pedido",pauta:{on:true,campana:"TST · Testing",ubic:"Historias y reels 9:16",narrativa:"",cta:"",nota:""}});dirty();renderAds();return true}
 if(d.modGo){go(d.modGo);return true}
 return false}
document.addEventListener("change",e=>{const el=e.target;if(el.dataset.adon){const p=pieceById(el.dataset.adon);if(!p)return;p.pauta=p.pauta||{campana:"TST · Testing",ubic:p.formato==="Historia"||p.formato==="Reel"?"Historias y reels 9:16":"Feed 4:5",narrativa:p.angulo||"",cta:"",nota:""};p.pauta.on=el.checked;p.destino=el.checked?"Orgánico + pauta":"Orgánico";dirty();renderAds()}});
document.addEventListener("input",e=>{const el=e.target;if(!el.dataset.ad)return;const [key,k]=el.dataset.ad.split("|");const [t,id]=[key.slice(0,1),key.slice(2)];const x=t==="c"?(S.creativos||[]).find(c=>c.id===id):pieceById(id);if(!x)return;if(k==="estado"||k==="titulo")x[k]=el.value;else{x.pauta=x.pauta||{on:true};x.pauta[k]=el.value}dirty();if(el.tagName==="SELECT")renderAds()});

/* ---------- guardado ---------- */
/* ---------- guardado: una ficha por sección y una por pieza, con fusión entre partners ---------- */
const rid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const legacyId=s=>(s.cliente||"sin-nombre").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)+"-"+String(s.trimestre||"").toLowerCase()+"-"+s.anio;
const docId=()=>{if(!S.id)S.id=rid();return S.id};
const dk=id=>String(id).replace(/[^A-Za-z0-9_-]/g,c=>"~"+c.charCodeAt(0).toString(16));
const NOSYNC=new Set(["plan","ejemplo","actualizado","id","por","ts"]);
let saved={},savedP={},savedMeta="",syncUnsub=[],syncId="",remotePend=false,meName="",lastBy={};
const J=v=>JSON.stringify(v===undefined?null:v);
const isObj=v=>v&&typeof v==="object"&&!Array.isArray(v);
function merge3(b,l,r,path,conf){if(J(l)===J(b))return r;if(J(r)===J(b)||J(r)===J(l))return l;
 if(isObj(l)&&isObj(r)){const o={},bb=isObj(b)?b:{};new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{const v=merge3(bb[k],l[k],r[k],path+"."+k,conf);if(v!==undefined)o[k]=v});return o}
 if(Array.isArray(l)&&Array.isArray(r)&&Array.isArray(b)&&l.length===r.length&&r.length===b.length)return l.map((x,i)=>merge3(b[i],x,r[i],path+"."+i,conf));
 conf.push(path);return l}
const keysOf=()=>Object.keys(S).filter(k=>!NOSYNC.has(k));
function pendKeys(){return keysOf().filter(k=>J(S[k])!==saved[k])}
function pendPieces(){const out=[],ids=new Set();(S.plan?.pieces||[]).forEach(p=>{ids.add(p.id);if(J(p)!==savedP[p.id])out.push(p)});const del=Object.keys(savedP).filter(id=>!ids.has(id));return {up:out,del}}
const planMeta=()=>{const {pieces,...m}=S.plan||{};return m};
function backup(){if(S.ejemplo)return;try{localStorage.setItem("em-backup",JSON.stringify({id:S.id,ts:Date.now(),S,saved,savedP}))}catch(e){}}
function dirty(){$("#saveSt").textContent="Cambios sin guardar";backup();if(db&&S.cliente&&!S.ejemplo){clearTimeout(saveTimer);saveTimer=setTimeout(()=>save(false),1500)}}
let saving=false;
async function save(manual){if(!db){$("#saveSt").textContent="Sin conexión: guardado en este navegador";if(manual)toast("Sin conexión a la base: quedó guardado solo en este navegador.");return}
 if(!S.cliente){if(manual)toast("Poné el nombre del cliente para guardar.");return}
 if(S.ejemplo){if(!manual)return;S.ejemplo=false;S.id=rid();saved={};savedP={};renderSec("base")}
 if(saving){clearTimeout(saveTimer);saveTimer=setTimeout(()=>save(manual),800);return}saving=true;
 const id=docId(),base="estrategias/"+id;$("#saveSt").textContent="Guardando…";try{localStorage.setItem("em-last",id)}catch(e){}
 try{await myId().catch(()=>{});const por=meName||"",ts=Date.now();
  for(const k of pendKeys()){const ref=db.doc(`${base}/s/${k}`);try{const cu=await ref.get();if(cu.exists){const rv=(cu.data()||{}).v;if(saved[k]!==undefined&&J(rv)!==saved[k]){S[k]=merge3(JSON.parse(saved[k]),S[k],rv,k,[])}}}catch(e){}const v=JSON.parse(J(S[k]));await ref.set({v,por,ts});saved[k]=J(v)}
  const pm=J(planMeta());if(S.plan&&pm!==saved.__plan){await db.doc(`${base}/s/__plan`).set({v:planMeta(),por,ts});saved.__plan=pm}
  const {up,del}=pendPieces();for(let p of up){const ref=db.doc(`${base}/piezas/${dk(p.id)}`);try{const cu=await ref.get();if(cu.exists){const rv=(cu.data()||{}).v;if(rv&&savedP[p.id]!==undefined&&J(rv)!==savedP[p.id]){const m=merge3(JSON.parse(savedP[p.id]),p,rv,"pieza",[]);const L=S.plan.pieces,ix=L.findIndex(x=>x.id===p.id);if(ix>=0)L[ix]=m;p=m}}}catch(e){}const v=JSON.parse(J(p));await ref.set({v,por,ts});savedP[p.id]=J(v)}
  for(const pid of del){await db.doc(`${base}/piezas/${dk(pid)}`).delete();delete savedP[pid]}
  const meta={fmt:2,id,cliente:S.cliente,trimestre:S.trimestre,anio:S.anio,tipo:S.tipo,por,ts};const mj=J({...meta,ts:0,por:""});if(mj!==savedMeta||up.length||del.length){await db.doc(base).set(meta);savedMeta=mj}
  S.actualizado=new Date(ts).toLocaleString("es-AR");syncId=id;try{localStorage.setItem("em-last",id);if(!pendKeys().length&&!pendPieces().up.length)localStorage.removeItem("em-backup")}catch(e){}if(!syncUnsub.length)subscribe(id);
  $("#saveSt").textContent=`Guardado ${new Date(ts).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"})}`;if(manual)toast("Guardado.")}
 catch(e){$("#saveSt").textContent="No se pudo guardar";backup();if(manual)toast("No se pudo guardar: "+(e.message||e.code))}finally{saving=false}}
function unsubscribe(){syncUnsub.forEach(f=>{try{f()}catch(e){}});syncUnsub=[]}
function subscribe(id){unsubscribe();const base="estrategias/"+id;
 syncUnsub.push(db.collection(base+"/s").onSnapshot(sn=>{if(S.id!==id)return;const pk=new Set(pendKeys());let ch=[];sn.docs.forEach(d=>{const k=d.id,x=d.data()||{};const vj=J(x.v);if(k==="__plan"){if(vj!==saved.__plan){saved.__plan=vj;if(!S.plan)S.plan={pieces:[]};Object.assign(S.plan,x.v||{});ch.push("plan")}return}
   if(vj===saved[k])return;lastBy[k]=x.por;if(pk.has(k)){const conf=[];const b=saved[k]===undefined?undefined:JSON.parse(saved[k]);S[k]=merge3(b,S[k],x.v,k,conf);saved[k]=vj;if(conf.length&&x.por&&x.por!==meName)toast(`${x.por} cambió lo mismo que vos en ${conf.slice(0,2).join(", ")}. Quedó tu versión; avisale.`);ch.push(k);return}saved[k]=vj;S[k]=x.v;ch.push(k)});if(ch.length)remoteApply(ch)},()=>{}));
 syncUnsub.push(db.collection(base+"/piezas").onSnapshot(sn=>{if(S.id!==id)return;if(!S.plan)S.plan={pieces:[]};const loc=new Map((S.plan.pieces||[]).map(p=>[p.id,p]));let ch=0;const seen=new Set();
   sn.docs.forEach(d=>{const x=d.data()||{};if(!x.v)return;const pid=x.v.id||d.id,vj=J(x.v);seen.add(pid);if(vj===savedP[pid])return;const l=loc.get(pid);lastBy.plan=x.por;
    if(l&&savedP[pid]!==undefined&&J(l)!==savedP[pid]){const conf=[];loc.set(pid,merge3(JSON.parse(savedP[pid]),l,x.v,"pieza",conf));savedP[pid]=vj;if(conf.length&&x.por&&x.por!==meName)toast(`${x.por} también cambió “${l.titulo}”. Quedó tu versión en los campos que tocaron los dos.`);ch++;return}
    savedP[pid]=vj;loc.set(pid,x.v);ch++});
   Object.keys(savedP).forEach(pid=>{if(!seen.has(pid)){const l=loc.get(pid);if(!l||J(l)===savedP[pid]){loc.delete(pid);delete savedP[pid];ch++}}});
   if(ch){S.plan.pieces=[...loc.values()];remoteApply(["plan"])}},()=>{}))}
function remoteApply(keys){const a=document.activeElement;if(a&&a.closest&&a.closest("#main")&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)){remotePend=true;$("#saveSt").textContent="Hay cambios de otro partner";return}remotePend=false;migrate();renderSec(cur);renderSide();if(drawerId)renderDrawer();const who=keys.map(k=>lastBy[k]).filter(Boolean)[0];$("#saveSt").textContent=who&&who!==meName?`Actualizado por ${who}`:"Actualizado";if(pendKeys().length||pendPieces().up.length)dirty()}
document.addEventListener("focusout",()=>setTimeout(()=>{if(remotePend)remoteApply([])},50));
async function loadEst(id,silent){if(!db)return false;prevEst=null;const base="estrategias/"+id;try{const m=await db.doc(base).get();if(!m.exists)return false;const meta=m.data();let st;
  if(meta.fmt===2){const [ss,ps]=await Promise.all([db.collection(base+"/s").get(),db.collection(base+"/piezas").get()]);st=blank();saved={};savedP={};let pm=null;ss.docs.forEach(d=>{const x=d.data()||{};if(d.id==="__plan"){pm=x.v;saved.__plan=J(x.v)}else{st[d.id]=x.v;saved[d.id]=J(x.v)}});
   const pcs=ps.docs.map(d=>{const v=(d.data()||{}).v;if(v){savedP[v.id||d.id]=J(v)}return v}).filter(Boolean);if(pm||pcs.length)st.plan={...(pm||{}),pieces:pcs};st.id=id;st.cliente=st.cliente||meta.cliente;S=st;savedMeta=J({fmt:2,id,cliente:S.cliente,trimestre:S.trimestre,anio:S.anio,tipo:S.tipo,por:"",ts:0})}
  else{S=Object.assign(blank(),JSON.parse(JSON.stringify(meta)));S.id=id;saved={};savedP={};savedMeta=""}
  S.ejemplo=false;migrate();syncId=id;try{localStorage.setItem("em-last",id)}catch(e){}subscribe(id);if(meta.fmt!==2)save(false);
  const bk=(()=>{try{return JSON.parse(localStorage.getItem("em-backup")||"null")}catch(e){return null}})();
  mesSel=0;setMes(0);drawerId=null;COM=ALLC.filter(c=>c.est===S.id);renderAll();go(cur&&!MODS.includes(cur)?cur:"partida",false);
  $("#saveSt").textContent=meta.por?`Guardado por ${meta.por}`:"Guardado";if(!silent)toast("Abriste "+S.cliente+" · "+S.trimestre+" "+S.anio);
  if(bk&&bk.id===id&&bk.saved)showBackup(bk);return true}catch(e){toast("No se pudo abrir la estrategia: "+(e.message||e.code));return false}}
function backupDiff(b){const keys=Object.keys(b.S||{}).filter(k=>!NOSYNC.has(k)&&J(b.S[k])!==(b.saved||{})[k]);const ps=(b.S.plan?.pieces||[]).filter(p=>J(p)!==(b.savedP||{})[p.id]);const del=Object.keys(b.savedP||{}).filter(id=>!(b.S.plan?.pieces||[]).some(p=>p.id===id));return {keys,ps,del}}
function showBackup(b){const D=backupDiff(b);if(!D.keys.length&&!D.ps.length&&!D.del.length){try{localStorage.removeItem("em-backup")}catch(e){}return}const m=$("#fbM");
 m.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="bkT"><h3 id="bkT">Quedaron cambios tuyos sin subir.</h3><p>Son del ${new Date(b.ts).toLocaleString("es-AR")}: ${[D.keys.length?`${D.keys.length} ${D.keys.length===1?"sección":"secciones"}`:"",D.ps.length?`${D.ps.length} ${D.ps.length===1?"pieza":"piezas"}`:"",D.del.length?`${D.del.length} piezas borradas`:""].filter(Boolean).join(", ")}. Si los recuperás, se suman solo esos cambios sobre lo que hay ahora; lo que hicieron otros partners se mantiene.</p><div class="mbtn"><button type="button" class="sm vio" id="bkYes">Recuperar mis cambios</button><button type="button" class="sm" id="bkNo">Descartarlos</button></div></div>`;m.hidden=false;
 $("#bkYes").onclick=()=>{D.keys.forEach(k=>{const conf=[];S[k]=merge3(b.saved[k]===undefined?undefined:JSON.parse(b.saved[k]),b.S[k],S[k],k,conf)});if(D.ps.length||D.del.length){S.plan=S.plan||{pieces:[]};const loc=new Map(S.plan.pieces.map(p=>[p.id,p]));D.ps.forEach(p=>loc.set(p.id,p));D.del.forEach(id=>loc.delete(id));S.plan.pieces=[...loc.values()]}
  migrate();m.hidden=true;try{localStorage.removeItem("em-backup")}catch(e){}renderAll();save(false);toast("Recuperaste tus cambios.")};$("#bkNo").onclick=()=>{try{localStorage.removeItem("em-backup")}catch(e){}m.hidden=true}}
function listDrafts(){db.collection("estrategias").onSnapshot(sn=>{const sel=$("#drafts"),cv=sel.value;const items=sn.docs.map(d=>({id:d.id,v:d.data()||{}})).filter(x=>x.v.cliente).sort((a,b)=>(a.v.cliente||"").localeCompare(b.v.cliente||""));
 sel.innerHTML=`<option value="">Abrir (${items.length})…</option>`+items.map(x=>`<option value="${esc(x.id)}">${esc(x.v.cliente)} · ${esc(x.v.trimestre)} ${esc(x.v.anio)}</option>`).join("");sel.value=cv;sel._items=items;DRAFTS=items;const pb=$("#prevEstBox");if(pb&&!prevEst)pb.innerHTML=prevEstHTML()},()=>{})}
const hayPend=()=>!S.ejemplo&&S.cliente&&(pendKeys().length||pendPieces().up.length||pendPieces().del.length);
async function duplicarEst(q,a){if(hayPend())await save(false);const o=S,c=JSON.parse(JSON.stringify(o));unsubscribe();
 const cier=(o.ciclo||[]).filter(x=>x&&x.cerrado),apr=cier.flatMap(x=>[...(x.aprendOk||[]),x.notas].filter(Boolean)),nov=cier.map(x=>x.novedades).filter(Boolean);
 c.origen={id:o.id,label:`${o.trimestre} ${o.anio}`};c.id=rid();c.trimestre=q;c.anio=+a||o.anio;c.plan=null;c.ciclo=[{},{},{}];c.creativos=[];c.aprobada=null;c.version=1;c.ai=null;c.slides=null;
 c.prev={...B0prev(),inversion:String((o.pauta.inv||[]).reduce((s,x)=>s+n(x),0)||""),funciono:apr.join("\n"),aprendizajes:nov.join("\n")};
 c.eventos=[];(c.lanz||[]).forEach(l=>{l.fecha=""});c.pauta.inv=["","",""];c.obj.meses.forEach(m=>{m.foco="";m.meta=""});
 S=Object.assign(blank(),c);saved={};savedP={};savedMeta="";setMes(0);migrate();renderAll();go("partida");if(S.cliente)save(false);toast(`Creaste ${S.cliente} · ${q} ${S.anio}. Trae los aprendizajes de los cierres en Punto de partida.`)}
const B0prev=()=>blank().prev;
function nuevaModal(ok){const m=$("#fbM");let tipo="";m.innerHTML=`<div class="modal wide nueva" role="dialog" aria-modal="true" aria-labelledby="nvT"><p class="ov">Estrategia nueva</p><h3 id="nvT">¿Para quién es?</h3>
 <label class="f"><span>Cliente</span><input id="nvC" placeholder="Ej. Panadería Doña Rosa" autocomplete="off"></label>
 <p class="f" style="margin:12px 0 6px;font-size:13px;color:var(--ink2);font-weight:500">Tipo de marca: define el plan base, los KPIs y el protocolo</p><div class="types">${Object.entries(TIPOS).map(([k,t])=>`<button type="button" data-nvt="${k}" aria-pressed="false"><b>${t.l}</b><span>${t.d}</span></button>`).join("")}</div>
 <div class="g2" style="margin-top:12px"><label class="f"><span>Trimestre</span><select id="nvQ">${Object.keys(MESES).map(q=>`<option value="${q}">${q} · ${MESES[q].join(", ")}</option>`).join("")}</select></label><label class="f"><span>Año</span><input id="nvA" type="number" value="${S.anio||2027}"></label></div>
 <div class="mbtn"><button type="button" class="pri" id="nvOk" disabled>Crear</button><button type="button" class="sm" id="nvNo">Cancelar</button></div></div>`;m.hidden=false;$("#nvC").focus();
 const chk=()=>{$("#nvOk").disabled=!($("#nvC").value.trim()&&tipo)};$("#nvC").oninput=chk;
 m.querySelectorAll("[data-nvt]").forEach(b=>b.onclick=()=>{tipo=b.dataset.nvt;m.querySelectorAll("[data-nvt]").forEach(x=>x.setAttribute("aria-pressed",x===b));chk()});
 $("#nvNo").onclick=()=>{m.hidden=true};$("#nvOk").onclick=()=>{m.hidden=true;ok($("#nvC").value.trim(),tipo,$("#nvQ").value,$("#nvA").value)}}
function confirmar(txt,ok){const m=$("#fbM");m.innerHTML=`<div class="modal" role="dialog" aria-modal="true" aria-labelledby="cfT"><h3 id="cfT">${esc(txt)}</h3><div class="mbtn"><button type="button" class="sm vio" id="cfYes">Sí, seguir</button><button type="button" class="sm" id="cfNo">Cancelar</button></div></div>`;m.hidden=false;$("#cfNo").focus();$("#cfYes").onclick=()=>{m.hidden=true;ok()};$("#cfNo").onclick=()=>{m.hidden=true}}
$("#drafts").addEventListener("change",e=>{const id=e.target.value;e.target.value="";if(!id)return;const go2=async()=>{if(hayPend())await save(false);unsubscribe();loadEst(id)};hayPend()?confirmar("Tenés cambios que todavía no se guardaron. Se guardan antes de abrir la otra estrategia.",go2):go2()});

/* ---------- IA ---------- */
function setAI(path,v,lines){set(S.ai,path,lines?v.split("\n").filter(x=>x.trim()):v);dirty()}
function aiEditor(o,p=""){if(typeof o==="string")return `<textarea data-ai="${p}" rows="${Math.min(8,Math.max(2,Math.ceil(o.length/90)))}">${esc(o)}</textarea>`;
 if(Array.isArray(o)){if(o.every(x=>typeof x==="string"))return `<textarea data-ai="${p}" data-lines="1" rows="${Math.max(2,o.length+1)}">${esc(o.join("\n"))}</textarea><span class="hint">Un ítem por línea.</span>`;
  return o.map((x,i)=>`<div style="border-left:2px solid var(--vio);padding-left:12px;margin:8px 0">${aiEditor(x,p+"."+i)}</div>`).join("")}
 if(o&&typeof o==="object")return Object.entries(o).map(([k,v])=>`<label class="f" style="margin-bottom:8px"><span>${esc(k.replace(/_/g," "))}</span>${aiEditor(v,p?p+"."+k:k)}</label>`).join("");return ""}
function renderAI(){const b=$("#aiBox");if(!b)return;b.innerHTML=S.ai?`<h3>Borrador redactado</h3><p class="hint">Editá directo. Lo que quede acá es lo que va al PPTX.</p>${aiEditor(S.ai)}`:""}
async function redactar(){const st=$("#aiSt");if(!sample){st.textContent="La redacción con IA no está disponible en esta vista. El PPTX igual se arma con los inputs.";return}
 const inp=JSON.parse(JSON.stringify(S));delete inp.ai;delete inp.ok;delete inp.slides;delete inp.plan;if(inp.research.texto)inp.research.texto=inp.research.texto.slice(0,12000);inp.tipoLabel=TIPOS[S.tipo].l;inp.lanzamientosPiezas=lanzPieces().map(p=>({fecha:p.fechaTxt,pieza:p.titulo,formato:p.formato,pilar:p.pilar}));inp.mixFunnel=[0,1,2].map(funMix);inp.meses=meses();inp.estimaciones=estim();inp.reglasProtocolo=reglas();inp.encendidoApagado=onoff();
 const prompt=`Sos estratega senior de Emisarios, agencia de marketing argentina. Redactá el borrador de una estrategia trimestral de redes y pauta para el cliente, a partir de los inputs que cargó el equipo (JSON abajo).
Las "notas" son aclaraciones de la PM por sección: mandan sobre el resto de los inputs y tenés que respetarlas. "cpauta" son los creativos que necesita la pauta además del feed.
Respetá las "reglas" de la cuenta (prohibiciones, qué es convertir, cómo se escriben los productos): ninguna pieza ni texto puede romperlas. Toda pieza se cuenta con gancho, desarrollo y cierre.
Reglas: español rioplatense con voseo, primera del plural para la agencia ("vamos a"), dato antes que adjetivo, sin superlativos, sin emojis, sin signos de exclamación. No inventes números: usá solo los del JSON. Sé concreto y específico al cliente: nada de frases genéricas que sirvan para cualquier marca. Cada texto corto (una slide de PPT): narrativas de 2 a 3 oraciones, ítems de una línea.
Devolvé SOLO un JSON con esta forma exacta:
{"resumen":{"titular":"la conclusión del plan en una oración","puntos":["3 a 5 ideas clave con números"]},
"lectura":{"conclusion":"una oración sobre el trimestre anterior","aprendizajes":["3 a 4"]},
"publico":{"sintesis":"2 oraciones","personas":[{"nombre":"","quien":"","dolor":"","que_le_decimos":""}]},
"posicionamiento":{"propuesta":"","tono":"","no_decimos":["..."]},
"competencia":{"insight":"","oportunidades":["2 a 3"]},
"meses":[{"titulo":"","foco":"","narrativa":""}],
"pilares":[{"nombre":"","rol":"qué cuenta y para qué","ejemplos":["2 ideas de pieza concretas, una por ángulo elegido"]}],
"angulos":[{"nombre":"","hook":"primera frase del video","idea":"una línea"}],
"pauta":{"enfoque":"2 oraciones sobre cómo vamos a usar la inversión","riesgos":["2 a 3 riesgos y cómo los cubrimos"]},
"conexion":"cómo se conecta contenido orgánico y pauta, 2 oraciones",
"proximos_pasos":["3 a 5 con responsable"]}
Un objeto en "meses" por cada mes (${meses().join(", ")}), uno en "pilares" por cada pilar elegido y uno en "angulos" por cada ángulo elegido.
INPUTS:
${JSON.stringify(inp)}`;
 const b=$("#bAI");b.disabled=true;st.textContent="Redactando… puede tardar uno o dos minutos.";
 try{const r=await sample.json(prompt,{modelTier:"complex"});if(!r||typeof r!=="object")throw{message:"respuesta vacía"};S.ai=r;renderAI();st.textContent="Borrador listo. Revisalo abajo.";dirty()}
 catch(e){st.textContent=e.code==="not_granted"?"No se dio permiso para usar la IA.":e.code==="rate_limited"?"Demasiados pedidos seguidos. Probá en un minuto.":"No se pudo redactar: "+(e.message||e.code)}
 finally{b.disabled=false}}

/* ---------- PPTX ---------- */
function buildPptx(MODE="cliente"){let SKIP=false;const JUNK=new PptxGenJS();
 const P=new PptxGenJS();P.layout="LAYOUT_WIDE";P.title="Estrategia "+S.trimestre+" "+S.anio+" · "+S.cliente;P.company="Emisarios";
 const F="Public Sans",INK="161616",MUT="6E6E79",VIO="9966FF",VIOT="6B32D6",LIL="F3EDFF",BD="E4E4E8",A=S.ai||{},m=meses(),T=TIPOS[S.tipo];
 const doc=`Estrategia ${S.trimestre} ${S.anio} · ${S.cliente}`;let pg=1;
 const sl=(title,label)=>{const s=(SKIP?JUNK:P).addSlide();s.background={color:"FFFFFF"};if(!SKIP)pg++;
  s.addText(title,{x:.6,y:.45,w:10.6,h:.9,fontFace:F,fontSize:30,bold:true,color:INK,valign:"top",margin:0});
  s.addText(label.toUpperCase(),{x:9.3,y:.3,w:3.45,h:.3,fontFace:F,fontSize:9,bold:true,color:MUT,align:"right",charSpacing:2,margin:0});
  s.addText("Emisarios® | "+doc,{x:.6,y:7.0,w:9,h:.3,fontFace:F,fontSize:9,color:MUT,margin:0});
  s.addText(String(pg),{x:11.9,y:7.0,w:.85,h:.3,fontFace:F,fontSize:9,color:MUT,align:"right",margin:0});return s};
 const txt=(s,t,o)=>s.addText(t||"",Object.assign({fontFace:F,fontSize:14,color:INK,valign:"top",margin:0,paraSpaceAfter:6},o));
 const bul=(s,arr,o)=>s.addText((arr||[]).filter(Boolean).map(t=>({text:String(t),options:{bullet:{code:"25A0"},paraSpaceAfter:8}})),Object.assign({fontFace:F,fontSize:14,color:INK,valign:"top",margin:0},o));
 const tbl=(s,head,body,o={})=>{const H=head.map(h=>({text:String(h).toUpperCase(),options:{bold:true,fontSize:9,color:MUT,charSpacing:1,border:[{type:"none"},{type:"none"},{pt:1.5,color:VIO},{type:"none"}]}}));
  const B=body.map(r=>r.map((c,j)=>({text:String(c??""),options:{fontSize:o.fs||11,color:INK,align:o.right&&o.right.includes(j)?"right":"left",border:[{type:"none"},{type:"none"},{pt:.75,color:BD},{type:"none"}]}})));
  s.addTable([H,...B],Object.assign({x:.6,y:1.55,w:12.1,fontFace:F,valign:"middle",margin:[4,6,4,6],autoPage:false},o))};
 const box=(s,x,y,w,h,title,body)=>{s.addShape(P.ShapeType.roundRect,{x,y,w,h,fill:{color:LIL},line:{color:LIL},rectRadius:.08});s.addText(title,{x:x+.2,y:y+.15,w:w-.4,h:.4,fontFace:F,fontSize:13,bold:true,color:INK,margin:0});
  s.addText(body||"",{x:x+.2,y:y+.6,w:w-.4,h:h-.75,fontFace:F,fontSize:11.5,color:INK,valign:"top",margin:0})};
 const kpi=(s,x,y,w,label,val)=>{s.addText(label,{x,y,w,h:.3,fontFace:F,fontSize:10,color:MUT,margin:0});s.addText(val,{x,y:y+.3,w,h:.6,fontFace:F,fontSize:26,bold:true,color:INK,margin:0})};
 const M=v=>v===""||v==null?"–":money(n(v));

 // 1 portada
 let s=P.addSlide();s.background={color:INK};s.addImage({data:LOGO_B,x:.6,y:.55,w:2.6,h:2.6*119/700});
 s.addText(`Estrategia ${S.trimestre} ${S.anio}.`,{x:.6,y:2.5,w:12,h:1.2,fontFace:F,fontSize:54,bold:true,color:"FFFFFF",margin:0});
 s.addText(S.cliente||"Cliente",{x:.6,y:3.7,w:12,h:.8,fontFace:F,fontSize:32,bold:true,color:"B294FF",margin:0});
 s.addText(`${m.join(" · ")}  |  ${T.l}${S.tipo2?" + "+TIPOS[S.tipo2].l:""}`,{x:.6,y:4.6,w:12,h:.4,fontFace:F,fontSize:14,color:"C4C4CC",margin:0});
 s.addText(`Equipo: ${[S.equipo.pm&&"PM "+S.equipo.pm,S.equipo.social&&"Social "+S.equipo.social,S.equipo.paid&&"Paid "+S.equipo.paid,S.equipo.diseno&&"Diseño "+S.equipo.diseno].filter(Boolean).join(" · ")}`,{x:.6,y:6.6,w:12,h:.4,fontFace:F,fontSize:11,color:"9A9AA5",margin:0});

 // 2 resumen
 SKIP=MODE!=="cliente";
 s=sl(A.resumen?.titular||S.obj.negocio||"Resumen ejecutivo.","Resumen ejecutivo");
 const pv=estim(),invT=pv.reduce((a,e)=>a+e.inv,0),resT=pv.reduce((a,e)=>a+e.res,0),venT=pv.reduce((a,e)=>a+e.ventas,0);
 kpi(s,.6,1.6,3,"Inversión del trimestre",invT?money(invT):"–");kpi(s,3.7,1.6,3,evU()[1][0].toUpperCase()+evU()[1].slice(1)+" estimados",resT?fmt(resT):"–");kpi(s,6.8,1.6,3,"Ventas estimadas",venT?money(venT):"–");kpi(s,9.9,1.6,2.8,"ROAS estimado",invT&&venT?fmt(venT/invT,2):"–");
 bul(s,A.resumen?.puntos||[S.obj.negocio,...S.obj.meses.map((x,i)=>`${m[i]}: ${x.foco} (${x.meta})`)],{x:.6,y:2.9,w:12.1,h:3.9,fontSize:16});

 // aclaraciones para el cliente
 SKIP=MODE!=="cliente";
 const nc=SECS.filter(x=>S.notas[x[0]]?.cli&&S.notas[x[0]]?.txt).map(x=>[x[1],S.notas[x[0]].txt]);
 if(nc.length){s=sl("Aclaraciones del equipo.","Aclaraciones");tbl(s,["Tema","Aclaración"],nc,{fs:13,colW:[3,9.1]})}

 // 3 lectura anterior
 SKIP=MODE!=="cliente";
 s=sl("Qué nos dejó el trimestre anterior.","Lectura");
 [["Inversión",M(S.prev.inversion)],[T.res[0].toUpperCase()+T.res.slice(1),S.prev.resultados?fmt(n(S.prev.resultados)):"–"],["Costo por resultado",M(S.prev.cpr)],["ROAS",S.prev.roas||"–"]].forEach((k,i)=>kpi(s,.6+i*3.05,1.55,2.9,k[0],k[1]));
 txt(s,A.lectura?.conclusion||"",{x:.6,y:2.6,w:12.1,h:.6,fontSize:15,bold:true});
 box(s,.6,3.3,3.9,3.5,"Qué funcionó",S.prev.funciono);box(s,4.7,3.3,3.9,3.5,"Qué no funcionó",S.prev.nofunciono);box(s,8.8,3.3,3.9,3.5,"Qué cambiamos",(A.lectura?.aprendizajes||[S.prev.aprendizajes]).join("\n"));

 // 4 público
 SKIP=MODE!=="cliente";
 s=sl("A quién le hablamos.","Research · Público");txt(s,A.publico?.sintesis||S.research.publico,{x:.6,y:1.5,w:12.1,h:.9,fontSize:15});
 const per=A.publico?.personas||S.research.personas.filter(p=>p.nombre).map(p=>({nombre:p.nombre,quien:p.quien,dolor:p.dolor,que_le_decimos:p.motivacion}));
 if(per.length)tbl(s,["Persona","Quién es","Dolor","Qué le decimos"],per.map(p=>[p.nombre,p.quien,p.dolor,p.que_le_decimos||p.motivacion]),{y:2.6,fs:12});

 // 5 posicionamiento
 SKIP=MODE!=="cliente";
 s=sl("Cómo nos paramos.","Research · Marca");
 box(s,.6,1.55,5.95,2.5,"Producto o servicio",S.research.producto);box(s,6.75,1.55,5.95,2.5,"Propuesta de valor",A.posicionamiento?.propuesta||S.research.propuesta);
 box(s,.6,4.25,3.9,2.55,"Personalidad y tono",[S.research.personalidad,A.posicionamiento?.tono||S.research.tono].filter(Boolean).join("\n"));box(s,4.7,4.25,3.9,2.55,"Diferenciales",S.research.diferenciales);box(s,8.8,4.25,3.9,2.55,"Lo que no decimos",(A.posicionamiento?.no_decimos||[S.research.nodecir]).join("\n"));

 // 6 competencia
 SKIP=MODE!=="cliente";
 const comp=S.research.competencia.filter(c=>c.nombre);if(comp.length){s=sl("Contra quién competimos.","Research · Competencia");tbl(s,["Marca","Instagram","Qué hace bien","Dónde es débil"],comp.map(c=>[c.nombre,c.ig,c.fuerte,c.debil]),{fs:12,h:2.8});
  if(A.competencia)bul(s,[A.competencia.insight,...(A.competencia.oportunidades||[])],{x:.6,y:4.6,w:12.1,h:2.2})}

 // reglas de la cuenta
 SKIP=MODE!=="interno";
 const RG=S.reglas||{};const proh=(RG.prohib||[]).map(k=>(PROHIB.find(x=>x[0]===k)||[])[1]).filter(Boolean);
 if(proh.length||RG.convertir||RG.nombres||RG.otras||RG.categoria){s=sl("Las reglas de la cuenta.","Research · Reglas");
  box(s,.6,1.55,3.9,2.55,"Qué es convertir",RG.convertir||"–");box(s,4.7,1.55,3.9,2.55,"Cómo se escribe",RG.nombres||"–");box(s,8.8,1.55,3.9,2.55,"Lo que ninguna pieza hace",[...proh.map(x=>"· "+x),RG.otras].filter(Boolean).join("\n")||"–");
  if(RG.categoria){txt(s,"Qué funciona en la categoría",{x:.6,y:4.35,w:12.1,h:.4,fontSize:14,bold:true});txt(s,RG.categoria,{x:.6,y:4.8,w:12.1,h:1.9,fontSize:13,color:"4A4A53"})}}

 // 7 roadmap
 SKIP=MODE!=="cliente";
 s=sl("El trimestre, mes a mes.","Roadmap");const cw=3.95;
 m.forEach((mm,i)=>{const x=.6+i*(cw+.12),om=S.obj.meses[i],am=(A.meses||[])[i]||{};s.addShape(P.ShapeType.roundRect,{x,y:1.55,w:cw,h:5.25,fill:{color:i===1?LIL:"FFFFFF"},line:{color:BD},rectRadius:.08});
  s.addText(mm.toUpperCase(),{x:x+.25,y:1.75,w:cw-.5,h:.3,fontFace:F,fontSize:10,bold:true,color:VIOT,charSpacing:2,margin:0});
  s.addText(am.titulo||om.foco||"",{x:x+.25,y:2.1,w:cw-.5,h:.9,fontFace:F,fontSize:17,bold:true,color:INK,valign:"top",margin:0});
  s.addText([{text:"Meta: ",options:{bold:true}},{text:(om.meta||"–")+"\n"},{text:"Productos: ",options:{bold:true}},{text:S.productos.filter(p=>p.nombre&&(p.mes===mm||p.mes==="Todos")).map(p=>p.nombre+(p.oferta?" ("+p.oferta+")":"")).join(", ")||"–"}],{x:x+.25,y:3.05,w:cw-.5,h:1.6,fontFace:F,fontSize:11.5,color:INK,valign:"top",margin:0,paraSpaceAfter:4});
  s.addText(am.narrativa||"",{x:x+.25,y:4.7,w:cw-.5,h:2,fontFace:F,fontSize:11.5,color:"4A4A53",valign:"top",margin:0})});

 // 8 objetivos y KPIs
 SKIP=MODE!=="cliente";
 s=sl("Qué vamos a medir.","Objetivos y KPIs");txt(s,S.obj.negocio,{x:.6,y:1.5,w:12.1,h:.7,fontSize:16,bold:true});
 tbl(s,["Mes","Foco","Meta",evU()[1],"Ventas est.","ROAS est."],m.map((mm,i)=>[mm,S.obj.meses[i].foco,S.obj.meses[i].meta,pv[i].res?fmt(pv[i].res):"–",pv[i].ventas?money(pv[i].ventas):"–",pv[i].roas?fmt(pv[i].roas,2):"–"]),{y:2.35,fs:11,right:[3,4,5]});
 txt(s,"KPIs que seguimos: "+T.kpis.join(" · ")+".",{x:.6,y:5.9,w:12.1,h:.6,fontSize:12,color:"4A4A53"});

 // objetivos de redes
 SKIP=MODE!=="cliente";
 Object.entries(S.obj.socialP||{}).filter(([r])=>(S.cont.redes||[]).includes(r)).forEach(([red,SO])=>{const socR=SOC.filter(([k])=>{const o=SO[k]||{};return o.base||(o.m||[]).some(Boolean)});
 if(socR.length){s=sl(`Cuánto crece ${red}.`,"Objetivos de redes");tbl(s,["KPI","Hoy",...m,"Variación"],socR.map(([k,l,u])=>{const o=SO[k]||{},b=nf(o.base),f=nf((o.m||[])[2]);const F=v=>v===""||v==null?"–":fmt(nf(v),u==="%"?1:0)+(u==="%"?"%":"");return [l,F(o.base),...[0,1,2].map(j=>F((o.m||[])[j])),b&&f?(f>=b?"▲ ":"▼ ")+fmt(Math.abs(f/b-1)*100)+"%":"–"]}),{fs:13,right:[1,2,3,4,5]})}});
 // números del negocio
 SKIP=MODE!=="interno";
 if(contrib()>0){const NR=negCalc(),tkk=n(S.pauta.ticket),ctt=contrib();s=sl("Cuánto tiene que facturar para ganar.","Números del negocio");
  kpi(s,.6,1.5,3.9,"Margen",fmt(ctt,1)+"%");kpi(s,4.7,1.5,3.9,"Costo máximo por venta",tkk?money(tkk*ctt/100):"–");kpi(s,8.8,1.5,3.9,"ROAS de equilibrio",fmt(100/ctt,2));
  tbl(s,["",...m],[["Inversión publicitaria",...NR.map(r=>money(r.costos))],["Ventas para cubrirla",...NR.map(r=>money(r.eq))],["Cantidad de ventas",...NR.map(r=>r.ventasEq?fmt(Math.ceil(r.ventasEq)):"–")],["Resultado con ventas estimadas",...NR.map(r=>r.resultado==null?"–":(r.resultado>=0?"▲ ":"▼ ")+money(Math.abs(r.resultado)))]],{y:2.65,fs:12,right:[1,2,3],colW:[4.6,2.5,2.5,2.5]});
  txt(s,"Costo máximo por venta = ticket × margen. Ventas para cubrir la inversión = inversión ÷ margen.",{x:.6,y:6.2,w:12.1,h:.6,fontSize:10.5,color:MUT})}

 // 9 productos y calendario
 SKIP=MODE!=="cliente";
 const prods=S.productos.filter(p=>p.nombre),evs=S.eventos.filter(e=>e.nombre);
 if(prods.length||evs.length){s=sl("Qué empujamos y cuándo.","Productos y calendario");
  if(prods.length)tbl(s,["Mes","Producto","Precio","Oferta",""],prods.map(p=>[p.mes,p.nombre,p.precio?(isNaN(+p.precio)?p.precio:M(p.precio)):"–",p.oferta,p.estrella?"★ Estrella":""]),{w:6.9,fs:11,right:[2]});
  if(prods.length)txt(s,"Las fechas del trimestre, en la slide siguiente.",{x:.6,y:6.3,w:12.1,h:.4,fontSize:11,color:MUT})}
 if(evs.length){s=sl("Las fechas que tomamos.","Efemérides y eventos");
  tbl(s,["Fecha","Momento","Tipo","Prioridad","Cómo lo toma la marca","Pieza"],evs.sort((a,b)=>(a.fecha||"").localeCompare(b.fecha||"")).map(e=>[e.fecha?new Date(e.fecha+"T12:00:00").toLocaleDateString("es-AR",{day:"2-digit",month:"2-digit"}):"",e.nombre,e.tipo||"",e.prio||"",e.accion+(e.descuento?" ("+e.descuento+")":""),e.pieza||""]),{fs:11,colW:[1,2.2,2,1.1,4.6,1.2]});
  if(S.noTomamos)txt(s,"Lo que no tomamos: "+S.noTomamos,{x:.6,y:5.9,w:12.1,h:.8,fontSize:12,color:"4A4A53"})}
 const cobE=S.eventos.filter(e=>/E1|E2/.test(e.tipo)&&e.nombre);if(cobE.length){s=sl("Cómo cubrimos los eventos.","Efemérides y eventos");
  tbl(s,["Evento","Antes","Durante","Después"],cobE.map(e=>{const c=cobertura(e);return [e.nombre+"\n"+(e.tipo||""),...c]}),{fs:11,colW:[2.5,3.2,3.2,3.2]})}
 // lanzamientos
 SKIP=MODE!=="cliente";
 const LP=lanzPieces();if(LP.length){S.lanz.filter(l=>l.nombre).forEach(l=>{s=sl(`Lanzamiento: ${l.nombre}.`,"Lanzamientos");const q=SEQ[l.tipo]||SEQ.CAP;
  txt(s,`${q.l} · ${q.d}${l.frase?" · Frase de campaña: "+l.frase:""}`,{x:.6,y:1.35,w:12.1,h:.4,fontSize:13,color:"4A4A53"});
  tbl(s,["Etapa","Fecha","Pieza","Formato","Pilar · ángulo","Quién la hace"],LP.filter(p=>p.lanz===l).map(p=>[p.etapa,p.fechaTxt,p.titulo.replace(" · "+l.nombre,""),p.formato,p.pilar+" · "+p.angulo,p.produccion]),{y:1.9,fs:10.5,colW:[1.2,1.7,3.6,1.5,2.6,1.5]})})}

 // 10 pilares
 SKIP=MODE!=="cliente";
 s=sl("Pilares de contenido.","Contenido");const AP=A.pilares||[];
 const pils=S.cont.pil.map(p=>{const c=pilCfg(p),a=AP.find(x=>x.nombre===p)||{};return {nombre:p,fun:c.funnel.join(" + "),preg:c.pregunta,rol:a.rol||S.cont.pilDesc[p]||"",ang:Object.entries(c.ang).map(([k,v])=>k+(n(v)?" ("+v+")":"")),met:c.metrica,ej:a.ejemplos||[]}});
 const pc=Math.min(3,pils.length)||1,pw=(12.1-(pc-1)*.15)/pc,rowsN=Math.ceil(pils.length/pc),ph=Math.min(2.6,(5.3-(rowsN-1)*.15)/rowsN);
 pils.forEach((p,i)=>{const x=.6+(i%pc)*(pw+.15),y=1.55+Math.floor(i/pc)*(ph+.15);s.addShape(P.ShapeType.roundRect,{x,y,w:pw,h:ph,fill:{color:LIL},line:{color:LIL},rectRadius:.08});
  s.addText(p.fun.toUpperCase(),{x:x+.2,y:y+.12,w:pw-.4,h:.25,fontFace:F,fontSize:8.5,bold:true,color:VIOT,charSpacing:1.5,margin:0});
  s.addText(p.nombre,{x:x+.2,y:y+.38,w:pw-.4,h:.35,fontFace:F,fontSize:14,bold:true,color:INK,margin:0});
  s.addText([p.preg&&{text:p.preg+"\n",options:{italic:true}},p.rol&&{text:p.rol+"\n"},p.ang.length&&{text:"Ángulos: ",options:{bold:true}},p.ang.length&&{text:p.ang.join(" · ")+"\n"},p.met&&{text:"Se mide: ",options:{bold:true}},p.met&&{text:p.met}].filter(Boolean),{x:x+.2,y:y+.78,w:pw-.4,h:ph-.88,fontFace:F,fontSize:10,color:INK,valign:"top",margin:0,paraSpaceAfter:3})});

 // 11 plan por mes: una slide por mes
 SKIP=MODE!=="cliente";
 m.forEach((mm,j)=>{const al=S.cont.alloc[j]||{};const s2=sl(`${mm}: cuántas piezas y de qué.`,"Plan de contenido");
  const body=S.cont.pil.map(p=>[p,...FMTS.map(f=>al[p]?.[f]||""),Object.keys(pilCfg(p).ang).join(" · ")]);
  body.push(["Total",...FMTS.map(f=>String(n(S.cont.tot[f][j]))),""]);
  tbl(s2,["Pilar",...FMTS.map(f=>f==="Historia"?"Historias":f),"Ángulos"],body,{fs:11,right:[1,2,3,4,5,6],colW:[2.3,.8,1,1.2,.9,1.1,1,3.8]});
  const fm=funMix(j);txt(s2,"Mix del funnel: "+FUN.map(f=>`${f} ${fm[f]}%`).join(" · ")+" · Quién la hace: "+Object.entries(prodCount(j)).map(([k,v])=>`${k} ${v}`).join(" · "),{x:.6,y:5.05,w:12.1,h:.45,fontSize:11.5,color:VIOT,bold:true});
  const ang=Object.entries(S.cont.ang).filter(a=>n(a[1]));const rd=(S.cont.redes||[]).join(" · ");if(rd)txt(s2,"Redes: "+rd+(S.cont.redesNota?". "+S.cont.redesNota:""),{x:.6,y:5.55,w:12.1,h:.5,fontSize:12,color:"4A4A53"});if(ang.length)txt(s2,"Ángulos: "+ang.map(a=>a[0]+" ("+a[1]+")").join(" · ")+".",{x:.6,y:6.1,w:12.1,h:.7,fontSize:12,color:"4A4A53"})});

 // producciones
 SKIP=MODE!=="interno";
 const jor=(S.cont.jornadas||[]).filter(x=>x.resuelve);s=sl("Cómo lo producimos.","Contenido · Producción");
 tbl(s,["Quién la hace","Qué hace",...m],Object.entries(PRODS).map(([k,v])=>[k,v.d,...[0,1,2].map(j=>String(prodCount(j)[k]||"–"))]),{fs:11,colW:[2.4,6.1,1.2,1.2,1.2],right:[2,3,4]});
 if(jor.length){txt(s,"Jornadas de rodaje",{x:.6,y:4.55,w:12.1,h:.35,fontSize:13,bold:true});bul(s,jor.map(x=>`${x.mes} · ${x.tipo}: ${x.resuelve}${x.piezas?" ("+x.piezas+" piezas)":""}`),{x:.6,y:4.95,w:12.1,h:1.8,fontSize:12})}

 // 12 ángulos
 SKIP=MODE!=="interno";
 const angK=narrList();if(angK.length){s=sl("Ángulos creativos.","Diversidad creativa");
  const aa=A.angulos?.length?A.angulos:angK.map(a=>({nombre:a,hook:"",idea:""}));
  tbl(s,["Ángulo","Piezas / mes","Hook","Idea"],aa.map(a=>[a.nombre,String((S.cpauta.rows||[]).filter(r=>r.angulo===a.nombre).reduce((x,r)=>x+n(r.cant),0)||""),a.hook,a.idea]),{fs:11,right:[1]});}

 // 13 generadores
 SKIP=MODE!=="interno";
 const crs=S.crea.creadores.filter(c=>c.nombre||c.rol);if(crs.length){s=sl("Quién aparece en el contenido.","Diversidad creativa");
  tbl(s,["Generador","Nivel","Rol","Piezas / mes","Cómo se mide"],crs.map(c=>[c.nombre,c.tipo,c.rol,c.cant,c.metrica||""]),{fs:11,right:[3],colW:[2.3,2.2,3.6,1.1,2.9]});
  const br=String(S.crea.brief||"").split("\n").filter(x=>x.trim());if(br.length){txt(s,"Reglas del brief",{x:.6,y:4.6,w:12.1,h:.35,fontSize:13,bold:true});bul(s,br.slice(0,5),{x:.6,y:5,w:12.1,h:1.8,fontSize:11.5})}}

 // 14 matriz
 SKIP=MODE!=="interno";
 if(S.crea.matriz.length){s=sl("Matriz de diversidad creativa.","Diversidad creativa");tbl(s,["Prioridad","Creador","Ángulo","Formato","Hook / idea"],[...S.crea.matriz].sort((a,b)=>a.prio.localeCompare(b.prio)).map(r=>[r.prio,r.creador,r.angulo,r.formato,r.hook]),{fs:11})}

 // 15 pauta
 SKIP=MODE!=="cliente";
 s=sl("Cómo invertimos.","Pauta");txt(s,A.pauta?.enfoque||(S.pauta.objs||[]).join(" · "),{x:.6,y:1.5,w:12.1,h:.9,fontSize:15});
 [["Plataformas",S.pauta.plats.join(" · ")||"–"],["Objetivos",(S.pauta.objs||[]).join(" · ")||"–"],["Evento de optimización",S.pauta.evento||T.evento],["Ticket promedio",M(S.pauta.ticket)],["Margen bruto",S.pauta.margen?S.pauta.margen+"%":"–"]].forEach((k,i)=>{s.addText(k[0],{x:.6+i*2.44,y:2.5,w:2.34,h:.3,fontFace:F,fontSize:10,color:MUT,margin:0});s.addText(k[1],{x:.6+i*2.44,y:2.8,w:2.34,h:.8,fontFace:F,fontSize:14,bold:true,color:INK,margin:0,valign:"top"})});
 const sp=[["Testing (ABO)",S.pauta.split.tst,"Creativos y audiencias nuevas. Acá se prueba la matriz."],["Escalado (CBO)",S.pauta.split.esc,"Solo lo que graduó en testing."],["Promos (ABO)",S.pauta.split.prm,"Se encienden y apagan por evento."]];
 sp.forEach((x,i)=>box(s,.6+i*4.07,3.7,3.95,1.6,`${x[0]} · ${x[1]}%`,x[2]));
 if(contrib()>0){const tk=n(S.pauta.ticket),mg=contrib();txt(s,`Con un margen de ${mg}% por venta${tk?` y ticket de ${money(tk)}, el costo máximo por venta es ${money(tk*mg/100)}`:""} y el ROAS de equilibrio es ${fmt(100/mg,2)}. Debajo de ese ROAS, la pauta pierde plata.`,{x:.6,y:5.5,w:12.1,h:.8,fontSize:13,bold:true,color:VIOT})}
 if(A.pauta?.riesgos?.length){bul(s,A.pauta.riesgos,{x:.6,y:6.2,w:12.1,h:.75,fontSize:11,color:"4A4A53"})}

 // 16 presupuesto
 SKIP=MODE!=="cliente";
 s=sl("Presupuesto y estimación.","Pauta");tbl(s,["Mes","Inversión",evU()[0],evU()[1],"Ventas est.","ROAS est."],[...m.map((mm,i)=>[mm,pv[i].inv?money(pv[i].inv):"–",pv[i].c?money(pv[i].c):"–",pv[i].res?fmt(pv[i].res):"–",pv[i].ventas?money(pv[i].ventas):"–",pv[i].roas?fmt(pv[i].roas,2):"–"]),["Trimestre",invT?money(invT):"–","",resT?fmt(resT):"–",venT?money(venT):"–",invT&&venT?fmt(venT/invT,2):"–"]],{fs:13,right:[1,2,3,4,5]});
 txt(s,`Cómo se calcula: ${evU()[1]} = inversión ÷ ${evU()[0]} objetivo.${evU()[2]?" Ventas = compras × ticket.":" Las ventas no se estiman porque el evento principal no es una compra."} Base: trimestre anterior (${S.prev.resultados||"–"} resultados, ${S.prev.cpr?money(n(S.prev.cpr)):"–"} por resultado, ROAS ${S.prev.roas||"–"}).`,{x:.6,y:4.4,w:12.1,h:1.2,fontSize:12,color:"4A4A53"});

 // creativos para pauta
 SKIP=MODE!=="interno";
 const cpr=S.cpauta.rows.filter(r=>n(r.cant));if(cpr.length){s=sl("Creativos que necesita la pauta.","Pauta · Creativos");const tt=cpr.reduce((a,x)=>a+n(x.cant),0),ex=cpr.filter(x=>x.origen!=="Reutiliza orgánico").reduce((a,x)=>a+n(x.cant),0);
  kpi(s,.6,1.45,3,"Creativos por mes",String(tt));kpi(s,3.7,1.45,3.6,"Producción extra al feed",String(ex));
  tbl(s,["Tipo","Formato","Por mes","De dónde sale","Ángulo","Notas"],cpr.map(r=>[r.tipo,r.formato,r.cant,r.origen,r.angulo,r.nota]),{y:2.6,fs:11,right:[2],colW:[2.4,1,1,2.2,2.3,3.2]});
}

 // piezas en pauta
 SKIP=MODE!=="interno";
 const adP=(S.plan?.pieces||[]).filter(p=>p.pauta&&p.pauta.on&&p.estado!=="descartada");if(adP.length){s=sl("Qué contenidos van a pauta.","Pauta · Piezas");
  tbl(s,["Mes","Pieza","Formato","Campaña","Ubicación","Ángulo"],adP.sort((a,b)=>a.j-b.j).slice(0,18).map(p=>[m[p.j],p.titulo,p.formato,p.pauta.campana||"",p.pauta.ubic||"",p.pauta.narrativa||""]),{fs:adP.length>12?9.5:10.5,colW:[1.1,4.2,1.4,1.7,2,1.7],margin:[2,6,2,6]});
  if(adP.length>18)txt(s,`Y ${adP.length-18} piezas más.`,{x:.6,y:6.6,w:12.1,h:.3,fontSize:10,color:MUT})}

 // 17 protocolo
 SKIP=MODE!=="interno";
 const semR=(S.proto.sem||[]).filter(r=>r.kpi);if(semR.length){s=sl("Semáforo de optimización.","Protocolo de pauta");
  txt(s,`Se lee cuando el anuncio cumplió el aprendizaje mínimo: ${M(S.proto.u.aprendMonto)} invertidos o ${S.proto.u.aprendEventos||"–"} ${T.res}, y ${S.proto.u.dias||5} días.`,{x:.6,y:1.35,w:12.1,h:.4,fontSize:13,color:"4A4A53"});
  const bd=[{type:"none"},{type:"none"},{pt:.75,color:"FFFFFF"},{type:"none"}],hd=(t,c)=>({text:t,options:{bold:true,fontSize:10,color:c,charSpacing:1,border:[{type:"none"},{type:"none"},{pt:1.5,color:VIO},{type:"none"}]}});
  const stc={r:["C0272C","Cortar"],a:["8A5300","Observar"],v:["0E7C3E","Graduar"]};
  const rowsS=semR.map(r=>{const lt=r.dir==="menos",st=semSt(r,r.hoy);return [{text:r.kpi,options:{bold:true,border:bd}},{text:r.rojo===""?"–":(lt?"> ":"< ")+fmtU(r.u,r.rojo),options:{fill:{color:"FDECEC"},color:"C0272C",bold:true,align:"center",border:bd}},{text:semObs(r),options:{fill:{color:"FFF4E0"},color:"8A5300",bold:true,align:"center",border:bd}},{text:r.verde===""?"–":(lt?"< ":"> ")+fmtU(r.u,r.verde),options:{fill:{color:"E6F6EC"},color:"0E7C3E",bold:true,align:"center",border:bd}},{text:r.hoy===""?"–":fmtU(r.u,r.hoy)+(st?"  ● "+stc[st][1]:""),options:{color:st?stc[st][0]:INK,bold:!!st,border:bd}}]});
  s.addTable([[hd("KPI",MUT),hd("CORTAR","C0272C"),hd("OBSERVAR","8A5300"),hd("GRADUAR","0E7C3E"),hd("CUENTA HOY",MUT)],...rowsS],{x:.6,y:1.9,w:12.1,colW:[3.1,2.2,2.4,2.2,2.2],fontFace:F,fontSize:13,color:INK,valign:"middle",margin:[6,8,6,8],autoPage:false});
  txt(s,"Rojo: se apaga. Amarillo: corre 3 días más y se vuelve a mirar. Verde: pasa a escalado. La primera fila es la que decide.",{x:.6,y:6.45,w:12.1,h:.4,fontSize:12,color:"4A4A53"})}
 s=sl("Cómo optimizamos.","Protocolo de pauta");bul(s,reglas().concat(S.proto.reglas?[S.proto.reglas]:[]),{x:.6,y:1.5,w:12.1,h:5.3,fontSize:13});

 // 18 encendido apagado
 SKIP=MODE!=="interno";
 const oo=onoff();if(oo.length){s=sl("Encendido y apagado por evento.","Protocolo de pauta");tbl(s,["Evento","D-3 · cargar en pausa","D-1 · encender","D+1 · apagar","D+7 · medir piso"],oo.map(r=>[r.nombre+"\n"+r.fecha,r.d3,r.d1,r.p1,r.p7]),{fs:11});
  txt(s,"Los anuncios de cada evento quedan aprobados y en pausa tres días antes, así no dependemos de la revisión de Meta el día del evento. Después de cada evento medimos cuánto vendemos sin promo: ese piso nos dice si el evento sumó o solo adelantó compras.",{x:.6,y:5.3,w:12.1,h:1.2,fontSize:12,color:"4A4A53"})}

 // calendario generado
 SKIP=MODE!=="interno";
 [0,1,2].forEach(j=>{const C=calGen(j),fi=C.items.filter(i=>i.formato!=="Historia");if(!fi.length)return;const sc=sl(`Calendario de ${m[j].toLowerCase()}.`,"Calendario (borrador)");
  tbl(sc,["Día","Formato","Pieza","Pilar · ángulo","Quién la hace"],fi.slice(0,18).map(i=>[String(i.dia),i.formato,i.titulo+(i.idea?": "+i.idea.slice(0,90)+(i.idea.length>90?"…":""):""),i.pilar+(i.angulo?" · "+i.angulo:""),i.produccion]),{fs:fi.length>14?9:10,colW:[.6,1.6,4,4.2,1.7],margin:[2,6,2,6]});
  txt(sc,`Más ${C.items.length-fi.length} secuencias de historias en el mes. ${S.plan&&S.plan.pieces&&S.plan.pieces.length?"Piezas aprobadas del plan de contenido.":"Borrador generado desde la estrategia: social le pone las ideas."}`,{x:.6,y:6.62,w:12.1,h:.3,fontSize:10,color:MUT})});

 // 19 conexión, email, influencers
 SKIP=true;
 if(S.extra.email||S.extra.influencers||S.extra.conexion||A.conexion){s=sl("Contenido, pauta, email e influencers.","Conexión");
  box(s,.6,1.55,3.9,5.25,"Contenido y pauta",A.conexion||S.extra.conexion);box(s,4.7,1.55,3.9,5.25,"Email marketing",S.extra.email||"–");box(s,8.8,1.55,3.9,5.25,"Influencers y UGC",S.extra.influencers||"–")}

 // 20 pendientes
 SKIP=MODE!=="cliente";
 s=sl("Qué necesitamos para arrancar.","Pendientes y próximos pasos");const pe=S.pend.filter(p=>p.tarea);
 if(pe.length)tbl(s,["Pendiente","Responsable","Fecha"],pe.map(p=>[p.tarea,p.resp,p.fecha?new Date(p.fecha+"T12:00:00").toLocaleDateString("es-AR"):""]),{fs:12,h:2.8});
 if(A.proximos_pasos?.length)bul(s,A.proximos_pasos,{x:.6,y:4.7,w:12.1,h:2.1,fontSize:13});

 // cierre
 SKIP=false;
 s=P.addSlide();s.background={color:INK};s.addImage({data:LOGO_B,x:4.67,y:3.2,w:4,h:4*119/700});
 s.addText("Dejanos tus comentarios en esta presentación.",{x:.6,y:4.4,w:12.1,h:.6,fontFace:F,fontSize:16,color:"C4C4CC",align:"center",margin:0});

 return P}
const fname=()=>`Estrategia ${S.trimestre} ${S.anio} - ${(S.cliente||"cliente").replace(/[\\/:*?"<>|]/g,"")}`;
async function pptx(mode="cliente"){if(typeof PptxGenJS==="undefined"){toast("La librería de PPTX todavía no cargó. Probá en unos segundos.");return}
 try{const blob=await buildPptx(mode).write({outputType:"blob"});if(!dl){toast("La descarga no está disponible en esta vista.");return}await dl.save({filename:fname()+(mode==="interno"?" - anexo interno":"")+".pptx",data:blob});toast(mode==="interno"?"Anexo interno descargado.":"Presentación para el cliente descargada.")}
 catch(e){toast(e.code==="declined"?"Descarga cancelada.":"No se pudo descargar: "+(e.message||e.code))}}
const driveId=u=>{const m=String(u||"").match(/(?:folders\/|\/d\/|[?&]id=)([\w-]{15,})/);return m?m[1]:""};
const payloadOf=r=>{let p=r&&(r.payload!==undefined?r.payload:r);if(p&&Array.isArray(p.content)){const t=p.content.find(c=>c.type==="text");if(t){try{return JSON.parse(t.text)}catch(e){return t.text}}}if(typeof p==="string"){try{return JSON.parse(p)}catch(e){}}return p};
async function toSlides(){const st=$("#slSt"),bx=$("#slLink"),b=$("#bSlides");if(!mcp){st.textContent="La conexión con Google Drive no está disponible en esta vista. Descargá el PPTX y subilo a Drive.";return}
 if(typeof PptxGenJS==="undefined"){toast("La librería de PPTX todavía no cargó.");return}
 b.disabled=true;st.textContent="Creando la presentación en Google Slides…";
 try{const b64=await buildPptx().write({outputType:"base64"});const inp={title:fname(),base64Content:b64,contentMimeType:"application/vnd.openxmlformats-officedocument.presentationml.presentation"};const pid=driveId(S.drive);if(pid)inp.parentId=pid;
  const r=await mcp.callTool("Google Drive","create_file",inp);const p=payloadOf(r)||{};const f=p.file||p;const id=f.id||f.fileId;
  if(!id)throw{message:"Drive no devolvió el archivo"};S.slides={id,fecha:new Date().toLocaleString("es-AR")};dirty();
  st.textContent="Listo: la presentación quedó en "+(pid?"la carpeta del cliente":"tu Drive")+".";
  bx.innerHTML=`<a class="pri" style="display:inline-flex;align-items:center;min-height:42px;padding:9px 14px;border-radius:8px;background:#9966FF;color:#161616;font-weight:600;text-decoration:none;margin-top:6px" href="https://docs.google.com/presentation/d/${encodeURIComponent(id)}/edit" target="_blank" rel="noopener">Abrir en Google Slides ↗</a>`}
 catch(e){st.textContent=e.code==="not_granted"?"No se dio permiso para usar Google Drive.":e.code==="server_not_connected"?"Google Drive no está conectado en tu cuenta de Claude. Conectalo en Configuración → Conectores, o descargá el PPTX.":"No se pudo crear: "+(e.message||e.code)+". Probá descargar el PPTX."}
 finally{b.disabled=false}}
async function comments(){const bx=$("#comBox");if(!S.slides?.id){bx.innerHTML='<p class="hint">Primero creá la presentación en Google Slides.</p>';return}if(!mcp){bx.innerHTML='<p class="hint">La conexión con Google Drive no está disponible en esta vista.</p>';return}
 bx.innerHTML='<p class="hint">Leyendo comentarios…</p>';
 try{const r=await mcp.callTool("Google Drive","read_file_content",{fileId:S.slides.id,includeComments:true});let p=payloadOf(r);const t=typeof p==="string"?p:(p&&(p.content||p.text))||JSON.stringify(p,null,1);
  bx.innerHTML='<p class="hint" style="margin-top:10px">Contenido de la presentación con los comentarios del cliente marcados en el texto:</p><pre id="comPre" style="white-space:pre-wrap;background:var(--acc);border-radius:10px;padding:14px;max-height:420px;overflow:auto;font:13px/1.5 inherit"></pre>';$("#comPre").textContent=String(t)}
 catch(e){bx.innerHTML="";const p=document.createElement("p");p.className="hint err";p.textContent="No se pudieron leer: "+(e.message||e.code);bx.appendChild(p)}}

/* ---------- research adjunto ---------- */
const loadJS=u=>new Promise((ok,ko)=>{if(document.querySelector(`script[src="${u}"]`))return ok();const sc=document.createElement("script");sc.src=u;sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)});
async function fileText(f){const ext=f.name.split(".").pop().toLowerCase(),buf=await f.arrayBuffer();
 if(ext==="txt"||ext==="md")return new TextDecoder().decode(buf);
 if(ext==="docx"){await loadJS("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js");return (await mammoth.extractRawText({arrayBuffer:buf})).value}
 if(ext==="pptx"){if(typeof JSZip==="undefined")await loadJS("https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js");const z=await JSZip.loadAsync(buf);const sl=Object.keys(z.files).filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a,b)=>parseInt(a.match(/\d+/))-parseInt(b.match(/\d+/)));let out=[];for(const k of sl){const x=await z.file(k).async("string");out.push((x.match(/<a:t>([^<]*)<\/a:t>/g)||[]).map(t=>t.slice(5,-6)).join(" "))}return out.join("\n\n")}
 if(ext==="pdf"){await loadJS("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js");await loadJS("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");const pdf=await pdfjsLib.getDocument({data:buf}).promise;let out=[];for(let i=1;i<=Math.min(pdf.numPages,40);i++){const c=await (await pdf.getPage(i)).getTextContent();out.push(c.items.map(x=>x.str).join(" "))}return out.join("\n\n")}
 throw{message:"Formato no soportado"}}
async function researchFill(texto,nombre){const st=$("#rSt");texto=String(texto||"").replace(/\s+\n/g,"\n").trim();if(texto.length<40){st.textContent="No encontramos texto en el archivo.";return}
 S.research.adjunto=nombre;S.research.texto=texto.slice(0,30000);dirty();
 if(!sample){st.textContent="Guardamos el texto del research y la IA lo va a usar al redactar. El completado automático de campos no está disponible en esta vista.";return}
 st.textContent="La IA está leyendo el research y completando los campos…";
 const prompt=`Sos estratega de Emisarios, agencia de marketing argentina. Del research de abajo, extraé los datos para estos campos. Español rioplatense, frases concretas, sin inventar nada que no esté en el texto: si un dato no aparece, dejá el campo vacío ("" o []).
Devolvé SOLO un JSON: {"publico":"","personas":[{"nombre":"","quien":"","dolor":"","motivacion":""}],"producto":"","propuesta":"","personalidad":"","tono":"","nodecir":"","diferenciales":"","competencia":[{"nombre":"","ig":"","fuerte":"","debil":""}]}
RESEARCH (${nombre}):
${S.research.texto}`;
 try{const r=await sample.json(prompt,{modelTier:"default"});let k=0;["publico","producto","propuesta","personalidad","tono","nodecir","diferenciales"].forEach(f=>{if(r[f]){S.research[f]=r[f];k++}});
  ["personas","competencia"].forEach(f=>{const v=(r[f]||[]).filter(x=>x&&Object.values(x).some(Boolean));if(v.length){S.research[f]=v;k++}});
  renderSec("research");derive();dirty();toast(`Completamos ${k} campos con el research. Revisalos.`)}
 catch(e){st.textContent=e.code==="not_granted"?"No se dio permiso para usar la IA.":"No se pudieron completar los campos: "+(e.message||e.code)}}
async function researchFile(f){const st=$("#rSt");st.textContent="Leyendo "+f.name+"…";try{await researchFill(await fileText(f),f.name)}catch(e){st.textContent="No se pudo leer el archivo: "+(e.message||e)}}
async function researchLink(){const st=$("#rSt"),u=$("#rLink").value,id=driveId(u);if(!id){st.textContent="Ese link no parece de Drive.";return}if(!mcp){st.textContent="La conexión con Google Drive no está disponible en esta vista. Descargá el archivo y adjuntalo.";return}
 st.textContent="Leyendo el archivo de Drive…";try{const r=await mcp.callTool("Google Drive","read_file_content",{fileId:id});const p=payloadOf(r);const t=typeof p==="string"?p:(p&&(p.content||p.text))||JSON.stringify(p);await researchFill(t,"archivo de Drive")}
 catch(e){st.textContent=e.code==="server_not_connected"?"Google Drive no está conectado en tu cuenta de Claude.":"No se pudo leer: "+(e.message||e.code)}}
document.addEventListener("change",e=>{if(e.target.id==="rFile"&&e.target.files[0])researchFile(e.target.files[0])});
document.addEventListener("drop",e=>{const d=e.target.closest&&e.target.closest("#rDrop");if(d){e.preventDefault();d.classList.remove("over");if(e.dataTransfer.files[0])researchFile(e.dataTransfer.files[0])}});
document.addEventListener("dragover",e=>{const d=e.target.closest&&e.target.closest("#rDrop");if(d){e.preventDefault();d.classList.add("over")}});


document.addEventListener("focusout",e=>{if(e.target.closest&&e.target.closest("#funBox"))setTimeout(derive,0)});
/* ---------- diálogos accesibles ---------- */
new MutationObserver(()=>{const m=$("#fbM");if(!m.hidden){const d=m.querySelector(".modal");if(d){d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");const h=d.querySelector("h3,h2");if(h){h.id=h.id||"dlgT";d.setAttribute("aria-labelledby",h.id)}if(!d.contains(document.activeElement)){const f=d.querySelector("textarea,input,button.pri,button");if(f)f.focus()}}}}).observe($("#fbM"),{attributes:true,childList:true});
document.addEventListener("keydown",e=>{const m=$("#fbM");if(e.key==="Escape"){if(!m.hidden){m.hidden=true;e.preventDefault();return}if(drawerId){drawerId=null;curaRes=null;renderDrawer();e.preventDefault()}return}
 if(e.key==="Tab"){const box=!m.hidden?m.querySelector(".modal"):(drawerId?$("#drawer"):null);if(!box)return;const f=[...box.querySelectorAll("button,input,select,textarea,a[href]")].filter(x=>!x.disabled&&x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){z.focus();e.preventDefault()}else if(!e.shiftKey&&document.activeElement===z){a.focus();e.preventDefault()}}});
/* ---------- inicio ---------- */
function seedEjemplo(){try{armarMes(0,true);const ts=Date.now();const IDS={"Prueba social":"Una clienta real cuenta cómo le funcionó en su entrenamiento; persona a cámara en el primer segundo.","Conversión / venta":"El producto en uso, el beneficio en una frase y cierre con link a la tienda.","Producto / servicio":"Detalle del producto en movimiento: tela, costuras y calce, una característica por plano.","Educativo":"Un tip concreto de entrenamiento en 3 pasos, con el producto puesto sin venderlo.","Comunidad / entretenimiento":"Tendencia del momento adaptada al equipo de la marca, sonido en tendencia.","Institucional / marca":"Detrás de escena del equipo armando los pedidos de la semana."};S.plan.pieces.filter(p=>p.j===0).forEach(p=>{if(p.formato!=="Historia"&&!p.idea)p.idea=IDS[p.pilar]||"Gancho en el primer segundo, una sola idea y cierre con el paso siguiente.";p.estado="aprobada";p.aprob={by:"",ts}});S.mesT=[S.plan.pieces.filter(p=>p.j===0&&p.formato!=="Historia").map((p,k)=>({id:"T-ej"+k,pilar:p.pilar,formato:p.formato,angulo:p.angulo||"",tema:p.titulo,fuente:p.produccion==="Audiovisual"?"Jornada Showroom":p.produccion==="Creador"?"Jornada Clientas entrenando":"",insp:""})),[],[]];
 let r=7;const rnd=()=>(r=(r*9301+49297)%233280)/233280;const base={Reel:2600,Carrusel:1400,"Carrusel dinámico":1300,"Estático":520,"IA generativa":1700,"Coautoría":2300};const pf={"Prueba social":1.7,"Producto / servicio":1.1,"Conversión / venta":.9,"Institucional / marca":.6,"Educativo":1,"Comunidad / entretenimiento":1.3};
 const items=calGen(0).items.filter(i=>i.id&&i.formato!=="Historia"),c=ciclo(0);
 c.posts=items.slice(0,items.length-2).map((i,k)=>{const reach=Math.round((base[i.formato]||1000)*(pf[i.pilar]||1)*(.8+.4*rnd())),er=(i.pilar==="Prueba social"?.055:.03)+.02*rnd();return {id:"ej-"+k,fecha:i.fecha,hora:19,formato:i.formato==="IA generativa"?"Estático":i.formato==="Carrusel dinámico"?"Carrusel":i.formato,reach,views:Math.round(reach*(i.formato==="Reel"?2.4:1.3)),eng:Math.round(reach*er),saves:Math.round(reach*er*.25),shares:Math.round(reach*er*.12),link:"",pieza:"",pilar:""}});
 c.fuente="Datos de ejemplo";c.leido=new Date().toISOString();c.totales={followers:18950,reach:61200,views:118400,interactions:2310};c.novedades="El cliente sumó la línea de calzas térmicas para febrero. Se cortó stock de la remera dry-fit talle M durante una semana.";c.cliente="Le gustaron mucho los testimonios de clientas. Pidió menos placas con precio.";c.cambios=["Producto o servicio nuevo","Problema de stock"];matchPosts(0)}catch(e){}}
function offlineBackup(){try{const b=JSON.parse(localStorage.getItem("em-backup")||"null");if(b&&b.S&&b.S.cliente&&!b.S.ejemplo){S=Object.assign(blank(),b.S);migrate();renderAll();toast("Sin conexión a la base: abrimos tu última copia de este navegador.")}}catch(e){}}
/* ---------- v2: Inicio, mapa de la marca y lo que funciona ---------- */
const saludo=()=>{const h=new Date().getHours();return h<6?"Buenas noches":h<13?"Buen día":h<20?"Buenas tardes":"Buenas noches"};
const nom1=()=>((meName||"").trim().split(/\s+/)[0])||"";
const NODOS=[
 ["base","Cliente y equipo","Tipo de marca, redes, carpeta y equipo",()=>[S.cliente,S.drive,S.tipo,(S.cont.redes||[]).length,S.equipo.pm]],
 ["prev","Lo que ya pasó","Números y lectura del trimestre anterior",()=>[S.prev.inversion,S.prev.resultados,S.prev.funciono,S.prev.nofunciono]],
 ["research","Público y marca","Personas, propuesta, tono y competencia",()=>[S.research.publico,S.research.personas.some(p=>p.nombre),S.research.propuesta||S.research.producto,S.research.tono||S.research.personalidad,S.research.competencia.some(c=>c.nombre)]],
 ["obj","Objetivos y números","Meta del trimestre, foco por mes, ticket e inversión",()=>[S.obj.negocio,...S.obj.meses.map(m=>m.foco),S.pauta.ticket,S.pauta.margen,S.pauta.inv.some(Boolean)]],
 ["prod","Productos y fechas","Qué se empuja cada mes y las fechas clave",()=>[S.productos.some(p=>p.nombre),S.eventos.some(e=>e.nombre)]],
 ["lanz","Proyectos","Lanzamientos, campañas, series y eventos",()=>[S.lanz.some(l=>l.nombre),S.lanz.some(l=>l.nombre&&l.fecha)]],
 ["cont","Plan de contenido","Volumen, pilares y ángulos según el tipo de marca",()=>[S.cont.planBase&&S.cont.planBase.tipo===S.tipo,S.cont.pil.length>=3,(S.cont.dias||[]).length]],
 ["crea","Jornadas y quién aparece","Jornadas por mes, generadores y creadores",()=>[(S.cont.jornadas||[]).some(r=>r.nombre||r.resuelve),meses().every(mm=>(S.cont.jornadas||[]).some(r=>r.mes===mm)),S.crea.creadores.some(c=>c.nombre)]],
 ["pauta","Pauta","Plataformas, evento y costo objetivo",()=>[S.pauta.plats.length,(S.pauta.eventos||[]).length||S.pauta.evento,S.pauta.cpr.some(Boolean)]],
 ["cpauta","Creativos y protocolo","Qué creativos pide la pauta y cuándo se corta",()=>[S.cpauta.rows.some(r=>r.cant),filled(S.proto.sem.map(r=>r.hoy))]],
 ["gen","Presentación","Textos con IA, aprobación y descarga",()=>[!!S.ai,!!S.aprobada]]];
const nodoPct=nd=>{const c=nd[3]();return Math.round(c.filter(Boolean).length/c.length*100)};
const NODOS_M=()=>NODOS.filter(x=>MARCA_IDS.includes(x[0]));const marcaPct=()=>{const L=NODOS_M();return Math.round(L.reduce((a,nd)=>a+nodoPct(nd),0)/L.length)};
function goSub(sub){go(sub);setTimeout(()=>{const sx=SECS.find(x=>x[0]===sub);if(!sx)return;const h=[...document.querySelectorAll(`#s-${stepOf(sub)} .subhd h2, #s-${stepOf(sub)} .shd h1`)].find(x=>x.textContent.replace(/\.$/,"")===sx[1]);if(h&&h.closest(".subhd"))h.scrollIntoView({block:"start",behavior:"smooth"})},60)}
let mapaSel=null;
/* ---------- v3: obligatorios (una sola fuente para asteriscos, progreso, avisos y aprobación) ---------- */
const REQ=[
 {s:"base",k:"cliente",l:"Nombre del cliente",msg:"Falta el nombre del cliente.",ok:()=>!!String(S.cliente||"").trim()},
 {s:"base",k:"drive",l:"Carpeta de Drive",msg:"Falta la carpeta de Drive del cliente.",ok:()=>!!String(S.drive||"").trim()},
 {s:"base",k:"__redes",l:"Plataformas contratadas",msg:"No hay plataformas contratadas.",ok:()=>(S.cont.redes||[]).length>0},
 {s:"prev",when:()=>!S.prev.primera,k:"prev.inversion",l:"Inversión anterior",msg:"Falta la inversión del trimestre anterior.",ok:()=>!!S.prev.inversion},
 {s:"prev",when:()=>!S.prev.primera,k:"prev.resultados",l:"Resultados anteriores",msg:"Faltan los resultados del trimestre anterior.",ok:()=>!!S.prev.resultados},
 {s:"prev",when:()=>!S.prev.primera,k:"prev.funciono",l:"Qué funcionó",msg:"Falta qué funcionó el trimestre anterior.",ok:()=>!!String(S.prev.funciono||"").trim()},
 {s:"prev",when:()=>!S.prev.primera,k:"prev.nofunciono",l:"Qué no funcionó",msg:"Falta qué no funcionó el trimestre anterior.",ok:()=>!!String(S.prev.nofunciono||"").trim()},
 {s:"research",k:"research.publico",l:"Público objetivo",msg:"Falta el público objetivo.",ok:()=>!!String(S.research.publico||"").trim()},
 {s:"research",k:"research.producto",l:"Producto o servicio",msg:"Falta el producto o servicio.",ok:()=>!!String(S.research.producto||"").trim()},
 {s:"research",k:"research.propuesta",l:"Propuesta de valor",msg:"Falta la propuesta de valor.",ok:()=>!!String(S.research.propuesta||"").trim()},
 {s:"crea",k:"__jor",l:"Jornadas de contenido",msg:"Faltan las jornadas de contenido de algún mes (cuántas y quién las hace).",ok:()=>meses().every(mm=>(S.cont.jornadas||[]).some(r=>r.mes===mm&&(r.nombre||r.resuelve)))},
 {s:"obj",k:"obj.negocio",l:"Objetivo del trimestre",msg:"Falta el objetivo de negocio del trimestre.",ok:()=>!!String(S.obj.negocio||"").trim()},
 {s:"obj",k:"pauta.margen",l:"Margen",msg:"E-commerce sin margen: no se puede calcular el costo máximo por venta ni el ROAS de equilibrio.",ok:()=>!!S.pauta.margen,when:()=>S.tipo==="ecommerce"},
 {s:"cierre",k:"__pend",l:"Un pendiente con fecha",msg:"Falta al menos un pendiente del cliente con fecha.",ok:()=>S.pend.some(p=>p.tarea&&p.fecha)}];
const reqOn=r=>!r.when||r.when();
const isReq=k=>REQ.some(r=>r.k===k&&reqOn(r));
const reqOf=sid=>REQ.filter(r=>r.s===sid&&reqOn(r));
const reqMiss=sid=>reqOf(sid).filter(r=>!r.ok());
const reqAll=ids=>{const L=REQ.filter(r=>reqOn(r)&&(!ids||ids.includes(r.s)));return {tot:L.length,ok:L.filter(r=>r.ok()).length,miss:L.filter(r=>!r.ok())}};
/* estado de un paso: ok si sus obligatorios están; si no tiene, ok cuando ya tiene algo cargado */
function stepInfo(id){const st=STEPS.find(x=>x[0]===id),rq=reqOf(id),ms=rq.filter(r=>!r.ok()),nd=NODOS.find(x=>x[0]===id),q=nd?nodoPct(nd):null,touched=st?stepState(st)!=="":false;return {rq,ms,q,touched,ok:rq.length?!ms.length:q!=null?q===100:stepState(st)==="ok"}}
const fieldEl=k=>k==="__jor"?(document.querySelector('#s-crea [data-k^="cont.jornadas."]')||document.querySelector('#s-crea [data-add="cont.jornadas"]')):k==="__redes"?document.querySelector("#s-base [data-red]"):k==="__pend"?(document.querySelector('#s-cierre [data-k^="pend."]')||document.querySelector('#s-cierre [data-add="pend"]')):document.querySelector(`#main [data-k="${CSS.escape(k)}"]`);
function markField(el,bad){const lab=el&&el.closest("label.f");if(!lab)return;lab.classList.toggle("bad",bad);el.setAttribute("aria-invalid",bad?"true":"false");const m=lab.querySelector(".ferr");if(m)m.textContent=bad?"Completalo para poder presentar la estrategia.":""}
function goField(k){const r=REQ.find(x=>x.k===k);if(!r)return;go(r.s);setTimeout(()=>{const el=fieldEl(k);if(!el)return;const d=el.closest("details");if(d)d.open=true;el.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});el.focus({preventScroll:true});if(!/^__/.test(k)&&!String(el.value||"").trim())markField(el,true)},80)}
const falta=n=>`${n} ${n===1?"dato":"datos"}`;
R.mapa=()=>{const A=reqAll(MARCA_IDS),pct=A.tot?Math.round(A.ok/A.tot*100):100,first=A.miss[0],nom=esc(S.cliente||"la marca");
 const fila=(id,i)=>{const st=STEPS.find(x=>x[0]===id),I=stepInfo(id),nd=NODOS.find(x=>x[0]===id),q=nd?nodoPct(nd):0;
  const est=I.ms.length?`<span class="mk-st miss">${I.ms.length===1?"Falta 1":"Faltan "+I.ms.length}</span>`:I.ok?`<span class="mk-st ok">Listo</span>`:q?`<span class="mk-st">Empezado</span>`:`<span class="mk-st">Sin cargar</span>`;
  return `<li class="mk-i${I.ms.length?" miss":I.ok?" ok":""}"><button type="button" class="mk-row" data-gosub="${id}"><i class="mk-n" aria-hidden="true">${I.ok?"✓":i+1}</i><span class="mk-t"><b>${esc(st[1])}</b><small>${esc(st[4])}</small></span><span class="mk-bar" title="${q}% cargado" aria-label="${q}% cargado"><i style="width:${q}%"></i></span>${est}</button>${I.ms.length?`<p class="mk-f">Para presentar falta: ${I.ms.map(r=>`<button type="button" class="lnk" data-gofield="${r.k}">${esc(r.l)}</button>`).join(", ")}.</p>`:""}</li>`};
 return `<div class="shd"><p class="ov">Marca</p><h1>Lo que sabemos de ${nom}.</h1><p class="lead">Con esto se arman el plan y la presentación. Lo marcado con * es lo único que frena; lo demás suma detalle.</p></div>
 <section class="mk-hero"><div class="mk-ring" style="--p:${pct}" role="img" aria-label="${A.ok} de ${A.tot} datos obligatorios de la marca"><span><b>${A.ok}</b><small>de ${A.tot}</small></span></div>
 <div class="mk-ht"><h2>${A.miss.length?`Faltan ${falta(A.miss.length)} de la marca.`:`La marca tiene todo lo necesario.`}</h2><p>${A.miss.length?`Arrancá por ${esc(STEPS.find(x=>x[0]===first.s)[1].toLowerCase())}: te llevamos directo al campo.`:`Revisá el detalle si querés sumar contexto, o seguí con el plan del trimestre.`}</p>
 <div class="mk-ha">${first?`<button type="button" class="pri" data-gofield="${first.k}">Completar: ${esc(first.l)}</button><button type="button" class="sm" data-gosub="planq">Ver el plan</button>`:`<button type="button" class="pri" data-gosub="planq">Seguir con el plan</button>`}${S.aprobada?`<span class="tg e-aprobada">Aprobada · versión ${S.version||1}</span>`:""}</div></div></section>
 <ol class="mk-list">${MARCA_IDS.map(fila).join("")}</ol>`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-gofield]");if(b){e.preventDefault();goField(b.dataset.gofield)}});
/* validación en línea: al salir de un obligatorio vacío se marca; al escribir se limpia */
document.addEventListener("focusout",e=>{const el=e.target;if(!el.dataset||!el.dataset.k||!el.closest("label.f.req"))return;markField(el,!String(el.value||"").trim())});
document.addEventListener("input",e=>{const el=e.target;if(el.dataset&&el.dataset.k&&el.closest("label.f.bad")&&String(el.value||"").trim())markField(el,false)});
function proximas(n){const P=(S.plan?.pieces||[]).filter(p=>p.fecha&&p.estado!=="descartada"&&p.origen!=="Pauta").sort((a,b)=>a.fecha.localeCompare(b.fecha));const hoy=ymd(new Date()),fut=P.filter(p=>p.fecha>=hoy);return (fut.length?fut:P.filter(p=>p.j===planMes)).slice(0,n)}
function miRol(){const me=nom1().toLowerCase();if(!me)return "";const E=S.equipo||{};return ["pm","social","paid","diseno","audiovisual"].find(k=>(E[k]||"").toLowerCase().split(/\s+/)[0]===me)||""}
function sigue(){const out=[],j=planMes,m=meses(),P=(S.plan?.pieces||[]).filter(p=>p.j===j&&p.origen!=="Pauta"),me=nom1().toLowerCase(),rol=miRol();
 if(rol==="diseno"||rol==="audiovisual"){const K=rol==="diseno"?"Diseño":"Audiovisual",mias=P.filter(p=>p.produccion===K&&p.estado==="aprobada"&&!p.final),cp=rol==="diseno"?S.cpauta.rows.filter(r=>r.origen==="Pedido a diseño").reduce((a,r)=>a+n(r.cant),0):0;out.push({k:"Tu semana",t:`${mias.length} ${mias.length===1?"pieza":"piezas"} para producir`,s:`${m[j]}${cp?` · más ${cp} creativos de pauta`:""}`,a:`data-prodk="${K}"`})}
 const tot=marcaPct();if(tot<100){const nd=NODOS.find(x=>nodoPct(x)<100);out.push({k:"Estrategia",t:`Completar ${nd[1].toLowerCase()}`,s:`La marca está al ${tot}%`,a:`data-gosub="${nd[0]}"`,v:tot})}
 if(!armado(j))out.push({k:"Contenido",t:`Armar ${m[j].toLowerCase()}`,s:"Se arma solo desde la estrategia",a:`data-armar="${j}"`});
 else{const pend=P.filter(p=>p.estado==="propuesta"||p.estado==="pedida").length;if(pend)out.push({k:"Aprobación",t:`${pend} ${pend===1?"pieza":"piezas"} por aprobar`,s:`${m[j]} · ${isPM()?"te toca aprobar":"pedí la aprobación"}`,a:`data-gomod="plan"`});
  const prod=P.filter(p=>p.estado==="aprobada"&&!p.final&&p.formato!=="Historia").length;if(prod)out.push({k:"Producción",t:`${prod} ${prod===1?"pieza":"piezas"} para producir`,s:"Diseño, audiovisual y social",a:`data-gomod="prodq"`});}
 if(j>0&&armado(j-1)&&!ciclo(j-1).cerrado)out.push({k:"Resultados",t:`Cerrar ${m[j-1].toLowerCase()}`,s:"Sus aprendizajes entran al mes siguiente",a:`data-gomes="${j-1}"`});
 else if(armado(j)&&!ciclo(j).cerrado)out.push({k:"Resultados",t:`Ver qué funciona en ${m[j].toLowerCase()}`,s:"Repetir, seguir probando o no repetir",a:`data-gomes="${j}"`});
 if(out.length<4)out.push({k:"Ideas",t:"Proponer ideas con IA",s:"Para las piezas sin idea del mes",a:`data-gomod="plan"`});
 return out.slice(0,4)}
R.inicio=()=>{const j=planMes,m=meses(),P=(S.plan?.pieces||[]).filter(p=>p.j===j&&p.origen!=="Pauta"),apr=P.filter(p=>p.estado==="aprobada").length,E=estim()[j]||{},prox=proximas(8),ideas=(S.ideas||[]).filter(i=>!i.usada);
 return `<div class="hero"><div class="hero-in"><p class="hero-ctx">${esc(S.cliente||"Estrategia sin nombre")} · ${S.trimestre} ${esc(S.anio)}</p><h1>${saludo()}${nom1()?", "+esc(nom1()):""}.</h1><p class="hero-sub">¿Qué movemos hoy?</p>
 <form class="ideabox" id="ideaF"><input id="ideaT" autocomplete="off" placeholder="Escribí una idea o pegá un link de referencia" aria-label="Idea o link"><button type="submit" class="vio" aria-label="Guardar idea">→</button></form>
 <div class="hero-chips">${[["plan","Armar el mes"],["ideasIA","Ideas con IA"],["cal","Ver calendario"],["mes","Qué funciona"],["gen","Presentación"]].map(([k,l])=>`<button type="button" class="hchip" data-hq="${k}">${l}</button>`).join("")}</div></div></div>
 <div class="istats">${[["Estrategia",marcaPct()+"%","completa"],[m[j],P.length?`${apr}/${P.length}`:"—",P.length?"piezas aprobadas":"sin armar"],["Próximas",prox.length?String(prox.length):"—","publicaciones en agenda"],["ROAS estimado",E.roas?fmt(E.roas,1):"—",E.be?`equilibrio ${fmt(E.be,1)}`:"cargá margen y costo"]].map(([l,v,s],i)=>`<div class="ist${i===3&&E.roas&&E.be?(E.roas>=E.be?" up":" dn"):""}"><span>${esc(l)}</span><b>${v}</b><small>${esc(s)}</small></div>`).join("")}</div>
 <h2 class="ih">Lo que sigue.</h2><div class="isig">${sigue().map(x=>`<button type="button" class="sig" ${x.a}><span class="tg">${esc(x.k)}</span><b>${esc(x.t)}</b><small>${esc(x.s)}</small>${x.v!=null?`<div class="bar"><i style="width:${x.v}%"></i></div>`:""}</button>`).join("")}</div>
 ${ideas.length?`<h2 class="ih">Banco de ideas.</h2><div class="iideas">${ideas.slice(-8).reverse().map(i=>`<div class="idea"><p>${esc(i.t)}</p>${i.link?`<a href="${esc(i.link)}" target="_blank" rel="noopener">Ver referencia</a>`:""}<div><button type="button" class="sm" data-ideausar="${esc(i.id)}">Hacerla pieza</button><button type="button" class="sm" data-ideadel="${esc(i.id)}" aria-label="Borrar idea">×</button></div></div>`).join("")}</div>`:""}
 <h2 class="ih">Próximas publicaciones.</h2>${prox.length?`<div class="istrip">${prox.map(p=>{const d=new Date(p.fecha+"T12:00:00");return `<button type="button" class="itile f-${FMT_COD[p.formato]||"IMG"}" data-gopiece="${esc(p.id)}">${p.final&&/^https:/.test(p.final)&&/\.(png|jpe?g|webp|gif)/i.test(p.final)?`<img src="${esc(p.final)}" alt="">`:""}<span class="itd"><b>${d.getDate()}</b>${d.toLocaleDateString("es-AR",{month:"short"})}</span><span class="itf">${esc(p.formato)}</span><b class="itt">${esc(p.titulo)}</b><small>${esc(PROD_OLD[p.produccion]||p.produccion)} · ${esc(P_EST[p.estado]||p.estado)}</small></button>`}).join("")}</div>`:`<p class="hint">Cuando armes el mes, acá aparecen las próximas publicaciones.</p>`}`};
function addIdea(t){t=t.trim();if(!t)return;const link=(t.match(/https?:\/\/\S+/)||[""])[0],txt=t.replace(link,"").trim()||"Referencia: "+link.replace(/^https?:\/\/(www\.)?/,"").slice(0,60);S.ideas=S.ideas||[];S.ideas.push({id:"I-"+Date.now().toString(36),t:txt,link,ts:Date.now(),por:meName||""});dirty();renderSec("inicio");toast("Idea guardada en el banco. Pasala a pieza cuando quieras.")}
function ideaAPieza(id){const i=(S.ideas||[]).find(x=>x.id===id);if(!i)return;const j=planMes;if(!armado(j)){toast(`Primero armá ${meses()[j].toLowerCase()}: la idea queda en el banco.`);return}const f=/carrusel/i.test(i.t)?"Carrusel":/historia|story/i.test(i.t)?"Historia":/est[aá]tico|placa/i.test(i.t)?"Estático":"Reel";
 const p={id:"M-"+Date.now().toString(36),j,formato:f,pilar:S.cont.pil[0]||"",angulo:"",produccion:prodDefOf(f)||"Social",destino:"Orgánico",titulo:i.t.slice(0,70),idea:i.t,como:"",refs:i.link||"",origen:"Manual",proyecto:"",etapa:"",fecha:"",estado:"propuesta",ed:true};S.plan.pieces.push(p);i.usada=true;dirty();go("plan");renderSec("plan");drawerId=p.id;renderDrawer()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-clk]");if(b){const t=document.getElementById(b.dataset.clk);t&&t.click()}});
document.addEventListener("submit",e=>{if(e.target.id==="ideaF"){e.preventDefault();addIdea($("#ideaT").value)}});
document.addEventListener("click",e=>{const pk=e.target.closest("[data-prodk]");if(pk){prodF=pk.dataset.prodk;go("prodq");return}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-nodo],[data-gosub],[data-hq],[data-ideausar],[data-ideadel],[data-armar],[data-gomod]:not([data-setmes])");if(!b)return;const d=b.dataset;
 if(d.nodo){mapaSel=d.nodo;renderSec("mapa");return}if(d.gosub){goSub(d.gosub);return}
 if(d.ideausar){ideaAPieza(d.ideausar);return}if(d.ideadel){S.ideas=(S.ideas||[]).filter(x=>x.id!==d.ideadel);dirty();renderSec("inicio");return}
 if(d.armar!=null){setMes(+d.armar);go("plan");return}
 if(d.gomod){go(d.gomod);return}
 if(d.hq){const q=d.hq;if(q==="ideasIA"){go("plan");setTimeout(()=>$("#pIdeas")?.click(),80)}else if(q==="mes"){setMes(planMes);go("mes")}else if(q==="gen")goSub("gen");else go(q)}});
const metaNum=t=>{const m=String(t||"").replace(/\./g,"").match(/\d+/);return m?+m[0]:0};
R.planq=()=>{const m=meses(),E=estim(),NC=negCalc(),U=evU(),ct=contrib(),tk=n(S.pauta.ticket),pb=S.cont.planBase,FF=[...FEED,"Coautoría"],feed=FF.reduce((a,f)=>a+n((S.cont.tot[f]||[])[0]),0),fm=funMix(0),ck=checks(),err=ck.filter(x=>x[0]==="err"),warn=ck.filter(x=>x[0]==="warn");
 const sp=S.pauta.split||{},ev=evPrin(),cap=t=>t?t[0].toUpperCase()+t.slice(1):"";
 const M=m.map((mm,j)=>{const meta=metaNum(S.obj.meses[j].meta),est=Math.round(E[j].res||0),eq=U[2]?Math.ceil(NC[j].ventasEq||0):0;return {mm,j,foco:S.obj.meses[j].foco,meta,est,eq,llega:!meta||!est?null:est>=meta*.9}});
 const noLl=M.filter(x=>x.llega===false),sMeta=M.reduce((a,x)=>a+x.meta,0),sEst=M.reduce((a,x)=>a+x.est,0),inv=S.pauta.inv.reduce((a,x)=>a+n(x),0);
 const st=err.length?{c:"miss",t:`Faltan ${falta(err.length)} para presentar`,s:err.slice(0,2).map(x=>esc(x[1])).join(" "),b:`<button type="button" class="pri" data-gosub="cierre">Ver qué falta</button>`}
  :noLl.length?{c:"aviso",t:"Se puede presentar, con un aviso",s:`En ${noLl.map(x=>x.mm.toLowerCase()).join(" y ")} la pauta estima menos que la meta. Revisá inversión o costo objetivo, o bajá la meta.`,b:`<button type="button" class="sm" data-gosub="pauta">Revisar la pauta</button><button type="button" class="pri" data-gosub="cierre">Armar la presentación</button>`}
  :{c:"ok",t:"Lista para presentar",s:warn.length?`${warn.length} ${warn.length===1?"aviso":"avisos"} menores para revisar en Presentación.`:"Sin avisos.",b:`<button type="button" class="pri" data-gosub="cierre">${S.aprobada?"Ver presentación":"Armar la presentación"}</button>`};
 const mes=x=>{const w=x.meta?Math.min(100,Math.round(x.est/x.meta*100)):0;return `<article class="pqm${x.llega===false?" no":x.llega?" si":""}"><header><h3>${esc(x.mm)}</h3>${x.llega===null?`<span class="pqtag">Sin datos</span>`:x.llega?`<span class="pqtag si">✓ Llega</span>`:`<span class="pqtag no">▼ No llega</span>`}</header><p class="pqm-f">${x.foco?esc(x.foco):`<button type="button" class="lnk" data-gosub="obj">Cargar el foco del mes</button>`}</p>
  <div class="pqm-n"><div><small>Meta</small><b>${x.meta||"–"}</b></div><div><small>Estima la pauta</small><b>${x.est||"–"}</b></div>${U[2]?`<div><small>Para no perder</small><b>${x.eq||"–"}</b></div>`:""}</div>
  <div class="pqm-bar" role="img" aria-label="${x.meta?`La pauta estima ${w}% de la meta`:"Sin meta cargada"}"><i style="width:${w}%"></i></div><small class="pqm-u">${esc(U[1])}</small></article>`};
 const goal=S.obj.negocio?esc(S.obj.negocio)+(!/[.!?]$/.test(S.obj.negocio)?".":""):"";
 return `<div class="shd pq-h"><p class="ov">${S.trimestre} ${esc(S.anio)}</p><h1>Plan del trimestre.</h1>${goal?`<p class="lead"><b>Objetivo:</b> ${goal}</p>`:`<p class="lead">Falta el objetivo del trimestre. <button type="button" class="lnk" data-gofield="obj.negocio">Escribirlo ahora</button></p>`}</div>
 <div class="pq-st ${st.c}" role="status"><div><b>${st.t}</b><small>${st.s}</small></div><div class="pq-sta">${st.b}</div></div>
 <section class="pq-nums" aria-label="El trimestre en números"><div><small>Inversión del trimestre</small><b>${inv?money(inv):"–"}</b></div><div><small>Meta del trimestre</small><b>${sMeta||"–"}</b><em>${esc(U[1])}</em></div><div><small>Estima la pauta</small><b>${sEst||"–"}</b><em class="${sMeta&&sEst?(sEst>=sMeta*.9?"up":"dn"):""}">${sMeta&&sEst?`${sEst>=sMeta?"▲":"▼"} ${Math.round(sEst/sMeta*100)}% de la meta`:esc(U[1])}</em></div><div><small>${U[2]?"Costo máximo por venta":"ROAS de equilibrio"}</small><b>${U[2]?(tk&&ct?money(tk*ct/100):"–"):(ct?fmt(100/ct,1):"–")}</b><em>${U[2]&&ct?`ROAS de equilibrio ${fmt(100/ct,1)}`:""}</em></div></section>
 <div class="pq-ms">${M.map(mes).join("")}</div>
 <div class="pq">
 <section class="pqc"><header><h2>Contenido.</h2><button type="button" class="sm" data-gosub="cont">Editar</button></header>
  <p class="pq-line"><b>${feed||"–"}</b> piezas de feed y <b>${n((S.cont.tot.Historia||[])[0])||"–"}</b> historias por mes, en <b>${(S.cont.dias||[]).length}</b> días de publicación. ${(()=>{const J=(S.cont.jornadas||[]).filter(r=>r.nombre||r.resuelve);const q=[...new Set(J.map(r=>r.quien).filter(Boolean))];return J.length?`Se produce en <b>${J.length}</b> ${J.length===1?"jornada":"jornadas"} en el trimestre${q.length?` con ${esc(q.slice(0,3).join(", "))}`:""}.`:`<a href="#crea">Faltan las jornadas de contenido.</a>`})()}<small>${pb&&pb.tipo===S.tipo?"Plan base "+NIVELES[pb.nivel].l.toLowerCase():"Sin plan base"}</small></p>
  <div class="chips">${S.cont.pil.map(p=>`<span class="chip on">${esc(p)}</span>`).join("")}</div>
  <div class="funbar" role="img" aria-label="Mix del funnel: ${FUN.map(f=>`${f} ${fm[f]||0}%`).join(", ")}">${FUN.map(f=>`<i style="flex:${fm[f]||0.01}" title="${f} ${fm[f]}%"><span>${f} ${fm[f]}%</span></i>`).join("")}</div><p class="hint">Meta del plan base: ${FUN.map(f=>`${f} ${n(S.cont.funMeta?.[f])}%`).join(", ")}.</p></section>
 <section class="pqc"><header><h2>Pauta.</h2><button type="button" class="sm" data-gosub="pauta">Editar</button></header>
  <p class="pq-line">Optimiza a <b>${esc(ev)}</b>.<small>${cap(U[0])} objetivo: ${S.pauta.cpr.some(Boolean)?m.map((mm,j)=>`${mm.slice(0,3)} ${S.pauta.cpr[j]?money(n(S.pauta.cpr[j])):"–"}`).join(", "):"sin cargar"}</small></p>
  <div class="splitbar" role="img" aria-label="Estructura: testing ${n(sp.tst)}%, escalado ${n(sp.esc)}%, promos ${n(sp.prm)}%"><i style="flex:${n(sp.tst)||1}">Testing ${n(sp.tst)}%</i><i style="flex:${n(sp.esc)||1}">Escalado ${n(sp.esc)}%</i><i style="flex:${n(sp.prm)||1}">Promos ${n(sp.prm)}%</i></div>
  <div class="pqlinks"><button type="button" class="lnk" data-gosub="cpauta">Creativos de pauta (${S.cpauta.rows.reduce((a,r)=>a+n(r.cant),0)} por mes)</button><button type="button" class="lnk" data-gosub="proto">Protocolo</button></div></section>
 </div>`};
function metaHTML(j,T,P,items){const ig=(S.obj.socialP||{}).Instagram||{},g=(k)=>n(((ig[k]||{}).m||[])[j]),it=[];
 const add=(l,real,meta,fm)=>{if(!meta||real==null)return;const ok=real>=meta;it.push(`<div class="mt ${ok?"up":"dn"}"><span>${l}</span><b>${fm(real)}</b><small>${ok?"▲":"▼"} meta ${fm(meta)} · ${Math.round(real/meta*100)}%</small></div>`)};
 add("Seguidores totales",T.followers,g("total"),nfm);add("Alcance del mes",T.reach,g("alcance"),nfm);add("Publicadas",P.length,items.length,x=>String(x));
 return it.length?`<div class="metas"><p class="ov">Contra la meta</p><div>${it.join("")}</div></div>`:""}
/* ---------- inspiraciones de contenido y guiones ---------- */
const parseLoose=t=>{if(t&&typeof t==="object")return t;t=String(t||"");try{return JSON.parse(t)}catch(e){}const a=t.indexOf("{");if(a<0)return null;for(let b=t.lastIndexOf("}");b>a;b=t.lastIndexOf("}",b-1)){try{return JSON.parse(t.slice(a,b+1))}catch(e){}}return null};
const igPay=r=>{const c=r&&r.result?r.result:r;if(c&&Array.isArray(c.content)){for(const x of c.content){if(x.type==="text"){const o=parseLoose(x.text);if(o)return o}}}return parseLoose(payloadOf(r))};
let inspBusy=false,inspTr=true,inspSel=new Set(),guionBusy=new Set(),GUION_MET="",inspOpen=null;
const igCode=u=>{const m=String(u||"").match(/instagram\.com\/(?:[^/]+\/)?(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/i);return m?m[1]:""};
const esIG=u=>/^https:\/\/(www\.)?instagram\.com\//i.test(u||"");
const inspDe=j=>(S.insp||[]).filter(x=>x.url&&(x.mes===meses()[j]||x.mes==="Trimestre"));
const inspNom=x=>x.leido&&x.leido.user?"@"+x.leido.user:esIG(x.url)?(igCode(x.url)?"Instagram "+igCode(x.url).slice(0,6):"Instagram"):/tiktok\.com\/@([^/]+)/i.test(x.url)?"TikTok @"+x.url.match(/tiktok\.com\/@([^/]+)/i)[1]:String(x.url).replace(/^https?:\/\/(www\.)?/,"").slice(0,30);
const INSP_EST=x=>x.usada?"En el mes":x.guion?"Con guion":x.leido?"Leída":esIG(x.url)?"Sin leer":"Sin leer (no es Instagram)";
const GUION_F=[["objetivo","Objetivo del contenido"],["formato","Formato"],["target","Target"],["estructura","Estructura narrativa"],["entorno","Entorno"],["gancho_visual","Gancho visual"],["gancho_textual","Gancho textual"],["cta","Call to action"],["trend","Trend / sonido viral"],["produccion","Nivel de producción"],["duracion","Duración"],["responsable","Responsable"]];
const GUION_DEF="Armá un guion para redes de la marca tomando de la inspiración lo que la hace funcionar (estructura, gancho, ritmo, estética), nunca su contenido literal. Completá cada campo de la estructura de guiones de Emisarios: objetivo del contenido, formato, target, estructura narrativa, entorno, gancho visual, gancho textual, call to action, trend o sonido, nivel de producción, duración y responsable. Después escribí el guion: en reels, escena por escena con lo que se ve, lo que se dice y el texto en pantalla, con el gancho en los primeros 2 segundos; en carruseles, slide por slide. Español rioplatense con voseo, sin emojis ni superlativos, respetando el tono y lo que la marca no dice.";
async function loadMet(){if(!db)return;try{const s0=await db.doc("config/guiones").get();if(s0.exists){GUION_MET=(s0.data()||{}).v||"";renderSec("insp")}}catch(e){}}
function addInsp(urls,extra={}){const j=planMes,have=new Set((S.insp||[]).map(x=>x.url.split("?")[0]));let k=0;S.insp=S.insp||[];
 urls.map(u=>u.trim()).filter(u=>/^https:\/\//.test(u)).forEach(u=>{const key=u.split("?")[0];if(have.has(key))return;have.add(key);S.insp.push(Object.assign({id:"N-"+Date.now().toString(36)+k,url:u,mes:meses()[j],pilar:"",formato:"",hook:"",desc:"",por:meName||"",ts:Date.now()},typeof extra==="function"?extra(u):extra));k++});return k}
async function importInspXlsx(f){try{const wb=XLSX.read(await f.arrayBuffer());let k=0;const q=qMonths();
 const cli=normCli(S.cliente),own=wb.SheetNames.filter(sn=>cli&&normCli(sn)&&(cli.includes(normCli(sn))||normCli(sn).includes(cli)));(own.length?own:wb.SheetNames).forEach(sn=>{const rows=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:""});const hi=rows.findIndex(r=>r.some(c=>/^link$/i.test(String(c).trim())));if(hi<0)return;const H=rows[hi].map(c=>String(c).trim().toLowerCase());const col=re=>H.findIndex(h=>re.test(h));
  const cL=col(/^link$/),cF=col(/^formato/),cP=col(/^pilar/),cH=col(/^hook/),cD=col(/^desc/),cFe=col(/^fecha$/);
  rows.slice(hi+1).forEach(r=>{const u=String(r[cL]||"").trim();if(!/^https:\/\//.test(u))return;let mes=meses()[planMes];const fe=r[cFe];if(fe){const d=typeof fe==="number"?new Date(Math.round((fe-25569)*864e5)):new Date(fe);const ix=q.findIndex(x=>x.y===d.getFullYear()&&x.m===d.getMonth());if(ix>=0)mes=meses()[ix]}
   const P=String(r[cP]||"").trim(),Fm=String(r[cF]||"").trim();k+=addInsp([u],{mes,pilar:S.cont.pil.find(p=>p.toLowerCase().startsWith(P.toLowerCase().slice(0,5)))||P,formato:FMTS.find(x=>Fm.toLowerCase().startsWith(x.toLowerCase().slice(0,4)))||Fm,hook:String(r[cH]||"").slice(0,300),desc:String(r[cD]||"").slice(0,400)})})});
 dirty();renderSec("insp");toast(k?`Importé ${k} inspiraciones${own.length?` de la pestaña ${own[0]}`:""}.`:"No encontré una columna LINK con links nuevos.")}catch(e){toast("No pude leer el archivo.")}}
async function leerInsp(list){if(!mcp){toast("Las inspiraciones se leen dentro de Claude, con el conector de Instagram.");return}if(inspBusy)return;list=list.filter(x=>esIG(x.url)&&!x.leido);if(!list.length){toast("No hay links de Instagram sin leer.");return}
 inspBusy=true;rerInsp();let ok=0,err="";
 try{const urls=list.map(x=>x.url.split("?")[0]);let r=igPay(await mcp.callTool("IG Scrapper","apify--instagram-reel-scraper",{username:urls,includeTranscript:inspTr,waitSecs:45}))||{};let tries=0;
  while(r.runId&&r.status&&!["SUCCEEDED","FAILED","ABORTED","TIMED-OUT"].includes(r.status)&&tries<6){r=igPay(await mcp.callTool("IG Scrapper","get-actor-run",{runId:r.runId,waitSecs:45}))||r;tries++}
  if(r.status&&r.status!=="SUCCEEDED")throw{message:"la lectura quedó en "+r.status};
  const ds=r.storages?.datasets?.default?.id||r.defaultDatasetId;if(!ds)throw{message:"no devolvió resultados"};
  const it=igPay(await mcp.callTool("IG Scrapper","get-dataset-items",{datasetId:ds,limit:Math.max(20,urls.length*2),clean:true,fields:"inputUrl,url,shortCode,caption,type,videoPlayCount,videoViewCount,likesCount,commentsCount,videoDuration,ownerUsername,timestamp,transcript"}))||{};
  (it.items||[]).forEach(p=>{const code=p.shortCode||igCode(p.url)||igCode(p.inputUrl);const x=list.find(y=>(code&&igCode(y.url)===code)||(p.inputUrl&&y.url.split("?")[0]===String(p.inputUrl).split("?")[0]));if(!x||x.leido)return;
   x.leido={ts:Date.now(),user:String(p.ownerUsername||""),tipo:String(p.type||""),cap:String(p.caption||"").replace(/\s+/g," ").slice(0,600),tr:String(p.transcript||"").replace(/\s+/g," ").slice(0,2500),views:+(p.videoPlayCount||p.videoViewCount||0),likes:+(p.likesCount||0),coms:+(p.commentsCount||0),dur:Math.round(+p.videoDuration||0),fecha:String(p.timestamp||"").slice(0,10)};
   if(!x.formato)x.formato=/video|reel/i.test(x.leido.tipo)?"Reel":/sidecar/i.test(x.leido.tipo)?"Carrusel":"Estático";ok++})}
 catch(e){err=e.code==="not_granted"?"no se dio permiso para usar el conector de Instagram":e.code==="server_not_connected"?"el conector de Instagram no está conectado en tu cuenta":(e.message||e.code||"error")}
 inspBusy=false;dirty();rerInsp();toast(ok?`Leí ${ok} de ${list.length}.${err?" Falló: "+err:""}`:"No pude leer las inspiraciones: "+(err||"Instagram no devolvió esas publicaciones"))}
function rerInsp(){renderSec("insp");if(cur==="estr")renderSec("estr")}
async function armarGuion(x){if(!sample){toast("Los guiones se arman dentro de Claude.");return}if(guionBusy.has(x.id))return;guionBusy.add(x.id);renderSec("insp");
 const j=meses().indexOf(x.mes),F=fuentesMes(j<0?planMes:j);
 const ctx={cliente:S.cliente,tipo:TIPOS[S.tipo].l,publico:S.research.publico,propuesta:S.research.propuesta,tono:S.research.tono,personalidad:S.research.personalidad,no_decir:[S.reglas.otras,S.noTomamos].filter(Boolean).join(". "),pilares:S.cont.pil,
  mes:x.mes,foco_del_mes:S.obj.meses[Math.max(0,j)]?.foco,productos_del_mes:F.prod.map(p=>p.nombre),jornadas_del_mes:F.jor.map(r=>`${r.nombre||r.resuelve}${r.quien?" ("+r.quien+")":""}`),
  inspiracion:{link:x.url,cuenta:x.leido?.user,tipo:x.leido?.tipo,texto:x.leido?.cap||x.desc,transcripcion:x.leido?.tr,vistas:x.leido?.views,me_gusta:x.leido?.likes,duracion_seg:x.leido?.dur,hook_anotado:x.hook,descripcion_anotada:x.desc,pilar_sugerido:x.pilar,formato_sugerido:x.formato}};
 const prompt=`${GUION_MET||GUION_DEF}
Devolvé solo JSON: {"titulo":"","pilar":"(uno de los pilares)","objetivo":"","formato":"","target":"","estructura":"","entorno":"","gancho_visual":"","gancho_textual":"","cta":"","trend":"","produccion":"","duracion":"","responsable":"","guion":"escena por escena o slide por slide, con saltos de línea","porque":"qué toma de la inspiración y por qué funciona"}
Contexto: ${JSON.stringify(ctx)}`;
 try{const g=await sample.json(prompt,{modelTier:"default",cache:false});if(!g||!g.guion)throw{message:"no devolvió un guion"};const o={ts:Date.now()};["titulo","pilar","porque","guion",...GUION_F.map(f=>f[0])].forEach(k=>o[k]=String(g[k]||"").slice(0,k==="guion"?4000:400));if(!S.cont.pil.includes(o.pilar))o.pilar=x.pilar||S.cont.pil[0]||"";x.guion=o;if(!x.pilar)x.pilar=o.pilar;inspOpen=x.id;dirty();toast("Guion listo.")}
 catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar la IA.":"No se pudo armar el guion: "+(e.message||e.code))}
 guionBusy.delete(x.id);renderSec("insp")}
const guionTxt=g=>[g.titulo?g.titulo.toUpperCase():"",...GUION_F.filter(f=>g[f[0]]).map(f=>`${f[1]}: ${g[f[0]]}`),"",g.guion].filter(x=>x!=null).join("\n");
function pasarAlMes(x){const j=Math.max(0,meses().indexOf(x.mes));const g=x.guion||{};const T=mesT(j);if(T.some(t=>t.gid===x.id)){toast("Ya está en la estrategia del mes.");return}
 T.push({id:"T-"+Date.now().toString(36),pilar:g.pilar||x.pilar||S.cont.pil[0]||"",formato:FMTS.includes(g.formato)?g.formato:(FMTS.includes(x.formato)?x.formato:""),angulo:"",tema:g.titulo||g.gancho_textual||x.hook||"Contenido inspirado en "+inspNom(x),fuente:"Inspiración "+inspNom(x),insp:x.url,gid:x.id});x.usada=true;dirty();renderSec("insp");toast(`Sumado a la estrategia de ${meses()[j].toLowerCase()}.`)}
async function bajarGuiones(){const j=planMes,L=inspDe(j).filter(x=>x.guion);if(!L.length){toast("No hay guiones este mes.");return}if(!dl){toast("La descarga no está disponible en esta vista.");return}
 const A=[["Cliente:",S.cliente],["Mes:",meses()[j]],["Cantidad de guiones:",L.length],["Concepto del mes",S.obj.meses[j]?.foco||""],[],["Pilar de contenido",...GUION_F.map(f=>f[1]),"Guion","Inspiración"],...L.map(x=>[x.guion.pilar||x.pilar,...GUION_F.map(f=>x.guion[f[0]]||""),x.guion.guion,x.url]),[],["Inspiraciones"],...L.map(x=>[x.url,inspNom(x),x.guion.porque||""])];
 const ws=XLSX.utils.aoa_to_sheet(A);ws["!cols"]=[{wch:22},...GUION_F.map(()=>({wch:24})),{wch:60},{wch:40}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,"Guiones");
 const out=XLSX.write(wb,{type:"array",bookType:"xlsx"});try{await dl.save({filename:`[${S.cliente||"cliente"}] Guiones ${meses()[j].toLowerCase()}.xlsx`,data:new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})});toast("Guiones descargados.")}catch(e){toast("No se pudo descargar.")}}
R.insp=()=>{const j=planMes,m=meses(),L=inspDe(j),leid=L.filter(x=>x.leido).length,gu=L.filter(x=>x.guion).length,us=L.filter(x=>x.usada).length,sinLeer=L.filter(x=>esIG(x.url)&&!x.leido).length;
 const card=x=>{const g=x.guion,o=inspOpen===x.id,b=guionBusy.has(x.id);return `<article class="ins${o?" open":""}"><header><label class="inl"><input type="checkbox" data-isel="${esc(x.id)}"${inspSel.has(x.id)?" checked":""} aria-label="Seleccionar"></label><div><b>${esc(inspNom(x))}</b><a href="${esc(x.url)}" target="_blank" rel="noopener">Ver original</a></div><span class="tg ${x.usada?"e-aprobada":g?"e-pedida":x.leido?"e-propuesta":""}">${INSP_EST(x)}</span></header>
  ${x.leido?`<div class="insm">${x.leido.views?`<span><b>${nfm(x.leido.views)}</b> vistas</span>`:""}<span><b>${nfm(x.leido.likes)}</b> me gusta</span>${x.leido.dur?`<span><b>${x.leido.dur}s</b></span>`:""}</div><p class="inscap">${esc(x.leido.cap.slice(0,160)||"Sin texto")}${x.leido.cap.length>160?"…":""}</p>${x.leido.tr?`<details class="fino"><summary>Transcripción</summary><p class="hint">${esc(x.leido.tr)}</p></details>`:""}`:`<input class="insd" data-iset="${esc(x.id)}|desc" value="${esc(x.desc||x.hook||"")}" placeholder="${esIG(x.url)?"Se completa al leerla, o contá de qué se trata":"No se puede leer: contá de qué se trata"}" aria-label="De qué se trata">`}
  <div class="insf"><select data-iset="${esc(x.id)}|pilar" aria-label="Pilar"><option value="">Pilar…</option>${S.cont.pil.map(p=>`<option${x.pilar===p?" selected":""}>${esc(p)}</option>`).join("")}</select><select data-iset="${esc(x.id)}|formato" aria-label="Formato"><option value="">Formato…</option>${FMTS.map(f=>`<option${x.formato===f?" selected":""}>${esc(f)}</option>`).join("")}</select></div>
  ${g?`<div class="guion"><button type="button" class="lnk" data-iopen="${esc(x.id)}">${o?"Ocultar guion":"Ver guion"}: ${esc(g.titulo||g.gancho_textual)}</button>${o?`<dl>${GUION_F.filter(f=>g[f[0]]).map(f=>`<dt>${f[1]}</dt><dd>${esc(g[f[0]])}</dd>`).join("")}</dl><pre>${esc(g.guion)}</pre>${g.porque?`<p class="hint"><b>Qué toma de la inspiración:</b> ${esc(g.porque)}</p>`:""}`:""}</div>`:""}
  <footer>${g?`<button type="button" class="sm vio" data-ipasar="${esc(x.id)}"${x.usada?" disabled":""}>${x.usada?"Ya está en el mes":"Pasar al mes"}</button><button type="button" class="sm" data-iguion="${esc(x.id)}"${b?" disabled":""}>${b?"Armando…":"Rehacer"}</button>`:`<button type="button" class="sm vio" data-iguion="${esc(x.id)}"${b||(!x.leido&&!x.desc&&!x.hook)?" disabled":""}>${b?"Armando…":"Armar guion"}</button>`}<button type="button" class="x" data-idel="${esc(x.id)}" aria-label="Quitar">Quitar</button></footer></article>`};
 return `<div class="shd"><p class="ov">Mes</p><h1>Inspiraciones de contenido de ${esc(m[j].toLowerCase())}.</h1><p class="lead">Cargá los contenidos que encontraron esta semana. La herramienta los lee con el scraper de Instagram y arma un guion para la marca con cada uno.</p></div>
 ${contTabs()}
 <div class="estr-h"><div class="estr-n"><b>${L.length}</b><span>cargadas</span></div><div class="estr-n"><b>${leid}</b><span>leídas</span></div><div class="estr-n"><b>${gu}</b><span>con guion</span></div><div class="estr-n"><b>${us}</b><span>en la estrategia del mes</span></div></div>
 <div class="blk inadd"><label class="f"><span>Pegá los links, uno por línea</span><textarea id="inspLinks" rows="3" placeholder="https://www.instagram.com/reel/…&#10;https://www.instagram.com/p/…"></textarea></label>
 <div class="mbtn"><button type="button" class="sm vio" id="inspAdd">Agregar a ${esc(m[j].toLowerCase())}</button><label class="sm btnf">Importar Excel de inspiraciones<input type="file" id="inspXls" accept=".xlsx,.xls,.csv" hidden></label><span class="hint">Lee la columna LINK y, si están, FECHA, FORMATO, PILAR, HOOK y DESCRIPCIÓN.</span></div></div>
 <div class="mbtn">${mcp?`<button type="button" class="sm" id="inspLeer"${inspBusy||!sinLeer?" disabled":""}>${inspBusy?"Leyendo…":`Leer ${sinLeer} sin leer`}</button><label class="inl"><input type="checkbox" id="inspTr"${inspTr?" checked":""}> Con transcripción del audio</label>`:`<span class="hint">La lectura con Instagram funciona dentro de Claude.</span>`}${inspSel.size?`<button type="button" class="sm vio" id="inspGuiones">Armar ${inspSel.size} ${inspSel.size===1?"guion":"guiones"}</button>`:""}<span style="flex:1"></span>${gu?`<button type="button" class="sm" id="inspXlsOut">Descargar guiones (Excel)</button>`:""}</div>
 ${L.length?`<div class="insg">${L.map(card).join("")}</div>`:`<div class="rempty"><b>Todavía no hay inspiraciones para ${esc(m[j].toLowerCase())}.</b><p class="hint">Pegá links de reels o publicaciones, o importá la planilla semanal.</p></div>`}
 <details class="blk fino"><summary>Método de guiones${GUION_MET?" · personalizado":" · el de Emisarios"}</summary><p class="hint">Pegá acá las instrucciones de tu skill de armado de guiones: se usan para todos los guiones de todas las estrategias.</p><textarea id="guionMet" rows="8">${esc(GUION_MET||GUION_DEF)}</textarea><div class="mbtn"><button type="button" class="sm" id="guionMetSave">Guardar método</button>${GUION_MET?`<button type="button" class="sm" id="guionMetReset">Volver al de Emisarios</button>`:""}</div></details>`};
document.addEventListener("click",e=>{const b=e.target.closest("#inspAdd,#inspLeer,#estrLeer,#inspGuiones,#inspXlsOut,#guionMetSave,#guionMetReset,[data-iguion],[data-ipasar],[data-idel],[data-iopen]");if(!b)return;const d=b.dataset,X=id=>(S.insp||[]).find(x=>x.id===id);
 if(b.id==="inspAdd"){const k=addInsp($("#inspLinks").value.split(/\s+/));dirty();renderSec("insp");toast(k?`${k} ${k===1?"inspiración agregada":"inspiraciones agregadas"}.`:"No encontré links nuevos.");return}
 if(b.id==="inspLeer"||b.id==="estrLeer"){leerInsp(inspDe(planMes));return}
 if(b.id==="inspGuiones"){const L=[...inspSel].map(X).filter(x=>x&&(x.leido||x.desc||x.hook));inspSel.clear();(async()=>{for(const x of L)await armarGuion(x)})();return}
 if(b.id==="inspXlsOut"){bajarGuiones();return}
 if(b.id==="guionMetSave"||b.id==="guionMetReset"){const v=b.id==="guionMetReset"?"":$("#guionMet").value.trim();GUION_MET=v===GUION_DEF?"":v;if(db)db.doc("config/guiones").set({v:GUION_MET,por:meName||"",ts:Date.now()}).catch(()=>{});renderSec("insp");toast(GUION_MET?"Método guardado para todo el equipo.":"Volviste al método de Emisarios.");return}
 if(d.iguion){const x=X(d.iguion);x&&armarGuion(x);return}if(d.ipasar){const x=X(d.ipasar);x&&pasarAlMes(x);return}
 if(d.iopen){inspOpen=inspOpen===d.iopen?null:d.iopen;renderSec("insp");return}
 if(d.idel){S.insp=(S.insp||[]).filter(x=>x.id!==d.idel);inspSel.delete(d.idel);dirty();renderSec("insp")}});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="inspXls"&&t.files[0]){importInspXlsx(t.files[0]);t.value="";return}if(t.id==="inspTr"){inspTr=t.checked;return}
 if(t.dataset.isel){t.checked?inspSel.add(t.dataset.isel):inspSel.delete(t.dataset.isel);renderSec("insp");return}
 if(t.dataset.iset){const [id,k]=t.dataset.iset.split("|"),x=(S.insp||[]).find(y=>y.id===id);if(x){x[k]=t.value;dirty();if(k==="desc")renderSec("insp")}}});
const ETAPA_OBJ={"Atracción":"Dar a conocer la marca y atraer audiencia nueva.","Consideración":"Generar interés real y posicionar como referente.","Conversión":"Llevar al usuario a una acción concreta.","Comunidad":"Sostener la relación con quienes ya siguen la marca."};
let estrBusy=false;
const FMT_PL={Reel:["reel","reels"],Carrusel:["carrusel","carruseles"],"Carrusel dinámico":["carrusel dinámico","carruseles dinámicos"],"Estático":["estático","estáticos"],"IA generativa":["pieza con IA","piezas con IA"],"Coautoría":["coautoría","coautorías"],Historia:["historia","historias"]};const fmtPl=(f,c)=>(FMT_PL[f]||[f.toLowerCase(),f.toLowerCase()])[c===1?0:1];
const mesT=j=>{if(!Array.isArray(S.mesT))S.mesT=[[],[],[]];S.mesT[j]=S.mesT[j]||[];return S.mesT[j]};
function fuentesMes(j){const mm=meses()[j],{y,m}=qMonths()[j],pref=`${y}-${String(m+1).padStart(2,"0")}`;
 return {jor:(S.cont.jornadas||[]).filter(r=>r.mes===mm&&(r.nombre||r.resuelve)),proy:[...new Set(lanzPieces().filter(p=>p.fecha.startsWith(pref)).map(p=>p.lanz.nombre))],prod:S.productos.filter(p=>p.nombre&&(p.mes===mm||(p.mes==="Todos"&&p.estrella))),ev:S.eventos.filter(e=>e.nombre&&e.fecha&&e.fecha.startsWith(pref)),insp:inspDe(j)}}
R.estr=()=>{const j=planMes,m=meses(),v=volMes(j),FF=[...FEED,"Coautoría"],feed=FF.reduce((a,f)=>a+v[f],0),fm=funMix(j),al=allocMes(j),F=fuentesMes(j),T=mesT(j);
 const etapaDe=p=>(pilCfg(p).funnel||[])[0]||"Atracción";
 const filas=FUN.map(et=>{const P=S.cont.pil.filter(p=>etapaDe(p)===et);if(!P.length)return "";const fmts=FF.map(f=>[f,P.reduce((a,p)=>a+n(al[p]?.[f]),0)]).filter(x=>x[1]);
  return `<tr><td><b>${et}</b><small>${ETAPA_OBJ[et]}</small></td><td class="num"><b class="pct">${fm[et]||0}%</b></td><td>${fmts.map(([f,c])=>`<span class="fq">${c} ${esc(fmtPl(f,c))}</span>`).join("")||"–"}</td>
  <td>${P.map(p=>{const tp=T.filter(t=>t.pilar===p);const cap=FF.reduce((a,f)=>a+n(al[p]?.[f]),0);return `<div class="pgrp"><b>${esc(p)}</b> <small class="hint">${tp.length}/${cap}</small><ul>${tp.map(t=>`<li><span>${t.angulo?`<em>${esc(t.angulo)}</em> → `:""}${esc(t.tema)}${t.formato||t.fuente?`<small class="src">${[t.formato,t.fuente].filter(Boolean).map(esc).join(" · ")}</small>`:""}</span><button type="button" class="x" data-tdel="${esc(t.id)}" aria-label="Quitar tema">×</button></li>`).join("")}</ul><input class="tadd" data-tadd="${esc(p)}" placeholder="+ tema (Enter)" aria-label="Agregar tema a ${esc(p)}"></div>`}).join("")}</td></tr>`}).join("");
 const chip=(l,arr)=>arr.length?`<div class="fsrc"><span>${l}</span>${arr.map(x=>`<em>${x}</em>`).join("")}</div>`:"";
 return `<div class="shd"><p class="ov">Mes</p><h1>Estrategia de contenido de ${esc(m[j].toLowerCase())}.</h1><p class="lead">La bajada del mes por etapa, pilar y formato. Los temas salen de las jornadas, los productos, las fechas y las inspiraciones; el detalle pieza por pieza es opcional.</p></div>
 ${contTabs()}
 <div class="estr-h"><div class="estr-n"><b>${feed}</b><span>contenidos</span></div><div class="estr-n"><b>${v.Historia||0}</b><span>historias</span></div><div class="estr-n"><b>${F.jor.length}</b><span>${F.jor.length===1?"jornada":"jornadas"}</span></div><div class="estr-n"><b>${T.length}/${feed}</b><span>temas definidos</span></div></div>
 <div class="fsrcs">${chip("Jornadas",F.jor.map(r=>esc(r.nombre||r.resuelve)+(r.quien?" · "+esc(r.quien):"")))}${chip("Proyectos",F.proy.map(esc))}${chip("Productos",F.prod.map(p=>esc(p.nombre)))}${chip("Fechas",F.ev.map(e=>esc(e.nombre)+" "+e.fecha.slice(8)+"/"+e.fecha.slice(5,7)))}${chip("Inspiraciones",F.insp.map(x=>esc(inspNom(x))+(x.leido?" ✓":"")))}${!F.jor.length?`<p class="hint warn">No hay jornadas cargadas para ${esc(m[j].toLowerCase())}: cargalas en Marca → Jornadas y quién aparece.</p>`:""}</div>
 <div class="mbtn">${F.insp.length&&mcp?`<button type="button" class="sm" id="estrLeer"${inspBusy?" disabled":""}>${inspBusy?"Leyendo…":"Leer inspiraciones del mes"}</button>`:""}<button type="button" class="sm vio" id="estrIA"${estrBusy?" disabled":""}>${estrBusy?"Pensando…":T.length?"Volver a proponer temas con IA":"Proponer temas con IA"}</button><button type="button" class="sm" data-gomod="insp">Inspiraciones</button><span style="flex:1"></span>${T.length?`<button type="button" class="pri" id="estrBajar">Bajar a piezas y calendario</button>`:""}</div>
 <div class="scroll"><table class="estr"><colgroup><col style="width:190px"><col style="width:64px"><col style="width:190px"><col></colgroup><thead><tr><th>Etapa</th><th class="num">%</th><th>Formatos</th><th>Pilares, ángulos y temas</th></tr></thead><tbody>${filas}</tbody></table></div>
 <p class="hint">Los formatos y el % salen del plan de contenido. Para cambiar cantidades, Plan → Contenido.</p>`};
document.addEventListener("keydown",e=>{const t=e.target;if(t.dataset&&t.dataset.tadd!=null&&e.key==="Enter"){e.preventDefault();const v=t.value.trim();if(!v)return;mesT(planMes).push({id:"T-"+Date.now().toString(36),pilar:t.dataset.tadd,angulo:"",formato:"",tema:v,fuente:"",insp:""});dirty();renderSec("estr");setTimeout(()=>{const n2=document.querySelector(`[data-tadd="${CSS.escape(t.dataset.tadd)}"]`);n2&&n2.focus()},30)}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-tdel],#estrIA,#estrBajar");if(!b)return;const j=planMes;
 if(b.dataset.tdel){S.mesT[j]=mesT(j).filter(t=>t.id!==b.dataset.tdel);dirty();renderSec("estr");return}
 if(b.id==="estrIA"){temasIA(j);return}
 if(b.id==="estrBajar"){bajarTemas(j)}});
async function temasIA(j){if(!sample){toast("La IA se usa dentro de Claude.");return}estrBusy=true;renderSec("estr");
 const al=allocMes(j),FF=[...FEED,"Coautoría"],F=fuentesMes(j),prev=j>0?ciclo(j-1):null;
 const cupos=S.cont.pil.flatMap(p=>FF.filter(f=>n(al[p]?.[f])).map(f=>({pilar:p,formato:f,cantidad:n(al[p][f]),etapa:(pilCfg(p).funnel||[])[0]||"Atracción",angulos:Object.keys(pilCfg(p).ang||{})})));
 const ctx={cliente:S.cliente,tipo:TIPOS[S.tipo].l,mes:meses()[j],foco:S.obj.meses[j].foco,meta:S.obj.meses[j].meta,publico:S.research.publico,propuesta:S.research.propuesta,tono:S.research.tono,
  cupos,jornadas:F.jor.map(r=>({jornada:r.nombre,quien:r.quien,tipo:r.tipo,resuelve:r.resuelve,piezas:r.piezas})),productos:F.prod.map(p=>({nombre:p.nombre,oferta:p.oferta,foco:p.estrella})),fechas:F.ev.map(e=>({fecha:e.fecha,nombre:e.nombre,accion:e.accion})),proyectos:F.proy,
  inspiraciones:F.insp.map(x=>({cuenta:inspNom(x),url:x.url,formato:x.formato,pilar:x.pilar,hook:x.hook,texto:x.leido?.cap||x.desc,vistas:x.leido?.views,guion:x.guion?.titulo})),
  aprendizajes_mes_anterior:prev&&prev.cerrado?[...(prev.aprendOk||[]),prev.notas].filter(Boolean):[],no_decir:[S.reglas.otras,S.noTomamos].filter(Boolean).join(". ")};
 const prompt=`Sos estratega de contenido de Emisarios, agencia argentina. Armá la estrategia de contenido del mes: un tema concreto por cada pieza de feed, respetando exactamente los cupos de pilar y formato.
Usá como fuente, en este orden: lo que dejan las jornadas del mes (es el contenido que realmente se puede producir), los productos y fechas del mes, los proyectos y las inspiraciones (tomá su formato, gancho o estética, no copies el contenido). Cada tema en una frase corta y específica para este cliente, en español rioplatense con voseo, sin emojis ni superlativos.
Devolvé solo JSON: {"temas":[{"pilar":"","formato":"","angulo":"(uno de los ángulos del pilar si aplica)","tema":"","fuente":"Jornada X / Producto Y / Fecha Z / Inspiración @cuenta","insp":"url de la inspiración usada o vacío"}]}
Contexto: ${JSON.stringify(ctx)}`;
 try{const r=await sample.json(prompt,{modelTier:"default",cache:false});const L=(r&&r.temas||[]).filter(t=>t&&t.tema&&S.cont.pil.includes(t.pilar));if(!L.length)throw{message:"no devolvió temas"};
  S.mesT[j]=L.map((t,k)=>({id:"T-"+Date.now().toString(36)+k,pilar:t.pilar,formato:FMTS.includes(t.formato)?t.formato:"",angulo:String(t.angulo||""),tema:String(t.tema).slice(0,200),fuente:String(t.fuente||"").slice(0,80),insp:/^https:\/\//.test(t.insp||"")?t.insp:""}));dirty();toast(`${L.length} temas propuestos para ${meses()[j].toLowerCase()}. Revisalos y editá lo que haga falta.`)}
 catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar la IA.":"No se pudieron proponer temas: "+(e.message||e.code))}
 estrBusy=false;renderSec("estr")}
function bajarTemas(j){if(!armado(j))armarMes(j,true);const P=(S.plan?.pieces||[]).filter(p=>p.j===j&&p.formato!=="Historia"&&p.origen!=="Pauta"&&p.estado!=="descartada");let k=0;const used=new Set();
 mesT(j).forEach(t=>{const c=P.find(p=>!used.has(p.id)&&!p.idea&&p.pilar===t.pilar&&(!t.formato||p.formato===t.formato))||P.find(p=>!used.has(p.id)&&!p.idea&&p.pilar===t.pilar);if(!c)return;used.add(c.id);c.idea=t.tema+(t.fuente?` (${t.fuente})`:"");if(t.angulo&&!c.angulo)c.angulo=t.angulo;if(c.origen==="Plan"||!c.origen)c.titulo=t.tema.slice(0,70);if(t.insp)c.refs=(c.refs?c.refs+"\n":"")+t.insp;if(t.gid){const x=(S.insp||[]).find(y=>y.id===t.gid);if(x&&x.guion)c.como=guionTxt(x.guion)}c.ed=true;k++});
 dirty();renderSec("plan");renderSec("cal");toast(`${k} temas pasaron a piezas de ${meses()[j].toLowerCase()}. Ya se pueden aprobar.`);go("plan")}
/* ---------- efemérides por defecto e IA ---------- */
const nthDow=(y,m,dow,nth)=>{const d=new Date(y,m,1,12);let c=0;while(true){if(d.getDay()===dow&&++c===nth)return ymd(d);d.setDate(d.getDate()+1)}};
const lastDow=(y,m,dow)=>{const d=new Date(y,m+1,0,12);while(d.getDay()!==dow)d.setDate(d.getDate()-1);return ymd(d)};
function efemGenerales(y){return [[`${y}-02-14`,"San Valentín"],[`${y}-03-08`,"Día Internacional de la Mujer"],[nthDow(y,5,0,3),"Día del Padre"],[`${y}-07-20`,"Día del Amigo"],[nthDow(y,7,0,3),"Día de las Infancias"],[`${y}-09-21`,"Día de la Primavera y del Estudiante"],[nthDow(y,9,0,3),"Día de la Madre"],[`${y}-10-31`,"Halloween"],[(()=>{const d=new Date(nthDow(y,10,4,4)+"T12:00:00");d.setDate(d.getDate()+1);return ymd(d)})(),"Black Friday"],[`${y}-12-24`,"Nochebuena"],[`${y}-12-28`,"Día de los Inocentes"],[`${y}-12-31`,"Fin de año"]]}
const TRASLAD=[["06-17","Paso a la Inmortalidad de Güemes"],["08-17","Paso a la Inmortalidad de San Martín"],["10-12","Día del Respeto a la Diversidad Cultural"],["11-20","Día de la Soberanía Nacional"]];
function efemDefault(){const Q=qMonths(),out=[],inQ=f=>Q.some(q=>f.startsWith(`${q.y}-${String(q.m+1).padStart(2,"0")}`));
 [...new Set(Q.map(q=>q.y))].forEach(y=>{feriados(y).filter(f=>inQ(f[0])).forEach(([fe,nm])=>out.push({fecha:fe,nombre:nm,tipo:"Feriado nacional",prio:"Baja",accion:"",pieza:"Historia",descuento:""}));
  TRASLAD.map(([md,nm])=>[`${y}-${md}`,nm]).filter(f=>inQ(f[0])).forEach(([fe,nm])=>out.push({fecha:fe,nombre:nm+" (trasladable: confirmá la fecha)",tipo:"Feriado nacional",prio:"Baja",accion:"",pieza:"Historia",descuento:""}));
  efemGenerales(y).filter(f=>inQ(f[0])).forEach(([fe,nm])=>out.push({fecha:fe,nombre:nm,tipo:"Efeméride",prio:"Media",accion:"",pieza:"Reel",descuento:""}))});
 return out.filter((e,i,a)=>a.findIndex(x=>x.fecha===e.fecha&&x.nombre===e.nombre)===i).sort((a,b)=>a.fecha.localeCompare(b.fecha))}
function sumarEventos(L){S.eventos=S.eventos||[];const has=new Set(S.eventos.map(e=>e.fecha+"|"+(e.nombre||"").toLowerCase().slice(0,12)));let k=0;L.forEach(e=>{const key=e.fecha+"|"+e.nombre.toLowerCase().slice(0,12);if(!has.has(key)){has.add(key);S.eventos.push(e);k++}});S.eventos.sort((a,b)=>(a.fecha||"9").localeCompare(b.fecha||"9"));return k}
let efemBusy=false;
async function efemIA(){if(!sample){toast("La IA se usa dentro de Claude.");return}efemBusy=true;renderSec("prod");const Q=qMonths(),desde=`${Q[0].y}-${String(Q[0].m+1).padStart(2,"0")}-01`,hasta=ymd(new Date(Q[2].y,Q[2].m+1,0,12));
 const prompt=`Sos planner de redes de Emisarios, agencia argentina. Proponé efemérides y fechas comerciales entre ${desde} y ${hasta} que le sirvan a esta marca en Argentina: días mundiales o nacionales ligados a su rubro, fechas comerciales del rubro y fechas de comunidad. No repitas feriados nacionales ni las generales que ya están: ${(S.eventos||[]).map(e=>e.nombre).join(", ")}. Solo fechas que existan de verdad; si una fecha comercial cambia cada año (Hot Sale, CyberMonday), aclaralo en el nombre con "(confirmar fecha)".
Marca: ${S.cliente||"sin nombre"} · ${TIPOS[S.tipo].l} · ${S.research.producto||""} ${S.research.publico?"· público: "+S.research.publico:""} · productos: ${S.productos.filter(p=>p.nombre).map(p=>p.nombre).slice(0,8).join(", ")}
Devolvé solo JSON: {"fechas":[{"fecha":"AAAA-MM-DD","nombre":"","tipo":"Efeméride|Fecha comercial|Evento de comunidad (E2)","como":"cómo la puede tomar la marca en una frase"}]}`;
 try{const r=await sample.json(prompt,{modelTier:"default",cache:false});const L=(r&&r.fechas||[]).filter(f=>/^\d{4}-\d{2}-\d{2}$/.test(f.fecha||"")&&f.fecha>=desde&&f.fecha<=hasta&&f.nombre).map(f=>({fecha:f.fecha,nombre:String(f.nombre).slice(0,80),tipo:EV_TIPOS.includes(f.tipo)?f.tipo:"Efeméride",prio:"Media",accion:String(f.como||"").slice(0,160),pieza:"Reel",descuento:""}));const k=sumarEventos(L);dirty();toast(k?`Sumé ${k} fechas del rubro. Revisalas y borrá las que no van.`:"No encontré fechas nuevas para sumar.")}
 catch(e){toast(e.code==="not_granted"?"No se dio permiso para usar la IA.":"No se pudieron traer fechas: "+(e.message||e.code))}efemBusy=false;renderSec("prod");derive()}
document.addEventListener("click",e=>{const b=e.target.closest("#efemBase,#efemIA");if(!b)return;if(b.id==="efemIA"){efemIA();return}const k=sumarEventos(efemDefault());dirty();renderSec("prod");derive();toast(k?`Sumé ${k} fechas del calendario.`:"Ya estaban todas.")});
/* lo que funciona: repetir / seguir probando / no repetir */
function funcionaHTML(j,P){const sc=p=>p.reach*(1+20*erOf(p)),Q=P.filter(p=>p.reach>0);if(Q.length<3)return "";const avg=Q.reduce((a,p)=>a+sc(p),0)/Q.length,ix=p=>sc(p)/avg;
 const col=(t,k,arr,cta)=>`<div class="fcol ${k}"><div class="fch"><i></i><b>${t}</b><small>${arr.length}</small></div>${arr.slice(0,3).map(p=>{const it=pieceById(p.pieza),tt=it?it.titulo:`${p.formato} del ${p.fecha.slice(8)}/${p.fecha.slice(5,7)}`;return `<div class="fit"><div class="fth f-${FMT_COD[p.formato]||"IMG"}">${p.thumb?`<img src="${esc(p.thumb)}" alt="" loading="lazy">`:`<span>${esc(p.formato)}</span>`}</div><div><b class="fnum">${nfm(p.views||p.reach)} ${p.views?"vistas":"de alcance"}</b><p>${p.link?`<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(tt)}</a>`:esc(tt)}</p><small>${esc(p.formato)}${it?" · "+esc(it.pilar):""} · ${pct(erOf(p))} interacción</small>${cta==="otro"?`<button type="button" class="lnk" data-otro="${esc(p.id)}" data-j="${j}">Hacé otra así</button>`:cta==="porq"?`<details class="porq"><summary>¿Por qué no funcionó?</summary><p>${esc(porQue(p,Q,avg))}</p></details>`:`<button type="button" class="lnk" data-otro="${esc(p.id)}" data-j="${j}">Probar con otro gancho</button>`}</div></div>`}).join("")||`<p class="hint">Ninguna este mes.</p>`}</div>`;
 const srt=[...Q].sort((a,b)=>sc(b)-sc(a));
 return `<div class="funciona">${col("Repetir","rep",srt.filter(p=>ix(p)>=1.2),"otro")}${col("Seguir probando","pro",srt.filter(p=>ix(p)<1.2&&ix(p)>=.8),"gancho")}${col("No repetir","no",srt.filter(p=>ix(p)<.8).reverse(),"porq")}</div>`}
function porQue(p,Q,avg){const r=Q.reduce((a,x)=>a+x.reach,0)/Q.length,e=Q.reduce((a,x)=>a+erOf(x),0)/Q.length,out=[];
 if(p.reach<r*.75)out.push(`llegó a ${Math.round(p.reach/r*100)}% del alcance promedio: el gancho o el formato no frenaron el scroll`);
 if(erOf(p)<e*.8)out.push(`la interacción fue ${pct(erOf(p))} contra ${pct(e)} de promedio: el contenido no invitó a guardar ni compartir`);
 const mismo=Q.filter(x=>x.formato===p.formato);if(mismo.length>1&&mismo.every(x=>x.reach<r))out.push(`los ${p.formato.toLowerCase()}s rindieron por debajo en todo el mes`);
 return out.length?out.join("; ").replace(/^./,c=>c.toUpperCase())+".":"Rindió apenas por debajo del promedio: revisá el horario y el día."}
document.addEventListener("click",e=>{const b=e.target.closest("[data-otro]");if(!b)return;const j=+b.dataset.j,p=ciclo(j).posts.find(x=>x.id===b.dataset.otro);if(!p)return;const it=pieceById(p.pieza),nx=Math.min(2,j+1);
 if(!armado(nx)){mesT(nx).push({id:"T-"+Date.now().toString(36),pilar:it?.pilar||S.cont.pil[0]||"",formato:p.formato,angulo:it?.angulo||"",tema:`Otra como “${it?it.titulo:p.formato+" del "+p.fecha.slice(8)+"/"+p.fecha.slice(5,7)}”, con gancho nuevo`,fuente:"Repetir del mes anterior",insp:p.link||""});dirty();toast(`Sumada como tema en la estrategia de ${meses()[nx].toLowerCase()}.`);return}
 const q={id:"M-"+Date.now().toString(36),j:nx,formato:p.formato,pilar:it?.pilar||S.cont.pil[0]||"",angulo:it?.angulo||"",produccion:prodDefOf(p.formato)||"Social",destino:"Orgánico",titulo:`Otra como: ${it?it.titulo:p.formato+" del "+p.fecha.slice(8)+"/"+p.fecha.slice(5,7)}`,idea:"",como:"",refs:p.link||"",origen:"Manual",proyecto:"",etapa:"",fecha:"",estado:"propuesta",ed:true};
 S.plan.pieces.push(q);dirty();setMes(nx);go("plan");renderSec("plan");drawerId=q.id;renderDrawer();toast(`Sumada a ${meses()[nx].toLowerCase()} con la referencia de la original.`)});
if(S.ejemplo&&!S.cont.planBase){aplicarPlan("estandar");S.cont.planBase.ejemplo=true;seedEjemplo()}
cur=(location.hash.slice(1))||"mapa";renderAll();go(cur,false);$("#saveSt").textContent=S.ejemplo?"Ejemplo: no se guarda":"Sin guardar";
(async()=>{if(typeof claude==="undefined")return;
 const dbT=setTimeout(()=>{if(!db)offlineBackup()},10000);
 claude.use("db").then(async d=>{clearTimeout(dbT);if(d){db=d;loadMet();listDrafts();subCom();let last="";try{last=localStorage.getItem("em-last")||""}catch(e){}if(last&&await loadEst(last,true))return;try{const bk=JSON.parse(localStorage.getItem("em-backup")||"null");if(bk&&bk.S&&bk.S.cliente&&!bk.S.ejemplo&&!(await db.doc("estrategias/"+bk.id).get()).exists){S=Object.assign(blank(),bk.S);saved={};savedP={};migrate();renderAll();go("partida",false);save(false);toast("Recuperamos una estrategia que no había llegado a la base: "+S.cliente+".");return}}catch(e){}if(cur==="plan")renderSec("plan")}else offlineBackup()});
 claude.use("user").then(u=>{user=u;myId().then(()=>{})});
 claude.use("assets").then(a=>{assets=a});
 claude.use("sample").then(x=>{sample=x;renderSec("insp");if(!x){const b=$("#bAI");if(b)b.title="IA no disponible en esta vista"}});
 claude.use("downloads").then(x=>{dl=x});
 claude.use("mcp").then(x=>{mcp=x;if(x){renderSec("prev");renderSec("mes");renderSec("insp");renderSec("estr")}})})();
}
