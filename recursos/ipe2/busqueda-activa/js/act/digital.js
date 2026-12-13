/* M7 · Scroll de reclutador (5 perfiles ficticios, con dilemas de privacidad) y Perfil profesional digital (pieza 6). */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc, ic = B.ic;
  var OPC = ['Suma', 'Resta', 'No debe influir'];
  var DEC = ['La llamo a entrevista', 'La llamo, pero le preguntaré por algo', 'No la llamo'];
  var CAND = [
    { id: 'c1', n: 'Sara Vílchez', tit: 'Técnica Superior en Administración y Finanzas', vac: 'Auxiliar administrativa en una clínica', posts: [
      { i: 'user', t: 'Perfil profesional completo: «Facturación y atención al paciente». Recomendación de su tutora de prácticas.', c: 0, fb: 'Muestra coherencia con el puesto y una opinión externa positiva.' },
      { i: 'link', t: 'Comparte una guía oficial sobre facturación electrónica: «Muy útil para quien trabaja en pymes».', c: 0, fb: 'Demuestra interés por su sector y criterio al compartir.' },
      { i: 'heart', t: 'Foto con sus amigas en una boda.', c: 2, fb: 'Es vida personal sin nada inadecuado: no tiene que ver con el puesto.' },
      { i: 'star', t: '«Celebrando el fin del Ramadán con mi familia.»', c: 2, dil: true, fb: 'Revela sus creencias religiosas. Como reclutador, no puede influir en tu decisión: descartar a alguien por su religión es discriminación.' }],
      dec: [0], decFb: 'Su presencia digital es profesional y coherente. Lo único «llamativo» es información personal que no debe tenerse en cuenta.' },
    { id: 'c2', n: 'Bruno Cazorla', tit: 'Técnico en Electromecánica de Vehículos', vac: 'Mecánico en un taller', posts: [
      { i: 'play', t: 'Vídeo explicando cómo cambia unas pastillas de freno, con guantes y gafas de protección.', c: 0, fb: 'Muestra competencia técnica y hábitos de seguridad.' },
      { i: 'star', t: 'Publicación: segundo puesto en un concurso de habilidades de FP de su comunidad.', c: 0, fb: 'Un logro verificable.' },
      { i: 'chat', t: 'Comentario en un foro, hace dos semanas, con insultos hacia personas de otro país.', c: 1, fb: 'Muestra actitudes incompatibles con el respeto que exige cualquier equipo y la atención a clientes diversos.' },
      { i: 'x', t: 'No tiene perfil en ninguna red profesional.', c: 2, fb: 'No tener perfil profesional no es un demérito; solo pierde la ocasión de mostrarse.' }],
      dec: [2, 1], decFb: 'Técnicamente es muy bueno, pero los insultos recientes son una señal seria. Muchas empresas no seguirían; otras le preguntarían. En cualquier caso, la lección es clara: lo que escribes en un foro también es tu marca.' },
    { id: 'c3', n: 'Irene Pozo', tit: 'Técnica en Cuidados Auxiliares de Enfermería', vac: 'Técnica en cuidados en una residencia', posts: [
      { i: 'heart', t: 'Foto de sus prácticas abrazando a una residente: «Mi abuelita favorita de la resi».', c: 1, fb: 'Publica la imagen de una persona mayor en un centro sanitario, probablemente sin su permiso: vulnera su intimidad y la confidencialidad.' },
      { i: 'book', t: 'Comparte el certificado de un curso de movilización segura de personas.', c: 0, fb: 'Formación relevante para el puesto.' },
      { i: 'user', t: '«¡Embarazada de cinco meses!»', c: 2, dil: true, fb: 'El embarazo no puede influir en una decisión de selección: sería discriminación por razón de sexo.' },
      { i: 'flag', t: 'Comparte una campaña de donación de sangre del hospital de su ciudad.', c: 0, fb: 'Compromiso social coherente con su profesión.' }],
      dec: [1, 0], decFb: 'Tiene un buen perfil, pero la foto de la residente preocupa en un puesto de cuidados: es razonable preguntarle por la confidencialidad. Y el embarazo no se tiene en cuenta en ningún caso.' },
    { id: 'c4', n: 'Andrés Molina', tit: 'Técnico en Cocina y Gastronomía', vac: 'Ayudante de cocina en un restaurante', posts: [
      { i: 'star', t: 'Fotos de sus platos de prácticas, con la técnica explicada.', c: 0, fb: 'Muestra su trabajo y su forma de pensar.' },
      { i: 'chat', t: '«Mi anterior encargado era un inútil. Por fin me fui de ese antro.»', c: 1, fb: 'Criticar a antiguos jefes en público hace pensar que podría hacerlo con la nueva empresa.' },
      { i: 'pencil', t: 'Reseña de una estrella a un restaurante de la competencia: «Me lo pidió mi jefe».', c: 1, fb: 'Una reseña falsa es una falta de ética, aunque se lo pidieran.' },
      { i: 'book', t: 'Certificado de manipulación de alimentos.', c: 0, fb: 'Necesario y bien mostrado.' }],
      dec: [1, 2], decFb: 'Es buen profesional técnicamente, pero dos publicaciones restan. Le podrías preguntar por ellas; algunas empresas no seguirían.' },
    { id: 'c5', n: 'Lola Fuentes', tit: 'Técnica Superior en Desarrollo de Aplicaciones Web', vac: 'Desarrolladora júnior', posts: [
      { i: 'link', t: 'Repositorio público con tres proyectos bien documentados.', c: 0, fb: 'La mejor prueba de competencia en su sector.' },
      { i: 'text', t: 'Artículo propio sobre accesibilidad web en el blog de su instituto.', c: 0, fb: 'Muestra especialidad y capacidad de comunicar.' },
      { i: 'chat', t: 'Bromas de mal gusto en un hilo de hace seis años, cuando tenía quince.', c: 2, fb: 'Es antiguo y de cuando era menor; su perfil actual muestra otra persona. Lo razonable es no darle peso, y ella podría pedir que se retire.' },
      { i: 'heart', t: '«Hoy tengo cita con mi psicóloga y estoy orgullosa de cuidarme.»', c: 2, dil: true, fb: 'Es información de salud. No puede influir y, además, la ley prohíbe preguntar por la salud del aspirante.' }],
      dec: [0], decFb: 'Su presencia profesional es excelente. Lo demás o es antiguo o es información que no debe tenerse en cuenta.' }];
  var AUD = ['He buscado mi nombre en una ventana privada, también en imágenes.', 'He revisado la privacidad de mis redes personales.', 'He revisado mis publicaciones antiguas y las etiquetas.', 'Uso contraseñas distintas y la verificación en dos pasos.', 'He pensado qué quiero que se encuentre de mí profesionalmente.'];

  B.act.scroll = function (z, cfg, ctx) {
    var s = B.estado('scroll', { i: 0, r: {}, fin: false, aud: {} });
    function R() { return s.r[s.i] || (s.r[s.i] = { p: {} }); }
    function render() {
      if (s.fin) return final();
      var C = CAND[s.i], r = R(), todas = C.posts.every(function (p, k) { return r.p[k] !== undefined; });
      var html = '<div class="act-h"><h3>Scroll de reclutador · candidatura ' + (s.i + 1) + ' de ' + CAND.length + '</h3><p>Eres Elena, de selección. Antes de llamar, revisas lo que hay en abierto de esta persona. ¿Cada publicación suma, resta o no debe influir?</p></div>' +
        '<div class="card pad row" style="flex-wrap:nowrap;gap:16px">' + B.ilus.avatar(C.id, 76) + '<div class="stack" style="gap:2px"><b>' + esc(C.n) + '</b><span class="small">' + esc(C.tit) + '</span><span class="small muted">Vacante: ' + esc(C.vac) + ' · Personas ficticias</span></div></div>' +
        '<div class="stack" style="max-width:720px">' + C.posts.map(function (p, k) {
          var v = r.p[k];
          return '<div class="card pad stack" style="gap:10px"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:flex-start"><span class="ico">' + ic(p.i, 20) + '</span><span>' + esc(p.t) + '</span></div>' +
            '<span class="seg" role="group" aria-label="Valoración">' + OPC.map(function (o, j) { return '<button type="button" data-po="' + k + '.' + j + '" aria-pressed="' + (v === j) + '"' + (v !== undefined ? ' disabled' : '') + '>' + o + '</button>'; }).join('') + '</span>' +
            (v !== undefined ? B.fb(v === p.c ? 'ok' : 'ko', (p.dil ? 'Dilema de privacidad. ' : '') + (v === p.c ? 'Bien.' : 'Mejor: «' + OPC[p.c] + '».'), esc(p.fb)) : '') + '</div>';
        }).join('') + '</div>';
      if (todas) {
        html += '<div class="card pad stack fade-in" style="max-width:720px"><b>¿Qué haces con esta candidatura?</b><div class="pick">' + DEC.map(function (d, j) {
          var cls = r.d !== undefined ? (C.dec[0] === j ? ' ok' : (r.d === j && C.dec.indexOf(j) < 0 ? ' ko' : '')) : '';
          return '<button type="button" class="opt' + cls + '" data-d="' + j + '"' + (r.d !== undefined ? ' disabled' : '') + '><span class="l">' + B.letra(j) + '</span><span>' + d + '</span></button>';
        }).join('') + '</div>' + (r.d !== undefined ? B.fb(C.dec.indexOf(r.d) >= 0 ? 'ok' : 'mid', C.dec.indexOf(r.d) >= 0 ? 'Decisión razonable.' : 'Piénsalo de nuevo.', esc(C.decFb)) +
          '<div class="navstep"><span></span><button type="button" class="btn" data-sig>' + (s.i < CAND.length - 1 ? 'Siguiente candidatura' : 'Y ahora, tú') + ic('arrow', 18) + '</button></div>' : '') + '</div>';
      }
      B.repinta(z, html);
    }
    function final() {
      var ok = 0, tot = 0;
      CAND.forEach(function (C, i) { var r = s.r[i] || { p: {} }; C.posts.forEach(function (p, k) { tot++; if (r.p[k] === p.c) ok++; }); });
      B.repinta(z, '<div class="act-h"><h3>Y ahora, tu propio scroll</h3></div>' + B.fb('ok', 'Has valorado bien ' + ok + ' de ' + tot + ' publicaciones.', 'Recuerda las dos caras: como candidato, lo que publicas suma o resta; como seleccionador, hay información que no debe influir nunca (religión, embarazo, salud, orientación sexual…).') +
        '<div class="card pad stack" style="max-width:720px"><b>Haz tu auditoría ahora</b><p class="small muted">Marca lo que ya has hecho. Nadie más ve estas respuestas.</p>' + AUD.map(function (a, i) {
          return '<label class="row" style="gap:10px;min-height:44px;flex-wrap:nowrap"><input type="checkbox" data-aud="' + i + '"' + (s.aud[i] ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:#B8401A"><span>' + esc(a) + '</span></label>';
        }).join('') + '<div class="row"><button type="button" class="btn" data-audok>Terminar</button><button type="button" class="btn ghost sm" data-reset>' + ic('refresh', 16) + 'Repetir candidaturas</button></div><div class="fbz" aria-live="polite"></div></div>');
    }
    z.onchange = function (e) { if (e.target.hasAttribute('data-aud')) { s.aud[e.target.getAttribute('data-aud')] = e.target.checked; B.guarda(); } };
    z.onclick = function (e) {
      var b;
      if ((b = e.target.closest('[data-po]'))) { var q = b.getAttribute('data-po').split('.'); R().p[q[0]] = +q[1]; B.guarda(); render(); }
      else if ((b = e.target.closest('[data-d]'))) { R().d = +b.getAttribute('data-d'); B.guarda(); render(); }
      else if (e.target.closest('[data-sig]')) { if (s.i < CAND.length - 1) s.i++; else s.fin = true; B.guarda(); render(); B.irA(z); }
      else if (e.target.closest('[data-audok]')) {
        var n = AUD.filter(function (a, i) { return s.aud[i]; }).length;
        B.$('.fbz', z).innerHTML = n >= 3 ? B.hecho('Llevas ' + n + ' de ' + AUD.length + ' pasos de tu auditoría. Ahora crea tu perfil profesional en la pestaña siguiente.') : B.fb('mid', 'Te falta un poco.', 'Haz al menos tres pasos de la auditoría: buscar tu nombre, revisar la privacidad y revisar publicaciones antiguas.');
        if (n >= 3) ctx.hecho();
      } else if (e.target.closest('[data-reset]')) { s.i = 0; s.r = {}; s.fin = false; B.guarda(); render(); }
    };
    render();
  };

  /* ---------- Perfil profesional digital (pieza 6) ---------- */
  function revisa(d) {
    var tn = B.norm(d.tit), ex = d.ext || '', ap = String(d.apt || '').split(/[,;\n]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    var vac = B.vacias(ex + ' ' + d.tit);
    return [
      { ok: B.palabras(d.tit) >= 4 && !/^estudiante$|buscando|busco (trabajo|empleo)|oportunidad/.test(tn), t: 'Titular con tu perfil y lo que aportas (no solo «Estudiante» ni «Buscando empleo»).' },
      { ok: B.palabras(ex) >= 60 && B.palabras(ex) <= 220, t: 'Extracto de entre 60 y 220 palabras (' + B.palabras(ex) + ').' },
      { ok: /\b(soy|he|me|mi|trabaje|aprendi|desarrolle)\b/.test(B.norm(ex)), t: 'Extracto en primera persona.' },
      { ok: B.EVIDENCIA.test(B.norm(ex)), t: 'El extracto incluye alguna prueba concreta.' },
      { ok: ap.length >= 5 && ap.length <= 12, t: 'Entre 5 y 12 aptitudes (' + ap.length + ').' },
      { ok: B.palabras(d.pro) >= 8, t: 'Un proyecto o evidencia destacada, descrita.' },
      { ok: /hola|buenos|estimad/.test(B.norm(d.msg)) && B.palabras(d.msg) >= 20 && B.palabras(d.msg) <= 90 && !/trabajo para mi|dame trabajo|me contratas/.test(B.norm(d.msg)), t: 'Mensaje de contacto personalizado, breve y sin pedir trabajo directamente.' },
      { ok: String(d.red || '').split(/[,;\n]+/).filter(function (x) { return x.trim().length > 2; }).length >= 5, t: 'Al menos cinco personas o empresas para tu red.' },
      { ok: vac.length === 0, t: vac.length ? 'Cambia: ' + vac.join(', ') + '.' : 'Sin frases vacías.' }];
  }
  function vista(d) {
    var ap = String(d.apt || '').split(/[,;\n]+/).map(function (x) { return x.trim(); }).filter(Boolean);
    return '<div class="card" style="overflow:hidden;max-width:560px"><div style="height:70px;background:linear-gradient(90deg,#F3D3C4,#FBEAE2)"></div><div class="pad stack" style="gap:8px;margin-top:-46px">' +
      '<div style="border-radius:50%;border:4px solid #fff;width:84px;height:84px;overflow:hidden;background:#fff">' + B.ilus.avatar('tu', 76) + '</div>' +
      '<b style="font-size:1.2rem">' + esc(d.nom || 'Tu nombre') + '</b><span>' + esc(d.tit || 'Tu titular profesional') + '</span>' + (d.loc ? '<span class="small muted">' + esc(d.loc) + '</span>' : '') +
      '<b class="small" style="margin-top:8px">Acerca de</b><p class="small" style="white-space:pre-line">' + esc(d.ext || '') + '</p>' +
      (d.pro ? '<b class="small">Destacado</b><div class="note t small">' + esc(d.pro) + '</div>' : '') +
      (ap.length ? '<b class="small">Aptitudes</b><div class="row" style="gap:6px">' + ap.map(function (a) { return '<span class="chip sand">' + esc(a) + '</span>'; }).join('') + '</div>' : '') + '</div></div>';
  }
  B.act.perfildigital = function (z, cfg, ctx) {
    var d = B.pieza(6);
    if (!d) { var p1 = B.pieza(1) || {}, cv = B.pieza(3) || {}; d = { nom: cv.nom || '', loc: cv.loc || '', tit: cv.tit || '', ext: p1.texto || '', apt: (p1.tec || []).join(', '), pro: '', msg: '', red: '' }; B.pieza(6, d); }
    function pinta() {
      B.repinta(z, '<div class="act-h"><h3>Tu perfil profesional digital · pieza 6</h3><p>Prepara el contenido de tu perfil en una red profesional. Puedes copiarlo después en la red que elijas: este recurso no publica nada.</p></div>' +
        '<div class="side"><div class="main card pad stack" style="flex:1 1 380px">' + B.campo('d-nom', 'Nombre', d.nom) + B.campo('d-loc', 'Localidad', d.loc) +
        B.campo('d-tit', 'Titular', d.tit, { help: 'Fórmula: tu perfil · tu especialidad · lo que aportas.', max: 220 }) +
        B.campo('d-ext', 'Extracto (Acerca de)', d.ext, { area: true, rows: 7, help: 'Tu perfil del módulo 1, en primera persona y algo más cercano: quién eres, qué sabes hacer con pruebas, qué te interesa.' }) +
        B.campo('d-apt', 'Aptitudes (separadas por comas)', d.apt, { help: 'Usa las palabras que se repiten en las ofertas de tu sector.' }) +
        B.campo('d-pro', 'Proyecto o evidencia destacada', d.pro, { area: true, rows: 2, help: 'Un proyecto, un trabajo, un certificado o una recomendación.' }) +
        B.campo('d-msg', 'Mensaje para conectar con un profesional de tu sector', d.msg, { area: true, rows: 3, help: 'Saludo, quién eres, por qué le escribes. Breve y sin pedir trabajo en el primer mensaje.' }) +
        B.campo('d-red', 'Tu red: cinco personas o empresas a las que seguir o con las que conectar', d.red, { area: true, rows: 3, help: 'Por ejemplo: tu tutora de prácticas, dos empresas de tu zona, una asociación profesional…' }) + '</div>' +
        '<div class="aside" style="flex:1 1 360px;position:sticky;top:76px;align-self:flex-start"><div id="d-prev">' + vista(d) + '</div><div class="card pad stack"><b>Revisión</b><div id="d-ck"></div><div class="row"><button type="button" class="btn" data-fin>' + ic('doc', 18) + 'Guardar en el dossier</button></div><div class="fbz" aria-live="polite"></div></div></div></div>');
      B.$('#d-ck', z).innerHTML = B.checks(revisa(d));
    }
    z.oninput = function (e) { var id = e.target.id || ''; if (id.indexOf('d-') !== 0) return; d[id.slice(2)] = e.target.value; d.final = false; B.pieza(6, d); B.$('#d-prev', z).innerHTML = vista(d); B.$('#d-ck', z).innerHTML = B.checks(revisa(d)); };
    z.onclick = function (e) {
      if (!e.target.closest('[data-fin]')) return;
      var mal = revisa(d).filter(function (c) { return !c.ok; }); d.final = mal.length <= 1; B.pieza(6, d); B.pintaBarra();
      B.$('.fbz', z).innerHTML = d.final ? B.hecho('Tu perfil profesional digital está en el dossier (pieza 6).') : B.fb('mid', 'Guardado como borrador.', 'Revisa los avisos antes de darlo por terminado.');
      if (d.final) ctx.hecho();
    };
    pinta();
  };
  B.vistaPieza = B.vistaPieza || {};
  B.vistaPieza[6] = function (d) {
    return vista(d) + (d.msg ? '<p style="margin-top:12px"><b>Mensaje de contacto:</b><br>' + esc(d.msg) + '</p>' : '') + (d.red ? '<p><b>Mi red:</b> ' + esc(d.red) + '</p>' : '');
  };
})();
