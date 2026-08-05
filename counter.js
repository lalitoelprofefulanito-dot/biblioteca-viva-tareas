/*
  CONTADOR DE VISITAS
  -------------------
  Usa CountAPI (https://countapi.xyz), un servicio público y gratuito que no
  requiere registro ni llaves. Cada "namespace" es tuyo (usamos uno propio:
  bibliotecaviva-molinoderosas) y cada "key" es la página o el proyecto que
  se está contando, así puedes ver qué tan visitado está cada grado o cada
  tarea específica.

  IMPORTANTE (para que lo sepas, no para que lo configures):
  Es un servicio externo gratuito, no algo que tú administras — así que no
  hay garantía de disponibilidad permanente. Para un conteo realmente serio
  y con gráficas de tendencia por fecha, lo más recomendable a mediano plazo
  es agregar Google Analytics (gratis, y ya usas Google Workspace). Esto de
  aquí es un contador visible e inmediato para el piloto, sin necesidad de
  crear ninguna cuenta.
*/

const BV_NAMESPACE = 'bibliotecaviva-molinoderosas';

async function bvContar(key){
  const el = document.getElementById('bv-contador');
  if(!el) return;
  try{
    const resp = await fetch(`https://api.countapi.xyz/hit/${BV_NAMESPACE}/${encodeURIComponent(key)}`);
    const data = await resp.json();
    el.textContent = `👁️ Visitas a esta sección: ${data.value}`;
  }catch(e){
    // Respaldo local si el servicio externo no responde (ej. sin internet)
    const localKey = 'bv_local_' + key;
    const actual = parseInt(localStorage.getItem(localKey) || '0', 10) + 1;
    localStorage.setItem(localKey, actual);
    el.textContent = `👁️ Visitas a esta sección (conteo local): ${actual}`;
  }
}
