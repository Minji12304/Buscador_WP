(function () {
  'use strict';
  /* ------------------------------------------------------------------
     SINÓNIMOS — edítalos libremente.
     Formato: [ [palabras que aparecen en tus cards], [otras palabras que
     la gente podría escribir para encontrarlas] ]
     Sin tildes ni mayúsculas (da igual, se normalizan).
  ------------------------------------------------------------------- */
  var SINONIMOS = [
    [['tomografia'], ['tac', 'escaner', 'ct']],
    [['resonancia'], ['rm', 'rmn']],
    [['rayos x'], ['radiografia', 'rx', 'radiologia']],
    [['ecografia'], ['ultrasonido', 'eco']],
    [['imagenes diagnosticas'], ['radiologia', 'imagenologia']],
    [['uci'], ['cuidado intensivo', 'cuidados intensivos', 'terapia intensiva']],
    [['cuidados intermedios'], ['intermedio']],
    [['urgencias'], ['emergencias', 'emergencia']],
    [['cirugia'], ['quirofano', 'quirurgico']],
    [['cardiovascular', 'electrofisiologia', 'cardiologia'], ['cardiologia', 'corazon', 'cardio']],
    [['laboratorio clinico', 'analisis clinicos'], ['laboratorio', 'examenes', 'muestras', 'analisis']],
    [['banco de sangre'], ['transfusion', 'donar', 'donacion de sangre']],
    [['patologia'], ['biopsia']],
    [['microbiologia'], ['cultivos']],
    [['fisioterapia'], ['terapia fisica', 'kinesiologia']],
    [['fonoaudiologia'], ['terapia del lenguaje', 'logopedia']],
    [['chequeo'], ['check up', 'checkup', 'examen preventivo']],
    [['consulta externa'], ['cita', 'consultorio']],
    [['pediatric'], ['pediatria', 'nino', 'ninos', 'infantil']]
  ];

  /* ------------------------------------------------------------------
     DETALLES — lo que hay dentro de cada pop-up, escrito a mano.
     El buscador usa esta lista solo si no encuentra el contenido del pop-up,
     sugerirla y, al elegirla, abrir el pop-up de su card.
       pab:   'azul' | 'amarillo' | 'naranja'
       card:  título de la card tal como se ve en la página
       texto: (opcional) descripción de la card, para que también se pueda buscar
       grupos: [ ['Nombre del grupo', [ opciones ]], … ]
               cada opción es un texto, o ['texto', 'palabra extra por la que también se busca'].
     Las cards que NO estén aquí siguen leyéndose directamente del pop-up, como antes.
  ------------------------------------------------------------------- */
  var DETALLES = [
    { pab: 'azul', card: 'Hospitalización y cuidado crítico', grupos: [
      ['Hospitalización', ['Hospitalización de adultos', 'Hospitalización pediátrica']],
      ['Cuidado crítico', ['UCI adultos', 'Cuidados intermedios adultos']]
    ] },
    { pab: 'azul', card: 'Cirugía y alta complejidad', grupos: [
      ['Cirugía y alta complejidad', [
        'Hemodinamia e intervencionismo', 'Electrofisiología intervencionista', 'Neurointervencionismo', 'Cardiología',
        'Reemplazos articulares', 'Neurocirugía', 'Cirugía general', 'Cirugía pediátrica', 'Cirugía bariátrica',
        'Urología', 'Ortopedia', 'Cirugía ginecológica', 'Cirugía maxilofacial', 'Cirugía ortopédica',
        'Cirugía de otorrinolaringología', 'Cirugía plástica y estética', 'Cirugía vascular y angiológica',
        'Cirugía de mano', 'Cirugía de tórax', 'Cirugía gastrointestinal', 'Cirugía de cabeza y cuello',
        'Cirugía de mama, tumores y tejidos blandos', 'Cirugía oftalmológica'
      ]]
    ] },
    { pab: 'azul', card: 'Imágenes diagnósticas', grupos: [
      ['Imágenes diagnósticas', [
        'Rayos X', 'Fluoroscopia', 'Tomografía Axial Computarizada — TAC', 'Resonancia Magnética Nuclear — RMN',
        'Ecografía general y ginecológica', 'Mamografía', 'Densitometría'
      ]]
    ] },
    { pab: 'azul', card: 'Laboratorio clínico',
      texto: 'Servicios de laboratorio general y especializado para pacientes ambulatorios y hospitalarios',
      grupos: [['Laboratorio clínico', ['Toma de muestras clínicas']]] },

    { pab: 'naranja', card: 'Consulta externa',
      texto: 'Consulta externa, especialidades, servicios de apoyo, rehabilitación y procedimientos ambulatorios',
      grupos: [
        ['Especialidades clínicas', [
          'Cardiología', 'Dermatología', 'Endocrinología', 'Fisiatría', 'Gastroenterología', 'Medicina del deporte',
          'Medicina física y rehabilitación', 'Medicina general', 'Medicina familiar', 'Medicina interna', 'Neumología',
          'Neurología', 'Pediatría', 'Psiquiatría', 'Reumatología'
        ]],
        ['Especialidades médico-quirúrgicas', [
          'Cirugía general', 'Cirugía pediátrica', 'Cirugía de mano', 'Ginecología y Obstetricia', 'Neurocirugía',
          'Oftalmología', 'Ortopedia', 'Ortopedia de columna', 'Ortopedia de hombro y codo', 'Ortopedia de rodilla',
          'Ortopedia general / traumatología', 'Ortopedia pediátrica', 'Otorrinolaringología', 'Urología'
        ]],
        ['Procedimientos especializados', [
          ['Holter', 'Cardiología'], ['Ecocardiograma', 'Cardiología'], ['Prueba de esfuerzo', 'Cardiología'],
          ['Resección de lesiones cutáneas', 'Dermatología'], ['Cauterización', 'Dermatología'],
          ['Fulguración', 'Dermatología'], ['Crioterapia', 'Dermatología'],
          ['Campo visual', 'Oftalmología'], ['Paquimetría', 'Oftalmología'], ['Biometría', 'Oftalmología'],
          ['Interferometría', 'Oftalmología'], ['Capsulotomía', 'Oftalmología'], ['Iridotomía', 'Oftalmología'],
          ['Infiltraciones', 'Ortopedia'], ['Terapias y procedimientos especializados', 'Ortopedia'],
          ['Nasolaringoscopia', 'Otorrinolaringología'], ['Nasosinuscopia', 'Otorrinolaringología'],
          ['Infiltración terapéutica', 'Otorrinolaringología']
        ]]
      ] },
    { pab: 'naranja', card: 'Rehabilitación y bienestar', grupos: [
      ['Rehabilitación y bienestar', [
        'Fisioterapia', 'Terapia de ondas de choque', 'Terapia de piso pélvico', 'Fisiatría',
        'Medicina física y rehabilitación', 'Medicina del deporte'
      ]]
    ] },
    { pab: 'naranja', card: 'Servicios ambulatorios', grupos: [
      ['Servicios ambulatorios', ['Vacunación', 'Sueroterapia']]
    ] },
    { pab: 'naranja', card: 'Cardiología no invasiva', grupos: [
      ['Cardiología no invasiva', [
        'Holter de presión arterial', 'Holter de frecuencia cardiaca', 'Ecocardiograma', 'Ecocardiograma de estrés',
        'Prueba de esfuerzo'
      ]]
    ] },
    { pab: 'naranja', card: 'Apoyo diagnóstico y terapéutico', grupos: [
      ['Apoyo diagnóstico y terapéutico', [
        'Audiometría', 'Fonoaudiología', 'Impedanciometría', 'Logoaudiometría', 'Psicología', 'Neuropsicología',
        'Nutrición y dietética', 'Optometría'
      ]]
    ] }
  ];

  /* Al elegir una sugerencia, abrir el pop-up de su card (si la card tiene uno). */
  var ABRIR_POPUP_AL_ELEGIR = true;
  var STOP = { a: 1, de: 1, del: 1, la: 1, el: 1, los: 1, las: 1, y: 1, en: 1, con: 1, por: 1, para: 1, un: 1, una: 1 };
  /* ---------- utilidades ---------- */
  /* Minúsculas, sin tildes, solo [a-z0-9] y espacios. 'map' relaciona cada */
  /* carácter normalizado con su posición en el texto original. */
  function fold(s) {
    var n = '', map = [];
    for (var i = 0; i < s.length; i++) {
      var r = s.charAt(i).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ' ');
      if (!r) continue;
      for (var k = 0; k < r.length; k++) { n += r.charAt(k); map.push(i); }
    }
    return { n: n, map: map };
  }
  function escapeHtml(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* ¿alguna palabra del texto empieza por el término? ("urgencia" encuentra "urgencias") */
  function has(hay, t) { return (' ' + hay).indexOf(' ' + t) > -1; }
  /* Sinónimos extra opcionales: data-sinonimos="clave+clave=alias,alias;otra=alias" en el contenedor .kc-buscador */
  var contSin = document.querySelector('.kc-buscador');
  var extraSin = contSin ? (contSin.getAttribute('data-sinonimos') || '') : '';
  extraSin.split(';').forEach(function (par) {
    var kv = par.split('=');
    if (kv.length === 2 && kv[0].trim() && kv[1].trim()) {
      SINONIMOS.push([
        kv[0].split('+').map(function (x) { return x.trim(); }),
        kv[1].split(',').map(function (x) { return x.trim(); })
      ]);
    }
  });

  var SYN = SINONIMOS.map(function (s) {
    return {
      keys: s[0].map(function (k) { return fold(k).n; }),
      alias: s[1].map(function (a) { return fold(a).n; }).join(' ')
    };
  });
  function conExtras(text) {
    var n = fold(text).n, extra = [];
    SYN.forEach(function (s) {
      if (s.keys.some(function (k) { return has(n, k); })) extra.push(s.alias);
    });
    return n + ' ' + extra.join(' ');
  }
  function highlight(text, tokens) {
    var f = fold(text), n = f.n, ranges = [];
    tokens.forEach(function (t) {
      var from = 0, i;
      while ((i = n.indexOf(t, from)) > -1) {
        if (i === 0 || n.charAt(i - 1) === ' ') ranges.push([f.map[i], f.map[i + t.length - 1] + 1]);
        from = i + 1;
      }
    });
    if (!ranges.length) return escapeHtml(text);
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [ranges[0]];
    for (var j = 1; j < ranges.length; j++) {
      var last = merged[merged.length - 1];
      if (ranges[j][0] <= last[1]) last[1] = Math.max(last[1], ranges[j][1]);
      else merged.push(ranges[j]);
    }
    var out = '', pos = 0;
    merged.forEach(function (r) {
      out += escapeHtml(text.slice(pos, r[0])) + '<mark class="kc-mark">' + escapeHtml(text.slice(r[0], r[1])) + '</mark>';
      pos = r[1];
    });
    return out + escapeHtml(text.slice(pos));
  }
  /* ---------- inicio ---------- */
  function init() {
    var input = document.getElementById('kc-q');
    var form = document.getElementById('kc-form');
    var clearBtn = document.getElementById('kc-limpiar');
    var firstList = document.querySelector('.kt-tabs-wrap ul.wp-block-list[class*="lista-servicios"]');
    if (!input || !firstList) return;
    var wrap = firstList.closest('.kt-tabs-wrap');
    if (!wrap) return;
    var chips = Array.prototype.slice.call(document.querySelectorAll('.kc-chip'));
    var cont = document.querySelector('.kc-buscador');
    if (cont && cont.getAttribute('data-abrir-popup') === '0') ABRIR_POPUP_AL_ELEGIR = false;
    /* Mensajes de estado y de "sin resultados" */
    var status = document.createElement('p');
    status.className = 'kc-estado'; status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite'); status.hidden = true;
    var vacio = document.createElement('div');
    vacio.className = 'kc-vacio'; vacio.hidden = true;
    vacio.innerHTML = '<p class="kc-vacio-txt" style="margin:0"></p><button type="button">Ver todos los servicios</button>';
    wrap.parentNode.insertBefore(status, wrap);
    wrap.parentNode.insertBefore(vacio, wrap);
    /* Celdas vacías del grid (para que no dejen huecos al filtrar) */
    Array.prototype.forEach.call(wrap.querySelectorAll('.wp-block-kadence-column > .kt-inside-inner-col'), function (ic) {
      if (!ic.children.length && !ic.textContent.trim()) ic.parentNode.classList.add('kc-empty-cell');
    });
    /* Leer las cards tal como están en el HTML */
    var cards = [], panes = [], index = [];
    Array.prototype.forEach.call(wrap.querySelectorAll('ul.wp-block-list'), function (ul) {
      var card = ul.closest('.wp-block-kadence-column');
      var pane = ul.closest('.kt-tab-inner-content');
      if (!card || !pane) return;
      var cell = (card.parentElement && card.parentElement.closest('.wp-block-kadence-column')) || card;
      var tp = card.querySelector('p');
      var titulo = tp ? tp.textContent.trim() : '';
      var num = (pane.className.match(/kt-inner-tab-(\d+)/) || [])[1];
      var tEl = num && wrap.querySelector('.kt-title-item-' + num + ' .kt-title-text');
      var pabellon = tEl ? tEl.textContent.trim() : '';
      var items = Array.prototype.map.call(ul.querySelectorAll(':scope > li'), function (li) {
        var text = li.textContent.trim();
        return { el: li, html: li.innerHTML, text: text, hay: conExtras(text), hit: false };
      });
      var titleHay = conExtras(pabellon + ' ' + titulo);
      var badge = document.createElement('span');
      var pf = fold(pabellon).n;
      badge.className = 'kc-badge' + (/azul/.test(pf) ? ' kc-badge--azul' : /amarillo/.test(pf) ? ' kc-badge--amarillo' : /naranja/.test(pf) ? ' kc-badge--naranja' : '');
      badge.textContent = pabellon;
      var inner = card.firstElementChild || card;
      inner.insertBefore(badge, inner.firstChild);
      var key = /azul/.test(pf) ? 'azul' : /amarillo/.test(pf) ? 'amarillo' : /naranja/.test(pf) ? 'naranja' : '';
      var tag = pabellon.replace(/^pabell[oó]n\s+/i, '');
      /* Aviso "también en el detalle" (se rellena al buscar) */
      var hint = document.createElement('div');
      hint.className = 'kc-hit'; hint.hidden = true;
      ul.parentNode.insertBefore(hint, ul.nextSibling);
      var cardObj = {
        cell: cell, pane: pane, items: items, titleHay: titleHay, hint: hint,
        titulo: titulo, pabellon: pabellon, key: key, tag: tag,
        popResolved: false, popTries: 0, popLeafs: [], popId: null, popTrigger: null,
        hay: titleHay + ' ' + items.map(function (i) { return i.hay; }).join(' ')
      };
      cards.push(cardObj);
      if (panes.indexOf(pane) === -1) panes.push(pane);
      hint.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('button')) openPopup(cardObj);
      });
      /* Índice para las sugerencias (una entrada por card y una por cada ítem) */
      function entrada(label, sub, tipo) {
        return { label: label, sub: sub, tipo: tipo, key: key, tag: tag, hay: conExtras(label), subHay: conExtras(sub), card: cardObj };
      }
      index.push(entrada(titulo, pabellon, 'card'));
      items.forEach(function (it) {
        index.push(entrada(it.text.replace(/[.\s]+$/, ''), titulo + ' · ' + pabellon, 'item'));
      });
    });
    /* ---------- contenido de los pop-ups (Popup Maker) ---------- */
    /* Cada card se enlaza con su pop-up por la clase popmake-ID que tenga en la card */
    /* (o data-popup="ID"); si no la tiene, por coincidencia del título del pop-up. */
    function entradaPopup(c, label) {
      return { label: label, sub: c.titulo + ' · ' + c.pabellon, tipo: 'popup', key: c.key, tag: c.tag,
               hay: conExtras(label), subHay: conExtras(c.titulo + ' ' + c.pabellon), card: c };
    }
    /* Detalles escritos a mano (DETALLES) para esta card, si existen */
    function aplicarDetalles(c) {
      if (c.detDone) return;
      c.detDone = true;
      var ft = fold(c.titulo).n.trim();
      var d = null;
      DETALLES.forEach(function (x) {
        if (d || x.pab !== c.key) return;
        var fc = fold(x.card).n.trim();
        if (fc === ft || (ft && (fc.indexOf(ft) === 0 || ft.indexOf(fc) === 0))) d = x;
      });
      if (!d) return;
      c.det = true; c.detItems = [];
      var seenD = {}, todo = conExtras((d.texto || '') + ' ' + d.card);
      (d.grupos || []).forEach(function (g) {
        todo += ' ' + conExtras(g[0]);
        g[1].forEach(function (o) {
          var label = (typeof o === 'string' ? o : o[0]).replace(/[.\s*]+$/, '');
          var ctx = (typeof o === 'string' ? '' : o[1]) + ' ' + g[0];
          var k = fold(label).n.trim();
          todo += ' ' + conExtras(label + ' ' + ctx);
          if (!k || seenD[k]) return;
          seenD[k] = 1;
          var e = entradaPopup(c, label);
          e.hay = conExtras(label + ' ' + (typeof o === 'string' ? '' : o[1]));
          e.subHay = conExtras(c.titulo + ' ' + c.pabellon + ' ' + g[0]);
          index.push(e);
          c.detItems.push({ text: label, hay: e.hay });
        });
      });
      c.hay += ' ' + todo;
    }
    function resolverPopup(c) {
      if (c.popResolved) return;
      c.popTries++;
      var id = null, trigger = null, popup = null;
      var nodes = [c.cell].concat(Array.prototype.slice.call(c.cell.querySelectorAll('*')));
      for (var i = 0; i < nodes.length && !id; i++) {
        var n = nodes[i];
        var m = (n.getAttribute('class') || '').match(/(?:^|\s)popmake-(\d+)(?:\s|$)/);
        var dp = n.getAttribute('data-popup');
        var href = (n.getAttribute('href') || '').match(/^#(?:popmake|pum)-(\d+)$/);
        if (m) { id = m[1]; trigger = n; }
        else if (dp && /^\d+$/.test(dp)) { id = dp; trigger = n; }
        else if (href) { id = href[1]; trigger = n; }
      }
      if (id) { c.popId = id; c.popTrigger = trigger; }
      if (id) {
        popup = document.getElementById('pum-' + id);
        if (!popup) { var pc = document.getElementById('popmake-' + id); popup = pc ? (pc.closest('.pum') || pc) : null; }
      }
      if (!popup) {
        /* Sin clase popmake-ID: se busca por el título del pop-up, por su primer encabezado
          o por el slug, p. ej. servicio-hospitalizacion-y-cuidado-critico */
        var ft = fold(c.titulo).n.replace(/\s+/g, ' ').trim();
        Array.prototype.forEach.call(document.querySelectorAll('.pum'), function (p) {
          if (popup) return;
          var headings = p.querySelectorAll('.pum-title, .popmake-title, .pum-content h1, .pum-content h2, .pum-content h3, .pum-content h4, .popmake-content h1, .popmake-content h2, .popmake-content h3, .popmake-content h4');
          var titleMatch = ft && Array.prototype.some.call(headings, function (h) {
            return fold(h.textContent).n.replace(/\s+/g, ' ').trim() === ft;
          });
          var slug = '';
          try { slug = JSON.parse(p.getAttribute('data-popmake') || '{}').slug || ''; } catch (e) { slug = ''; }
          var sl = ' ' + fold(slug.replace(/-/g, ' ')).n.replace(/\s+/g, ' ').trim() + ' ';
          if (titleMatch || (ft && slug && sl.indexOf(' ' + ft + ' ') > -1)) {
            popup = p; id = (p.id || '').replace(/^pum-/, '');
          }
        });
      }
      if (!popup) { aplicarDetalles(c); return; }
      var content = popup.querySelector('.pum-content, .popmake-content') || popup;
      var clean = content.cloneNode(true);
      Array.prototype.forEach.call(clean.querySelectorAll('style, script, svg, noscript, template, .pum-close, .popmake-close'), function (el) {
        el.parentNode.removeChild(el);
      });
      Array.prototype.forEach.call(clean.querySelectorAll('h1, h2, h3, h4, h5, h6, li, p, div, article, section'), function (el) {
        el.appendChild(document.createTextNode(' '));
      });
      var popupText = clean.textContent.replace(/\s+/g, ' ').trim();
      if (!popupText) { aplicarDetalles(c); return; }
      /* El HTML real sustituye al respaldo, sin duplicar sugerencias antiguas. */
      index = index.filter(function (entry) { return entry.card !== c || entry.tipo !== 'popup'; });
      if (!c.baseHay) c.baseHay = c.titleHay + ' ' + c.items.map(function (it) { return it.hay; }).join(' ');
      c.hay = c.baseHay + ' ' + conExtras(popupText);
      c.det = false; c.detItems = [];
      var leafs = Array.prototype.filter.call(content.querySelectorAll('*'), function (el) {
        return !el.children.length && el.textContent.trim() &&
          !el.closest('style, script, svg, noscript, template, .pum-close, .popmake-close');
      });
      c.popLeafs = leafs.map(function (el) {
        var text = el.textContent.trim();
        /* Las nuevas tarjetas usan spans dentro de li, y títulos h3/h4. */
        var item = !!el.closest('li') || /^H[3-6]$/.test(el.tagName);
        if (!item) item = text.length <= 90 && !/^H[1-6]$/.test(el.tagName) && !el.closest('p, a, button');
        return { el: el, html: el.innerHTML, text: text, hay: conExtras(text), item: item };
      });
      c.popId = id || c.popId; c.popTrigger = trigger || c.popTrigger;
      var seenP = {};
      c.popLeafs.forEach(function (pl) {
        if (!pl.item) return;
        var label = pl.text.replace(/[.\s*]+$/, '');
        var k = fold(label).n.trim();
        if (!k || seenP[k]) return;
        seenP[k] = 1;
        index.push(entradaPopup(c, label));
      });
      c.popResolved = true;
    }
    function resolveAll() {
      cards.forEach(function (c) {
        try { resolverPopup(c); }
        catch (e) { c.popTries = 99; if (window.console) console.warn('[buscador] no se pudo leer el pop-up de «' + c.titulo + '»', e); }
      });
    }
    function openPopup(c) {
      if (!c || !c.popId) return false;
      try { if (c.popTrigger) { c.popTrigger.click(); return true; } } catch (e) {}
      try { if (window.PUM && typeof window.PUM.open === 'function') { window.PUM.open(c.popId); return true; } } catch (e2) {}
      try { if (window.jQuery) { window.jQuery('#pum-' + c.popId).popmake('open'); return true; } } catch (e3) {}
      return false;
    }
    function actualizarPopup(c, tokens, ok) {
      try { _actualizarPopup(c, tokens, ok); }
      catch (e) { if (window.console) console.warn('[buscador] error con el pop-up de «' + c.titulo + '»', e); }
    }
    function _actualizarPopup(c, tokens, ok) {
      var found = [];
      c.popLeafs.forEach(function (pl) {
        var hit = ok && tokens.some(function (t) { return has(pl.hay, t); });
        pl.el.innerHTML = hit ? highlight(pl.text, tokens) : pl.html;
        if (hit && pl.item && !c.det) found.push(pl.text.replace(/[.\s]+$/, ''));
      });
      if (c.det && ok) (c.detItems || []).forEach(function (di) {
        if (tokens.some(function (t) { return has(di.hay, t); })) found.push(di.text);
      });
      var visto = {}, out = [];
      c.items.forEach(function (it) { visto[fold(it.text).n.trim()] = 1; });
      found.forEach(function (t) {
        var k = fold(t).n.trim();
        if (k && !visto[k]) { visto[k] = 1; out.push(t); }
      });
      if (!out.length) { c.hint.hidden = true; c.hint.innerHTML = ''; return; }
      c.hint.innerHTML = '<span>También en el detalle:</span>' +
        out.slice(0, 4).map(function (t) { return '<button type="button" class="kc-hit-chip">' + escapeHtml(t) + '</button>'; }).join('') +
        (out.length > 4 ? '<span>+' + (out.length - 4) + ' más</span>' : '');
      c.hint.hidden = false;
    }
    function debugPopups() {
      if (!/[?&]kcdebug=1/.test(window.location.search) || !window.console) return;
      console.table(cards.map(function (c) {
        return { card: c.titulo, pabellon: c.pabellon, popupId: c.popId || '— no encontrado —', detalles: c.det ? (c.detItems.length + ' opciones escritas') : '— no (se lee del pop-up) —', textosEnElPopup: c.popLeafs.length };
      }));
    }
    function setUrl(q) {
      try {
        var u = new URL(window.location.href);
        if (q) u.searchParams.set('buscar', q); else u.searchParams.delete('buscar');
        history.replaceState(null, '', u);
      } catch (e) {}
    }
    function reset() {
      wrap.classList.remove('kc-searching');
      cards.forEach(function (c) {
        c.cell.classList.remove('kc-off');
        c.items.forEach(function (it) { it.el.classList.remove('kc-off'); it.el.innerHTML = it.html; });
        c.popLeafs.forEach(function (pl) { pl.el.innerHTML = pl.html; });
        c.hint.hidden = true; c.hint.innerHTML = '';
      });
      panes.forEach(function (p) { p.classList.remove('kc-pane-empty'); });
      status.hidden = true; vacio.hidden = true;
    }
    function updateChips() {
      var cur = fold(input.value).n.trim();
      chips.forEach(function (ch) {
        var q = fold(ch.getAttribute('data-q') || ch.textContent).n.trim();
        ch.setAttribute('aria-pressed', cur && cur === q ? 'true' : 'false');
      });
      clearBtn.hidden = !input.value;
    }
    function run() {
      var raw = input.value.trim();
      updateChips();
      var f = fold(raw).n.trim();
      var tokens = f ? f.split(/\s+/).filter(function (t) { return !STOP[t]; }) : [];
      setUrl(raw);
      resolveAll();
      if (!tokens.length) { reset(); return; }
      wrap.classList.add('kc-searching');
      var visibles = 0;
      cards.forEach(function (c) {
        var ok = tokens.every(function (t) { return has(c.hay, t); });
        c.cell.classList.toggle('kc-off', !ok);
        actualizarPopup(c, tokens, ok);
        if (!ok) return;
        visibles++;
        var titleAll = tokens.every(function (t) { return has(c.titleHay, t); });
        var hits = 0;
        c.items.forEach(function (it) {
          it.hit = tokens.some(function (t) { return has(it.hay, t); });
          if (it.hit) hits++;
        });
        var showAll = titleAll || hits === 0;
        c.items.forEach(function (it) {
          it.el.classList.toggle('kc-off', !showAll && !it.hit);
          it.el.innerHTML = it.hit ? highlight(it.text, tokens) : it.html;
        });
      });
      panes.forEach(function (p) {
        var any = cards.some(function (c) { return c.pane === p && !c.cell.classList.contains('kc-off'); });
        p.classList.toggle('kc-pane-empty', !any);
      });
      if (visibles) {
        status.textContent = visibles + (visibles === 1 ? ' resultado' : ' resultados') + ' para «' + raw + '»';
        status.hidden = false; vacio.hidden = true;
      } else {
        vacio.querySelector('.kc-vacio-txt').textContent = 'No encontramos servicios para «' + raw + '». Prueba con otra palabra o revisa la ortografía.';
        vacio.hidden = false; status.hidden = true;
      }
    }
    function limpiar(focus) {
      input.value = '';
      if (typeof closeSug === 'function') closeSug();
      run();
      if (focus) input.focus();
    }
    /* ---------- sugerencias (lista desplegable mientras se escribe) ---------- */
    var MAX_SUG = 8;
    var sug = document.getElementById('kc-sug');
    var sugItems = [], sugActive = -1;
    var ICO_ITEM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h4l2-5 4 10 2-5h6"/></svg>';
    var ICO_CARD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>';
    function closeSug() {
      if (!sug) return;
      sug.hidden = true; sug.innerHTML = ''; sugItems = []; sugActive = -1;
      input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant');
    }
    function setActive(i) {
      var opts = sug.children;
      if (!opts.length) return;
      sugActive = (i + opts.length) % opts.length;
      Array.prototype.forEach.call(opts, function (o, k) { o.setAttribute('aria-selected', k === sugActive ? 'true' : 'false'); });
      input.setAttribute('aria-activedescendant', opts[sugActive].id);
      opts[sugActive].scrollIntoView({ block: 'nearest' });
    }
    function pick(i) {
      var e = sugItems[i];
      if (!e) return;
      input.value = e.label;
      closeSug(); clearTimeout(timer); run();
      if (ABRIR_POPUP_AL_ELEGIR) setTimeout(function () { openPopup(e.card); }, 60);
    }
    function suggest() {
      if (!sug) return;
      var f = fold(input.value).n.trim();
      var tokens = f ? f.split(/\s+/).filter(function (t) { return !STOP[t]; }) : [];
      if (!tokens.length) { closeSug(); return; }
      resolveAll();
      var q = tokens.join(' ');
      var found = [], seen = {};
      index.forEach(function (e, pos) {
        var lab = fold(e.label).n;
        var score;
        if (tokens.every(function (t) { return has(e.hay, t); })) {
          score = lab.indexOf(q) === 0 ? 0 : tokens.every(function (t) { return has(lab, t); }) ? 10 : 20;
        } else if (tokens.every(function (t) { return has(e.hay + ' ' + e.subHay, t); })) {
          score = 40;
        } else return;
        if (e.tipo === 'card') score += 5;
        if (e.tipo === 'popup') score += 3;
        var k = e.label + '|' + e.sub;
        if (seen[k]) return;
        seen[k] = 1;
        found.push({ e: e, score: score, pos: pos });
      });
      found.sort(function (a, b) { return a.score - b.score || a.pos - b.pos; });
      sugItems = found.slice(0, MAX_SUG).map(function (x) { return x.e; });
      sugActive = -1;
      input.removeAttribute('aria-activedescendant');
      if (!sugItems.length) { sug.innerHTML = ''; sug.hidden = true; input.setAttribute('aria-expanded', 'false'); return; }
      sug.innerHTML = sugItems.map(function (e, i) {
        return '<li id="kc-opt-' + i + '" class="kc-sug-item" role="option" aria-selected="false" data-i="' + i + '">' +
          '<span class="kc-sug-ico">' + (e.tipo === 'card' ? ICO_CARD : ICO_ITEM) + '</span>' +
          '<span class="kc-sug-txt"><span class="kc-sug-main">' + highlight(e.label, tokens) + '</span>' +
          '<span class="kc-sug-sub">' + escapeHtml(e.sub) + '</span></span>' +
          '<span class="kc-sug-tag kc-sug-tag--' + e.key + '">' + escapeHtml(e.tag) + '</span></li>';
      }).join('');
      sug.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }
    if (sug) {
      sug.addEventListener('mousedown', function (e) { e.preventDefault(); }); /* no quitar el foco del input */
      sug.addEventListener('click', function (e) {
        var li = e.target.closest ? e.target.closest('.kc-sug-item') : null;
        if (li) pick(+li.getAttribute('data-i'));
      });
      document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.kc-campo')) closeSug(); });
      input.addEventListener('blur', function () { setTimeout(closeSug, 120); });
    }
    var timer;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(run, 100); suggest(); });
    input.addEventListener('keydown', function (e) {
      var abierta = sug && !sug.hidden;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!abierta) { suggest(); abierta = sug && !sug.hidden; }
        if (abierta) { e.preventDefault(); setActive(e.key === 'ArrowDown' ? sugActive + 1 : sugActive - 1); }
      } else if (e.key === 'Enter' && abierta && sugActive > -1) {
        e.preventDefault(); pick(sugActive);
      } else if (e.key === 'Escape') {
        if (abierta) { e.preventDefault(); closeSug(); }
        else if (input.value) { e.preventDefault(); limpiar(false); }
      } else if (e.key === 'Tab') closeSug();
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); closeSug(); clearTimeout(timer); run(); });
    clearBtn.addEventListener('click', function () { limpiar(true); });
    vacio.querySelector('button').addEventListener('click', function () { limpiar(true); });
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        var q = ch.getAttribute('data-q') || ch.textContent.trim();
        var activo = ch.getAttribute('aria-pressed') === 'true';
        input.value = activo ? '' : q;
        closeSug();
        clearTimeout(timer);
        run();
      });
    });
    resolveAll();
    window.addEventListener('load', function () { resolveAll(); debugPopups(); });
    /* Permite enlazar a la página con ?buscar=urgencias */
    try {
      var inicial = new URL(window.location.href).searchParams.get('buscar');
      if (inicial) { input.value = inicial; run(); }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
