/* Painel da Assíntota. Lê ../dados/catalogo.json (gerado por scripts/mapa.py).
   Com o scripts/painel.py rodando, edições de pendências e links são salvas nos
   arquivos do repositório. Sem ele (ex.: servidor estático), ficam como rascunho
   no navegador e saem pelo botão "Baixar JSON" para commitar à mão. */
(function () {
  'use strict';
  var RAIZ = '../';
  var ESTADOS = [['a-fazer', 'A fazer'], ['fazendo', 'Fazendo'], ['feito', 'Feito']];
  var cat = null, editavel = false, filtroCat = 'todas';
  var rascunho = { 'pendencias.json': null, 'links.json': null };

  var $ = function (s) { return document.querySelector(s); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function link(u) { return /^https?:\/\//.test(u || '') ? u : '#'; }
  function hoje() { return new Date().toISOString().slice(0, 10); }
  function guarda(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function pega(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function kb(n) { return n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }

  /* ---------- tema ---------- */
  var tema = pega('assintota-tema');
  if (tema) document.documentElement.setAttribute('data-theme', tema);
  $('#tema').addEventListener('click', function () {
    var escuro = document.documentElement.getAttribute('data-theme') === 'dark' ||
      (!document.documentElement.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    var novo = escuro ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', novo); guarda('assintota-tema', novo);
  });

  /* ---------- abas ---------- */
  function abrir(aba) {
    document.querySelectorAll('[data-aba]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.aba === aba); });
    document.querySelectorAll('[data-painel]').forEach(function (p) { p.hidden = p.dataset.painel !== aba; });
    try { history.replaceState(null, '', '#' + aba); } catch (e) {}
  }
  document.querySelectorAll('[data-aba]').forEach(function (b) { b.addEventListener('click', function () { abrir(b.dataset.aba); }); });

  /* ---------- dados editáveis ---------- */
  function pend() { return rascunho['pendencias.json'] || cat.pendencias; }
  function links() { return rascunho['links.json'] || cat.links; }

  function salvar(arquivo, lista) {
    if (arquivo === 'pendencias.json') cat.pendencias = lista; else cat.links = lista;
    if (!editavel) {
      rascunho[arquivo] = lista; guarda('assintota-rascunho', rascunho);
      return Promise.resolve(avisar());
    }
    return fetch('/api/salvar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ arquivo: arquivo, conteudo: lista }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); })
      .catch(function (e) { editavel = false; rascunho[arquivo] = lista; guarda('assintota-rascunho', rascunho); avisar('Não salvou no repositório (' + e.message + '). Ficou como rascunho neste navegador.'); });
  }

  function baixar(arquivo) {
    var blob = new Blob([JSON.stringify(rascunho[arquivo], null, 2) + '\n'], { type: 'application/json' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = arquivo; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function avisar(msg) {
    var el = $('#aviso'), sujos = Object.keys(rascunho).filter(function (k) { return rascunho[k]; });
    if (!msg && !sujos.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = '<span>' + esc(msg || 'Há edições só neste navegador. Para valer para todos, baixe o JSON, substitua o arquivo na raiz do repositório e commite (ou rode python3 scripts/painel.py e edite por lá).') + '</span>' +
      sujos.map(function (k) { return '<button type="button" data-baixa="' + k + '">Baixar ' + k + '</button>'; }).join('') +
      (sujos.length ? '<button type="button" data-descarta>Descartar rascunho</button>' : '');
    el.querySelectorAll('[data-baixa]').forEach(function (b) { b.onclick = function () { baixar(b.dataset.baixa); }; });
    var d = el.querySelector('[data-descarta]');
    if (d) d.onclick = function () { if (confirm('Descartar as edições locais e voltar ao que está no repositório?')) { guarda('assintota-rascunho', null); location.reload(); } };
  }

  /* ---------- visão geral ---------- */
  function geral() {
    var abertas = pend().filter(function (p) { return p.estado !== 'feito'; });
    var n = cat.publico
      ? [[cat.artefatos.length, 'artefatos'], [(cat.tokens.cores || []).length, 'cores da marca'], [cat.arquivos.filter(function (f) { return /^marca\/.+\.svg$/.test(f.caminho); }).length, 'logos em SVG'], [cat.arquivos.length, 'arquivos']]
      : [[cat.artefatos.length, 'artefatos'], [abertas.length, 'pendências abertas'], [links().length, 'links externos'], [cat.arquivos.length, 'arquivos no repo']];
    $('#numeros').innerHTML = n.map(function (x) { return '<div class="num"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('');
    abertas = abertas.slice().sort(function (a, b) { return (a.prazo || '9999').localeCompare(b.prazo || '9999'); }).slice(0, 7);
    if ($('#geral-pend')) $('#geral-pend').innerHTML = abertas.length ? abertas.map(function (p) { return '<li><span>' + esc(p.titulo) + '</span><small>' + esc(p.prazo || p.area || '') + '</small></li>'; }).join('') : '<li class="vazio">nada aberto</li>';
    $('#geral-arts').innerHTML = cat.artefatos.slice(0, 7).map(function (a) { return '<li><a href="' + (a.principal ? RAIZ + a.principal : link(a.url)) + '">' + esc(a.titulo) + '</a><small>' + esc(a.atualizado) + '</small></li>'; }).join('') || '<li class="vazio">nenhum</li>';
  }

  /* ---------- artefatos ---------- */
  function artefatos() {
    var cats = [['todas', 'Todas']].concat(Object.keys(cat.categorias).map(function (k) { return [k, cat.categorias[k]]; }));
    $('#chips-cat').innerHTML = cats.map(function (c) {
      var qt = c[0] === 'todas' ? cat.artefatos.length : cat.artefatos.filter(function (a) { return a.categoria === c[0]; }).length;
      return '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (filtroCat === c[0]) + '">' + esc(c[1]) + ' · ' + qt + '</button>';
    }).join('');
    $('#chips-cat').querySelectorAll('button').forEach(function (b) { b.onclick = function () { filtroCat = b.dataset.cat; artefatos(); }; });
    var q = ($('#busca-arts').value || '').toLowerCase();
    var lista = cat.artefatos.filter(function (a) {
      return (filtroCat === 'todas' || a.categoria === filtroCat) && (!q || (a.titulo + ' ' + a.resumo + ' ' + a.slug).toLowerCase().indexOf(q) >= 0);
    });
    $('#cards').innerHTML = lista.map(function (a) {
      return '<article class="card"><div class="meta"><span class="tag">' + esc(a.tipo) + '</span><span>' + esc(a.atualizado) + '</span></div>' +
        '<h3>' + esc(a.titulo) + '</h3><p>' + esc(a.resumo) + '</p><div class="acoes">' +
        (a.principal ? '<a href="' + RAIZ + esc(a.principal) + '">abrir cópia</a>' : '') +
        (a.url ? '<a href="' + esc(link(a.url)) + '" target="_blank" rel="noopener">claude.ai ↗</a>' : '') +
        '<a href="https://github.com/' + esc(cat.repo) + '/tree/main/' + esc(a.pasta) + '" target="_blank" rel="noopener">no GitHub ↗</a></div></article>';
    }).join('') || '<p class="vazio">Nada com esse filtro.</p>';
  }
  $('#busca-arts').addEventListener('input', artefatos);

  /* ---------- mapa de arquivos ---------- */
  function mapaArquivos() {
    var q = ($('#busca-mapa').value || '').toLowerCase();
    var arqs = cat.arquivos.filter(function (f) { return !q || (f.caminho + ' ' + f.descricao).toLowerCase().indexOf(q) >= 0; });
    var raiz = { pastas: {}, arquivos: [], bytes: 0, n: 0 };
    arqs.forEach(function (f) {
      var partes = f.caminho.split('/'), no = raiz;
      no.bytes += f.bytes; no.n++;
      for (var i = 0; i < partes.length - 1; i++) {
        no = no.pastas[partes[i]] = no.pastas[partes[i]] || { pastas: {}, arquivos: [], bytes: 0, n: 0 };
        no.bytes += f.bytes; no.n++;
      }
      no.arquivos.push(f);
    });
    function html(no, nivel, prefixo) {
      var s = Object.keys(no.pastas).sort().map(function (p) {
        var filho = no.pastas[p], caminho = prefixo + p, desc = nivel === 0 ? (cat.pastas[p] || '') : '';
        return '<details' + (q || nivel === 0 ? ' open' : '') + '><summary>' + esc(p) + '/<span class="eyebrow">' + filho.n + ' arq · ' + kb(filho.bytes) + (desc ? ' · ' + esc(desc) : '') + '</span></summary>' + html(filho, nivel + 1, caminho + '/') + '</details>';
      }).join('');
      return s + no.arquivos.map(function (f) {
        var nome = f.caminho.split('/').pop();
        return '<div class="arq"><a href="' + RAIZ + esc(f.caminho) + '">' + esc(nome) + '</a><span>' + kb(f.bytes) + '</span><span title="' + esc(f.descricao) + '">' + esc(f.descricao) + '</span></div>';
      }).join('');
    }
    $('#arvore').innerHTML = arqs.length ? html(raiz, 0, '') : '<p class="vazio">Nenhum arquivo com esse filtro.</p>';
    $('#mapa-total').textContent = raiz.n + ' arquivos · ' + kb(raiz.bytes);
  }
  $('#busca-mapa').addEventListener('input', mapaArquivos);

  /* ---------- pendências ---------- */
  function pendencias() {
    var lista = pend();
    $('#kanban').innerHTML = ESTADOS.map(function (e, ie) {
      var itens = lista.map(function (p, i) { return [p, i]; }).filter(function (x) { return (x[0].estado || 'a-fazer') === e[0]; });
      return '<div class="coluna"><h3><span>' + e[1] + '</span><span>' + itens.length + '</span></h3>' + itens.map(function (x) {
        var p = x[0], i = x[1], atrasada = p.prazo && p.prazo < hoje() && e[0] !== 'feito';
        return '<div class="pend' + (e[0] === 'feito' ? ' feito' : '') + (atrasada ? ' atrasada' : '') + '"><b>' + esc(p.titulo) + '</b>' +
          (p.detalhe ? '<p>' + esc(p.detalhe) + '</p>' : '') +
          '<div class="meta">' + [p.area, p.responsavel, p.prazo ? (atrasada ? 'atrasada · ' : '') + p.prazo : '', p.origem].filter(Boolean).map(esc).join(' · ') + '</div>' +
          '<div class="bts">' + (ie > 0 ? '<button class="mini" data-mov="' + i + '" data-dir="-1" aria-label="Voltar">←</button>' : '') +
          (ie < 2 ? '<button class="mini" data-mov="' + i + '" data-dir="1" aria-label="Avançar">→</button>' : '') +
          '<button class="mini" data-ed="' + i + '">editar</button><button class="mini" data-del="' + i + '">excluir</button></div></div>';
      }).join('') + '</div>';
    }).join('');
    var k = $('#kanban');
    k.querySelectorAll('[data-mov]').forEach(function (b) { b.onclick = function () {
      var l = pend().slice(), p = Object.assign({}, l[+b.dataset.mov]);
      var idx = ESTADOS.findIndex(function (e) { return e[0] === (p.estado || 'a-fazer'); }) + (+b.dataset.dir);
      p.estado = ESTADOS[idx][0]; if (p.estado === 'feito') p.concluido = hoje(); else delete p.concluido;
      l[+b.dataset.mov] = p; salvar('pendencias.json', l).then(tudo);
    }; });
    k.querySelectorAll('[data-ed]').forEach(function (b) { b.onclick = function () {
      var l = pend().slice(), p = Object.assign({}, l[+b.dataset.ed]);
      var t = prompt('Título', p.titulo); if (t == null) return;
      var d = prompt('Detalhe (opcional)', p.detalhe || ''); if (d == null) return;
      var r = prompt('Responsável', p.responsavel || ''); if (r == null) return;
      var z = prompt('Prazo (AAAA-MM-DD, vazio para nenhum)', p.prazo || ''); if (z == null) return;
      p.titulo = t.trim() || p.titulo; p.detalhe = d.trim(); p.responsavel = r.trim(); p.prazo = /^\d{4}-\d{2}-\d{2}$/.test(z.trim()) ? z.trim() : '';
      l[+b.dataset.ed] = p; salvar('pendencias.json', l).then(tudo);
    }; });
    k.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () {
      var l = pend().slice(); if (!confirm('Excluir "' + l[+b.dataset.del].titulo + '"?')) return;
      l.splice(+b.dataset.del, 1); salvar('pendencias.json', l).then(tudo);
    }; });
  }
  $('#form-pend').addEventListener('submit', function (ev) {
    ev.preventDefault(); var f = ev.target;
    var item = { titulo: f.titulo.value.trim(), area: f.area.value, responsavel: f.responsavel.value.trim(), prazo: f.prazo.value, estado: 'a-fazer', criado: hoje() };
    if (!item.titulo) return;
    salvar('pendencias.json', pend().concat([item])).then(function () { f.reset(); tudo(); });
  });

  /* ---------- links ---------- */
  function tabelaLinks() {
    var l = links();
    $('#tabela-links').innerHTML = '<thead><tr><th>Item</th><th>Fonte</th><th>Nota</th><th></th></tr></thead><tbody>' + (l.map(function (x, i) {
      return '<tr><td><a href="' + esc(link(x.url)) + '" target="_blank" rel="noopener">' + esc(x.titulo) + ' ↗</a></td><td class="mono">' + esc(x.fonte) + '</td><td>' + esc(x.nota || '') + '</td><td><button class="mini" data-dl="' + i + '">excluir</button></td></tr>';
    }).join('') || '<tr><td colspan="4" class="vazio">Nenhum link ainda.</td></tr>') + '</tbody>';
    document.querySelectorAll('[data-dl]').forEach(function (b) { b.onclick = function () {
      var lista = links().slice(); if (!confirm('Excluir "' + lista[+b.dataset.dl].titulo + '"?')) return;
      lista.splice(+b.dataset.dl, 1); salvar('links.json', lista).then(tudo);
    }; });
  }
  $('#form-link').addEventListener('submit', function (ev) {
    ev.preventDefault(); var f = ev.target;
    var item = { titulo: f.titulo.value.trim(), url: f.url.value.trim(), fonte: f.fonte.value, nota: f.nota.value.trim(), atualizado: hoje() };
    salvar('links.json', links().concat([item])).then(function () { f.reset(); tudo(); });
  });

  /* ---------- identidade ---------- */
  function identidade() {
    var t = cat.tokens || {};
    $('#swatches').innerHTML = (t.cores || []).map(function (c) {
      return '<div class="sw"><div style="background:' + esc(c.hex) + '"></div><p><b>' + esc(c.nome) + '</b><code>' + esc(c.hex) + (c.escuro ? ' · escuro ' + esc(c.escuro) : '') + '</code><span class="nota">' + esc(c.papel || '') + '</span></p></div>';
    }).join('') || '<p class="vazio">marca/tokens.json sem cores.</p>';
    $('#tipos').innerHTML = (t.fontes || []).map(function (f) {
      return '<div><span style="font-family:\'' + esc(f.familia) + '\';font-size:40px;font-weight:700;line-height:1.1">' + esc(f.amostra || 'Aa') + '</span><p class="eyebrow">' + esc(f.familia) + ' · ' + esc(f.pesos) + '</p><p class="nota">' + esc(f.uso) + '</p></div>';
    }).join('');
    var svgs = cat.arquivos.filter(function (f) { return /^marca\/.+\.svg$/.test(f.caminho); });
    $('#logos').innerHTML = svgs.map(function (f) {
      var escuro = /escur|noite|night/.test(f.caminho);
      return '<figure class="' + (escuro ? 'escuro' : '') + '"><img src="' + RAIZ + esc(f.caminho) + '" alt=""><figcaption>' + esc(f.caminho.replace('marca/', '')) + '</figcaption></figure>';
    }).join('') || '<p class="vazio">Sem SVGs em marca/.</p>';
  }

  function tudo() { geral(); artefatos(); mapaArquivos(); if ($('#kanban')) { pendencias(); tabelaLinks(); } identidade(); }

  /* ---------- carga ---------- */
  fetch(RAIZ + 'dados/catalogo.json?v=dd9e9e5', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (c) {
      cat = c;
      var salvo = pega('assintota-rascunho');
      if (salvo) rascunho = salvo;
      return fetch('/api/status').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    })
    .then(function (s) {
      editavel = !!(s && s.editavel);
      if (cat.publico) {
        document.querySelectorAll('[data-aba="pendencias"],[data-aba="links"],[data-painel="pendencias"],[data-painel="links"],#bloco-pend').forEach(function (el) { el.remove(); });
      }
      $('#modo').textContent = cat.publico ? 'site público · assíntota' : editavel ? 'editando o repositório (scripts/painel.py)' : 'somente leitura · edições ficam como rascunho';
      tudo(); avisar();
      var h = (location.hash || '').slice(1);
      if (document.querySelector('[data-aba="' + h + '"]')) abrir(h);
    })
    .catch(function (e) {
      $('#conteudo').innerHTML = '<p class="tese">Não consegui ler o catálogo.</p><p>Abra pelo servidor, da raiz do repositório: <code>python3 scripts/painel.py</code>. Abrir o arquivo direto (file://) não funciona. <span class="eyebrow">(' + esc(e.message) + ')</span></p>';
    });
})();
