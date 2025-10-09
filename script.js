const scenes = [
  {id: "prologo", title: "Prólogo", text: `Lit Girl despierta en un camerino que no es suyo. Las bombillas del espejo parpadean, revelando a una mujer que no reconoce del todo. En el cristal, alguien escribió con lápiz de labios: <em>“Recuerda quién te mira cuando nadie más lo hace.”</em><br><br>No sabe si es una advertencia o un recuerdo. Al otro lado de la puerta, el teatro respira como un animal dormido.`, optA: {label: "Ajustar el maquillaje y salir al escenario", lean: "mirror"}, optB: {label: "Borrar el mensaje del espejo", lean: "light"}},
  {id: "vestuario", title: "La habitación del vestuario", text: `En el suelo hay cajas con nombres ajenos. Dentro, vestidos, pelucas, perfumes. Cada prenda parece contar una versión diferente de ella. Lit toca un corsé dorado y siente que algo de su cuerpo cambia, como si adoptara otra voz. Entiende que no se trata de disfrazarse, sino de desaparecer.`, optA: {label: "Probarse uno de los vestidos", lean: "mirror"}, optB: {label: "Cerrar las cajas sin mirar dentro", lean: "light"}},
  {id: "guion", title: "El guion olvidado", text: `Sobre una mesa hay un libreto con su nombre en la portada. Lo abre y descubre que todas las líneas están escritas con su letra, pero ninguna la recuerda. Cada frase describe un gesto, una sonrisa, una caída. Ella las lee en voz alta y, por un momento, se siente dirigida por sí misma.`, optA: {label: "Seguir leyendo hasta el final", lean: "mirror"}, optB: {label: "Romper el guion y dejar que las hojas caigan", lean: "light"}},
  {id: "espejo", title: "El espejo en escena", text: `El escenario está vacío salvo por un espejo iluminado. Dentro del reflejo, Lit ve a la showgirl perfecta: la postura, la voz, la mirada. El público imaginario contiene la respiración. El reflejo sonríe y, al hacerlo, algo se quiebra. No sabe cuál de las dos sigue fingiendo.`, optA: {label: "Saludar al reflejo como a una vieja amiga", lean: "mirror"}, optB: {label: "Apagar las luces y quedarse a oscuras", lean: "light"}},
  {id: "final", title: "Último número", text: `Una música suave envuelve el teatro. Lit sabe que ha llegado el final del espectáculo, pero nadie le ha dicho quién aplaude. El aire huele a polvo y a perfume. En el centro del escenario, una voz invisible pregunta: <em>“¿Quién eres cuando no actúas?”</em>`, optA: {label: "Responder: 'Soy todas las que he fingido ser.'", lean: "mirror"}, optB: {label: "Responder: 'No lo sé, pero quiero averiguarlo.'", lean: "light"}}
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
      <button onclick="choose('${scene.optA.lean}')">${scene.optA.label}</button>
      <button onclick="choose('${scene.optB.lean}')">${scene.optB.label}</button>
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
        <h3>Final — La desaparición luminosa</h3>
        <p>Lit se quita las joyas, el maquillaje, los nombres. El teatro se desvanece hasta volverse blanco. Por primera vez, no hay aplausos, ni guion, ni espejo. Solo un resplandor que no juzga ni refleja. En él, algo respira libremente.</p>
        <div style="display:flex; justify-content:center; gap:1rem; flex-wrap:wrap; margin-top:1rem;">
          <img class="cover" src="${coverFace}" alt="Portada - Luminosa">
          <img class="cover" src="${backFace}" alt="Contraportada - Luminosa">
        </div>
        <div style="margin-top:1rem;">
          <button onclick="restart()">Reiniciar</button>
        </div>`;
    } else {
      mainScene.innerHTML = `
        <h3>Final — El último reflejo</h3>
        <p>Lit se mantiene erguida bajo el foco, la sonrisa exacta, la pose perfecta. El público irreal la observa desde la oscuridad. Ella alza la cabeza y brilla. El espejo se agrieta, pero no cae: se multiplica. Cada fragmento la repite al infinito. Ha aprendido a sobrevivir en su propio artificio.</p>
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
