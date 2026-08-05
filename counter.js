/*
  CONTADOR DE VISITAS
  -------------------
  Usa un servicio público y gratuito de conteo (sin registro ni llaves) para
  llevar un número compartido entre todos los visitantes, no solo un conteo
  local de cada dispositivo.

  HISTORIAL IMPORTANTE (para que lo sepas, no para que lo configures):
  Este contador usaba originalmente countapi.xyz, pero ese servicio dejó de
  existir. Se reemplazó por countapi.mileshilliard.com, un reemplazo directo
  hecho por otro desarrollador con la misma forma de uso. Aun así, sigue
  siendo un servicio externo gratuito sin garantía de permanencia — cualquier
  servicio de este tipo puede desaparecer sin aviso. Si en algún momento el
  número deja de subir o parece atorado, probablemente ese servicio ya no
  esté disponible y haya que sustituirlo de nuevo por otro equivalente.
  Para un conteo realmente serio y con gráficas de tendencia por fecha, lo
  más recomendable a mediano plazo sigue siendo agregar Google Analytics
  (gratis, y ya usas Google Workspace) en vez de depender de este tipo de
  servicios de terceros.
*/

const BV_PREFIX = 'bibliotecaviva-molinoderosas';

async function bvContar(key){
  const el = document.getElementById('bv-contador');
  if(!el) return;
  const uniqueKey = encodeURIComponent(BV_PREFIX + '_' + key);
  try{
    const resp = await fetch(`https://countapi.mileshilliard.com/api/v1/hit/${uniqueKey}`);
    if(!resp.ok) throw new Error('respuesta no válida del servicio de conteo');
    const data = await resp.json();
    const valor = Number(data.value);
    if(!Number.isFinite(valor)) throw new Error('el servicio no devolvió un número válido');
    el.textContent = `👁️ Visitas a esta sección: ${valor}`;
  }catch(e){
    // Respaldo local si el servicio externo no responde (ej. sin internet, o si volvió a desaparecer)
    const localKey = 'bv_local_' + key;
    const actual = parseInt(localStorage.getItem(localKey) || '0', 10) + 1;
    localStorage.setItem(localKey, actual);
    el.textContent = `👁️ Visitas a esta sección (conteo local de este dispositivo): ${actual}`;
  }
}
