/* =========================================================
   Madar — App engine
   i18n, rendering, theme, language, nav, scrollspy, counters,
   filters, modal, hero canvas, form, loader, a11y.
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.MADAR_DATA;
  var I18N = window.MADAR_I18N;
  var CONFIG = window.MADAR_CONFIG;
  var ICONS = window.MADAR_ICONS;
  var doc = document;
  var STORE_LANG = 'madar-lang';
  var STORE_THEME = 'madar-theme';

  /* ---------------- helpers ---------------- */
  function t(path, lang) {
    // path like 'nav.home' resolved against I18N[lang]
    var obj = I18N[lang] || I18N.en;
    return path.split('.').reduce(function (o, k) { return (o && o[k] != null) ? o[k] : null; }, obj);
  }
  function pick(field, lang) {
    if (field == null) return '';
    if (typeof field === 'string') return field;
    return field[lang] != null ? field[lang] : (field.en || '');
  }
  function el(tag, cls, html) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function $(id) { return doc.getElementById(id); }
  var LANG = (localStorage.getItem(STORE_LANG)) || 'ar';
  var THEME = localStorage.getItem(STORE_THEME) || 'dark';

  /* ---------------- apply language ---------------- */
  function applyLang(lang) {
    LANG = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    // translate all [data-i18n]
    var nodes = doc.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var v = t(nodes[i].getAttribute('data-i18n'), lang);
      if (v != null) {
        // keep inner inline elements (e.g., arrow spans) only if none present
        if (nodes[i].querySelector('.arrow')) {
          // preserve arrow: set text before arrow
          var arrow = nodes[i].querySelector('.arrow');
          nodes[i].textContent = v;
          nodes[i].appendChild(arrow);
        } else {
          nodes[i].textContent = v;
        }
      }
    }
    // lang toggle button label
    var lb = $('langBtn');
    if (lb) lb.textContent = (lang === 'ar') ? 'EN' : 'ع';
    // theme button title
    var tb = $('themeBtn');
    if (tb) tb.title = (lang === 'ar') ? 'الوضع الفاتح' : 'Light mode';
    // document meta
    doc.title = t('metaTitle', lang);
    var metaDesc = doc.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('metaDesc', lang));
    renderDynamic();
    localStorage.setItem(STORE_LANG, lang);
  }

  /* ---------------- render dynamic lists ---------------- */
  function renderNav() {
    var nv = I18N[LANG].nav;
    var order = ['home', 'about', 'programs', 'projects', 'team', 'achievements', 'testimonials', 'future', 'contact'];
    var links = $('navLinks'); links.innerHTML = '';
    order.forEach(function (k) {
      if (k === 'testimonials') { // anchor to eh-impact section
        var a = el('a', '', nv[k]); a.href = '#eh-impact'; links.appendChild(a); return;
      }
      var a = el('a', '', nv[k]); a.href = '#' + k; links.appendChild(a);
    });
    // mobile
    var mm = $('mobileMenu'); mm.innerHTML = '';
    order.forEach(function (k) {
      var href = (k === 'testimonials') ? '#eh-impact' : '#' + k;
      var a = el('a', '', nv[k]); a.href = href; a.addEventListener('click', closeMobile);
      mm.appendChild(a);
    });
    var ja = el('a', 'btn btn-primary', '<span>' + nv.join + '</span>'); ja.href = '#join';
    ja.addEventListener('click', closeMobile); mm.appendChild(ja);
    var lr = el('div', 'lang-row');
    var lbtn = el('button', 'btn btn-ghost', I18N[LANG].langToggle); lbtn.style.flex = '1';
    lbtn.addEventListener('click', toggleLang); lr.appendChild(lbtn); mm.appendChild(lr);
    // footer links
    var fl = $('footerLinks'); fl.innerHTML = '';
    [['about', 'about'], ['programs', 'programs'], ['projects', 'projects'], ['team', 'team'], ['future', 'future'], ['contact', 'contact']].forEach(function (p) {
      var a = el('a', '', nv[p[0]]); a.href = '#' + p[1]; fl.appendChild(a);
    });
  }

  function renderStats() {
    var g = $('statsGrid'); g.innerHTML = '';
    var lbl = I18N[LANG].stats;
    DATA.stats.forEach(function (s) {
      var labelKey = lbl[s.key];
      var card = el('div', 'card stat-card reveal');
      var numHtml = s.isInfinity ? '∞' : ('<span class="val" data-count="' + s.value + '">0</span>' + (s.suffix ? '<span class="suf">' + s.suffix + '</span>' : ''));
      card.innerHTML = '<div class="num">' + numHtml + '</div><div class="lbl">' + (labelKey || '') + '</div>';
      g.appendChild(card);
    });
  }

  function renderDomains() {
    var g = $('domainsGrid'); g.innerHTML = '';
    var hint = I18N[LANG].domains.cardHint;
    DATA.domains.forEach(function (d, i) {
      var card = el('div', 'card domain-card reveal');
      card.innerHTML = '<div class="num">' + String(i + 1).padStart(2, '0') + '</div>' +
        '<div class="ico">' + (ICONS[d.icon] || ICONS.bulb) + '</div>' +
        '<h4>' + pick(d, LANG) + '</h4>' +
        '<div class="hint">' + hint + '</div>';
      g.appendChild(card);
    });
  }

  function renderMethod() {
    var g = $('methodGrid'); g.innerHTML = '';
    var steps = I18N[LANG].about.steps;
    steps.forEach(function (s) {
      var c = el('div', 'step');
      c.innerHTML = '<div class="n">' + s.n + '</div><h4>' + s.t + '</h4><p>' + s.d + '</p>';
      g.appendChild(c);
    });
  }

  function renderProgramPillars() {
    var g = $('programPillars'); g.innerHTML = '';
    var pillars = I18N[LANG].programs.pillars;
    pillars.forEach(function (p, i) {
      var c = el('div', 'pillar');
      c.innerHTML = '<div class="dot">' + (i + 1) + '</div><div><h4>' + p.t + '</h4><p>' + p.d + '</p></div>';
      g.appendChild(c);
    });
  }

  function renderEH() {
    var th = $('ehThemes'); th.innerHTML = '';
    I18N[LANG].ehImpact.themes.forEach(function (x) {
      th.appendChild(el('span', 'eh-theme', x));
    });
    var q = $('ehQuotes'); q.innerHTML = '';
    DATA.testimonials.forEach(function (tm) {
      var c = el('div', 'quote-card');
      c.innerHTML = '<span class="mark">“</span><q>' + pick(tm, LANG).quote + '</q><div class="who">' + pick(tm.role, LANG) + '</div>';
      q.appendChild(c);
    });
    var mq = $('ehMarquee');
    if (mq) {
      mq.innerHTML = '';
      var rows = 2;
      for (var r = 0; r < rows; r++) {
        var rowEl = el('div', 'mq-row' + (r % 2 ? ' rev' : ''));
        var row = DATA.testimonials.concat(DATA.testimonials); // duplicate for seamless loop
        row.forEach(function (tm) {
          var c = el('div', 'mq-card');
          c.innerHTML = '<q>' + pick(tm, LANG).quote + '</q>';
          rowEl.appendChild(c);
        });
        mq.appendChild(rowEl);
      }
    }
  }

  function renderProjects() {
    var g = $('projectsGrid'); g.innerHTML = '';
    DATA.projects.forEach(function (p) {
      var card = el('div', 'card project-card reveal');
      card.setAttribute('data-cat', p.category.join(' '));
      card.setAttribute('data-id', p.id);
      var chips = p.tags.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('');
      var statusCls = 'st-' + (p.statusKey || 'dev');
      var prog = (p.progress != null) ? '<div class="prog"><div class="prog-bar"><i style="width:' + p.progress + '%"></i></div><span class="prog-pct">' + p.progress + '%</span></div>' : '';
      var period = (p.period) ? '<span class="pmeta"><span class="k">' + I18N[LANG].projects.period + '</span> ' + pick(p.period, LANG) + '</span>' : '';
      var topTech = (p.topTech && p.topTech.length) ? '<div class="ptech"><span class="k">' + I18N[LANG].projects.topTech + '</span>' + p.topTech.slice(0, 4).map(function (x) { return '<span class="chip mini">' + x + '</span>'; }).join('') + '</div>' : '';
      card.innerHTML =
        '<div class="code">' + p.code + '</div>' +
        '<h3>' + p.name + '</h3>' +
        '<div class="sub">' + pick(p.subtitle, LANG) + '</div>' +
        '<span class="status ' + statusCls + '"><span class="pulse"></span>' + pick(p.status, LANG) + '</span>' +
        prog +
        '<p class="desc">' + pick(p.description, LANG) + '</p>' +
        topTech +
        period +
        '<div class="chips">' + chips + '</div>' +
        '<span class="view">' + I18N[LANG].projects.view + ' <span class="arrow">' + arrowSvg() + '</span></span>';
      card.addEventListener('click', function () { openProject(p.id); });
      g.appendChild(card);
    });
  }

  function renderStack() {
    var g = $('stackGrid'); g.innerHTML = '';
    var logoMap = {
      'Python': 'python', 'Streamlit': 'streamlit', 'Wazuh': 'wazuh',
      'Velociraptor': 'velociraptor', 'OpenSearch': 'opensearch', 'MITRE ATT&CK': 'mitreattck',
      'TheHive': 'thehive', 'Grafana': 'grafana', 'Telegram': 'telegram',
      'Linux': 'linux', 'Windows': 'windows', 'VirtualBox': 'virtualbox'
    };
    DATA.stack.forEach(function (s) {
      var name = pick(s, LANG);
      var key = logoMap[name];
      var inner = key
        ? '<img class="stk-logo" src="assets/img/tool/' + key + '.png" alt="' + name + '" onerror="this.outerHTML=\'<span class=&quot;stk-badge&quot; style=&quot;--c:' + ((CONFIG.stackMeta && CONFIG.stackMeta[name] && CONFIG.stackMeta[name].color) || 'var(--brand-violet)') + '&quot;&gt;' + name.slice(0, 2) + '&lt;/span&gt;\'" />'
        : '<span class="stk-badge" style="--c:' + ((CONFIG.stackMeta && CONFIG.stackMeta[name] && CONFIG.stackMeta[name].color) || 'var(--brand-violet)') + '">' + (name.slice(0, 2)) + '</span>';
      g.appendChild(el('div', 'stack-item reveal', inner + '<span class="stk-name">' + name + '</span>'));
    });
  }

  function renderTeam() {
    var container = $('teamContainer'); container.innerHTML = '';
    var groups = [
      { key: 'male', title: I18N[LANG].team.maleTitle },
      { key: 'female', title: I18N[LANG].team.femaleTitle }
    ];
    groups.forEach(function (grp) {
      var head = el('div', 'team-group-title reveal', grp.title);
      container.appendChild(head);
      var grid = el('div', 'team-grid');
      grid.setAttribute('data-group', grp.key);
      DATA.team.filter(function (m) { return m.group === grp.key; }).forEach(function (m) {
        var card = el('div', 'card member-card reveal');
        card.setAttribute('data-skills', (m.skills.en.join(' ') + ' ' + m.skills.ar.join(' ')).toLowerCase());
        card.setAttribute('data-id', m.id);
        var mini = m.skills[LANG].slice(0, 3).map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('');
        var accent = 't-' + m.group; // group-based accent
        var avatarHtml = '<div class="member-avatar ' + accent + '">';
        avatarHtml += '<img src="assets/img/team/' + m.id + '.png" alt="" onerror="this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:' + JSON.stringify(m.initials) + '}))" />';
        avatarHtml += '</div>';
        card.innerHTML =
          avatarHtml +
          '<h4>' + pick(m.name, LANG) + '</h4>' +
          '<div class="role">' + pick(m.role, LANG) + '</div>' +
          '<div class="univ">' + pick(m.university, LANG) + '</div>' +
          '<div class="member-mini-skills">' + mini + '</div>' +
          '<span class="expand">' + I18N[LANG].team.expand + ' ' + arrowSvg() + '</span>';
        card.addEventListener('click', function () { openMember(m.id); });
        grid.appendChild(card);
      });
      container.appendChild(grid);
    });
  }

  function renderAchievements() {
    var g = $('achGrid'); g.innerHTML = '';
    DATA.achievements.forEach(function (a) {
      var c = el('div', 'card ach-card reveal');
      c.innerHTML = '<div class="metric">' + a.metric + '</div><h4>' + pick(a, LANG).title + '</h4><p>' + pick(a, LANG).desc + '</p>';
      g.appendChild(c);
    });
  }

  function renderFuture() {
    var g = $('futureGrid'); g.innerHTML = '';
    DATA.future.forEach(function (f) {
      var c = el('div', 'card future-card reveal');
      var tagText = I18N[LANG].futureProjects.tags[f.tag];
      c.innerHTML = '<span class="ftag ' + f.tag + '">' + tagText + '</span>' +
        '<div class="ficon">' + (ICONS[f.icon] || ICONS.bulb) + '</div>' +
        '<h4>' + pick(f, LANG).title + '</h4><p>' + pick(f, LANG).desc + '</p>';
      g.appendChild(c);
    });
  }

  function renderRoadmap() {
    var g = $('roadmap'); g.innerHTML = '';
    var data = I18N[LANG].futureVision.roadmap;
    var currentYear = '2026';
    data.forEach(function (r, i) {
      var isCur = r.y === currentYear;
      var logo = r.icon ? '<img class="rm-logo" src="assets/img/tool/' + r.icon + '.png" alt="" onerror="this.style.display=\'none\'" />' : '';
      var c = el('div', 'rm' + (isCur ? ' current' : ''));
      c.innerHTML =
        '<button class="rm-node" type="button" aria-expanded="false" data-i="' + i + '">' +
          '<span class="rm-pulse"></span>' + logo +
        '</button>' +
        '<div class="rm-year">' + r.y + '</div>' +
        '<div class="rm-tag">' + r.t + '</div>' +
        '<div class="rm-detail" role="region">' +
          '<h4>' + (r.title || r.t) + '</h4>' +
          '<p>' + (r.desc || '') + '</p>' +
        '</div>';
      g.appendChild(c);
    });
    // click-to-expand (toggle one open at a time), smooth
    g.addEventListener('click', function (e) {
      var node = e.target.closest('.rm-node');
      if (!node) return;
      var card = node.closest('.rm');
      var open = card.classList.contains('open');
      g.querySelectorAll('.rm.open').forEach(function (o) { o.classList.remove('open'); o.querySelector('.rm-node').setAttribute('aria-expanded', 'false'); });
      if (!open) { card.classList.add('open'); node.setAttribute('aria-expanded', 'true'); }
    });
  }

  function renderContact() {
    var grid = $('contactInfo');
    var ci = I18N[LANG].contact;
    var socials = [
      ['email', CONFIG.org.email ? ('mailto:' + CONFIG.org.email) : null],
      ['linkedin', CONFIG.org.linkedin],
      ['github', CONFIG.org.github],
      ['tiktok', CONFIG.org.tiktok],
      ['telegram', CONFIG.org.telegramJoin],
      ['youtube', CONFIG.org.youtube]
    ].filter(function (x) { return x[1]; });
    var cards = socials.map(function (s) {
      var icon = (s[0] === 'telegram') ? (ICONS.telegram || ICONS.link) : ICONS[s[0]];
      var label = s[0] === 'telegram' ? (I18N[LANG].footer ? I18N[LANG].footer.org : 'Telegram')
        : (s[0] === 'email' ? ci.email : s[0]);
      return '<a class="ci-card" href="' + s[1] + '" target="_blank" rel="noopener">' +
        '<span class="ico">' + icon + '</span><span class="ct"><b>' + label + '</b>' +
        '<span>' + (s[1].replace(/^mailto:/, '').replace(/^https?:\/\//, '')) + '</span></span></a>';
    }).join('');
    grid.innerHTML = '<p class="contact-lead">' + ci.desc + '</p><div class="ci-grid">' + cards + '</div>';
  }

  function renderSocial() {
    var box = $('footerSocial'); box.innerHTML = '';
    var map = [
      ['github', CONFIG.org.github], ['linkedin', CONFIG.org.linkedin],
      ['tiktok', CONFIG.org.tiktok], ['twitter', CONFIG.org.twitter],
      ['youtube', CONFIG.org.youtube], ['instagram', CONFIG.org.instagram]
    ];
    map.forEach(function (m) {
      if (!m[1]) {
        if (m[0] === 'twitter') {
          // X account pending creation — show a disabled "coming soon" icon
          var pending = el('span', 'social-pending', ICONS.twitter);
          pending.setAttribute('title', I18N[LANG].footer.socialPending || 'Coming soon');
          pending.setAttribute('aria-label', 'X (coming soon)');
          box.appendChild(pending);
        }
        return;
      }
      var a = el('a', '', ICONS[m[0]]); a.href = m[1]; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', m[0]); box.appendChild(a);
    });
    if (!box.children.length) box.appendChild(el('span', 'muted', I18N[LANG].footer.socialTitle));
  }

  function renderVolunteer() {
    var g = $('volunteerGrid'); if (!g) return; g.innerHTML = '';
    var V = I18N[LANG].volunteer;
    DATA.volunteerChannels.forEach(function (c) {
      var icon = (c.icon === 'youtube') ? ICONS.youtube : (ICONS.telegram || ICONS.link);
      var card = el('a', 'card vol-card reveal', null);
      card.href = c.url; card.target = '_blank'; card.rel = 'noopener';
      card.innerHTML =
        '<div class="vol-ico">' + icon + '</div>' +
        '<h4>' + pick(c.title, LANG) + '</h4>' +
        '<div class="vol-uni">' + pick(c.university, LANG) + '</div>' +
        '<div class="vol-meta"><span class="vol-ben">' + pick(c.beneficiaries, LANG) + '</span>' +
        '<span class="vol-visit">' + V.visit + ' <span class="arrow">' + arrowSvg() + '</span></span></div>';
      g.appendChild(card);
    });
  }

  function renderFilters() {
    // projects
    var pf = $('projectFilters'); pf.innerHTML = '';
    var pfLabels = I18N[LANG].projects.filters;
    Object.keys(pfLabels).forEach(function (k, i) {
      var b = el('button', 'filter-btn' + (i === 0 ? ' active' : ''), pfLabels[k]);
      b.setAttribute('data-filter', k === 'all' ? 'all' : k);
      b.addEventListener('click', function () { setProjectFilter(b); });
      pf.appendChild(b);
    });
    // team
    var tf = $('teamFilters'); tf.innerHTML = '';
    var tfLabels = I18N[LANG].team.filters;
    Object.keys(tfLabels).forEach(function (k, i) {
      var b = el('button', 'filter-btn' + (i === 0 ? ' active' : ''), tfLabels[k]);
      b.setAttribute('data-filter', k === 'all' ? 'all' : k);
      b.addEventListener('click', function () { setTeamFilter(b); });
      tf.appendChild(b);
    });
  }

  function renderDynamic() {
    renderNav();
    renderStats();
    renderDomains();
    renderMethod();
    renderProgramPillars();
    renderEH();
    renderProjects();
    renderStack();
    renderTeam();
    renderAchievements();
    renderVolunteer();
    renderFuture();
    renderRoadmap();
    renderContact();
    renderSocial();
    renderFilters();
    observeReveals();
    if (window.location.hash) scrollSpy(); // refresh active states
  }

  function arrowSvg() { return ICONS.arrow; }

  /* ---------------- project modal ---------------- */
  function openProject(id) {
    var p = DATA.projects.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    $('modalCode').textContent = p.code;
    $('modalTitle').textContent = p.name;
    $('modalSub').textContent = pick(p.subtitle, LANG);
    var T = I18N[LANG].projects;
    var body = $('modalBody'); body.innerHTML = '';
    function block(title, inner) {
      var b = el('div', 'modal-block'); b.innerHTML = '<h4>' + title + '</h4>' + inner; return b;
    }
    body.appendChild(block(T.status, '<div class="chips"><span class="chip">' + pick(p.status, LANG) + '</span></div>'));
    if (p.progress != null) body.appendChild(block(T.progress, '<div class="prog big"><div class="prog-bar"><i style="width:' + p.progress + '%"></i></div><span class="prog-pct">' + p.progress + '%</span></div>'));
    if (p.period) body.appendChild(block(T.period, '<p class="muted">' + pick(p.period, LANG) + '</p>'));
    if (p.topTech && p.topTech.length) body.appendChild(block(T.topTech, '<div class="chips">' + p.topTech.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    body.appendChild(block(T.problem, '<p class="muted">' + pick(p.problem, LANG) + '</p>'));
    body.appendChild(block(T.solution, '<p class="muted">' + pick(p.solution, LANG) + '</p>'));
    if (p.pipeline) {
      body.appendChild(block('Pipeline', '<div class="chips">' + p.pipeline.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    }
    if (p.architecture && p.architecture.length) {
      body.appendChild(block(T.architecture, '<div class="modal-arch">' + p.architecture.map(function (x) { return '<div class="ai">' + pick(x, LANG) + '</div>'; }).join('') + '</div>'));
    }
    if (p.performance) {
      body.appendChild(block('Accuracy', '<div class="chips"><span class="chip">' + pick(p.performance, LANG) + '</span></div>'));
    }
    body.appendChild(block(T.features, '<ul class="modal-feat">' + p.features.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'));
    body.appendChild(block(T.tech, '<div class="chips">' + p.tech.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    if (p.team && p.team.length) {
      body.appendChild(block(T.team, '<div class="modal-team-list">' + p.team.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    }
    if (p.github) {
      body.appendChild(block(T.repo, '<div class="modal-repo"><a href="' + p.github + '" target="_blank" rel="noopener">' + ICONS.github + ' ' + p.github + '</a></div>'));
    }
    openModal();
  }

  function openMember(id) {
    var m = DATA.team.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    $('modalCode').textContent = (m.founder ? '★ ' : '') + pick(m.role, LANG);
    $('modalTitle').textContent = pick(m.name, LANG);
    $('modalSub').textContent = pick(m.university, LANG) + ' · ' + pick(m.major, LANG);
    var TL = I18N[LANG].team;
    var body = $('modalBody'); body.innerHTML = '';
    function block(title, inner) {
      var b = el('div', 'modal-block'); b.innerHTML = '<h4>' + title + '</h4>' + inner; return b;
    }
    body.appendChild(block(TL.skills, '<div class="chips">' + m.skills[LANG].map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    if (m.interests) body.appendChild(block(TL.interests, '<div class="chips">' + m.interests[LANG].map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    if (m.collaborator) body.appendChild(block(TL.interests, '<div class="modal-team-list">' + m.collaborator.map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div>'));
    var linksHtml = '';
    if (m.links.linkedin) linksHtml += '<a href="' + m.links.linkedin + '" target="_blank" rel="noopener">' + ICONS.linkedin + ' LinkedIn</a> ';
    if (m.links.github) linksHtml += '<a href="' + m.links.github + '" target="_blank" rel="noopener">' + ICONS.github + ' GitHub</a> ';
    if (m.links.portfolio) linksHtml += '<a href="' + m.links.portfolio + '" target="_blank" rel="noopener">' + ICONS.link + ' Portfolio</a>';
    if (linksHtml) body.appendChild(block(TL.links, '<div class="modal-repo">' + linksHtml + '</div>'));
    openModal();
  }

  function openModal() {
    var modal = $('modal');
    modal.classList.add('open');
    doc.body.style.overflow = 'hidden';
    $('modalClose').focus();
  }
  function closeModal() {
    $('modal').classList.remove('open');
    doc.body.style.overflow = '';
  }

  /* ---------------- filters ---------------- */
  function setProjectFilter(btn) {
    var cat = btn.getAttribute('data-filter');
    var wraps = $('projectFilters').querySelectorAll('.filter-btn');
    wraps.forEach(function (b) { b.classList.toggle('active', b === btn); });
    var cards = $('projectsGrid').querySelectorAll('.project-card');
    var shown = 0;
    cards.forEach(function (c) {
      var match = cat === 'all' || c.getAttribute('data-cat').split(' ').indexOf(cat) > -1;
      c.style.display = match ? '' : 'none';
      if (match) shown++;
    });
    $('projectsEmpty').style.display = shown ? 'none' : 'block';
  }
  function setTeamFilter(btn) {
    var cat = btn.getAttribute('data-filter');
    var wraps = $('teamFilters').querySelectorAll('.filter-btn');
    wraps.forEach(function (b) { b.classList.toggle('active', b === btn); });
    var groups = $('teamContainer').querySelectorAll('.team-grid');
    groups.forEach(function (g) {
      var any = false;
      g.querySelectorAll('.member-card').forEach(function (c) {
        var match = cat === 'all' || c.getAttribute('data-skills').indexOf(cat) > -1;
        c.style.display = match ? '' : 'none';
        if (match) any = true;
      });
      // hide group title if no match
      var title = g.previousElementSibling;
      if (title && title.classList.contains('team-group-title')) title.style.display = any ? '' : 'none';
    });
  }

  /* ---------------- reveal observer ---------------- */
  var revealObs;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      doc.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); });
      return;
    }
    if (revealObs) revealObs.disconnect();
    revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    doc.querySelectorAll('.reveal:not(.in)').forEach(function (e) { revealObs.observe(e); });
  }

  /* ---------------- counters ---------------- */
  function runCounters() {
    var nodes = doc.querySelectorAll('.stat-card .val');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.textContent = n.getAttribute('data-count'); }); return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        animateCount(en.target);
        obs.unobserve(en.target);
      });
    }, { threshold: 0.5 });
    nodes.forEach(function (n) { obs.observe(n); });
  }
  function animateCount(node) {
    var target = parseInt(node.getAttribute('data-count'), 10);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { node.textContent = target; return; }
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------------- theme ---------------- */
  function applyTheme(theme) {
    THEME = theme;
    document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
    var moon = doc.querySelector('.i-moon'), sun = doc.querySelector('.i-sun');
    if (moon && sun) { moon.style.display = theme === 'light' ? 'none' : ''; sun.style.display = theme === 'light' ? '' : 'none'; }
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f7fb' : '#070b18');
    localStorage.setItem(STORE_THEME, theme);
  }
  function toggleTheme() { applyTheme(THEME === 'light' ? 'dark' : 'light'); }

  /* ---------------- language toggle ---------------- */
  function toggleLang() { applyLang(LANG === 'ar' ? 'en' : 'ar'); }

  /* ---------------- nav scroll behavior ---------------- */
  function onScroll() {
    var y = window.scrollY || doc.documentElement.scrollTop;
    $('nav').classList.toggle('scrolled', y > 30);
    var sp = $('progressBar'); if (sp) { var h = doc.documentElement.scrollHeight - window.innerHeight; sp.style.width = (h > 0 ? (y / h * 100) : 0) + '%'; }
    $('backToTop').classList.toggle('show', y > 600);
    scrollSpy();
  }
  var spyObs;
  function scrollSpy() {
    var sections = ['home', 'about', 'programs', 'projects', 'team', 'achievements', 'eh-impact', 'future', 'contact'];
    var pos = window.scrollY + 120;
    var current = 'home';
    sections.forEach(function (id) {
      var s = $(id); if (s && s.offsetTop <= pos) current = id;
    });
    doc.querySelectorAll('#navLinks a').forEach(function (a) {
      var href = a.getAttribute('href').replace('#', '');
      a.classList.toggle('active', href === current);
    });
  }

  /* ---------------- mobile menu ---------------- */
  function openMobile() { $('mobileMenu').classList.add('open'); $('navToggle').setAttribute('aria-expanded', 'true'); doc.body.style.overflow = 'hidden'; }
  function closeMobile() { $('mobileMenu').classList.remove('open'); $('navToggle').setAttribute('aria-expanded', 'false'); doc.body.style.overflow = ''; }

  /* ---------------- hero canvas (orbital particles) ---------------- */
  function initHeroCanvas() {
    var canvas = $('heroCanvas'); if (!canvas) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var ctx = canvas.getContext('2d');
    var W, H, nodes, raf;
    function resize() {
      var r = canvas.parentElement.getBoundingClientRect();
      W = canvas.width = r.width * dpr; H = canvas.height = r.height * dpr;
      canvas.style.width = r.width + 'px'; canvas.style.height = r.height + 'px';
    }
    function build() {
      var count = Math.min(70, Math.floor((W * H) / (26000 * dpr)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25 * dpr, vy: (Math.random() - 0.5) * 0.25 * dpr, r: (Math.random() * 1.6 + 0.6) * dpr });
      }
    }
    var cssVar = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var lineColor = THEME === 'light' ? 'rgba(106,35,168,' : 'rgba(157,78,221,';
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j], dx = n.x - m.x, dy = n.y - m.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120 * dpr) {
            ctx.strokeStyle = lineColor + (0.14 * (1 - d / (120 * dpr))) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
      }
      for (var k = 0; k < nodes.length; k++) {
        var nd = nodes[k];
        ctx.fillStyle = THEME === 'light' ? 'rgba(106,35,168,0.5)' : 'rgba(179,157,219,0.6)';
        ctx.beginPath(); ctx.arc(nd.x, nd.y, nd.r, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    function start() { resize(); build(); if (!reduce) draw(); else { /* static one frame */ ctx.clearRect(0,0,W,H); for (var i=0;i<nodes.length;i++){ctx.fillStyle='rgba(179,157,219,0.5)';ctx.beginPath();ctx.arc(nodes[i].x,nodes[i].y,nodes[i].r,0,Math.PI*2);ctx.fill();} } }
    start();
    window.addEventListener('resize', function () { cancelAnimationFrame(raf); start(); });
    // recolor on theme change
    var to = new MutationObserver(function () { cancelAnimationFrame(raf); start(); });
    to.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------------- roadmap drag/scroll ---------------- */
  function initRoadmapDrag() {
    var wrap = document.querySelector('.roadmap-wrap');
    if (!wrap) return;
    var down = false, startX = 0, startScroll = 0, moved = false;
    wrap.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startScroll = wrap.scrollLeft;
      wrap.classList.add('grabbing');
    });
    wrap.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      wrap.scrollLeft = startScroll - dx;
    });
    var end = function () { down = false; wrap.classList.remove('grabbing'); };
    wrap.addEventListener('pointerup', end);
    wrap.addEventListener('pointerleave', end);
    wrap.addEventListener('pointercancel', end);
    // prevent click toggle right after a drag
    wrap.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
    // wheel: translate vertical wheel to horizontal scroll
    wrap.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { wrap.scrollLeft += e.deltaY; e.preventDefault(); }
    }, { passive: false });
  }

  /* ---------------- loader ---------------- */
  function hideLoader() {
    var l = $('loader');
    if (l) { l.classList.add('done'); setTimeout(function () { l.style.display = 'none'; }, 700); }
  }

  /* ---------------- init ---------------- */
  function init() {
    applyTheme(THEME);
    applyLang(LANG);
    runCounters();
    initHeroCanvas();
    initRoadmapDrag();

    $('themeBtn').addEventListener('click', toggleTheme);
    $('langBtn').addEventListener('click', toggleLang);
    $('navToggle').addEventListener('click', function () {
      if ($('mobileMenu').classList.contains('open')) closeMobile(); else openMobile();
    });
    $('modalClose').addEventListener('click', closeModal);
    $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeModal(); closeMobile(); } });
    $('backToTop').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // hide loader after load
    window.addEventListener('load', function () { setTimeout(hideLoader, 650); });
    setTimeout(hideLoader, 2200); // fallback
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
