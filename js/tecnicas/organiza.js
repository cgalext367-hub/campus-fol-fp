/* Campus FOL FP · TÉCNICAS DE ESTUDIO · Bloque 1 (Organiza tu estudio) y motores genéricos */
(function () {
  'use strict';
  var TE = window.TE, esc = TE.esc, ic = TE.ic, $ = TE.$, $$ = TE.$$;
  var DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], DC = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  var COLS = ['#1F5BC4', '#B8401A', '#1D7A4B', '#8C2A4E', '#875800', '#5E43B5', '#0E7C86', '#6B6F7A'];
  TE.DIAS = DIAS; TE.DC = DC; TE.COLS = COLS;

  /* ---------- fechas ---------- */
  TE.hoyISO = function () { var d = new Date(); return TE.iso8601(d); };
  TE.iso8601 = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  TE.fecha = function (s) { var p = String(s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; };
  TE.mas = function (s, n) { var d = TE.fecha(s); d.setDate(d.getDate() + n); return TE.iso8601(d); };
  TE.dif = function (a, b) { return Math.round((TE.fecha(b) - TE.fecha(a)) / 86400000); };
  TE.fmt = function (s, largo) {
    var d = TE.fecha(s); if (!d) return '';
    var M = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], dw = DIAS[(d.getDay() + 6) % 7];
    return (largo ? dw : dw.slice(0, 3)).toLowerCase() + ' ' + d.getDate() + ' ' + M[d.getMonth()];   /* en minúscula: va en mitad de frase */
  };

  /* ---------- motores genéricos usados desde los contenidos ---------- */
  TE.tools.clasificar = function (el, cfg, id) { TE.clasificar(el, cfg, function (b, t) { if (b / t >= 0.75) TE.logro(id); }); };
  TE.tools.ordenar = function (el, cfg, id) { TE.ordenar(el, cfg, function (ok) { if (ok) TE.logro(id); }); };
  TE.tools.relacionar = function (el, cfg, id) { TE.relacionar(el, cfg, function (b, t) { if (b / t >= 0.75) TE.logro(id); }); };

  /* =========================================================
     PLANIFICADOR SEMANAL
     ========================================================= */
  TE.tools.planificador = function (el, cfg, id) {
    var D = TE.dato('plan') || { modulos: [], tareas: [], dias: [60, 60, 60, 60, 60, 90, 30], bloque: 45, descanso: 10, objetivo: '' };
    var plan = null;
    function guarda() { TE.dato('plan', D); }
    function colorMod(i) { return COLS[i % COLS.length]; }
    function pinta() {
      var mods = D.modulos.map(function (m, i) { return '<span class="te-chipbtn" style="border-color:' + colorMod(i) + '"><i style="width:10px;height:10px;border-radius:3px;background:' + colorMod(i) + ';display:inline-block"></i>' + esc(m) + '<button type="button" class="te-ib" style="width:28px;height:28px;border:0" data-quita-mod="' + i + '" aria-label="Quitar ' + esc(m) + '">' + ic('x', 14) + '</button></span>'; }).join('');
      var sug = ['IPE I', 'IPE II', 'Sostenibilidad', 'FOL', 'Seguridad Vial'].filter(function (m) { return D.modulos.indexOf(m) < 0; });
      var tareas = D.tareas.map(function (t, i) {
        return '<div class="te-fila te-fila-tarea" style="grid-template-columns:1.1fr 2fr .8fr .9fr .9fr .9fr auto">' +
          '<label>Módulo<select data-t="' + i + '" data-k="m">' + D.modulos.map(function (m, k) { return '<option value="' + k + '"' + (+t.m === k ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') + '</select></label>' +
          '<label>Tarea<input type="text" data-t="' + i + '" data-k="t" value="' + esc(t.t) + '" placeholder="Ej.: esquema del tema 3" maxlength="80"></label>' +
          '<label>Minutos<input type="number" min="10" max="600" step="5" data-t="' + i + '" data-k="min" value="' + (t.min || 45) + '"></label>' +
          '<label>Importancia<select data-t="' + i + '" data-k="imp">' + ['alta', 'media', 'baja'].map(function (v) { return '<option' + (t.imp === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select></label>' +
          '<label>Dificultad<select data-t="' + i + '" data-k="dif">' + ['alta', 'media', 'baja'].map(function (v) { return '<option' + (t.dif === v ? ' selected' : '') + '>' + v + '</option>'; }).join('') + '</select></label>' +
          '<label>Para el<select data-t="' + i + '" data-k="lim"><option value="">Sin fecha</option>' + DIAS.map(function (d, k) { return '<option value="' + k + '"' + (String(t.lim) === String(k) ? ' selected' : '') + '>' + d + '</option>'; }).join('') + '</select></label>' +
          '<button type="button" class="te-ib" data-quita-t="' + i + '" aria-label="Quitar la tarea ' + (i + 1) + '">' + ic('trash', 16) + '</button></div>';
      }).join('');
      el.innerHTML = '<div class="te-form">' +
        '<div class="te-caja-gris"><h4 style="margin-bottom:8px">1. Tus módulos</h4><div class="te-row">' + (mods || '<span class="small muted">Añade al menos un módulo.</span>') + '</div>' +
        '<div class="te-row" style="margin-top:10px">' + sug.map(function (m) { return '<button type="button" class="te-chipbtn" data-pon-mod="' + esc(m) + '">' + ic('plus', 14) + esc(m) + '</button>'; }).join('') +
        '<span style="display:flex;gap:6px;align-items:center"><input type="text" id="te-pl-mod" placeholder="Otro módulo" maxlength="30" style="width:170px"><button type="button" class="btn sm ghost" data-otro-mod>' + ic('plus', 16) + 'Añadir</button></span></div></div>' +
        '<div class="te-caja-gris"><h4 style="margin-bottom:8px">2. Tus tareas</h4><div class="te-form">' + (tareas || '<span class="small muted">Todavía no hay tareas.</span>') + '</div>' +
        '<div class="te-acciones"><button type="button" class="btn sm" data-nueva-t' + (D.modulos.length ? '' : ' disabled') + '>' + ic('plus', 16) + 'Añadir tarea</button>' + (D.tareas.length ? '' : '<button type="button" class="btn sm ghost" data-ejemplo>Cargar un ejemplo</button>') + '</div></div>' +
        '<div class="te-caja-gris"><h4 style="margin-bottom:8px">3. Tu tiempo libre real cada día (minutos)</h4><div class="te-dias">' + DC.map(function (d, k) { return '<label>' + d + '<input type="number" min="0" max="600" step="5" data-dia="' + k + '" value="' + (D.dias[k] || 0) + '"></label>'; }).join('') + '</div>' +
        '<div class="te-2c" style="margin-top:10px"><label>Duración de cada bloque<select data-cfg="bloque">' + [25, 30, 45, 50].map(function (v) { return '<option value="' + v + '"' + (+D.bloque === v ? ' selected' : '') + '>' + v + ' minutos</option>'; }).join('') + '</select></label>' +
        '<label>Descanso entre bloques<select data-cfg="descanso">' + [5, 10, 15].map(function (v) { return '<option value="' + v + '"' + (+D.descanso === v ? ' selected' : '') + '>' + v + ' minutos</option>'; }).join('') + '</select></label></div></div>' +
        '<label>Mi objetivo de la semana (opcional)<input type="text" data-cfg="objetivo" maxlength="140" value="' + esc(D.objetivo || '') + '" placeholder="Ej.: entregar el informe de IPE II y llevar FOL al día"></label>' +
        '<div class="te-acciones"><button type="button" class="btn" data-generar' + (D.tareas.length ? '' : ' disabled') + '>' + ic('calendar', 18) + 'Generar mi plan</button></div></div>' +
        '<div id="te-pl-res" aria-live="polite"></div>';
      if (plan) pintaPlan();
    }
    function generar() {
      var B = +D.bloque, P = +D.descanso, cap = D.dias.map(function (m) { return +m || 0; }), dias = [[], [], [], [], [], [], []], avisos = [];
      var V = { alta: 3, media: 2, baja: 1 };
      var lista = D.tareas.map(function (t, i) { return Object.assign({ i: i }, t); }).filter(function (t) { return t.t && +t.min > 0; });
      lista.sort(function (a, b) {
        var la = a.lim === '' || a.lim == null ? 9 : +a.lim, lb = b.lim === '' || b.lim == null ? 9 : +b.lim;
        return la - lb || V[b.imp] - V[a.imp] || V[b.dif] - V[a.dif];
      });
      lista.forEach(function (t) {
        var resto = +t.min, n = 0, lim = t.lim === '' || t.lim == null ? 6 : +t.lim;
        while (resto > 0) {
          var dur = Math.min(B, resto), elegido = -1;
          if (resto - dur > 0 && resto - dur < 10) dur = resto;     // no dejar trocitos de menos de 10 minutos
          var cands = [];
          for (var d = 0; d <= lim; d++) {
            var usados = dias[d].reduce(function (s, b) { return s + b.min; }, 0) + P * Math.max(0, dias[d].length - 1), mismos = dias[d].filter(function (b) { return b.i === t.i; }).length;
            var hace = dur + (dias[d].length ? P : 0);   // el descanso solo va entre bloques
            if (cap[d] - usados >= hace && mismos < 2) cands.push({ d: d, libre: cap[d] - usados });
          }
          if (cands.length) {
            if (t.lim === '' || t.lim == null) { cands.sort(function (a, b) { return b.libre - a.libre || a.d - b.d; }); }
            elegido = cands[0].d;
            dias[elegido].push({ i: t.i, m: +t.m, t: t.t, min: dur, dif: t.dif, imp: t.imp, n: ++n });
          } else {
            avisos.push('No cabe: <b>' + esc(t.t) + '</b> (' + resto + ' min' + (t.lim !== '' && t.lim != null ? ' para el ' + DIAS[+t.lim].toLowerCase() : '') + '). Libera tiempo, reduce la tarea o empieza antes.');
            break;
          }
          resto -= dur;
        }
      });
      dias.forEach(function (L) { L.sort(function (a, b) { return V[b.dif] - V[a.dif] || V[b.imp] - V[a.imp]; }); });
      var total = dias.reduce(function (s, L) { return s + L.reduce(function (x, b) { return x + b.min; }, 0); }, 0);
      plan = { dias: dias, avisos: avisos, total: total, cap: cap };
      TE.logro(id);
    }
    function pintaPlan() {
      var r = $('#te-pl-res', el), P = +D.descanso;
      var cols = plan.dias.map(function (L, d) {
        var usados = 0, h = '';
        L.forEach(function (b, k) {
          if (k) { h += '<div class="te-blq desc">Descanso ' + P + ' min</div>'; usados += P; }
          h += '<div class="te-blq" style="--col:' + colorMod(b.m) + '"><b>' + esc(b.t) + '</b>' + esc(D.modulos[b.m] || '') + ' · ' + b.min + ' min' + (b.dif === 'alta' ? ' · difícil' : '') + '</div>';
          usados += b.min;
        });
        var libre = plan.cap[d] - usados;
        if (!L.length) h += '<div class="te-blq libre">' + (plan.cap[d] ? 'Libre o repaso ligero' : 'Sin tiempo de estudio') + '</div>';
        else if (libre > 0) h += '<div class="te-blq libre">Te quedan ' + libre + ' min</div>';
        return '<div class="te-dia"><h4>' + DC[d] + '<span>' + plan.cap[d] + ' min</span></h4>' + h + '</div>';
      }).join('');
      var ley = D.modulos.map(function (m, i) { return '<span style="--col:' + colorMod(i) + '"><i></i>' + esc(m) + '</span>'; }).join('');
      var metas = plan.dias.map(function (L, d) { if (!L.length) return ''; var u = []; L.forEach(function (b) { if (u.indexOf(b.t) < 0) u.push(b.t); }); return '<li><b>' + DIAS[d] + ':</b> ' + u.map(esc).join(' · ') + '</li>'; }).join('');
      r.innerHTML = '<div class="te-sec" style="padding-top:18px"><h3 style="font-size:20px">Tu plan de la semana</h3>' +
        (plan.avisos.length ? '<div class="te-aviso">' + plan.avisos.join('<br>') + '</div>' : '<div class="te-fbox bien"><b>Todo cabe en tu semana.</b> Has repartido ' + plan.total + ' minutos de estudio. Lo difícil va al principio de cada día.</div>') +
        '<div class="te-leyenda">' + ley + '</div><div class="te-plan">' + cols + '</div>' +
        '<div class="te-caja-gris"><h4>Objetivos de cada día</h4><ul style="margin:6px 0 0;padding-left:20px">' + (metas || '<li>No hay tareas repartidas.</li>') + '</ul>' + (D.objetivo ? '<p style="margin-top:8px"><b>Objetivo de la semana:</b> ' + esc(D.objetivo) + '</p>' : '') + '</div>' +
        '<div class="te-acciones"><button type="button" class="btn" data-pdf>' + ic('download', 18) + 'Descargar mi plan en PDF</button><span class="small muted">Al final de la semana, revisa qué se cumplió y ajusta.</span></div></div>';
    }
    function pdf() {
      TE.pdf('Mi plan semanal', function (d) {
        d.h1('Mi plan semanal');
        if (D.objetivo) d.p([{ t: 'Objetivo de la semana: ', b: true }, D.objetivo]);
        var filas = [['Día', 'Tiempo', 'Bloques de estudio (lo difícil, primero)']];
        plan.dias.forEach(function (L, k) { filas.push([DIAS[k], plan.cap[k] + ' min', L.length ? L.map(function (b) { return b.t + ' (' + (D.modulos[b.m] || '') + ', ' + b.min + ' min)'; }).join(' · descanso ' + D.descanso + ' min · ') : 'Libre o repaso ligero']); });
        d.tabla(filas, { cabecera: true });
        if (plan.avisos.length) { d.h3('Avisos'); d.lista(plan.avisos.map(TE.textoPlano)); }
        d.h2('Mis tareas');
        d.tabla([['Tarea', 'Módulo', 'Minutos', 'Importancia', 'Dificultad', 'Para el']].concat(D.tareas.filter(function (t) { return t.t; }).map(function (t) { return [t.t, D.modulos[t.m] || '', String(t.min), t.imp, t.dif, t.lim === '' || t.lim == null ? 'Sin fecha' : DIAS[+t.lim]]; })), { cabecera: true });
        d.h2('Revisión al final de la semana');
        d.lista(['¿Qué tareas he terminado?', '¿Qué no se cumplió y por qué?', '¿Qué cambio para la semana que viene?']);
      }, 'mi-plan-semanal.pdf');
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-pon-mod')) { D.modulos.push(b.getAttribute('data-pon-mod')); guarda(); pinta(); }
      else if (b.hasAttribute('data-otro-mod')) { var v = $('#te-pl-mod', el).value.trim(); if (v && D.modulos.indexOf(v) < 0) { D.modulos.push(v); guarda(); pinta(); } }
      else if (b.hasAttribute('data-quita-mod')) { var k = +b.getAttribute('data-quita-mod'); D.modulos.splice(k, 1); D.tareas = D.tareas.filter(function (t) { return +t.m !== k; }).map(function (t) { if (+t.m > k) t.m = +t.m - 1; return t; }); guarda(); plan = null; pinta(); }
      else if (b.hasAttribute('data-nueva-t')) { D.tareas.push({ m: 0, t: '', min: 45, imp: 'media', dif: 'media', lim: '' }); guarda(); pinta(); var ins = $$('input[data-k="t"]', el); if (ins.length) ins[ins.length - 1].focus(); }
      else if (b.hasAttribute('data-quita-t')) { D.tareas.splice(+b.getAttribute('data-quita-t'), 1); guarda(); pinta(); }
      else if (b.hasAttribute('data-ejemplo')) {
        D.modulos = ['FOL', 'IPE II', 'Sostenibilidad']; D.dias = [60, 60, 60, 60, 60, 90, 30]; D.bloque = 25; D.descanso = 5;
        D.tareas = [{ m: 0, t: 'Estudiar UD 3 para el examen', min: 90, imp: 'alta', dif: 'alta', lim: 3 }, { m: 1, t: 'Terminar el estudio de mercado', min: 90, imp: 'alta', dif: 'media', lim: 4 }, { m: 2, t: 'Leer el caso de economía circular', min: 30, imp: 'media', dif: 'baja', lim: '' }, { m: 0, t: 'Preguntas de práctica de la UD 3', min: 45, imp: 'alta', dif: 'media', lim: 3 }];
        guarda(); pinta();
      }
      else if (b.hasAttribute('data-generar')) { generar(); pintaPlan(); var r = $('#te-pl-res', el); r.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      else if (b.hasAttribute('data-pdf')) pdf();
    });
    el.addEventListener('change', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-t')) { var tk = D.tareas[+t.getAttribute('data-t')], k = t.getAttribute('data-k'); tk[k] = k === 'min' ? Math.max(5, +t.value || 0) : (k === 'm' ? +t.value : t.value); guarda(); var g = $('[data-generar]', el); if (g) g.disabled = !D.tareas.length; }
      else if (t.hasAttribute('data-dia')) { D.dias[+t.getAttribute('data-dia')] = Math.max(0, +t.value || 0); guarda(); }
      else if (t.hasAttribute('data-cfg')) { var c = t.getAttribute('data-cfg'); D[c] = c === 'objetivo' ? t.value.trim() : +t.value; guarda(); }
    });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'te-pl-mod') { e.preventDefault(); $('[data-otro-mod]', el).click(); } });
    pinta();
  };

  /* =========================================================
     DIVIDE UN TEMA EN METAS
     ========================================================= */
  var EJ_DIV = [
    { tema: 'Sostenibilidad · UD 4 · Productos y servicios de la economía verde y circular', ap: ['Modelo lineal', 'Economía circular', 'Ecodiseño', 'Ciclo de vida'] },
    { tema: 'IPE I · UD 6 · El salario y la Seguridad Social', ap: ['Devengos', 'Deducciones', 'Líquido a percibir', 'Seguridad Social'] },
    { tema: 'Seguridad Vial · UD 2 · Factores de riesgo en la conducción', ap: ['Alcohol, drogas y fármacos', 'Sueño y fatiga', 'Distracciones', 'Velocidad'] }
  ];
  TE.tools.divide = function (el, cfg, id) {
    var D = TE.dato('divide') || { tema: '', ap: '', dias: 5, metas: [], objetivo: '' };
    function guarda() { TE.dato('divide', D); }
    function pinta() {
      var hechas = D.metas.filter(function (m) { return m.h; }).length;
      el.innerHTML = '<div class="te-form"><div class="te-row"><span class="small muted">Ejemplos de tus módulos:</span>' + EJ_DIV.map(function (x, i) { return '<button type="button" class="te-chipbtn" data-ej="' + i + '">' + esc(x.tema.split(' · ').slice(0, 2).join(' · ')) + '</button>'; }).join('') + '</div>' +
        '<label>Tema<input type="text" id="te-dv-tema" maxlength="120" value="' + esc(D.tema) + '" placeholder="Ej.: FOL · UD 3 · El contrato de trabajo"></label>' +
        '<label>Apartados del tema (uno por línea)<textarea id="te-dv-ap" placeholder="Copia los apartados del índice de tus apuntes">' + esc(D.ap) + '</textarea></label>' +
        '<label style="max-width:260px">Días para repartirlo<select id="te-dv-dias">' + [3, 4, 5, 6, 7].map(function (n) { return '<option' + (+D.dias === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
        '<div class="te-acciones"><button type="button" class="btn" data-gen>' + ic('list', 18) + 'Convertir en metas</button></div></div>' +
        (D.metas.length ? '<div class="te-sec" style="padding-top:18px"><h3 style="font-size:20px">Tus metas</h3>' +
          '<label>Objetivo de la semana<input type="text" id="te-dv-obj" maxlength="160" value="' + esc(D.objetivo) + '"></label>' +
          '<div class="te-prog">' + '<div class="te-bar"><span style="width:' + Math.round(hechas / D.metas.length * 100) + '%"></span></div><span class="te-prog-t">' + hechas + ' de ' + D.metas.length + ' metas cumplidas</span></div>' +
          porDia() + '<div class="te-acciones"><button type="button" class="btn" data-pdf>' + ic('download', 18) + 'Descargar mis metas</button></div></div>' : '');
    }
    function porDia() {
      var h = '';
      for (var d = 0; d < D.dias; d++) {
        var L = D.metas.map(function (m, i) { return { m: m, i: i }; }).filter(function (x) { return x.m.d === d; });
        if (!L.length) continue;
        h += '<div class="te-caja-gris"><h4>Día ' + (d + 1) + '</h4><div style="display:flex;flex-direction:column;gap:6px;margin-top:6px">' + L.map(function (x) {
          return '<label style="flex-direction:row;align-items:center;gap:10px;font-weight:600"><input type="checkbox" data-h="' + x.i + '"' + (x.m.h ? ' checked' : '') + ' style="width:22px;height:22px;min-height:0"><span' + (x.m.h ? ' style="text-decoration:line-through;color:var(--muted)"' : '') + '>' + esc(x.m.t) + '</span></label>';
        }).join('') + '</div></div>';
      }
      return h;
    }
    function generar() {
      D.tema = $('#te-dv-tema', el).value.trim(); D.ap = $('#te-dv-ap', el).value; D.dias = +$('#te-dv-dias', el).value;
      var ap = D.ap.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      if (!D.tema || !ap.length) { TE.toast('Escribe el tema y al menos un apartado.'); return; }
      var L = [];
      ap.forEach(function (a, i) {
        L.push('Entender «' + a + '» y hacer su esquema con tus palabras');
        if (i % 2 === 1) L.push('Repasar sin mirar «' + ap[i - 1] + '» y «' + a + '»: escribe lo que recuerdes y comprueba');
      });
      if (ap.length % 2 === 1) L.push('Repasar sin mirar «' + ap[ap.length - 1] + '»: escribe lo que recuerdes y comprueba');
      L.push('Preparar tarjetas de memoria de todo el tema');
      L.push('Responder preguntas de práctica de todo el tema, sin apuntes');
      L.push('Explicar el tema en voz alta en cinco minutos y repasar lo que falle');
      D.metas = L.map(function (t, i) { return { t: t, d: Math.min(D.dias - 1, Math.floor(i * D.dias / L.length)), h: false }; });
      D.objetivo = 'Al final de la semana puedo explicar «' + D.tema.split(' · ').pop() + '» sin mirar y responder preguntas de práctica.';
      guarda(); pinta(); TE.logro(id);
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-ej')) { var x = EJ_DIV[+b.getAttribute('data-ej')]; $('#te-dv-tema', el).value = x.tema; $('#te-dv-ap', el).value = x.ap.join('\n'); }
      else if (b.hasAttribute('data-gen')) generar();
      else if (b.hasAttribute('data-pdf')) {
        TE.pdf('Mis metas de estudio', function (d) {
          d.h1('Mis metas: ' + D.tema); d.p([{ t: 'Objetivo de la semana: ', b: true }, D.objetivo]);
          for (var k = 0; k < D.dias; k++) { var L = D.metas.filter(function (m) { return m.d === k; }); if (!L.length) continue; d.h3('Día ' + (k + 1)); L.forEach(function (m) { d.item((m.h ? '[x] ' : '[ ] ') + m.t, { vineta: '' }); }); }
        }, 'mis-metas-de-estudio.pdf');
      }
    });
    el.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-h')) { D.metas[+e.target.getAttribute('data-h')].h = e.target.checked; guarda(); pinta(); var c = $('[data-h="' + e.target.getAttribute('data-h') + '"]', el); if (c) c.focus(); }
      if (e.target.id === 'te-dv-obj') { D.objetivo = e.target.value.trim(); guarda(); }
    });
    pinta();
  };

  /* =========================================================
     CUENTA ATRÁS PARA UN EXAMEN
     ========================================================= */
  TE.tools.cuentaatras = function (el, cfg, id) {
    var D = TE.dato('cuenta') || { fecha: TE.mas(TE.hoyISO(), 14), temas: 4, dif: 3, porDia: 2 };
    function pinta(res) {
      el.innerHTML = '<div class="te-form"><div class="te-2c"><label>Fecha del examen<input type="date" id="te-ca-f" value="' + esc(D.fecha) + '" min="' + TE.mas(TE.hoyISO(), 1) + '"></label>' +
        '<label>Temas que entran<input type="number" id="te-ca-t" min="1" max="20" value="' + D.temas + '"></label>' +
        '<label>¿Cuánto te cuestan?<select id="te-ca-d"><option value="2"' + (D.dif == 2 ? ' selected' : '') + '>Poco: 2 sesiones por tema</option><option value="3"' + (D.dif == 3 ? ' selected' : '') + '>Normal: 3 sesiones por tema</option><option value="4"' + (D.dif == 4 ? ' selected' : '') + '>Mucho: 4 sesiones por tema</option></select></label>' +
        '<label>Sesiones que puedes hacer al día<select id="te-ca-s">' + [1, 2, 3, 4].map(function (n) { return '<option' + (D.porDia == n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label></div>' +
        '<div class="te-acciones"><button type="button" class="btn" data-calc>' + ic('clock', 18) + 'Calcular</button></div></div><div class="te-res" aria-live="polite">' + (res || '') + '</div>';
    }
    function calc() {
      D.fecha = $('#te-ca-f', el).value; D.temas = Math.max(1, +$('#te-ca-t', el).value || 1); D.dif = +$('#te-ca-d', el).value; D.porDia = +$('#te-ca-s', el).value;
      if (!D.fecha) { TE.toast('Elige la fecha del examen.'); return; }
      TE.dato('cuenta', D);
      var hoy = TE.hoyISO(), dias = TE.dif(hoy, D.fecha), ses = D.temas * D.dif + 1, diasEst = Math.ceil(ses / D.porDia), necesarios = diasEst + 1;
      var inicio = TE.mas(D.fecha, -necesarios - Math.ceil(necesarios / 6)), h;
      var tl = '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:8px" aria-hidden="true">';
      for (var k = 0; k <= Math.min(dias, 42); k++) {
        var f = TE.mas(hoy, k), est = TE.dif(inicio, f) >= 0 && k < dias - 1, vis = k === dias - 1, ex = k === dias;
        tl += '<span title="' + TE.fmt(f) + '" style="width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-size:10px;font-weight:800;' + (ex ? 'background:#B8401A;color:#fff' : vis ? 'background:#F2B416' : est ? 'background:var(--c);color:#fff' : 'background:var(--line2)') + '">' + TE.fecha(f).getDate() + '</span>';
      }
      tl += '</div><p class="small muted" style="margin-top:6px">Morado: días de estudio · amarillo: repaso ligero · rojo: examen.</p>';
      if (dias < 1) h = '<div class="te-fbox mal">La fecha del examen debe ser posterior a hoy.</div>';
      else if (necesarios > dias) h = '<div class="te-fbox mal"><b>Con este ritmo no llegas.</b> Necesitas unas ' + ses + ' sesiones (' + diasEst + ' días de estudio y un día de repaso ligero) y solo quedan ' + dias + ' días. Puedes hacer más sesiones al día, empezar hoy mismo y priorizar los temas que más cuentan.</div>';
      else h = '<div class="te-fbox bien"><b>Necesitas unas ' + ses + ' sesiones</b>: ' + D.dif + ' por tema y un simulacro final. A ' + D.porDia + ' por día son ' + diasEst + ' días de estudio, más la víspera para un repaso ligero.<br><b>Empieza como tarde el ' + TE.fmt(TE.dif(hoy, inicio) < 0 ? hoy : inicio, true) + '</b> (con un pequeño margen para imprevistos).' + (TE.dif(hoy, inicio) > 3 ? ' Si empiezas antes, podrás espaciar más los repasos: recordarás mejor.' : '') + '</div>';
      pinta(h + (dias >= 1 ? tl + '<p style="margin-top:10px"><a href="#/tecnicas/b/4/planexamen">' + ic('arrow', 16) + ' Hazte el plan día a día con el planificador de exámenes</a></p>' : ''));
      TE.logro(id);
    }
    el.addEventListener('click', function (e) { if (e.target.closest('[data-calc]')) calc(); });
    pinta();
  };

  /* =========================================================
     AGENDA: retos de colocar tareas en la semana (Bloque 1 y Bloque 4)
     reglas: limite · espaciado · maxDia · dificilPronto · ultimoLigero · ordenEstudio · diaLibre
     ========================================================= */
  var REGLAS = {
    limite: { t: 'Cada tarea, antes de su fecha', por: 'Entregar a tiempo evita agobios de última hora.' },
    espaciado: { t: 'Las sesiones de un mismo examen, en días distintos', por: 'Repartir los repasos hace que recuerdes más (repaso espaciado).' },
    maxDia: { t: 'No más tareas de las permitidas por día', por: 'Cargar demasiado un día agota y reduce la concentración.' },
    dificilPronto: { t: 'Lo difícil, no en la última franja', por: 'Lo que más cuesta, cuando estás más fresco.' },
    ultimoLigero: { t: 'La víspera, solo el repaso ligero', por: 'El último día se repasa por encima y se descansa.' },
    ordenEstudio: { t: 'Primero el estudio y después las preguntas de cada tema', por: 'Para practicar con preguntas, antes hay que haber estudiado el tema.' },
    diaLibre: { t: 'Al menos una tarde libre', por: 'Descansar también forma parte del plan.' }
  };
  TE.tools.agenda = function (el, cfg, id) {
    var key = 'agenda-' + id, G = TE.dato(key) || { desbloq: 0 }, nv = 0, pos, sel, comp;
    function nivel() { return cfg.niveles[nv]; }
    function reinicia() { pos = {}; sel = null; comp = null; }
    reinicia();
    function celda(d, f) { for (var k in pos) if (pos[k] === d + '-' + f) return k; return null; }
    function tarea(tid) { return nivel().tareas.filter(function (t) { return t.id === tid; })[0]; }
    function pinta() {
      var N = nivel(), malas = comp ? comp.malas : {};
      var h = (cfg.niveles.length > 1 ? TE.niveles(cfg.niveles.length, nv, G.desbloq) : '') + '<p class="te-instr"><b>' + esc(N.titulo) + '.</b> ' + esc(N.intro) + '</p>' +
        '<ul class="small" style="margin:0 0 12px;padding-left:20px">' + N.reglas.map(function (r) { return '<li>' + REGLAS[r].t.replace('las permitidas', N.max ? 'las ' + N.max : 'las permitidas') + '</li>'; }).join('') + '</ul>' +
        '<div class="te-tareas" aria-label="Tareas">' + N.tareas.map(function (t) {
          return '<button type="button" class="te-tarea' + (sel === t.id ? ' sel' : '') + (pos[t.id] ? ' puesta' : '') + '" style="--col:' + t.col + '" data-tarea="' + t.id + '" aria-pressed="' + (sel === t.id) + '">' + esc(t.t) + (t.dificil ? ' ★' : '') + '<small>' + esc(t.d) + (pos[t.id] ? ' · colocada' : '') + '</small></button>';
        }).join('') + '</div>' +
        '<div class="te-ag" style="--n:' + N.dias.length + '"><span></span>' + N.dias.map(function (d) { return '<span class="h">' + d + '</span>'; }).join('');
      N.franjas.forEach(function (fr, f) {
        h += '<span class="f">' + esc(fr) + '</span>';
        N.dias.forEach(function (dn, d) {
          var oc = N.ocupado[d + '-' + f], tid = celda(d, f), t = tid && tarea(tid);
          if (oc) h += '<span class="te-hueco no">' + esc(oc) + '</span>';
          else if (t) h += '<button type="button" class="te-hueco lleno' + (malas[tid] ? ' ko' : '') + '" style="--col:' + t.col + '" data-celda="' + d + '-' + f + '" aria-label="' + esc(dn + ' ' + fr + ': ' + t.t + '. Pulsa para quitarla') + '">' + esc(t.t) + '</button>';
          else h += '<button type="button" class="te-hueco" data-celda="' + d + '-' + f + '" aria-label="' + esc(dn + ' ' + fr + ', libre') + '">+</button>';
        });
      });
      h += '</div><p class="small muted" style="margin-top:6px"><span class="te-desliza">Desliza la tabla hacia los lados para ver toda la semana. </span>★ = tarea difícil. Toca una tarea colocada para devolverla.</p><div class="te-acciones"><button type="button" class="btn" data-comp' + (Object.keys(pos).length < N.tareas.length ? ' disabled' : '') + '>' + ic('check', 18) + 'Comprobar mi semana</button><button type="button" class="btn ghost" data-vaciar>' + ic('refresh', 18) + 'Vaciar</button></div>' +
        '<div class="te-res" aria-live="polite">' + (comp ? comp.html : '') + '</div>';
      el.innerHTML = h; el.classList.toggle('te-eligiendo', !!sel);
    }
    function comprobar() {
      var N = nivel(), res = [], malas = {}, por = {};
      N.tareas.forEach(function (t) { var p = pos[t.id].split('-'); por[t.id] = { d: +p[0], f: +p[1] }; });
      N.reglas.forEach(function (r) {
        var mal = [];
        if (r === 'limite') N.tareas.forEach(function (t) { if (t.limite != null && por[t.id].d > t.limite) mal.push(t.id); });
        if (r === 'espaciado') { var g = {}; N.tareas.forEach(function (t) { if (!t.grupo) return; var k = t.grupo + '|' + por[t.id].d; if (g[k]) mal.push(t.id, g[k]); g[k] = t.id; }); }
        if (r === 'maxDia') N.dias.forEach(function (x, d) { var L = N.tareas.filter(function (t) { return por[t.id].d === d; }); if (L.length > N.max) L.forEach(function (t) { mal.push(t.id); }); });
        if (r === 'dificilPronto') N.tareas.forEach(function (t) { if (t.dificil && por[t.id].f === N.franjas.length - 1) mal.push(t.id); });
        if (r === 'ultimoLigero') { var ult = N.dias.length - 1; N.tareas.forEach(function (t) { if ((por[t.id].d === ult) !== !!t.ligero) mal.push(t.id); }); }
        if (r === 'ordenEstudio') { var gr = {}; N.tareas.forEach(function (t) { if (t.grupo) (gr[t.grupo] = gr[t.grupo] || []).push(t); }); Object.keys(gr).forEach(function (k) { var L = gr[k].sort(function (a, b) { return a.id < b.id ? -1 : 1; }); for (var i = 1; i < L.length; i++) if (por[L[i].id].d <= por[L[i - 1].id].d) mal.push(L[i].id, L[i - 1].id); }); }
        if (r === 'diaLibre') { var libre = N.dias.some(function (x, d) { return !N.tareas.some(function (t) { return por[t.id].d === d; }); }); if (!libre) mal.push('*'); }
        mal.forEach(function (m) { if (m !== '*') malas[m] = 1; });
        res.push({ r: r, ok: !mal.length });
      });
      var ok = res.every(function (x) { return x.ok; });
      var html = '<div class="te-fbox ' + (ok ? 'bien' : 'mal') + '"><b>' + (ok ? '¡Semana perfecta! Cumples todas las reglas.' : 'Casi: revisa las reglas en rojo y las tareas marcadas.') + '</b><ul>' + res.map(function (x) { var R = REGLAS[x.r]; return '<li>' + (x.ok ? '✔ ' : '✘ ') + '<b>' + R.t.replace('las permitidas', N.max ? 'las ' + N.max : 'las permitidas') + '.</b> ' + R.por + '</li>'; }).join('') + '</ul>' +
        (ok && nv < cfg.niveles.length - 1 ? '<button type="button" class="btn sm" data-sig>Siguiente nivel' + ic('arrow', 16) + '</button>' : '') + '</div>';
      if (ok) { TE.logro(id); if (G.desbloq < nv + 1) { G.desbloq = Math.min(cfg.niveles.length - 1, nv + 1); TE.dato(key, G); } }
      comp = { html: html, malas: malas };
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      if (b.hasAttribute('data-nivel')) { nv = +b.getAttribute('data-nivel'); reinicia(); pinta(); return; }
      if (b.hasAttribute('data-sig')) { nv++; reinicia(); pinta(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (b.hasAttribute('data-tarea')) { var t = b.getAttribute('data-tarea'); sel = sel === t ? null : t; comp = null; pinta(); var c = $('.te-hueco:not(.no):not(.lleno)', el); if (sel && c) c.focus(); return; }
      if (b.hasAttribute('data-celda')) {
        var c2 = b.getAttribute('data-celda'), dentro = null; for (var k in pos) if (pos[k] === c2) dentro = k;
        comp = null;
        if (sel) { if (dentro) delete pos[dentro]; pos[sel] = c2; sel = null; }
        else if (dentro) { delete pos[dentro]; sel = dentro; }
        else { TE.toast('Primero toca una tarea.'); return; }
        pinta(); var n = $('.te-tarea:not(.puesta)', el) || $('[data-comp]', el); if (n && !n.disabled) n.focus(); return;
      }
      if (b.hasAttribute('data-comp')) { comprobar(); pinta(); var r = $('.te-res', el); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
      if (b.hasAttribute('data-vaciar')) { reinicia(); pinta(); }
    });
    pinta();
  };
})();
