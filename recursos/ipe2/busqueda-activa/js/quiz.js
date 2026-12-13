/* Motor de preguntas y casos con formatos variados y retroalimentación explicativa.
   Tipos: elige, motivo (respuesta + porqué), clasifica, ordena, detecta, vf, relaciona y escribe. */
(function () {
  'use strict';
  var B = window.BAE, esc = B.esc;
  var Q = B.quiz = {};
  var ETQ = { elige: 'Decide', motivo: 'Decide y justifica', clasifica: 'Clasifica', ordena: 'Ordena', detecta: 'Detecta', vf: '¿Verdadero o falso?', relaciona: 'Relaciona', escribe: 'Escribe' };

  /* Cada tipo devuelve { html, bind(el, fin) }. fin(puntos, max) se llama una sola vez cuando el ítem queda resuelto. */
  var R = {};

  R.elige = function (it, id) {
    var ord = B.orden(it.opciones.length), multi = !!it.multi;
    var html = '<div class="pick" role="group" aria-label="Opciones">' + ord.map(function (o, k) {
      return '<button type="button" class="opt" data-o="' + o + '" aria-pressed="false"><span class="l">' + B.letra(k) + '</span><span>' + it.opciones[o].t + '</span></button>';
    }).join('') + '</div>' + (multi ? '<div class="row"><button type="button" class="btn sm" data-chk>Comprobar</button><span class="small muted">Puede haber más de una respuesta correcta.</span></div>' : '') + '<div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var intentos = 0, hecho = false;
      el.addEventListener('click', function (e) {
        var b = e.target.closest('.opt'); if (b && !hecho) {
          var o = +b.getAttribute('data-o'), op = it.opciones[o];
          if (multi) { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); return; }
          intentos++;
          b.classList.add(op.ok ? 'ok' : 'ko'); b.disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(op.ok ? 'ok' : 'ko', op.ok ? (intentos === 1 ? 'Correcto.' : 'Ahora sí.') : 'No es la mejor opción.', op.fb || '');
          if (op.ok) { hecho = true; B.$$('.opt', el).forEach(function (x) { x.disabled = true; }); if (it.cierre) B.$('.fbz', el).innerHTML += '<div class="note t fade-in">' + it.cierre + '</div>'; fin(intentos === 1 ? 1 : 0, 1); }
          else B.$('.fbz', el).innerHTML += '<p class="small muted">Prueba con otra opción.</p>';
        }
        if (e.target.closest('[data-chk]') && !hecho) {
          var sel = B.$$('.opt', el).filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; }).map(function (x) { return +x.getAttribute('data-o'); });
          if (!sel.length) { B.toast('Marca al menos una opción'); return; }
          hecho = true; var bien = 0, out = [];
          it.opciones.forEach(function (op, o) {
            var marcada = sel.indexOf(o) >= 0, btn = B.$('.opt[data-o="' + o + '"]', el); btn.disabled = true;
            if (marcada === !!op.ok) bien++;
            if (marcada || op.ok) btn.classList.add(op.ok ? 'ok' : 'ko');
            if (marcada !== !!op.ok || op.ok) out.push('<li>' + (op.ok ? '<b>Correcta:</b> ' : '<b>No encaja:</b> ') + op.t.replace(/<[^>]+>/g, '') + (op.fb ? ' — ' + op.fb : '') + '</li>');
          });
          var pts = bien / it.opciones.length;
          B.$('[data-chk]', el).disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(pts === 1 ? 'ok' : (pts >= .6 ? 'mid' : 'ko'), pts === 1 ? 'Todo bien.' : 'Revisa estas opciones:', '<ul>' + out.join('') + '</ul>');
          fin(pts, 1);
        }
      });
    }
    return { html: html, bind: bind };
  };

  R.motivo = function (it) {
    var ord = B.orden(it.opciones.length), ordm = B.orden(it.motivos.length);
    var html = '<div class="pick" role="group" aria-label="¿Qué haces?">' + ord.map(function (o, k) {
      return '<button type="button" class="opt" data-o="' + o + '"><span class="l">' + B.letra(k) + '</span><span>' + it.opciones[o].t + '</span></button>';
    }).join('') + '</div><div class="fbz" aria-live="polite"></div><div class="paso2" hidden><p class="qt">' + esc(it.pregMotivo || '¿Cuál es la razón principal?') + '</p><div class="pick" role="group" aria-label="Motivos">' +
      ordm.map(function (o, k) { return '<button type="button" class="opt" data-m="' + o + '"><span class="l">' + (k + 1) + '</span><span>' + it.motivos[o].t + '</span></button>'; }).join('') + '</div><div class="fbm" aria-live="polite"></div></div>';
    function bind(el, fin) {
      var i1 = 0, i2 = 0, p1 = false, p2 = false;
      el.addEventListener('click', function (e) {
        var b = e.target.closest('.opt'); if (!b) return;
        if (b.hasAttribute('data-o') && !p1) {
          var op = it.opciones[+b.getAttribute('data-o')]; i1++;
          b.classList.add(op.ok ? 'ok' : 'ko'); b.disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(op.ok ? 'ok' : 'ko', op.ok ? 'Buena decisión.' : 'No es lo más adecuado.', op.fb || '');
          if (op.ok) { p1 = true; B.$$('[data-o]', el).forEach(function (x) { x.disabled = true; }); var p = B.$('.paso2', el); p.hidden = false; p.querySelector('button').focus(); }
        } else if (b.hasAttribute('data-m') && !p2) {
          var m = it.motivos[+b.getAttribute('data-m')]; i2++;
          b.classList.add(m.ok ? 'ok' : 'ko'); b.disabled = true;
          B.$('.fbm', el).innerHTML = B.fb(m.ok ? 'ok' : 'ko', m.ok ? 'Exacto, ese es el motivo.' : 'Ese no es el motivo principal.', m.fb || '');
          if (m.ok) { p2 = true; B.$$('[data-m]', el).forEach(function (x) { x.disabled = true; }); fin((i1 === 1 ? .5 : 0) + (i2 === 1 ? .5 : 0), 1); }
        }
      });
    }
    return { html: html, bind: bind };
  };

  R.clasifica = function (it) {
    var ord = B.orden(it.items.length);
    var html = '<div class="clas">' + ord.map(function (o) {
      return '<div class="it" data-i="' + o + '"><span>' + it.items[o].t + '</span><span class="seg cat" role="group" aria-label="Categoría">' +
        it.cats.map(function (c, k) { return '<button type="button" data-c="' + k + '" aria-pressed="false">' + esc(c) + '</button>'; }).join('') + '</span><span class="why" hidden></span></div>';
    }).join('') + '</div><div class="row"><button type="button" class="btn sm" data-chk>Comprobar</button><span class="small muted cnt"></span></div><div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var resp = {}, hecho = false;
      function cuenta() { B.$('.cnt', el).textContent = Object.keys(resp).length + ' de ' + it.items.length + ' clasificados'; }
      cuenta();
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-c]');
        if (b && !hecho) {
          var row = b.closest('.it'), i = row.getAttribute('data-i');
          resp[i] = +b.getAttribute('data-c');
          B.$$('[data-c]', row).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          cuenta();
        }
        if (e.target.closest('[data-chk]') && !hecho) {
          if (Object.keys(resp).length < it.items.length) { B.toast('Te faltan elementos por clasificar'); return; }
          hecho = true; var bien = 0;
          it.items.forEach(function (x, i) {
            var row = B.$('.it[data-i="' + i + '"]', el), ok = resp[i] === x.c;
            if (ok) bien++;
            row.classList.add(ok ? 'ok' : 'ko');
            var w = B.$('.why', row); w.hidden = false;
            w.innerHTML = (ok ? '<b>Bien.</b> ' : '<b>Era «' + esc(it.cats[x.c]) + '».</b> ') + (x.fb || '');
            B.$$('[data-c]', row).forEach(function (bb) { bb.disabled = true; });
          });
          B.$('[data-chk]', el).disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(bien === it.items.length ? 'ok' : 'mid', bien + ' de ' + it.items.length + ' bien clasificados.', it.cierre || '');
          fin(bien / it.items.length, 1);
        }
      });
    }
    return { html: html, bind: bind };
  };

  R.ordena = function (it) {
    var ord = B.orden(it.pasos.length);
    var seguro = 0; while (ord.every(function (v, i) { return v === i; }) && seguro++ < 5) ord = B.orden(it.pasos.length);
    function lista(o) {
      return o.map(function (p, k) {
        return '<li class="it" data-p="' + p + '"><span class="p">' + (k + 1) + '</span><span>' + it.pasos[p] + '</span>' +
          '<button type="button" class="mini" data-up="' + k + '" aria-label="Subir"' + (k === 0 ? ' disabled' : '') + '>' + B.ic('up', 18) + '</button>' +
          '<button type="button" class="mini" data-dn="' + k + '" aria-label="Bajar"' + (k === o.length - 1 ? ' disabled' : '') + '>' + B.ic('down', 18) + '</button></li>';
      }).join('');
    }
    var html = '<ol class="ord" style="list-style:none;padding:0">' + lista(ord) + '</ol><div class="row"><button type="button" class="btn sm" data-chk>Comprobar el orden</button></div><div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var hecho = false;
      el.addEventListener('click', function (e) {
        var u = e.target.closest('[data-up]'), d = e.target.closest('[data-dn]');
        if ((u || d) && !hecho) {
          var k = +(u ? u.getAttribute('data-up') : d.getAttribute('data-dn')), j = u ? k - 1 : k + 1;
          var t = ord[k]; ord[k] = ord[j]; ord[j] = t;
          B.$('.ord', el).innerHTML = lista(ord);
          var f = B.$('[data-' + (u ? 'up' : 'dn') + '="' + j + '"]', el) || B.$('[data-' + (u ? 'dn' : 'up') + '="' + j + '"]', el); if (f) f.focus();
        }
        if (e.target.closest('[data-chk]') && !hecho) {
          hecho = true; var bien = 0;
          ord.forEach(function (p, k) { var li = B.$('.ord li:nth-child(' + (k + 1) + ')', el); var ok = p === k; if (ok) bien++; li.classList.add(ok ? 'ok' : 'ko'); });
          B.$$('.mini', el).forEach(function (b) { b.disabled = true; });
          B.$('[data-chk]', el).disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(bien === ord.length ? 'ok' : 'mid', bien === ord.length ? 'Orden correcto.' : bien + ' de ' + ord.length + ' en su sitio. El orden correcto es:', '<ol>' + it.pasos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol>' + (it.cierre ? '<p>' + it.cierre + '</p>' : ''));
          fin(bien / ord.length, 1);
        }
      });
    }
    return { html: html, bind: bind };
  };

  R.detecta = function (it) {
    var html = (it.marco ? '<p class="small muted">' + esc(it.marco) + '</p>' : '') + '<div class="det">' + it.frases.map(function (f, i) {
      return '<button type="button" data-f="' + i + '" aria-pressed="false">' + f.t + '</button>';
    }).join('') + '</div><div class="row"><button type="button" class="btn sm" data-chk>Comprobar</button><span class="small muted">Toca las frases que tienen un problema (pueden ser varias).</span></div><div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var hecho = false;
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-f]');
        if (b && !hecho) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
        if (e.target.closest('[data-chk]') && !hecho) {
          hecho = true; var bien = 0, out = [];
          it.frases.forEach(function (f, i) {
            var btn = B.$('[data-f="' + i + '"]', el), sel = btn.getAttribute('aria-pressed') === 'true';
            btn.disabled = true;
            if (sel === !!f.mal) bien++;
            if (f.mal) { btn.classList.add(sel ? 'ok' : 'miss'); out.push('<li><b>' + (sel ? 'La encontraste' : 'Se te pasó') + ':</b> ' + f.fb + '</li>'); }
            else if (sel) { btn.classList.add('ko'); out.push('<li><b>Esta estaba bien:</b> ' + (f.fb || 'no tiene ningún problema.') + '</li>'); }
          });
          B.$('[data-chk]', el).disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(bien === it.frases.length ? 'ok' : 'mid', bien === it.frases.length ? 'Lo has detectado todo.' : 'Repasa:', '<ul>' + out.join('') + '</ul>');
          fin(bien / it.frases.length, 1);
        }
      });
    }
    return { html: html, bind: bind };
  };

  R.vf = function (it) {
    var html = '<div class="clas">' + it.items.map(function (x, i) {
      return '<div class="it" data-i="' + i + '"><span>' + x.t + '</span><span class="seg" role="group" aria-label="Verdadero o falso"><button type="button" data-v="1" aria-pressed="false">Verdadero</button><button type="button" data-v="0" aria-pressed="false">Falso</button></span><span class="why" hidden></span></div>';
    }).join('') + '</div><div class="row"><button type="button" class="btn sm" data-chk>Comprobar</button></div><div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var resp = {}, hecho = false;
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-v]');
        if (b && !hecho) { var row = b.closest('.it'); resp[row.getAttribute('data-i')] = b.getAttribute('data-v') === '1'; B.$$('[data-v]', row).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
        if (e.target.closest('[data-chk]') && !hecho) {
          if (Object.keys(resp).length < it.items.length) { B.toast('Responde a todas las afirmaciones'); return; }
          hecho = true; var bien = 0;
          it.items.forEach(function (x, i) {
            var row = B.$('.it[data-i="' + i + '"]', el), ok = resp[i] === !!x.v; if (ok) bien++;
            row.classList.add(ok ? 'ok' : 'ko');
            var w = B.$('.why', row); w.hidden = false; w.innerHTML = '<b>' + (x.v ? 'Verdadero.' : 'Falso.') + '</b> ' + (x.fb || '');
            B.$$('[data-v]', row).forEach(function (bb) { bb.disabled = true; });
          });
          B.$('[data-chk]', el).disabled = true;
          B.$('.fbz', el).innerHTML = B.fb(bien === it.items.length ? 'ok' : 'mid', bien + ' de ' + it.items.length + ' correctas.', '');
          fin(bien / it.items.length, 1);
        }
      });
    }
    return { html: html, bind: bind };
  };

  R.relaciona = function (it, id) {
    var der = B.orden(it.pares.length);
    var html = '<div class="clas">' + it.pares.map(function (p, i) {
      return '<div class="it" data-i="' + i + '"><label for="' + id + '-r' + i + '"><span>' + p[0] + '</span></label><select id="' + id + '-r' + i + '" style="flex:1 1 260px;max-width:420px"><option value="">Elige…</option>' +
        der.map(function (d) { return '<option value="' + d + '">' + esc(it.pares[d][1].replace(/<[^>]+>/g, '')) + '</option>'; }).join('') + '</select><span class="why" hidden></span></div>';
    }).join('') + '</div><div class="row"><button type="button" class="btn sm" data-chk>Comprobar</button></div><div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var hecho = false;
      el.addEventListener('click', function (e) {
        if (!e.target.closest('[data-chk]') || hecho) return;
        var sels = B.$$('select', el);
        if (sels.some(function (s) { return s.value === ''; })) { B.toast('Relaciona todos los elementos'); return; }
        hecho = true; var bien = 0;
        sels.forEach(function (s, i) {
          var ok = +s.value === i; if (ok) bien++;
          var row = s.closest('.it'); row.classList.add(ok ? 'ok' : 'ko'); s.disabled = true;
          var w = B.$('.why', row); w.hidden = false; w.innerHTML = ok ? '<b>Bien.</b> ' + (it.pares[i][2] || '') : '<b>Corresponde a:</b> ' + it.pares[i][1] + (it.pares[i][2] ? '. ' + it.pares[i][2] : '');
        });
        B.$('[data-chk]', el).disabled = true;
        B.$('.fbz', el).innerHTML = B.fb(bien === sels.length ? 'ok' : 'mid', bien + ' de ' + sels.length + ' parejas correctas.', '');
        fin(bien / sels.length, 1);
      });
    }
    return { html: html, bind: bind };
  };

  R.escribe = function (it, id) {
    var html = '<div class="field"><label for="' + id + '-t">Tu respuesta</label>' + (it.pistas ? '<span class="help">' + esc(it.pistas) + '</span>' : '') +
      '<textarea id="' + id + '-t" rows="' + (it.filas || 4) + '" placeholder="' + esc(it.ph || 'Escribe aquí…') + '"></textarea></div>' +
      '<div class="row"><button type="button" class="btn sm" data-chk>Comparar con una respuesta modelo</button></div><div class="fbz" aria-live="polite"></div>';
    function bind(el, fin) {
      var hecho = false;
      el.addEventListener('click', function (e) {
        if (e.target.closest('[data-chk]') && !hecho) {
          var txt = B.$('textarea', el).value.trim();
          if (B.palabras(txt) < 6) { B.toast('Escribe un poco más antes de comparar'); return; }
          hecho = true;
          var cks = (it.checks || []).map(function (c) { var ok = new RegExp(c.re, 'i').test(B.norm(txt)); return { ok: ok, t: ok ? c.si : c.no }; });
          var vac = B.vacias(txt);
          if (vac.length) cks.push({ ok: false, t: 'Evita frases vacías: ' + vac.join(', ') + '. Cámbialas por un ejemplo.' });
          B.$('.fbz', el).innerHTML = (cks.length ? B.checks(cks) : '') + '<div class="note t fade-in"><b>Respuesta modelo:</b> ' + it.modelo + '</div>' +
            '<div class="row"><span class="small">¿Cómo ha quedado la tuya?</span><span class="seg" role="group" aria-label="Autoevaluación"><button type="button" data-a="1">Bien</button><button type="button" data-a=".5">Me falta algo</button><button type="button" data-a="0">Debo rehacerla</button></span></div>';
        }
        var a = e.target.closest('[data-a]');
        if (a && hecho && !a.disabled) {
          B.$$('[data-a]', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === a)); x.disabled = true; });
          fin(+a.getAttribute('data-a'), 1);
        }
      });
    }
    return { html: html, bind: bind };
  };

  /* ---------- conjunto de ítems ---------- */
  Q.render = function (cont, items, opt) {
    opt = opt || {};
    var id = 'q' + B.uid(), res = [], total = items.length;
    var html = '<div class="stack">' + items.map(function (it, i) {
      var r = R[it.tipo](it, id + '-' + i); it._r = r;
      return '<article class="card qitem" data-q="' + i + '"><span class="qn">' + (opt.etiqueta ? esc(opt.etiqueta) + ' ' + (i + 1) + ' · ' : '') + esc(it.etq || ETQ[it.tipo]) + '</span>' +
        (it.ctx ? '<div class="ctx">' + it.ctx + '</div>' : '') + '<p class="qt">' + it.q + '</p>' + r.html + '</article>';
    }).join('') + '<div class="qfin" aria-live="polite"></div></div>';
    cont.innerHTML = html;
    items.forEach(function (it, i) {
      var el = B.$('[data-q="' + i + '"]', cont), done = false;
      it._r.bind(el, function (p, m) {
        if (done) return; done = true; res[i] = { p: p, m: m, it: it };
        if (opt.onItem) opt.onItem(i, p, m);
        if (res.filter(Boolean).length === total) final();
      });
    });
    function final() {
      var p = 0, m = 0; res.forEach(function (r) { p += r.p; m += r.m; });
      var nota = m ? p / m : 1;
      var flojos = res.filter(function (r) { return r.p / r.m < .6 && r.it.repasa; }).map(function (r) { return r.it.repasa; });
      var fin = B.$('.qfin', cont);
      if (opt.sinResumen) { if (opt.onFin) opt.onFin(p, m, res); return; }
      var msg = nota >= .85 ? 'Dominas este contenido: sabes aplicarlo a situaciones nuevas.' : (nota >= .6 ? 'Vas bien. Repasa los puntos que se te resistieron.' : 'Conviene repasar antes de seguir: vuelve a las tarjetas indicadas y repite.');
      fin.innerHTML = '<div class="card score pop"><span class="big">' + (Math.round(p * 10) / 10).toString().replace('.', ',') + '<small style="font-size:1rem;color:var(--muted)"> / ' + m + '</small></span>' +
        '<div class="stack" style="flex:1 1 300px;gap:6px"><b>' + msg + '</b>' + (flojos.length ? '<span class="small">Repasa: ' + flojos.map(esc).join(' · ') + '</span>' : '') + '</div>' +
        '<button type="button" class="btn ghost sm" data-rep>' + B.ic('refresh', 16) + 'Repetir</button></div>';
      B.$('[data-rep]', fin).addEventListener('click', function () { Q.render(cont, items, opt); cont.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      if (opt.onFin) opt.onFin(p, m, res);
    }
  };
})();
