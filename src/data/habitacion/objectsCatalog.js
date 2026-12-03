// Catálogo de objetos buscables. Para agregar uno: id, nombre, categoría,
// dificultad (1 a 3), tipos de posición donde puede ir y su dibujo
// (anclado en la base 0,0, dentro de una caja de 80x80).
import { r, c, e, p } from "./svg";

const META = {
  celular: ["tecnologia", 1], llave: ["diario", 3], libro: ["ocio", 1], perfume: ["cuidado", 2],
  auriculares: ["tecnologia", 1], cargador: ["tecnologia", 2], camara: ["tecnologia", 1], cartera: ["accesorios", 1],
  mochila: ["accesorios", 1], carta: ["recuerdos", 2], foto: ["recuerdos", 2], pulsera: ["accesorios", 3],
  reloj: ["accesorios", 2], control: ["tecnologia", 2], taza: ["hogar", 1], anteojos: ["accesorios", 2],
  medias: ["ropa", 2], cepillo: ["cuidado", 2], collar: ["accesorios", 3], regalo: ["recuerdos", 1],
  pasaporte: ["viajes", 2], boleto: ["viajes", 3], peluche: ["recuerdos", 1], anillo: ["accesorios", 3],
  botella: ["hogar", 1],
};

const S="#4a2430";
export const OBJECTS = [
 ["celular","Un celular","mesa estante tela piso",r(-17,-62,34,62,"#3d3550",7)+r(-13,-55,26,46,"#c8dbe6",2)+c(0,-5,2.5,"#fff")],
 ["llave","Una llave","mesa estante tela piso",c(-18,-18,15,"none",'stroke="#d3a63f" stroke-width="8"')+p("M-4-18H32M20-18v13M31-18v10","none","#d3a63f",8)],
 ["libro","Un libro","mesa estante tela piso",p("M-32-4v-24l58-12v24Z","#3f6b73",S,2)+p("M-32-4l8 4 58-12v-24l-8-4v24Z","#fff3df",S,2)+p("M-18-25l30-6","none","#f2d79a",4)],
 ["perfume","Un perfume","mesa estante",r(-22,-44,44,44,"#f0a9bb",12,'stroke="#a8425c" stroke-width="2"')+r(-8,-54,16,12,"#c9a46a")+r(-12,-66,24,14,"#75293f",4)+p("M-13-34v22","none","#fff",5)],
 ["auriculares","Unos auriculares","mesa tela piso pared",p("M-26-24C-30-72 30-72 26-24","none","#34303a",8)+r(-36,-34,19,34,"#a8425c",8)+r(17,-34,19,34,"#a8425c",8)],
 ["cargador","Un cargador","mesa estante tela piso",p("M-6-14C-40 4-40-44-8-38S34-2 36-30","none","#fdfbf7",6)+r(-18,-26,26,26,"#fdfbf7",5,'stroke="#8d8792" stroke-width="2"')+p("M-10-26v-10M0-26v-10","none","#8d8792",4)],
 ["camara","Una cámara","mesa estante tela piso",r(-34,-42,68,42,"#4b4350",7)+r(-34,-42,68,12,"#c9c2c9",5)+r(-22,-52,20,12,"#4b4350",3)+c(6,-18,17,"#221e27",'stroke="#c9c2c9" stroke-width="4"')+c(1,-23,4,"#a9c8e0")],
 ["cartera","Una cartera","mesa tela piso pared",p("M-18-34c0-34 36-34 36 0","none","#6d3a28",6)+p("M-34 0l6-38h56l6 38Z","#b0603f",S,2)+p("M-28-38q28 30 56 0","#8f4a31")+r(-6,-26,12,10,"#e5c374",2)],
 ["mochila","Una mochila","piso pared",p("M-12-66c0-16 24-16 24 0","none","#46563f",6)+r(-31,-68,62,68,"#7d9470",20,'stroke="#46563f" stroke-width="3"')+r(-21,-32,42,28,"#68805d",8)+p("M-14-24h28","none","#f2d79a",3)],
 ["carta","Una carta","mesa estante tela piso",r(-32,-42,64,42,"#fff6e8",3,'stroke="#b98d6a" stroke-width="2"')+p("M-31-41L0-16 31-41","none","#b98d6a",2)+c(0,-16,8,"#a3213f")],
 ["foto","Una fotografía","mesa estante tela piso",`<g transform="rotate(-7)">`+r(-28,-56,56,56,"#fffdf9",2,'stroke="#a99" stroke-width="2"')+r(-22,-50,44,36,"#9cc3cf")+c(-8,-31,7,"#6b3f2d")+c(9,-29,7,"#c07a4a")+p("M-20-14q12-20 22 0q9-18 19 0Z","#a8425c")+`</g>`],
 ["pulsera","Una pulsera","mesa estante tela piso",[...Array(12)].map((_,i)=>c(Math.cos(i*Math.PI/6)*24,-18+Math.sin(i*Math.PI/6)*15,6,i%3?"#5fa7a0":"#e5c374")).join("")],
 ["reloj","Un reloj","mesa estante tela piso",r(-10,-66,20,66,"#6d3a28",6)+c(0,-33,22,"#fbf7ef",'stroke="#c9a46a" stroke-width="6"')+p("M0-45v12l10 6","none",S,3)],
 ["control","Un control remoto","mesa estante tela piso",`<g transform="rotate(28 0 -30)">`+r(-13,-66,26,68,"#2f2c36",9)+c(0,-56,5,"#d9485f")+c(0,-38,8,"#77717f")+[-22,-12,-4].map(y=>c(-5,y,3,"#ddd")+c(6,y,3,"#ddd")).join("")+`</g>`],
 ["taza","Una taza","mesa estante piso",p("M18-34c22-2 20 28-2 24","none","#d9806a",7)+p("M-24-44h44v30q0 14-14 14h-16q-14 0-14-14Z","#d9806a",S,2)+e(-2,-44,22,5,"#6b3a2a")+p("M-8-52q-8-8 0-16M8-52q-8-8 0-16","none","#fff",3,'opacity=".8"')],
 ["anteojos","Unos anteojos","mesa estante tela piso",c(-19,-16,15,"#bfe0ea",'stroke="#3a2530" stroke-width="5"')+c(19,-16,15,"#bfe0ea",'stroke="#3a2530" stroke-width="5"')+p("M-5-19q5-7 10 0M-34-18l-6-12M34-18l6-12","none","#3a2530",5)],
 ["medias","Un par de medias","tela piso",[["#f6e8d8",-18],["#d9899b",8]].map(([f,x])=>p(`M${x}-54h18v32q18 6 18 16t-16 8h-14q-10-4-6-22Z`,f,S,2)+p(`M${x}-46h18M${x}-39h18`,"none","#8e3550",3)).join("")],
 ["cepillo","Un cepillo","mesa estante tela piso",`<g transform="rotate(-35 0 -30)">`+r(-6,-34,12,38,"#8e3550",6)+e(0,-48,18,23,"#8e3550")+e(0,-48,12,17,"#e7b7c0")+[-56,-48,-40].map(y=>c(-5,y,2,S)+c(5,y,2,S)).join("")+`</g>`],
 ["collar","Un collar","mesa estante tela pared",p("M-28-56C-30-10-10-12 0-14S30-10 28-56","none","#d3a63f",4)+p("M0-14l-10 8 10 10 10-10Z","#6fb7d6","#d3a63f",3)],
 ["regalo","Una caja de regalo","mesa estante piso",r(-28,-40,56,40,"#c14d68",3)+r(-33,-50,66,14,"#d9697f",3)+r(-6,-50,12,50,"#f5d28a")+p("M0-50c-30-24-34 4 0 0c34 4 30-24 0 0","none","#f5d28a",6)],
 ["pasaporte","Un pasaporte","mesa estante tela piso",r(-22,-58,44,58,"#2f4568",5,'stroke="#1d2c45" stroke-width="2"')+c(0,-32,11,"none",'stroke="#e5c374" stroke-width="3"')+p("M-11-32h22M0-43v22M-10-12h20","none","#e5c374",3)],
 ["boleto","Un boleto de viaje","mesa estante tela piso",`<g transform="rotate(-10)">`+r(-36,-34,72,32,"#f5dca0",4,'stroke="#a8742f" stroke-width="2"')+p("M16-34v32","none","#a8742f",2,'stroke-dasharray="3 4"')+p("M-26-18h30l-10-8m10 8l-10 8","none","#8e3550",3)+`</g>`],
 ["peluche","Un peluche","tela piso estante",c(-18,-58,10,"#b98258")+c(18,-58,10,"#b98258")+e(0,-18,23,20,"#c8946a")+c(0,-46,21,"#c8946a")+e(0,-39,11,8,"#f2d9bd")+c(-8,-50,3,S)+c(8,-50,3,S)+c(0,-42,3,S)+e(-20,-5,11,8,"#b98258")+e(20,-5,11,8,"#b98258")+p("M-10-27l10 5 10-5v10l-10-5-10 5Z","#a8425c")],
 ["anillo","Un anillo","mesa estante tela piso",c(0,-18,17,"none",'stroke="#d3a63f" stroke-width="7"')+p("M-11-39l5-10h12l5 10-11 11Z","#bfe6f2","#5a8ea8",2)],
 ["botella","Una botella","mesa estante piso",r(-15,-54,30,54,"#8fc3b4",10,'stroke="#427667" stroke-width="2"')+r(-8,-66,16,14,"#427667",3)+r(-15,-34,30,18,"#fbf1e6")+p("M-8-48v8","none","#fff",4)],
].map(([id, nombre, tags, arte]) => ({
  id,
  nombre,
  arte,
  categoria: META[id][0],
  dificultad: META[id][1],
  posiciones: tags.split(" "),
}));

export const OBJECTS_BY_ID = Object.fromEntries(OBJECTS.map((o) => [o.id, o]));
