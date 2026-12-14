/* M5 · Detective de CV (4 currículums con errores) y Constructor de CV (3 plantillas, revisión, PDF) → pieza 3. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;

  /* ---------- Detective ---------- */
  var CVS = [
    { quien: 'ivan', n: 'Iván Herrera Gómez', l: [
      { t: 'ivanelcrack99@correo.es · 600 000 000', e: 'Correo poco profesional: transmite poca seriedad.', fix: 'ivan.herrera.gomez@correo.es · 600 000 000' },
      { t: 'DNI: 00000000-X · Estado civil: soltero', e: 'Datos innecesarios: no ayudan a valorar su candidatura y le exponen.', fix: 'Linares (Jaén) · Carné de conducir B' },
      { h: 'Perfil' }, { t: 'Busco trabajo de lo que sea. Soy muy trabajador y responsable.', e: 'Perfil genérico y sin objetivo: «de lo que sea» resta.', fix: 'Técnico Superior en Administración y Finanzas, con formación en empresa en una asesoría contable. Busco incorporarme al área administrativa de una pyme.' },
      { h: 'Formación' }, { t: 'Técnico Superior en Administración y Finanzas · IES de Linares · Finalizado', w: 'Nombre oficial del título, centro y situación: correcto.' },
      { t: 'Educación Secundaria Obligatoria · IES de Linares', e: 'Con un ciclo superior no hace falta detallar la ESO: ocupa espacio sin aportar.', fix: '(Eliminar esta línea.)' },
      { h: 'Experiencia' }, { t: 'Reponedor · Supermercado · Tres veranos. Funciones: reponer, caja.', e: 'Solo enumera tareas: no muestra ningún logro ni competencia.', fix: 'Reponedor y cajero · Supermercado (tres veranos). Controlé el inventario de mi sección con una hoja de cálculo; el último verano me encargué de abrir la tienda.' },
      { t: 'Formación en empresa · Asesoría contable (370 h): registro de facturas y conciliaciones bancarias.', w: 'Concreta, con lugar, horas y tareas del sector: bien.' },
      { h: 'Idiomas e informática' }, { t: 'Inglés: medio.', e: '«Medio» no significa nada concreto.', fix: 'Inglés A2 (autoevaluación con la tabla de Europass).' },
      { t: 'Informática: nivel usuario.', e: 'No dice qué sabe hacer.', fix: 'Hoja de cálculo (tablas dinámicas y funciones de búsqueda), programa de contabilidad y procesador de textos.' },
      { h: 'Aficiones' }, { t: 'Salir con amigos, dormir y ver series.', e: 'No aporta nada al puesto y puede dar mala imagen.', fix: 'Tesorero del club de baloncesto del barrio: gestiono las cuotas de 40 socios.' }] },
    { quien: 'lucia', n: 'Lucía Martín Ortega', l: [
      { t: 'Foto: selfi en la playa con gafas de sol.', e: 'Foto informal. Si pone foto, que sea profesional; también puede no ponerla.', fix: 'Sin foto, o una foto tipo carné con fondo neutro.' },
      { t: 'Hijos: no · Religión: católica', e: 'Datos personales que no deben figurar en un CV.', fix: 'Úbeda (Jaén) · lucia.martin.ortega@correo.es · 600 000 000' },
      { h: 'Perfil' }, { t: 'Soy una persona responsable, trabajadora y con ganas de aprender.', e: 'Adjetivos sin pruebas que podría escribir cualquiera.', fix: 'Técnica en Cuidados Auxiliares de Enfermería con formación en empresa en una residencia de mayores. Busco incorporarme a un centro residencial o de día.' },
      { h: 'Experiencia' }, { t: 'Ninguna.', e: 'Nunca escribas «ninguna»: tiene formación en empresa que debe aparecer aquí.', fix: 'Formación en empresa · Residencia de mayores (400 h): apoyo en higiene, alimentación y movilización con grúa junto al equipo de enfermería.' },
      { h: 'Formación' }, { t: 'Técnico en Cuidados Auxiliares de Enfermería · Finalizado', w: 'Correcto.' },
      { t: 'Curso de primeros auxilios (20 h).', w: 'Formación complementaria útil para el puesto.' },
      { h: 'Otros datos' }, { t: 'Aficiones: leer, música, voluntariado.', e: 'El voluntariado queda escondido entre aficiones: es una prueba de sus competencias.', fix: 'Voluntariado · Comedor social (sábados, un año): atención a usuarios y organización de turnos.' },
      { t: 'Disponibilidad para turnos rotativos y fines de semana.', w: 'Dato útil en su sector.' }] },
    { quien: 'javier', n: 'Javier Soto Ramírez', l: [
      { t: 'javier.soto.cocina@correo.es · 600 000 000 · Linares', w: 'Contacto correcto y profesional.' },
      { t: 'Página 1 de 3', e: 'Demasiado largo para un cambio de sector: debe resumir lo que aporta en una página.', fix: 'Una sola página, centrada en lo que aporta a una cocina.' },
      { h: 'Experiencia' }, { t: 'Peón de construcción (diez años): hormigonera, encofrado, carga y descarga, limpieza de obra, andamios…', e: 'No traduce su experiencia a competencias útiles en cocina.', fix: 'Oficial de obra (diez años): trabajo con plazos ajustados, coordinación con otros oficios y cumplimiento estricto de normas de seguridad.' },
      { t: 'Motivo del cambio: me echaron de la obra.', e: 'Información negativa e innecesaria en el CV.', fix: '(Eliminar.) Explicar el cambio en positivo en el perfil: «Tras diez años en obra, me he formado en cocina, mi vocación».' },
      { h: 'Formación (al final de la página 3)' }, { t: 'Técnico en Cocina y Gastronomía · Finalizado', e: 'Lo más relevante para el puesto está al final: debería ir arriba, con un perfil.', fix: 'Perfil y formación en cocina en la parte superior (CV combinado).' },
      { t: 'Formación en empresa · Restaurante (360 h): partida de fríos y elaboración de postres para menú y carta.', w: 'Prueba concreta de competencias técnicas: bien.' },
      { t: 'Curso de manipulación de alimentos.', w: 'Útil para el puesto.' }] },
    { quien: 'malak', n: 'Malak Benali Haddad', l: [
      { t: 'Desarrolladora web júnior · malak.benali.dev@correo.es', w: 'Titular claro y correo profesional.' },
      { t: '[Diseño: cinco colores de fondo, tres tipografías decorativas y texto en columnas estrechas]', e: 'Diseño recargado que dificulta la lectura y la lectura automática.', fix: 'Una tipografía legible, un color de apoyo y títulos de apartado claros.' },
      { h: 'Competencias' }, { t: 'HTML 80 % · CSS 75 % · JavaScript 60 %', e: 'Los porcentajes no significan nada para quien lee.', fix: 'HTML semántico, CSS con diseño adaptable y JavaScript; accesibilidad web siguiendo las pautas WCAG.' },
      { h: 'Proyectos y prácticas' }, { t: 'Proyecto final: web accesible para una asociación vecinal, con formulario de inscripción y panel de gestión.', w: 'Prueba concreta y relevante.' },
      { t: 'Formación en empresa · Agencia digital (370 h): maquetación de páginas y corrección de errores de accesibilidad.', w: 'Bien descrita.' },
      { t: 'Portfolio: (pendiente de poner el enlace)', e: 'En su perfil, el portfolio es una prueba clave: que no quede pendiente.', fix: 'Portfolio: enlace a su repositorio público con tres proyectos documentados.' },
      { h: 'Idiomas' }, { t: 'Árabe: lengua materna · Inglés: B1 (autoevaluación)', w: 'Niveles claros.' },
      { t: 'Archivo enviado: CV final FINAL2.docx', e: 'Nombre poco profesional y formato editable que puede descolocarse.', fix: 'CV_Malak_Benali_DesarrolladoraWeb.pdf' }] }];

  B.act.detective = function (z, cfg, ctx) {
    var s = B.estado('detective', { i: 0, r: {}, fin: false });
    function R() { return s.r[s.i] || (s.r[s.i] = { hit: {}, chk: false, mej: {}, ver: false }); }
    function render() {
      if (s.fin) return resumen();
      var C = CVS[s.i], r = R(), G = B.datos.gente[C.quien];
      var errores = C.l.filter(function (x) { return x.e; }).length;
      var doc = '<div class="doc"><h4>' + esc(C.n) + '</h4>' + C.l.map(function (x, k) {
        if (x.h) return '<div class="lbl">' + esc(x.h) + '</div>';
        var cls = '', extra = '';
        if (r.chk) { cls = x.e ? (r.hit[k] ? ' fixed' : ' hit') : (r.hit[k] ? ' okline' : ''); extra = x.e ? '<span class="small" style="display:block;color:var(--ko-ink,#8A1F1A)">' + (r.hit[k] ? '✓ Detectado. ' : '✗ Se te escapó. ') + esc(x.e) + '</span>' : (r.hit[k] ? '<span class="small" style="display:block">Esta línea estaba bien: ' + esc(x.w || '') + '</span>' : ''); }
        else if (r.hit[k]) cls = ' hit';
        return '<button type="button" class="ln' + cls + '" data-ln="' + k + '" aria-pressed="' + !!r.hit[k] + '"' + (r.chk ? ' disabled' : '') + '>' + esc(x.t) + extra + '</button>';
      }).join('') + '</div>';
      var html = '<div class="act-h"><h3>Detective de CV · ' + (s.i + 1) + ' de ' + CVS.length + '</h3><p>Este es el CV de ' + esc(G.nombre) + ' (' + esc(G.ciclo) + '). ' + (r.chk ? '' : 'Toca las líneas que tengan un error. Hay ' + errores + '.') + '</p></div>';
      if (!r.chk) {
        html += '<div class="side"><div class="main">' + doc + '</div><div class="aside"><div class="card pad stack"><b>Qué buscar</b><ul class="small"><li>Datos innecesarios o poco profesionales</li><li>Frases vacías o genéricas</li><li>Tareas sin logros</li><li>Niveles imprecisos</li><li>Información mal colocada o que falta</li><li>Formato y diseño</li></ul><span class="small muted">' + Object.keys(r.hit).filter(function (k) { return r.hit[k]; }).length + ' líneas marcadas</span><button type="button" class="btn" data-chk>Comprobar</button></div></div></div>';
      } else {
        var bien = C.l.filter(function (x, k) { return x.e && r.hit[k]; }).length, falsas = C.l.filter(function (x, k) { return !x.e && !x.h && r.hit[k]; }).length;
        html += doc + B.fb(bien === errores && !falsas ? 'ok' : 'mid', 'Has detectado ' + bien + ' de ' + errores + ' errores' + (falsas ? ' y marcado ' + falsas + ' línea' + (falsas > 1 ? 's' : '') + ' correcta' + (falsas > 1 ? 's' : '') : '') + '.', '') +
          '<div class="card pad stack"><b>Ahora propón tu mejora para cada error</b><p class="small muted">Escribe cómo lo dejarías. Después compara con nuestra propuesta.</p>' +
          C.l.map(function (x, k) {
            if (!x.e) return '';
            return '<div class="stack" style="gap:6px;padding:10px 0;border-top:1px solid var(--line2)"><span class="small"><b>Error:</b> ' + esc(x.t) + '</span>' + B.campo('dv-' + k, 'Tu mejora', r.mej[k], { area: true, rows: 2 }) +
              (r.ver ? '<div class="note t small"><b>Propuesta:</b> ' + esc(x.fix) + '</div>' : '') + '</div>';
          }).join('') +
          (r.ver ? '<div class="navstep"><span></span><button type="button" class="btn" data-sig>' + (s.i < CVS.length - 1 ? 'Siguiente CV' : 'Terminar') + ic('arrow', 18) + '</button></div>' : '<button type="button" class="btn" data-ver style="align-self:flex-start">Ver las propuestas</button>') + '</div>';
      }
      B.repinta(z, html);
    }
    function resumen() {
      var tot = 0, ok = 0;
      CVS.forEach(function (C, i) { var r = s.r[i] || { hit: {} }; C.l.forEach(function (x, k) { if (x.e) { tot++; if (r.hit[k]) ok++; } }); });
      B.repinta(z, '<div class="act-h"><h3>Detective de CV</h3></div>' + B.hecho('Has detectado ' + ok + ' de ' + tot + ' errores en cuatro currículums. Ahora, construye el tuyo en la pestaña «Constructor de CV» sin caer en ellos.') +
        '<button type="button" class="btn ghost sm" data-reset>' + ic('refresh', 16) + 'Repetir</button>');
    }
    z.oninput = function (e) { var id = e.target.id || ''; if (id.indexOf('dv-') === 0) { R().mej[id.slice(3)] = e.target.value; B.guarda(); } };
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-ln]'))) { var k = b.getAttribute('data-ln'), r = R(); r.hit[k] = !r.hit[k]; b.classList.toggle('hit', r.hit[k]); b.setAttribute('aria-pressed', String(!!r.hit[k])); B.guarda(); var cnt = B.$('.aside .muted', z); if (cnt) cnt.textContent = Object.keys(r.hit).filter(function (x) { return r.hit[x]; }).length + ' líneas marcadas'; }
      else if (e.target.closest('[data-chk]')) { R().chk = true; B.guarda(); render(); }
      else if (e.target.closest('[data-ver]')) {
        var C = CVS[s.i], r2 = R(), vacios = C.l.filter(function (x, k) { return x.e && B.palabras(r2.mej[k]) < 2; }).length;
        if (vacios) { B.toast('Escribe tu mejora en cada error (te faltan ' + vacios + ')'); return; }
        r2.ver = true; B.guarda(); render();
      } else if (e.target.closest('[data-sig]')) { if (s.i < CVS.length - 1) s.i++; else { s.fin = true; ctx.hecho(); } B.guarda(); render(); B.irA(z); }
      else if (e.target.closest('[data-reset]')) { s.i = 0; s.r = {}; s.fin = false; B.guarda(); render(); }
    };
    render();
  };

  /* ---------- Constructor ---------- */
  var KINDS = ['Empleo', 'Formación en empresa', 'Proyecto', 'Voluntariado'];
  var NIV = ['Lengua materna', 'C2', 'C1', 'B2', 'B1', 'A2', 'A1'];
  function nuevo() {
    var p1 = B.pieza(1) || {}, p2 = B.pieza(2) || {}, br = B.estado('brujula', {});
    return { tpl: 'clasica', nom: '', tit: p2.pu || '', loc: '', tel: '', mail: '', web: '', extra: '', perfil: p1.texto || '',
      form: [{ t: (br.ciclo || p1.ciclo || ''), c: '', a: '' }], comp: [{ t: '', c: '' }], exp: [{ k: 1, p: '', e: '', f: '', l: '' }],
      tec: (p1.tec || []).join('; '), per: (p1.per || []).map(function (x) { return x.c; }).join(', '), idi: [{ i: 'Inglés', n: '' }], dig: '', otros: '' };
  }
  function lista(t) { return String(t || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function cvHTML(d) {
    var h = function (t) { return '<h5>' + t + '</h5>'; };
    var contacto = [d.loc, d.tel, d.mail, d.web, d.extra].filter(Boolean).map(esc).join(' · ');
    var form = (d.form || []).filter(function (x) { return x.t; }).map(function (x) { return '<div class="it"><b>' + esc(x.t) + '</b><span class="muted">' + esc([x.c, x.a].filter(Boolean).join(' · ')) + '</span></div>'; }).join('');
    var comp = (d.comp || []).filter(function (x) { return x.t; }).map(function (x) { return '<li>' + esc(x.t) + (x.c ? ' <span class="muted">(' + esc(x.c) + ')</span>' : '') + '</li>'; }).join('');
    var expPor = function (k) {
      return (d.exp || []).filter(function (x) { return +x.k === k && (x.p || x.e); }).map(function (x) {
        var lg = lista(x.l); return '<div class="it"><b>' + esc(x.p) + (x.e ? ' · ' + esc(x.e) : '') + '</b>' + (x.f ? '<span class="muted">' + esc(x.f) + '</span>' : '') + (lg.length ? '<ul>' + lg.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('');
    };
    var bloquesExp = [[0, 'Experiencia'], [1, 'Formación en empresa'], [2, 'Proyectos'], [3, 'Voluntariado']].map(function (k) { var x = expPor(k[0]); return x ? h(k[1]) + x : ''; });
    var idi = (d.idi || []).filter(function (x) { return x.i; }).map(function (x) { return esc(x.i) + (x.n ? ': ' + esc(x.n) : ''); }).join(' · ');
    var lateral = (d.tec ? h('Competencias técnicas') + '<p>' + esc(d.tec) + '</p>' : '') + (d.per ? h('Competencias personales') + '<p>' + esc(d.per) + '</p>' : '') +
      (idi ? h('Idiomas') + '<p>' + idi + '</p>' : '') + (d.dig ? h('Competencias digitales') + '<p>' + esc(d.dig) + '</p>' : '') + (comp ? h('Formación complementaria') + '<ul>' + comp + '</ul>' : '') + (d.otros ? h('Otros datos') + '<p>' + esc(d.otros) + '</p>' : '');
    var principal = (d.perfil ? h('Perfil') + '<p>' + esc(d.perfil) + '</p>' : '') + (d.tpl === 'cron' ? bloquesExp.join('') + (form ? h('Formación') + form : '') : (form ? h('Formación') + form : '') + bloquesExp.join(''));
    var cab = '<div class="cvh"><div><b>' + esc(d.nom || 'Tu nombre') + '</b><span>' + esc(d.tit || 'Tu titular profesional') + '</span></div><div class="small" style="text-align:right;max-width:46%">' + contacto + '</div></div>';
    var cls = d.tpl === 'moderna' ? 'cvp moderna' : (d.tpl === 'compacta' ? 'cvp compacta' : 'cvp');
    if (d.tpl === 'moderna') return '<div class="' + cls + '">' + cab + '<div class="two"><div>' + lateral + '</div><div>' + principal + '</div></div></div>';
    return '<div class="' + cls + '">' + cab + principal + lateral + '</div>';
  }
  B.cvHTML = cvHTML;
  function textoTotal(d) {
    return [d.nom, d.tit, d.loc, d.tel, d.mail, d.web, d.extra, d.perfil, d.tec, d.per, d.dig, d.otros].concat((d.form || []).map(function (x) { return x.t + ' ' + x.c + ' ' + x.a; }), (d.comp || []).map(function (x) { return x.t + ' ' + x.c; }), (d.exp || []).map(function (x) { return x.p + ' ' + x.e + ' ' + x.f + ' ' + x.l; })).join(' \n');
  }
  function revisa(d) {
    var tt = textoTotal(d), n = B.norm(tt), vac = B.vacias(d.perfil + ' ' + (d.exp || []).map(function (x) { return x.l; }).join(' '));
    var exps = (d.exp || []).filter(function (x) { return x.p || x.e; });
    var logros = exps.filter(function (x) { return lista(x.l).some(function (l) { return B.palabras(l) >= 6; }); }).length;
    var largo = tt.replace(/\s+/g, ' ').length;
    return [
      { ok: !!(d.nom && d.tel && d.mail), t: 'Nombre, teléfono y correo.' },
      { ok: !!d.mail && /@/.test(d.mail) && !/crack|guap|princes|\bloc[oa]\b|xx|love|sexy|bebe|king|queen|killer|\d{4,}/.test(B.norm(d.mail)), t: 'Correo profesional, con tu nombre y sin apodos.' },
      { ok: B.palabras(d.tit) >= 2, t: 'Titular con el puesto que buscas.' },
      { ok: B.palabras(d.perfil) >= 25 && B.palabras(d.perfil) <= 110, t: 'Perfil de tres a cinco líneas (' + B.palabras(d.perfil) + ' palabras).' },
      { ok: (d.form || []).some(function (x) { return B.palabras(x.t) >= 3 && x.c; }), t: 'Formación con el nombre oficial del título y el centro.' },
      { ok: exps.length > 0 && logros === exps.length, t: exps.length ? 'Cada experiencia, práctica o proyecto tiene al menos un logro desarrollado (' + logros + ' de ' + exps.length + ').' : 'Añade al menos tu formación en empresa, un proyecto o un voluntariado.' },
      { ok: (d.idi || []).filter(function (x) { return x.i; }).every(function (x) { return x.n; }) && (d.idi || []).some(function (x) { return x.i; }), t: 'Idiomas con nivel del marco europeo.' },
      { ok: B.palabras(d.dig) >= 4 && !/nivel usuario|usuario avanzado|informatica basica/.test(B.norm(d.dig)), t: 'Competencias digitales concretas (herramientas y para qué).' },
      { ok: !/\b\d{8}-?[a-z]\b|estado civil|solter|casad|divorciad|religi|hijos|embaraz|enfermedad/.test(n), t: 'Sin datos personales innecesarios (DNI, estado civil, hijos, religión, salud).' },
      { ok: !/%/.test(tt), t: 'Sin porcentajes ni barras de nivel.' },
      { ok: vac.length === 0, t: vac.length ? 'Cambia por pruebas: ' + vac.join(', ') + '.' : 'Sin frases vacías.' },
      { ok: largo < 2900, t: largo < 2900 ? 'Extensión adecuada para una página.' : 'Probablemente ocupa más de una página: resume.' }];
  }
  B.act.constructor = function (z, cfg, ctx) {
    var d = B.pieza(3); if (!d) { d = nuevo(); B.pieza(3, d); }
    function inp(path, val, label, ph, area) {
      var id = 'cv-' + path.replace(/\./g, '-');
      return '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' + (area ? '<textarea id="' + id + '" data-p="' + path + '" rows="3" placeholder="' + esc(ph || '') + '">' + esc(val || '') + '</textarea>' : '<input type="text" id="' + id + '" data-p="' + path + '" value="' + esc(val || '') + '" placeholder="' + esc(ph || '') + '" autocomplete="off">') + '</div>';
    }
    function sec(t, body, open) { return '<details class="card pad"' + (open ? ' open' : '') + '><summary style="cursor:pointer;font-weight:700;min-height:36px;font-size:1.05rem">' + t + '</summary><div class="stack" style="margin-top:10px">' + body + '</div></details>'; }
    function editor() {
      return '<div class="stack">' +
        '<div class="card pad stack"><b>Plantilla y orden</b><div class="row" style="gap:8px" role="group" aria-label="Plantilla">' + [['clasica', 'Clásica (combinado)'], ['moderna', 'Moderna, dos columnas'], ['compacta', 'Compacta'], ['cron', 'Cronológico: experiencia primero']].map(function (t) {
          return '<button type="button" class="btn sm ' + (d.tpl === t[0] ? 'dark' : 'ghost') + '" data-tpl="' + t[0] + '" aria-pressed="' + (d.tpl === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        '<span class="small muted">Practica con datos reales o entre corchetes, como [Tu teléfono]. Todo se guarda solo en este navegador.</span></div>' +
        sec('Datos de contacto', inp('nom', d.nom, 'Nombre y apellidos') + inp('tit', d.tit, 'Titular: el puesto que buscas', 'Técnica en Cuidados Auxiliares de Enfermería') + '<div class="cols2">' + inp('loc', d.loc, 'Localidad', 'Linares (Jaén)') + inp('tel', d.tel, 'Teléfono') + '</div>' + '<div class="cols2">' + inp('mail', d.mail, 'Correo profesional') + inp('web', d.web, 'Portfolio o perfil profesional (opcional)') + '</div>' + inp('extra', d.extra, 'Otro dato útil (opcional)', 'Carné B y vehículo propio'), true) +
        sec('Perfil profesional', inp('perfil', d.perfil, 'Tu perfil (del módulo 1, adaptado al puesto)', '', true)) +
        sec('Formación académica', (d.form || []).map(function (x, i) { return '<div class="card pad stack" style="background:var(--bg)">' + inp('form.' + i + '.t', x.t, 'Título oficial', 'Técnico Superior en…') + '<div class="cols2">' + inp('form.' + i + '.c', x.c, 'Centro y localidad') + inp('form.' + i + '.a', x.a, 'Situación o años', 'Finalizado') + '</div>' + (i ? '<button type="button" class="btn sm ghost" data-del="form.' + i + '">' + ic('trash', 16) + 'Quitar</button>' : '') + '</div>'; }).join('') + '<button type="button" class="btn sm soft" data-add="form">' + ic('plus', 16) + 'Añadir formación</button>') +
        sec('Experiencia, formación en empresa, proyectos y voluntariado', (d.exp || []).map(function (x, i) {
          return '<div class="card pad stack" style="background:var(--bg)"><div class="row" style="gap:6px" role="group" aria-label="Tipo">' + KINDS.map(function (k, j) { return '<button type="button" class="btn sm ' + (+x.k === j ? 'dark' : 'ghost') + '" data-kind="' + i + '.' + j + '" aria-pressed="' + (+x.k === j) + '">' + k + '</button>'; }).join('') + '</div>' +
            '<div class="cols2">' + inp('exp.' + i + '.p', x.p, 'Puesto o nombre', 'Técnica en cuidados / Proyecto final…') + inp('exp.' + i + '.e', x.e, 'Empresa, entidad o centro', 'Residencia de mayores, Úbeda') + '</div>' + inp('exp.' + i + '.f', x.f, 'Duración o fechas', '400 h / tres veranos') +
            inp('exp.' + i + '.l', x.l, 'Logros: uno por línea, empezando con un verbo', 'Apoyé en la movilización de residentes con grúa junto al equipo de enfermería.', true) + '<button type="button" class="btn sm ghost" data-del="exp.' + i + '">' + ic('trash', 16) + 'Quitar</button></div>';
        }).join('') + '<button type="button" class="btn sm soft" data-add="exp">' + ic('plus', 16) + 'Añadir experiencia o proyecto</button>') +
        sec('Competencias', inp('tec', d.tec, 'Técnicas', '', true) + inp('per', d.per, 'Personales (que se vean en tu experiencia)') + inp('dig', d.dig, 'Digitales: herramientas y para qué', 'Hoja de cálculo para controlar stock; programa de citas…', true)) +
        sec('Idiomas', (d.idi || []).map(function (x, i) {
          return '<div class="row" style="flex-wrap:nowrap;align-items:flex-end">' + inp('idi.' + i + '.i', x.i, 'Idioma') + '<div class="field"><label for="cv-n' + i + '">Nivel</label><select id="cv-n' + i + '" data-p="idi.' + i + '.n"><option value="">Elige…</option>' + NIV.map(function (n) { return '<option' + (x.n === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div>' +
            (i ? '<button type="button" class="btn sm ghost" data-del="idi.' + i + '" aria-label="Quitar idioma">' + ic('trash', 16) + '</button>' : '') + '</div>';
        }).join('') + '<button type="button" class="btn sm soft" data-add="idi">' + ic('plus', 16) + 'Añadir idioma</button><span class="small muted">¿Dudas con tu nivel? Usa la tabla de autoevaluación de <a href="https://europass.europa.eu/es/create-europass-cv" target="_blank" rel="noopener">Europass</a>.</span>') +
        sec('Formación complementaria y otros datos', (d.comp || []).map(function (x, i) { return '<div class="cols2">' + inp('comp.' + i + '.t', x.t, 'Curso', 'Primeros auxilios') + inp('comp.' + i + '.c', x.c, 'Horas u organismo', '20 h') + '</div>'; }).join('') + '<button type="button" class="btn sm soft" data-add="comp">' + ic('plus', 16) + 'Añadir curso</button>' + inp('otros', d.otros, 'Otros datos de interés (disponibilidad, carnés…)', '', true)) + '</div>';
    }
    function render() {
      B.repinta(z, '<div class="act-h"><h3>Constructor de CV · pieza 3</h3><p>Rellena por apartados; a la derecha ves tu CV y su revisión. Se ha rellenado con lo que hiciste en el módulo 1.</p></div>' +
        '<div class="side"><div class="main" style="flex:1 1 380px">' + editor() + '</div><div class="aside" style="flex:1 1 420px;position:sticky;top:76px;align-self:flex-start"><div id="cvprev">' + cvHTML(d) + '</div>' +
        '<div class="card pad stack"><b>Revisión automática</b><div id="cvck">' + B.checks(revisa(d)) + '</div><div class="row"><button type="button" class="btn" data-fin>' + ic('doc', 18) + 'Guardar en el dossier</button><a class="btn ghost" href="#/imprimir/cv">' + ic('print', 18) + 'Descargar PDF</a></div><div class="fbz" aria-live="polite"></div></div></div></div>');
    }
    function set(path, v) { var p = path.split('.'), o = d; for (var i = 0; i < p.length - 1; i++) o = o[p[i]]; o[p[p.length - 1]] = v; }
    function upd() { d.final = false; B.pieza(3, d); B.$('#cvprev', z).innerHTML = cvHTML(d); B.$('#cvck', z).innerHTML = B.checks(revisa(d)); }
    z.oninput = function (e) { var p = e.target.getAttribute('data-p'); if (!p) return; set(p, e.target.value); upd(); };
    z.onchange = z.oninput;
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-tpl]'))) { d.tpl = b.getAttribute('data-tpl'); B.pieza(3, d); render(); }
      else if ((b = e.target.closest('[data-add]'))) { var k = b.getAttribute('data-add'); d[k].push(k === 'exp' ? { k: 1, p: '', e: '', f: '', l: '' } : (k === 'idi' ? { i: '', n: '' } : { t: '', c: '', a: '' })); B.pieza(3, d); render(); }
      else if ((b = e.target.closest('[data-del]'))) { var q = b.getAttribute('data-del').split('.'); d[q[0]].splice(+q[1], 1); B.pieza(3, d); render(); }
      else if ((b = e.target.closest('[data-kind]'))) { var r = b.getAttribute('data-kind').split('.'); d.exp[+r[0]].k = +r[1]; B.pieza(3, d); render(); }
      else if (e.target.closest('[data-fin]')) {
        var mal = revisa(d).filter(function (c) { return !c.ok; });
        d.final = mal.length <= 1; B.pieza(3, d); B.pintaBarra();
        B.$('.fbz', z).innerHTML = d.final ? B.hecho('Tu CV está en el dossier (pieza 3). Descárgalo en PDF con un nombre profesional: CV_Nombre_Apellido_Puesto.pdf.') : B.fb('mid', 'Guardado como borrador.', 'Revisa los avisos marcados antes de darlo por terminado.');
        if (d.final) ctx.hecho();
      }
    };
    /* Mantener abiertos los apartados al repintar */
    var abiertos = {};
    z.addEventListener('toggle', function (e) { if (e.target.tagName === 'DETAILS') { var s = e.target.querySelector('summary').textContent; abiertos[s] = e.target.open; } }, true);
    var _render = render;
    render = function () { _render(); B.$$('details', z).forEach(function (x) { var s = x.querySelector('summary').textContent; if (abiertos[s]) x.open = true; }); };
    render();
  };
  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[3] = function (d) { return cvHTML(d); };

  B.ruta(/^#\/imprimir\/cv$/, function (mt, main) {
    B.migas = [{ t: 'Mi dossier', h: '#/dossier/3' }, { t: 'CV en PDF' }];
    var d = B.pieza(3);
    main.innerHTML = '<div class="wrap page"><div class="no-print card pad stack"><h1>Tu CV listo para PDF</h1>' + (d ? '<p>Pulsa <b>Descargar PDF</b>. El archivo se llamará <b>CV_Nombre_Apellido_Puesto.pdf</b>, como recomiendan las empresas. Si prefieres imprimirlo, desactiva «Encabezados y pies de página».</p><div class="row"><button type="button" class="btn" id="cvimp">' + ic('download', 18) + 'Descargar PDF</button><button type="button" class="btn ghost" id="cvimp2">' + ic('print', 18) + 'Imprimir</button><a class="btn ghost" href="#/m/5/6">Volver al constructor</a></div>' : '<p>Todavía no has empezado tu CV. <a href="#/m/5/6">Ir al constructor</a>.</p>') + '</div>' + (d ? '<div style="max-width:800px;margin:20px auto">' + cvHTML(d) + '</div>' : '') + '</div>';
    var b = B.$('#cvimp', main);
    if (b) b.addEventListener('click', function () {
      var limpia = function (x) { return String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9 ]+/g, ' ').trim().split(/\s+/).filter(Boolean); };
      var partes = ['CV'].concat(limpia(d.nom).slice(0, 3), limpia(d.tit).filter(function (w) { return !/^(de|del|la|las|el|los|en|y|e|para|con|a)$/i.test(w); }).slice(0, 3));
      /* En el PDF el CV va en una sola columna: la plantilla «moderna» se ordena como la clásica (perfil arriba) */
      var tmp = document.createElement('div');
      tmp.style.cssText = 'position:absolute;left:-10000px;top:0;width:800px';
      tmp.innerHTML = cvHTML(d.tpl === 'moderna' ? Object.assign({}, d, { tpl: 'clasica' }) : d);
      main.appendChild(tmp);
      B.descargaPDF(tmp.firstElementChild, 'CV' + (d.nom ? ' · ' + d.nom : ''), partes.join('_') + '.pdf', 'Currículum' + (d.nom ? ' · ' + d.nom : ''));   // el CV va a empresas: el pie no menciona el campus
      tmp.remove();
    });
    var b2 = B.$('#cvimp2', main); if (b2) b2.addEventListener('click', function () { window.print(); });
  });
})();
