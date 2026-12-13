/* M3 · Estratega de canales: 8 situaciones, elegir los dos mejores canales y la razón; al final, los canales propios. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var CAN = {
    spe: ['Servicio público de empleo', 'building'], gj: ['Garantía Juvenil', 'user'], ett: ['Empresa de trabajo temporal', 'brief'], age: ['Agencia de colocación', 'users'],
    pg: ['Portal generalista', 'search'], pe: ['Portal especializado', 'filter'], web: ['Web de la empresa', 'globe'], pub: ['Convocatorias y bolsas públicas', 'doc'],
    red: ['Red de contactos', 'chat'], rpd: ['Red profesional digital', 'link'], auto: ['Autocandidatura', 'mail'], feria: ['Feria o evento de selección', 'flag'],
    eures: ['EURES', 'globe'], fct: ['Formación en empresa', 'star']
  };
  var SIT = [
    { quien: 'malak', t: 'Malak acaba de titularse en Desarrollo de Aplicaciones Web. Busca un primer puesto júnior y, si puede, en teletrabajo.',
      ok: ['pe', 'rpd', 'web'], fb: 'Un portal especializado concentra las ofertas de su sector, y una red profesional digital le permite mostrar sus proyectos y contactar con empresas tecnológicas, muchas de ellas con teletrabajo.',
      trampa: { pg: 'Le servirá, pero en un portal generalista sus ofertas se mezclan con miles de otras.', pub: 'No es imposible, pero no encaja con su prioridad de teletrabajo ni con un primer empleo rápido.' },
      mot: [['Son los canales donde están las empresas y ofertas de su sector concreto.', 1], ['Son los canales con más ofertas en total.', 0], ['Son los únicos que no exigen currículum.', 0]] },
    { quien: 'samuel', t: 'Samuel, de Electromecánica, quiere trabajar en su pueblo o en la comarca. En los portales casi no aparecen ofertas de su zona.',
      ok: ['auto', 'red'], fb: 'En un entorno pequeño, la mayoría de los puestos se cubren sin anuncio. Presentarse en persona y que todo el mundo sepa que busca son sus mejores bazas.',
      trampa: { pg: 'Ya ha comprobado que en su zona apenas se publica nada.', eures: 'Su prioridad es quedarse cerca de casa.' },
      mot: [['En zonas pequeñas, el mercado oculto pesa más que el visible.', 1], ['Las empresas pequeñas no pueden publicar ofertas.', 0], ['Así no compite con nadie.', 0]] },
    { quien: 'nadia', t: 'Nadia, de Imagen para el Diagnóstico, quiere llegar a trabajar en la sanidad pública, pero necesita ganar experiencia ya.',
      ok: ['pub', 'pg', 'web', 'auto'], need: 'pub', fb: 'Las convocatorias y bolsas del servicio de salud trabajan su meta; un portal, las webs de clínicas o una autocandidatura le dan experiencia mientras tanto.',
      trampa: { gj: 'No es lo más directo para su objetivo, aunque podría estudiarlo si cumple los requisitos.' },
      mot: [['Combina su objetivo a medio plazo con su necesidad inmediata.', 1], ['En el empleo público no hace falta experiencia, así que da igual.', 0], ['Las bolsas siempre llaman en pocas semanas.', 0]] },
    { quien: 'javier', t: 'Javier, de Cocina, quiere empezar ya. Vive en una zona turística y la temporada de verano está a punto de empezar.',
      ok: ['ett', 'feria', 'auto', 'red'], fb: 'En hostelería de temporada, las ETT y los eventos de selección cubren muchos puestos con rapidez, y presentarse en los restaurantes de la zona funciona bien.',
      trampa: { pub: 'Las convocatorias públicas tardan meses: no responden a su urgencia.', eures: 'Quiere trabajar ya y en su zona.' },
      mot: [['Son canales rápidos y muy usados en un sector con picos de temporada.', 1], ['Las ETT ofrecen siempre contratos indefinidos.', 0], ['En hostelería no se piden currículums.', 0]] },
    { quien: 'lucia', t: 'Lucía tiene 18 años, ha terminado el ciclo hace dos semanas y ahora ni estudia ni trabaja.',
      ok: ['gj', 'spe', 'auto'], fb: 'Cumple el perfil de Garantía Juvenil y, al inscribirse como demandante en el servicio público de empleo, accede a ofertas, orientación y formación. Una autocandidatura en residencias cercanas completa la estrategia.',
      trampa: { eures: 'Puede ser una opción más adelante, pero no es su prioridad ahora.', ett: 'No está descartada, aunque en su sector no es el canal más habitual.' },
      mot: [['Su situación encaja con programas pensados para jóvenes que ni estudian ni trabajan.', 1], ['Garantía Juvenil es obligatoria para todos los menores de 30.', 0], ['El servicio público de empleo solo atiende a personas mayores de 25.', 0]] },
    { quien: 'ivan', t: 'Iván quiere trabajar en las oficinas de la cadena de supermercados donde trabajó tres veranos. No hay ninguna oferta publicada.',
      ok: ['red', 'web', 'auto'], fb: 'Tiene contactos dentro de la empresa y la conoce. Una autocandidatura por la web o directamente a la responsable de la zona, apoyada por sus contactos, es su mejor opción.',
      trampa: { pg: 'No hay oferta publicada: esperar en un portal es perder la ventaja que tiene.', age: 'No necesita intermediario: ya conoce a la empresa.' },
      mot: [['Ya le conocen: su red y una candidatura directa aprovechan esa ventaja.', 1], ['Las empresas solo contratan a quien ha trabajado antes en ellas.', 0], ['Es la única forma de no hacer entrevista.', 0]] },
    { quien: 'nadia', t: 'Nadia se ha planteado trabajar un año en otro país de la Unión Europea para ganar experiencia e idioma.',
      ok: ['eures', 'rpd', 'pe'], need: 'eures', fb: 'EURES es el portal europeo de movilidad profesional, con ofertas y asesoramiento. Una red profesional digital le ayuda a conectar con empresas y profesionales del país.',
      trampa: { pub: 'Las convocatorias públicas españolas no le ayudan a trabajar fuera.', feria: 'Solo si es un evento de movilidad europea; las ferias locales no suelen tener ofertas de fuera.' },
      mot: [['Son canales con alcance europeo y apoyo para la movilidad.', 1], ['Para trabajar en la UE es obligatorio usar EURES.', 0], ['En Europa no se valora el currículum español.', 0]] },
    { quien: 'tu', t: 'Tú: todavía estás en el ciclo y quieres que las empresas de tu sector te conozcan antes de terminar.',
      ok: ['fct', 'feria', 'red', 'rpd'], fb: 'Tu formación en empresa es un proceso de selección de varias semanas, y las ferias y jornadas del centro te ponen delante de quien contrata. Empieza ya a cuidar tu red.',
      trampa: { gj: 'Mientras estudias no puedes inscribirte.', ett: 'Aún no buscas un contrato: buscas que te conozcan.' },
      mot: [['Te permiten demostrar lo que sabes y crear contactos antes de buscar empleo.', 1], ['Las empresas solo contratan a quien hizo las prácticas con ellas.', 0], ['Así te ahorras hacer un currículum.', 0]] }];

  B.act.estratega = function (z, cfg, ctx) {
    var s = B.estado('estratega', { i: 0, r: {}, pts: 0, fin: false, mios: [] });
    var orden = s.orden || (s.orden = B.orden(Object.keys(CAN).length));
    var KEYS = Object.keys(CAN);
    function chips(sel, bloq, okSet) {
      return '<div class="row" style="gap:8px" role="group" aria-label="Canales">' + orden.map(function (k) {
        var id = KEYS[k], on = sel.indexOf(id) >= 0, cls = '';
        if (bloq) cls = okSet.indexOf(id) >= 0 ? ' ok' : (on ? ' ko' : '');
        return '<button type="button" class="btn sm ' + (on ? 'dark' : 'ghost') + cls + '" data-can="' + id + '" aria-pressed="' + on + '"' + (bloq ? ' disabled' : '') + '>' + ic(CAN[id][1], 16) + esc(CAN[id][0]) + '</button>';
      }).join('') + '</div>';
    }
    function render() {
      if (s.fin) return final();
      var S = SIT[s.i], r = s.r[s.i] || { sel: [] }, G = B.datos.gente[S.quien];
      var html = '<div class="act-h"><h3>Estratega de canales · situación ' + (s.i + 1) + ' de ' + SIT.length + '</h3><p>Elige los <b>dos</b> canales que usarías primero.</p></div>' +
        '<div class="card pad row" style="flex-wrap:nowrap;gap:16px">' + B.ilus.avatar(S.quien, 76) + '<div class="stack" style="gap:4px"><b>' + esc(G.nombre) + '</b><span>' + esc(S.t) + '</span></div></div>' +
        chips(r.sel, r.ok !== undefined, S.ok);
      if (r.ok === undefined) html += '<div class="row"><button type="button" class="btn" data-elige>Confirmar mis dos canales</button></div>';
      else {
        var com = r.sel.map(function (id) { return S.ok.indexOf(id) >= 0 ? '<li><b>' + esc(CAN[id][0]) + ':</b> buena elección.</li>' : '<li><b>' + esc(CAN[id][0]) + ':</b> ' + esc(S.trampa[id] || 'no es de los más eficaces en esta situación.') + '</li>'; }).join('');
        html += B.fb(r.ok === 2 ? 'ok' : (r.ok === 1 ? 'mid' : 'ko'), r.ok === 2 ? 'Buena estrategia.' : (r.ok === 1 ? 'Uno de los dos es muy adecuado.' : 'Hay canales más eficaces.'), '<ul>' + com + '</ul>' + esc(S.fb)) +
          '<div class="stack"><b>¿Cuál es la razón principal?</b><div class="pick">' + (S._om || (S._om = B.orden(S.mot.length))).map(function (m, k) {
            var M = S.mot[m], cls = r.m !== undefined ? (M[1] ? ' ok' : (r.m === m ? ' ko' : '')) : '';
            return '<button type="button" class="opt' + cls + '" data-mot="' + m + '"' + (r.m !== undefined ? ' disabled' : '') + '><span class="l">' + B.letra(k) + '</span><span>' + esc(M[0]) + '</span></button>';
          }).join('') + '</div></div>';
        if (r.m !== undefined) html += '<div class="navstep"><span></span><button type="button" class="btn" data-sig>' + (s.i < SIT.length - 1 ? 'Siguiente situación' : 'Ver mi mapa') + ic('arrow', 18) + '</button></div>';
      }
      B.repinta(z, html);
    }
    function final() {
      var cuenta = {};
      Object.keys(s.r).forEach(function (i) { (s.r[i].sel || []).forEach(function (id) { cuenta[id] = (cuenta[id] || 0) + 1; }); });
      var max = SIT.length * 3;
      B.repinta(z, '<div class="act-h"><h3>Tu mapa de estrategia</h3></div>' + B.hecho('Puntuación: ' + s.pts + ' de ' + max + '. Cada situación pedía una combinación distinta: no existe un canal que sirva para todo.') +
        '<div class="card pad stack"><b>Canales que más has usado</b><div class="stack" style="gap:6px">' + Object.keys(cuenta).sort(function (a, b) { return cuenta[b] - cuenta[a]; }).map(function (id) {
          return '<div class="row" style="flex-wrap:nowrap"><span style="flex:0 0 230px">' + esc(CAN[id][0]) + '</span><span class="meter" style="flex:1 1 auto;width:auto"><span style="width:' + Math.round(cuenta[id] / SIT.length * 100) + '%"></span></span><span class="small">' + cuenta[id] + '</span></div>';
        }).join('') + '</div></div>' +
        '<div class="card pad stack"><b>Y ahora tú: ¿cuáles serán tus dos o tres canales principales?</b><p class="small muted">Piensa en tu objetivo del módulo 1. Los usarás en tu plan del módulo 10.</p>' + chips(s.mios, false, []) +
        '<div class="row"><button type="button" class="btn" data-mios>Guardar mis canales</button><button type="button" class="btn ghost sm" data-reset>' + ic('refresh', 16) + 'Repetir las situaciones</button></div><div class="fbz" aria-live="polite"></div></div>');
    }
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-can]'))) {
        var id = b.getAttribute('data-can'), lst = s.fin ? s.mios : ((s.r[s.i] = s.r[s.i] || { sel: [] }).sel), lim = s.fin ? 3 : 2, p = lst.indexOf(id);
        if (p >= 0) lst.splice(p, 1); else if (lst.length < lim) lst.push(id); else { B.toast(s.fin ? 'Elige como máximo tres' : 'Solo dos: quita uno antes'); return; }
        B.guarda(); render(); var nb = B.$('[data-can="' + id + '"]', z); if (nb) nb.focus();
      } else if (e.target.closest('[data-elige]')) {
        var r = s.r[s.i]; if (!r || r.sel.length !== 2) { B.toast('Elige dos canales'); return; }
        var S = SIT[s.i]; r.ok = r.sel.filter(function (id) { return S.ok.indexOf(id) >= 0; }).length;
        if (S.need && r.sel.indexOf(S.need) < 0 && r.ok === 2) r.ok = 1;
        s.pts += r.ok; B.guarda(); render();
      } else if ((b = e.target.closest('[data-mot]'))) {
        var m = +b.getAttribute('data-mot'), r2 = s.r[s.i]; r2.m = m; if (SIT[s.i].mot[m][1]) s.pts++; B.guarda(); render();
      } else if (e.target.closest('[data-sig]')) {
        if (s.i < SIT.length - 1) s.i++; else { s.fin = true; ctx.hecho(); }
        B.guarda(); render(); B.irA(z);
      } else if (e.target.closest('[data-mios]')) {
        if (s.mios.length < 2) { B.toast('Elige dos o tres canales'); return; }
        B.guarda(); B.$('.fbz', z).innerHTML = B.hecho('Guardado. Tus canales: ' + s.mios.map(function (id) { return CAN[id][0]; }).join(', ') + '. Aparecerán en tu plan del módulo 10.');
      } else if (e.target.closest('[data-reset]')) {
        s.i = 0; s.r = {}; s.pts = 0; s.fin = false; s.orden = B.orden(KEYS.length); orden = s.orden; B.guarda(); render();
      }
    };
    render();
  };
  B.CANALES = CAN;
})();
