function getProyectoActual(){
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if(!id) return null;
  return PROYECTOS.find(p => p.id === id) || null;
}

function pintarFicha(p){
  const box = document.getElementById('ficha');
  if(!p){
    box.innerHTML = `<p><strong>No llegaste con un proyecto seleccionado.</strong><br>
      Regresa a la <a href="index.html">página principal</a> y elige tu grado, libro, campo formativo y proyecto.</p>`;
    return null;
  }
  box.innerHTML = `
    <span class="campo">${p.grado}° grado · ${p.libro} · ${p.campo}</span>
    <h3>${p.nombre}</h3>
    <p><strong>${p.titulo}</strong></p>
    <p>${p.tarea}</p>
    <p><span class="tag">${TOOL_LABELS[p.herramienta]}</span></p>
    <p><em>${p.tareaDigital}</em></p>
  `;
  return p;
}
