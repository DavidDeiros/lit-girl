const scenes = [
  {id: "prologo", title: "Prólogo", text: `Lit Girl despierta en un camerino que no recuerda. Las bombillas del espejo parpadean con un zumbido cansado. Sobre la mesa hay restos de maquillaje, un vaso de agua medio vacío y una flor seca. Fuera, un teatro entero la espera, aunque no hay nadie en las butacas.<br><br>No sabe si es el principio o el final de la función. Solo recuerda una frase que alguien le susurró antes del silencio: <em>“Solo podrás salir cuando recuerdes quién eras antes de que te mirara.”</em>`, optA: {label: "Seguir la luz del pasillo", lean: "light"}, optB: {label: "Explorar el camerino oscuro", lean: "mirror"}},
  {id: "carta", title: "La carta sin remitente", text: `En la habitación que elige, el aire está quieto. Sobre una mesa encuentra una carta, escrita con tinta que parece reciente. No hay nombre en el sobre. La letra es familiar, aunque no sabe de quién.`, optA: {label: "Abrir la carta y leerla", lean: "light"}, optB: {label: "Quemarla sin leer", lean: "mirror"}},
  {id: "cancion", title: "La canción olvidada", text: `Más adelante, en uno de los pasillos, un piano desafinado deja escapar unas notas rotas. Lit Girl se sienta, como si sus manos recordaran una melodía que su mente no alcanza.`, optA: {label: "Recordar la melodía original", lean: "light"}, optB: {label: "Inventar una nueva", lean: "mirror"}},
  {id: "espejo", title: "El espejo cubierto", text: `El pasillo termina en una puerta. Detrás, hay un escenario desnudo. Al fondo, un espejo de cuerpo entero cubierto por una tela. Lit Girl se acerca despacio. La tela respira con el aire que entra desde las rendijas.`, optA: {label: "Destapar el espejo", lean: "light"}, optB: {label: "Dejarlo cubierto", lean: "mirror"}},
  {id: "ultimo", title: "El último acto", text: `La luz del escenario se enciende sin aviso. Del techo cae polvo dorado, como si el aire también tuviera memoria. En el centro, una voz sin cuerpo le dice: <em>“Ha llegado el momento de salir. El público te espera, aunque nadie los vea.”</em>`, optA: {label: "Salir sin máscara, bajo la luz directa", lean: "light"}, optB: {label: "Salir con los guantes y el velo", lean: "mirror"}}
];

const coverFace = "cover-face.jpg";
const coverMirror = "cover-mirror.jpg";
const backFace = "back-face.jpg";
const backMirror = "back-mirror.jpg";

let currentIndex = 0;
let history = [];
const mainScene = document.getElementById("main-scene");

function renderScene(){
  const scene = scenes[currentIndex];
  mainScene.style.opacity=0;
  setTimeout(()=>{
    mainScene.innerHTML=`
      <h2>${scene.title}</h2>
      <div class="scene-text">${scene.text}</div>
      <button onclick="choose('${scene.optA.lean}')">A <span>${scene.optA.label}</span></button>
      <button onclick="choose('${scene.optB.lean}')">B <span>${scene.optB.label}</span></button>
      <div style="margin-top:1rem; font-size:0.8rem; color:#555;">Decisiones tomadas: ${history.length}/${scenes.length}</div>
    `;
    mainScene.style.opacity=1;
  },300);
}

function choose(lean){
  history.push(lean);
  if(currentIndex+1>=scenes.length){
    showFinal();
  }else{
    currentIndex++;
    renderScene();
  }
}

function showFinal(){
  const lightVotes = history.filter(s=>s==="light").length;
  const mirrorVotes = history.filter(s=>s==="mirror").length;
  const final = mirrorVotes>lightVotes?"mirror":"face";
  mainScene.style.opacity=0;
  setTimeout(()=>{
    if(final==="face"){
      mainScene.innerHTML = `
        <h3>Final — La mirada clara</h3>
        <p>Lit Girl sale al escenario sin nada en las manos. El teatro está vacío, pero cada butaca brilla con una luz invisible. En el espejo del fondo, su rostro se disuelve en el resplandor. Todo se vuelve blanco, salvo un detalle: su ojo, firme, luminoso.</p>
        <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap; margin-top:1rem;">
          <img class="cover" src="${coverFace}" alt="Portada - Mirada">
          <img class="cover" src="${backFace}" alt="Contraportada - Mirada">
        </div>
        <div style="margin-top:1rem;">
          <button onclick="restart()">Reiniciar</button>
        </div>`;
    } else {
      mainScene.innerHTML = `
        <h3>Final — El reflejo de la showgirl</h3>
        <p>Lit Girl se cubre con el velo. Las luces del teatro despiertan como un animal. En el suelo, el espejo se agrieta y caen lágrimas sobre su superficie. Las perlas resbalan, los guantes se tiñen de polvo.</p>
        <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap; margin-top:1rem;">
          <img class="cover" src="${coverMirror}" alt="Portada - Reflejo">
          <img class="cover" src="${backMirror}" alt="Contraportada - Reflejo">
        </div>
        <div style="margin-top:1rem;">
          <button onclick="restart()">Reiniciar</button>
        </div>`;
    }
    mainScene.style.opacity=1;
  },500);
}

function restart(){
  currentIndex=0;
  history=[];
  renderScene();
}

renderScene();
