/* APP：路由 / 渲染 / 练习 / 进度 / PWA */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var view = $('#view'), sidebar = $('#sidebar');

  /* ---------- 进度存储 ---------- */
  var KEY = 'amz_onboarding_v1';
  var S = { done: {}, quiz: {}, ck: {}, train: {}, trainW: {}, exam: null };
  try { var raw = localStorage.getItem(KEY); if (raw) S = JSON.parse(raw); } catch (e) { }
  if (!S.done) S.done = {}; if (!S.quiz) S.quiz = {}; if (!S.ck) S.ck = {};
  if (!S.train) S.train = {}; if (!S.trainW) S.trainW = {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  var TOTAL_LESSONS = MODULES.reduce(function (n, m) { return n + (m.lessons ? m.lessons.length : 0); }, 0);
  var TOTAL_QUIZ = MODULES.reduce(function (n, m) { return n + (m.quiz ? m.quiz.length : 0); }, 0);
  function progress() {
    var d = Object.keys(S.done).length;
    return { d: d, t: TOTAL_LESSONS, p: Math.round(d / TOTAL_LESSONS * 100) };
  }
  function updateProgress() {
    var p = progress();
    $('#progBar').style.width = p.p + '%';
    $('#progTxt').textContent = p.p + '% · ' + p.d + '/' + p.t + ' 节';
  }

  /* ---------- 三个阶段 ---------- */
  var PARTS = [
    { id: 'know', n: '一', t: '先认识 Amazon', d: '像买家一样把网站逛一遍，先建立整体印象' },
    { id: 'job', n: '二', t: '运营工作全景', d: '运营到底做哪几件事、多久做一次、和谁配合' },
    { id: 'flow', n: '三', t: '一个产品从 0 到 1', d: '跟着真实流程，把一个产品一步步做起来' },
    { id: 'appendix', n: '附录', t: '工具与资源', d: '常用工具网站、资源清单，随时回来看' }
  ];
  function partMods(pid) { return MODULES.filter(function (m) { return m.part === pid; }); }

  /* ---------- 侧边栏 ---------- */
  function renderSidebar(active) {
    var h = '<a class="sb-link" href="#/" data-m="__home"><i>🏠</i><span>学习地图</span></a>';
    PARTS.forEach(function (p) {
      h += '<div class="sb-part">' + p.n + '、' + p.t + '</div>';
      partMods(p.id).forEach(function (m) {
        var mp = modProg(m);
        h += '<a class="sb-link' + (active === m.id ? ' on' : '') + '" href="#/m/' + m.id + '"><i>' + m.icon +
          '</i><span>' + m.num + ' ' + m.title + '</span><em>' + mp + '</em></a>';
      });
    });
    h += '<div class="sb-sep"></div>';
    h += '<a class="sb-link" href="#/exam" data-m="__exam"><i>🎓</i><span>新人考试</span>' +
      (S.exam && S.exam.p != null ? '<em>' + S.exam.p + '%</em>' : '') + '</a>';
    h += '<a class="sb-link" href="#/official" data-m="__official"><i>📖</i><span>Amazon 官方知识库</span></a>';
    h += '<a class="sb-link" href="#/practice" data-m="__practice"><i>✏️</i><span>练习中心</span></a>';
    h += '<a class="sb-link" href="#/glossary" data-m="__gl"><i>🔤</i><span>中英词汇表</span></a>';
    h += '<a class="sb-link" href="#/sim" data-m="__sim"><i>🎯</i><span>产品全流程演练</span></a>';
    sidebar.innerHTML = h;
  }
  function modProg(m) {
    if (!m.lessons || !m.lessons.length) return '';
    var d = m.lessons.filter(function (l) { return S.done[l.id]; }).length;
    return d + '/' + m.lessons.length;
  }

  /* ---------- 路由 ---------- */
  function route() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    var seg = h.split('/');
    sidebar.classList.remove('open');
    if (!seg[0]) return home();
    if (seg[0] === 'm') {
      var m = MODULES.filter(function (x) { return x.id === seg[1]; })[0];
      if (!m) return home();
      return modulePage(m);
    }
    if (seg[0] === 'practice') return practicePage(seg[1]);
    if (seg[0] === 'glossary') return glossaryPage();
    if (seg[0] === 'sim') return simPage();
    if (seg[0] === 'train') {
      var tm = MODULES.filter(function (x) { return x.id === 'msim'; })[0];
      return tm ? modulePage(tm) : home();
    }
    if (seg[0] === 'exam') return examPage();
    if (seg[0] === 'official') return officialPage();
    return home();
  }
  window.addEventListener('hashchange', route);

  /* ---------- 首页 ---------- */
  function home() {
    renderSidebar('__home');
    var p = progress();
    var h = '';
    var nextM = MODULES.filter(function (m) {
      return m.lessons && m.lessons.length && m.lessons.some(function (l) { return !S.done[l.id]; });
    })[0] || MODULES[0];
    h += '<section class="hero">' +
      '<div class="hero-l"><h1>Amazon 运营<span>可视化新人手册</span></h1>' +
      '<p class="lead">给完全没有 Amazon 经验的助理：<b>先认识网站</b> → <b>再了解运营做哪些工作</b> → <b>最后走完一个产品从 0 到 1</b>。<br>少文字、多图示，照着图点就行。</p>' +
      '<div class="hero-btns"><a class="btn pri" href="#/m/' + nextM.id + '">' +
      (p.d ? '继续学习 · ' + nextM.icon + ' ' + nextM.title : '从 ① 跨境电商与 Amazon 开始') + '</a>' +
      '<a class="btn" href="#/m/MSC">🗺️ 认识后台</a><a class="btn" href="#/practice">✏️ 练习</a></div>' +
      '<div class="hero-mini"><span>' + PARTS.length + ' 大部分 · ' + MODULES.length + ' 个模块 · ' + TOTAL_LESSONS + ' 节 · ' +
      TOTAL_QUIZ + ' 道练习</span><span>已完成 ' + p.p + '%</span></div>' +
      '<p class="lead mini-tip">有不懂的随时点右下角 <b>🤖 AI 助手</b>，直接问就行。</p></div>' +
      '<div class="hero-r">' + VIZ.pp({ highlights: [{ region: 'title', num: 1, label: '① 标题' }, { region: 'img', num: 2, label: '② 主图' }, { region: 'bullets', num: 3, label: '③ 五点' }] }) + '</div></section>';

    h += '<section class="block"><h2 class="sec">🧭 学习路线：分三步走</h2><div class="roadmap">';
    PARTS.forEach(function (p, i) {
      var ms = partMods(p.id);
      var lc = ms.reduce(function (n, m) { return n + (m.lessons ? m.lessons.length : 0); }, 0);
      h += '<div class="rmstep"><div class="rmtop"><span class="rmn">' + p.n + '</span>' +
        '<div><h3>' + p.t + '</h3><p>' + p.d + '</p></div></div>' +
        '<div class="rmmods">' + ms.map(function (m) {
          return '<a href="#/m/' + m.id + '">' + m.icon + '<b>' + m.num + '</b>' + m.title + '</a>';
        }).join('') + '</div>' +
        '<div class="rmfoot">' + ms.length + ' 个模块 · ' + lc + ' 节</div></div>';
      if (i < PARTS.length - 1) h += '<div class="rmarrow">↓</div>';
    });
    h += '</div></section>';

    PARTS.forEach(function (p) {
      h += '<section class="block"><h2 class="sec">' + p.n + '、' + p.t + '</h2><div class="mgrid">';
      partMods(p.id).forEach(function (m) {
        var d = m.lessons ? m.lessons.filter(function (l) { return S.done[l.id]; }).length : 0;
        var tot = m.lessons ? m.lessons.length : 0;
        h += '<a class="mcard" href="#/m/' + m.id + '"><div class="mnum">' + m.num + '</div><div class="mi">' + m.icon + '</div>' +
          '<h3>' + m.title + '</h3><p>' + m.desc + '</p>' +
          '<div class="mbar"><i style="width:' + (tot ? d / tot * 100 : 100) + '%"></i></div>' +
          '<span class="mmeta">' + (tot ? d + '/' + tot + ' 节' :
            (m.type === 'tools' ? AMZ.tools.length + ' 个工具站' :
              m.type === 'map' ? AMZ.scMenu.length + ' 个菜单互动' :
                m.type === 'train' ? AMZ.train.length + ' 个场景' :
                  m.type === 'sim' ? AMZ.sim.steps.length + ' 个步骤' : '')) + '</span></a>';
      });
      h += '</div></section>';
    });

    h += '<section class="block"><h2 class="sec">🎓 学完练一练 · 查官方资料</h2><div class="cards">' +
      '<a class="pgcard" href="#/train"><span class="pgi">🧩</span><b>运营场景训练</b>' +
      '<p>销量下降、ACOS 升高、库存不足、竞品降价、转化下降 —— 5 个真实场景一步步做决策。</p></a>' +
      '<a class="pgcard" href="#/exam"><span class="pgi">🎓</span><b>新人考试</b>' +
      '<p>40 道题（基础 20 + 后台 10 + 数据 5 + 场景 5），考完生成你的运营能力地图。</p></a>' +
      '<a class="pgcard" href="#/official"><span class="pgi">📖</span><b>Amazon 官方知识库</b>' +
      '<p>Seller University / Seller Central 官方资料入口，按 11 个方向分类，规则政策查这里。</p></a>' +
      '</div></section>';

    h += '<section class="block"><h2 class="sec">🎯 每节内容的固定结构</h2><div class="card pad">' +
      VIZ.flow([{ icon: '❓', t: '这是什么', d: '一句话讲清概念' }, { icon: '📍', t: '在哪里', d: '后台 / 前台哪个位置' },
      { icon: '🧠', t: '怎么用 / 怎么理解', d: '类比 + 操作步骤' }, { icon: '⏰', t: '什么时候用', d: '触发场景' },
      { icon: '💡', t: '一个简单案例', d: '具体数字和做法' }], { dir: 'h' }) +
      '<p class="tip">每个知识点都按这 5 步讲，学完就能对应到实际操作位置。</p></div></section>';
    view.innerHTML = h;
    updateProgress();
  }

  /* ---------- 模块页 ---------- */
  function modulePage(m) {
    renderSidebar(m.id);
    var idx = MODULES.indexOf(m);
    var prev = MODULES[idx - 1], next = MODULES[idx + 1];
    var pt = PARTS.filter(function (x) { return x.id === m.part; })[0];
    var h = '<div class="mhead"><div class="mhead-l"><span class="big">' + m.num + '</span>' +
      '<div>' + (pt ? '<span class="mpart">' + pt.n + '、' + pt.t + '</span>' : '') +
      '<h1>' + m.icon + ' ' + m.title + ' <em>' + m.en + '</em></h1><p>' + m.desc + '</p></div></div></div>';

    if (m.type === 'map') h += mapBlock();
    if (m.type === 'sim') h += simBlock();
    if (m.type === 'train') { h += trainBlock(); h += simBlock(); }
    if (m.type === 'tools') h += toolsBlock();

    (m.lessons || []).forEach(function (l, i) {
      var done = !!S.done[l.id];
      h += '<article class="lesson' + (done ? ' done' : '') + '" id="' + l.id + '">';
      h += '<div class="lhead"><span class="lico">' + l.icon + '</span><h2>' + (i + 1) + '. ' + l.t +
        ' <em>' + l.en + '</em></h2></div>';
      h += '<p class="oneline">' + l.one + '</p>';
      try { h += '<div class="vizbox">' + l.viz() + '</div>'; } catch (e) { }
      h += '<div class="kvs">';
      [['❓', '这是什么', l.what], ['📍', '在哪里', l.where], ['🧠', '怎么用 / 怎么理解', l.how],
      ['⏰', '什么时候用', l.when]].forEach(function (kv) {
        if (!kv[2]) return;
        h += '<div class="kv"><span class="kk">' + kv[0] + ' ' + kv[1] + '</span><p>' + kv[2] + '</p></div>';
      });
      h += '</div>';
      if (l.case) h += '<div class="casebox"><b>💡 一个简单案例</b><p>' + l.case + '</p></div>';
      h += '<div class="lfoot"><button class="btn small' + (done ? ' ok' : '') + '" data-done="' + l.id + '">' +
        (done ? '✅ 已学完（点击取消）' : '○ 标记这节已学完') + '</button></div>';
      h += '</article>';
    });

    if (m.quiz && m.quiz.length) {
      h += '<section class="quizwrap"><h2 class="sec">✏️ 本模块小练习（' + m.quiz.length + ' 题）</h2>';
      m.quiz.forEach(function (q, i) { h += renderQuiz(m.id + '-q' + i, q); });
      h += '</section>';
    }

    h += '<nav class="pager">' +
      (prev ? '<a class="btn" href="#/m/' + prev.id + '">← ' + prev.icon + ' ' + prev.title : '<span></span>') +
      (prev ? '</a>' : '') +
      (next ? '<a class="btn pri" href="#/m/' + next.id + '">' + next.icon + ' ' + next.title + ' →</a>' : '<span></span>') +
      '</nav>';
    view.innerHTML = h;
    var si = $('#simInline'); if (si) renderSim(si);
    var tb = $('#trainInline'); if (tb) renderTrain(tb);
    bindLessons(); bindQuiz(); updateProgress();
  }

  function bindLessons() {
    $$('[data-done]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-done');
        if (S.done[id]) { delete S.done[id]; } else { S.done[id] = 1; toast('已标记 ✔ 进度已保存'); }
        save();
        var art = b.closest('.lesson');
        art.classList.toggle('done', !!S.done[id]);
        b.classList.toggle('ok', !!S.done[id]);
        b.textContent = S.done[id] ? '✅ 已学完（点击取消）' : '○ 标记这节已学完';
        updateProgress(); renderSidebar(currentModule());
      });
    });
    $$('[data-ck]', view).forEach(function (cb) {
      var k = cb.getAttribute('data-ck');
      cb.checked = !!S.ck[k];
      cb.addEventListener('change', function () { S.ck[k] = cb.checked; save(); });
    });
  }
  function currentModule() {
    var h = (location.hash || '').replace(/^#\/m\//, '');
    return h.indexOf('/') > 0 ? h.split('/')[0] : h;
  }

  /* ---------- 后台交互地图 ---------- */
  function mapBlock() {
    var h = '<section class="mapwrap"><h2 class="sec">🗺️ 点左边菜单，看右边说明</h2>' +
      '<div class="mapgrid"><div class="maplist">';
    AMZ.scMenu.forEach(function (it, i) {
      h += '<button class="mapbtn' + (i === 0 ? ' on' : '') + '" data-menu="' + it.id + '">' +
        '<span class="mi">' + it.icon + '</span><span class="mt"><b>' + it.en + '</b><i>' + it.cn + '</i></span></button>';
    });
    h += '</div><div class="mapdetail" id="mapDetail"></div></div></section>';
    setTimeout(function () {
      $$('[data-menu]', view).forEach(function (b) {
        b.addEventListener('click', function () {
          $$('[data-menu]', view).forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          showMenu(b.getAttribute('data-menu'));
        });
      });
      $$('.mapdetail .hit', view).forEach(function (r) {
        r.addEventListener('click', function () { });
      });
      showMenu('home');
    }, 0);
    return h;
  }
  function showMenu(id) {
    var it = AMZ.scMenu.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    var box = $('#mapDetail'); if (!box) return;
    var v = it.viz || {};
    var svg = VIZ.sc({
      active: it.region, pageTitle: v.pageTitle || it.en, btnText: v.btnText || 'Create',
      kpi: v.kpi, heads: v.heads,
      highlights: [{ region: it.region, num: 1, label: '① ' + it.en + ' ' + it.cn, dir: 'right' },
      { region: 'main.btn', num: 2, label: '② 主操作按钮', dir: 'left' }]
    });
    var h = '<div class="md-head"><span class="mdi">' + it.icon + '</span><div><h3>' + it.en +
      ' <em>' + it.cn + '</em></h3><p>' + it.what + '</p></div></div>' +
      '<div class="md-viz">' + svg + '</div>' +
      '<div class="md-row"><b>🔘 常用按钮（英文 → 中文）</b><div class="chips">';
    it.btns.forEach(function (b) { h += '<span class="chip"><b>' + b[0] + '</b>' + b[1] + '</span>'; });
    h += '</div></div><div class="md-row"><b>⏰ 什么时候用</b><p>' + it.when + '</p></div>' +
      '<div class="md-tip">💡 ' + it.tips + '</div>';
    box.innerHTML = h;
  }

  /* ---------- 模拟实战 ---------- */
  function simBlock() { return '<div id="simInline"></div>'; }
  function renderSim(container) {
    var s = AMZ.sim;
    var h = '<section class="simwrap"><div class="simhead"><h2>🎯 ' + s.name + '</h2>' +
      '<div class="simmeta"><span>ASIN <code>' + s.asin + '</code></span><span>售价 <b>' + s.price + '</b></span>' +
      '<span>净利率 约 25%</span></div></div><div class="simsteps">';
    s.steps.forEach(function (st) {
      var m = MODULES.filter(function (x) { return x.id === st.go; })[0];
      h += '<div class="simstep"><button class="ssbtn" data-step="' + st.n + '">' +
        '<span class="ssn">' + st.n + '</span><span class="ssi">' + st.icon + '</span>' +
        '<span class="sst"><b>' + st.t + '</b><i>对应模块 ' + (m ? m.num + ' ' + m.title : '') + '</i></span>' +
        '<span class="ssarrow">›</span></button>' +
        '<div class="ssbody" id="ssb-' + st.n + '" hidden><p><b>要做什么：</b>' + st.task + '</p>' +
        '<p class="out"><b>产出 / 结论：</b>' + st.out + '</p>' +
        (m ? '<a class="btn small" href="#/m/' + st.go + '">去学这个模块 →</a>' : '') + '</div></div>';
    });
    h += '</div></section>';
    container.innerHTML = h;
    $$('[data-step]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        var n = b.getAttribute('data-step'), body = $('#ssb-' + n);
        var open = !body.hidden;
        $$('.ssbody', container).forEach(function (x) { x.hidden = true; });
        $$('.ssbtn', container).forEach(function (x) { x.classList.remove('on'); });
        if (!open) { body.hidden = false; b.classList.add('on'); }
      });
    });
  }

  /* ---------- 运营场景训练 ---------- */
  function trainBlock() { return '<div id="trainInline"></div>'; }

  function renderTrain(box) {
    var h = '<section class="trainwrap"><div class="trintro"><h2>🧩 5 个真实运营场景，一步步做决策</h2>' +
      '<p>这里<b>不会直接给你答案</b>。每个场景都像真实上班：先给你一组数据，你一步步判断"下一步该查什么、该做什么"。' +
      '选错了会告诉你为什么，选对了才能进入下一步。目标是练出这条思维链：</p>' +
      '<div class="trchain"><span>发现问题</span>→<span>拆解指标</span>→<span>找原因</span>→<span>做判断</span>→<span>采取行动</span></div></div>';

    AMZ.train.forEach(function (sc) {
      var st = S.train[sc.id] || 0;
      var doneAll = st >= sc.steps.length;
      h += '<div class="trcard" data-sc="' + sc.id + '">' +
        '<button class="trhead" data-open="' + sc.id + '">' +
        '<span class="tri">' + sc.icon + '</span>' +
        '<span class="trt"><b>' + sc.t + '</b><i>' + sc.level + '</i></span>' +
        '<span class="trstat' + (doneAll ? ' ok' : (st ? ' ing' : '')) + '" data-stat="' + sc.id + '">' +
        (doneAll ? '✅ 已完成' : st ? '进行中 ' + st + '/' + sc.steps.length : '未开始') + '</span>' +
        '<span class="trarrow">›</span></button>' +
        '<div class="trbody" id="trb-' + sc.id + '" hidden>' +
        '<p class="trbrief">' + sc.brief + '</p>' +
        '<div class="trdata">' + sc.data.map(function (d) {
          return '<div class="trd"><span>' + d[0] + '</span><b>' + d[1] + '</b></div>';
        }).join('') + '</div>' +
        '<div class="trgoal"><b>🎯 你的任务</b>' + sc.goal + '</div>' +
        '<div class="trsteps" id="trs-' + sc.id + '"></div>' +
        '</div></div>';
    });
    h += '</section>';
    box.innerHTML = h;

    $$('[data-open]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-open');
        var body = $('#trb-' + id);
        var open = !body.hidden;
        $$('.trbody', box).forEach(function (x) { x.hidden = true; });
        $$('.trhead', box).forEach(function (x) { x.classList.remove('on'); });
        if (open) return;
        body.hidden = false; b.classList.add('on');
        var sc = AMZ.train.filter(function (x) { return x.id === id; })[0];
        var done = S.train[id] || 0;
        if (done >= sc.steps.length) renderTrainFinish(sc, $('#trs-' + id));
        else renderTrainStep(sc, done, $('#trs-' + id));
      });
    });
  }

  function renderTrainStep(sc, idx, wrap) {
    var st = sc.steps[idx];
    var h = '<div class="trstep">' +
      '<p class="trq"><b>' + st.q + '</b></p><div class="tropts">';
    st.opts.forEach(function (o, i) {
      h += '<button class="tropt" data-o="' + i + '"><span class="ol">' + 'ABCD'[i] + '</span>' + o.t + '</button>';
    });
    h += '</div><div class="trfb" hidden></div>' +
      '<button class="btn small trnext" hidden>' +
      (idx === sc.steps.length - 1 ? '看完整排查逻辑 →' : '下一步 →') + '</button></div>';
    wrap.innerHTML = h;

    var fb = $('.trfb', wrap), next = $('.trnext', wrap);
    $$('.tropt', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        if (wrap.classList.contains('done')) return;
        var o = st.opts[+b.getAttribute('data-o')];
        fb.hidden = false;
        if (o.ok) {
          wrap.classList.add('done');
          b.classList.add('right');
          $$('.tropt', wrap).forEach(function (x) { if (x !== b) x.classList.add('dim'); });
          fb.innerHTML = '<b class="g">' + o.fb + '</b>';
          next.hidden = false;
          S.train[sc.id] = idx + 1; save();
          var stat = $('[data-stat="' + sc.id + '"]');
          if (stat) {
            var fin = idx + 1 >= sc.steps.length;
            stat.className = 'trstat' + (fin ? ' ok' : ' ing');
            stat.textContent = fin ? '✅ 已完成' : '进行中 ' + (idx + 1) + '/' + sc.steps.length;
          }
        } else {
          b.classList.add('wrong');
          b.disabled = true;
          S.trainW[sc.id] = (S.trainW[sc.id] || 0) + 1; save();
          fb.innerHTML = '<b class="r">' + o.fb + '</b><p class="tretry">再选一次 —— 想想上一步已经确定的事实。</p>';
        }
      });
    });
    next.addEventListener('click', function () {
      if (idx + 1 >= sc.steps.length) renderTrainFinish(sc, wrap);
      else renderTrainStep(sc, idx + 1, wrap);
    });
  }

  function renderTrainFinish(sc, wrap) {
    var wrong = S.trainW[sc.id] || 0;
    var m = MODULES.filter(function (x) { return x.id === sc.go; })[0];
    var verdict = wrong === 0
      ? '👍 AI 点评：全程一次选对 —— 你的排查顺序本身就是正确的运营逻辑，可以直接照这个流程处理真实问题。'
      : wrong <= 2
        ? '🤔 AI 点评：整体思路到位，中间有 ' + wrong + ' 次判断偏了。真实工作里最常见的问题就是"还没定位就先动手"，记住：先拆指标，再决定动作。'
        : '🧭 AI 点评：有 ' + wrong + ' 次判断偏离。别急，这正说明这套思维链还没形成肌肉记忆 —— 把下面的正确逻辑抄进你的排查清单，下次照着走。';

    var h = '<div class="trfinish"><div class="trverdict">' + verdict + '</div>' +
      '<b class="trlt">✅ 正确的排查逻辑</b><ol class="trlogic">' +
      sc.logic.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol>' +
      '<div class="trfbtns">' +
      (m ? '<a class="btn small" href="#/m/' + sc.go + '">去复习 ' + sc.goT + ' →</a>' : '') +
      '<button class="btn small ghost" data-askai="' + sc.t + '">🤖 让 AI 教练点评我的思路</button>' +
      '<button class="btn small ghost" data-retr="' + sc.id + '">↻ 重做这个场景</button>' +
      '</div></div>';
    wrap.innerHTML = h;

    var ask = $('[data-askai]', wrap);
    if (ask) ask.addEventListener('click', function () {
      if (window.AI && AI.open) AI.open(ask.getAttribute('data-askai'));
    });
    var retr = $('[data-retr]', wrap);
    if (retr) retr.addEventListener('click', function () {
      var id = retr.getAttribute('data-retr');
      S.train[id] = 0; delete S.trainW[id]; save();
      var stat = $('[data-stat="' + id + '"]');
      if (stat) { stat.className = 'trstat'; stat.textContent = '未开始'; }
      renderTrainStep(sc, 0, wrap);
    });
  }

  /* ---------- 新人考试 ---------- */
  function examQs() {
    var arr = [];
    EXAM.sections.forEach(function (s) {
      s.qs.forEach(function (q, i) { arr.push({ id: 'ex-' + s.id + '-' + i, q: q, sec: s.id }); });
    });
    return arr;
  }
  function findExamQ(id) {
    var a = examQs();
    for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i].q;
    return null;
  }
  function computeExam() {
    var all = examQs(), correct = 0, answered = 0;
    var byDim = {};
    EXAM.dims.forEach(function (d) { byDim[d.id] = { t: 0, c: 0 }; });
    all.forEach(function (it) {
      var dim = it.q.dim || 'base';
      if (byDim[dim]) byDim[dim].t++;
      var r = S.quiz[it.id];
      if (r) { answered++; if (r === 'ok') { correct++; if (byDim[dim]) byDim[dim].c++; } }
    });
    var dims = EXAM.dims.map(function (d) {
      var b = byDim[d.id] || { t: 0, c: 0 };
      return { d: d, t: b.t, c: b.c, p: b.t ? Math.round(b.c / b.t * 100) : 0 };
    });
    return {
      total: all.length, correct: correct, answered: answered,
      p: all.length ? Math.round(correct / all.length * 100) : 0, dims: dims
    };
  }
  function examPage() {
    renderSidebar('__exam');
    var h = '<h1 class="ptitle">🎓 新人考试</h1>' +
      '<p class="psub">' + EXAM.desc + '</p>' +
      '<div class="examnote"><b>怎么考：</b>先做完下面 4 个部分（' + examQs().length + ' 题），' +
      '再点底部「交卷」—— 系统会生成<b>你的运营能力地图</b>，直接指出该补哪一块，并给出去哪节课复习。</div>' +
      '<div id="examResult"></div>';
    EXAM.sections.forEach(function (s) {
      h += '<section class="examsec"><h2 class="sec">' + s.icon + ' ' + s.t +
        ' <em class="secn">' + s.n + '</em></h2><p class="secd">' + s.d + '</p>';
      s.qs.forEach(function (q, i) { h += renderQuiz('ex-' + s.id + '-' + i, q); });
      h += '</section>';
    });
    h += '<div class="examsubmit"><button class="btn pri big" id="examSubmit">🎯 交卷，生成我的能力地图</button>' +
      '<button class="btn ghost" id="examReset">🧹 清空考试记录</button></div>';
    view.innerHTML = h;
    bindQuiz();
    if (S.exam) renderExamResult(computeExam());

    $('#examSubmit').addEventListener('click', function () {
      var r = computeExam();
      if (!r.answered) { toast('先做几道题再交卷～'); return; }
      S.exam = { p: r.p, c: r.correct, t: r.total }; save();
      renderExamResult(r);
      var el = $('#examResult'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      renderSidebar('__exam');
    });
    $('#examReset').addEventListener('click', function () {
      examQs().forEach(function (it) { delete S.quiz[it.id]; });
      S.exam = null; save();
      $('#examResult').innerHTML = '';
      $$('.quiz', view).forEach(function (b) {
        b.classList.remove('solved');
        var fb = $('.qfb', b); if (fb) { fb.hidden = true; fb.innerHTML = ''; }
        $$('.opt', b).forEach(function (x) { x.classList.remove('right', 'wrong', 'dim'); });
      });
      renderSidebar('__exam');
      toast('已清空考试记录，可以重考');
    });
    updateProgress();
  }
  function renderExamResult(r) {
    var box = $('#examResult'); if (!box) return;
    var weak = r.dims.filter(function (x) { return x.p < 70; }).sort(function (a, b) { return a.p - b.p; });
    var strong = r.dims.filter(function (x) { return x.p >= 85; });
    var h = '<section class="cmap"><h2 class="sec">🗺️ 你的运营能力地图</h2>' +
      '<div class="cmscore"><div class="cmsl"><b>' + r.correct + '</b><span>/ ' + r.total + ' 题</span></div>' +
      '<div class="cmsp">' + r.p + '%</div>' +
      '<div class="cmst">' + (r.p >= 85 ? '基础扎实，可以跟着老运营上手实操了。' :
        r.p >= 70 ? '整体及格，但有短板，按下面建议补一补。' :
          '还有不少基础没吃透 —— 别急，按下面的顺序补就行。') + '</div></div>';

    h += '<div class="cmrows">';
    r.dims.forEach(function (x) {
      var n = Math.round(x.p / 10), bar = '';
      for (var i = 0; i < 10; i++) bar += '<i class="' + (i < n ? 'on' : '') + '"></i>';
      var links = (x.d.mods || []).map(function (mid) {
        var m = MODULES.filter(function (mm) { return mm.id === mid; })[0];
        return m ? '<a class="cmlink" href="#/m/' + m.id + '">' + m.icon + ' ' + m.num + ' ' + m.title + '</a>' : '';
      }).join('');
      h += '<div class="cmrow' + (x.p < 70 ? ' weak' : '') + '">' +
        '<div class="cmrh"><span class="cmi">' + x.d.icon + '</span><b>' + x.d.t + '</b>' +
        '<span class="cmbar">' + bar + '</span><span class="cmp">' + x.p + '%</span></div>' +
        '<p class="cmtip">' + (x.p < 70 ? '⚠️ ' + x.d.tip : '✔ ' + x.c + '/' + x.t + ' 题答对') + '</p>' +
        (x.p < 70 ? '<div class="cmlinks">' + links + '</div>' : '') +
        '</div>';
    });
    h += '</div>';

    if (weak.length) {
      h += '<div class="cmnext"><b>📌 建议下一步复习：</b>' +
        weak.map(function (x) { return '<span>' + x.d.icon + ' ' + x.d.t + '</span>'; }).join(' + ') +
        '<p>按「先补最弱的一项」的顺序来：点上面任意一项下面的课程链接，直接跳到对应模块。</p></div>';
    } else {
      h += '<div class="cmnext ok"><b>🎉 六项能力都在 70% 以上</b>' +
        '<p>下一步建议去做 ⑭ 运营场景训练，把知识点变成「遇到问题先查什么」的判断力。</p></div>';
    }
    if (strong.length) {
      h += '<p class="cms">💪 比较扎实：' + strong.map(function (x) { return x.d.icon + ' ' + x.d.t; }).join('、') + '</p>';
    }
    h += '<div class="cmbtns"><a class="btn small" href="#/train">🧩 去做运营场景训练</a>' +
      '<a class="btn small ghost" href="#/official">📖 查 Amazon 官方资料</a></div></section>';
    box.innerHTML = h;
  }

  /* ---------- Amazon 官方知识库 ---------- */
  function officialPage() {
    renderSidebar('__official');
    var h = '<h1 class="ptitle">📖 Amazon 官方知识库</h1>' +
      '<p class="psub">官方定义、规则、流程与操作说明的权威来源。这里只保留<b>资料名称 + 官方入口</b>，不复制全文。</p>' +
      '<div class="oflayer"><div class="ofl"><b>第一层｜新人课程</b><p>把复杂知识讲简单：中文、类比、案例、截图。适合培训新人 —— 就是你现在学的这套。</p></div>' +
      '<div class="ofl ofl2"><b>第二层｜Amazon 官方知识库</b><p>官方定义、规则、流程、操作说明。优先 Seller University 与 Seller Central 官方资料，保留资料名与原始链接。</p></div></div>' +
      '<input class="search" id="ofSearch" placeholder="搜索官方资料：例如 FBA / Account Health / 搜索词报告">' +
      '<div class="filters"><button class="fbtn on" data-c="all">全部 ' + AMZ.official.length + '</button>' +
      AMZ.officialCats.map(function (c) {
        return '<button class="fbtn" data-c="' + c.id + '">' + c.icon + ' ' + c.t + '</button>';
      }).join('') + '</div><div class="ofgrid" id="ofGrid"></div>' +
      '<p class="tip">提示：官方页面需要联网打开（手机可直接跳转）；涉及政策与规则的完整表述，一律以官方页面为准。</p>';
    view.innerHTML = h;

    function render(cat, key) {
      var box = $('#ofGrid'), s = '';
      AMZ.official.forEach(function (it) {
        if (cat !== 'all' && it[0] !== cat) return;
        var hay = (it[1] + ' ' + it[2] + ' ' + it[3] + ' ' + it[4] + ' ' + (it[6] || '')).toLowerCase();
        if (key && hay.indexOf(key) < 0) return;
        var c = AMZ.officialCats.filter(function (x) { return x.id === it[0]; })[0] || { icon: '🧰', t: '其他' };
        s += '<div class="ofcard"><div class="ofchead"><span class="ofcat">' + c.icon + ' ' + c.t + '</span>' +
          '<span class="ofsrc">' + it[3] + '</span></div>' +
          '<b class="oft">' + it[1] + '</b><span class="ofen">' + it[2] + '</span>' +
          '<p class="ofd">' + it[4] + '</p>' +
          '<a class="oflink" href="' + it[5] + '" target="_blank" rel="noopener">📖 查看官方资料 ↗</a></div>';
      });
      box.innerHTML = s || '<p class="tip">没有找到相关资料。可以换个关键词，或到右下角问 AI 教练。</p>';
    }
    render('all', '');
    $('#ofSearch').addEventListener('input', function () {
      var cur = $('.fbtn.on', view);
      render(cur ? cur.getAttribute('data-c') : 'all', this.value.trim().toLowerCase());
    });
    $$('[data-c]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-c]', view).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        render(b.getAttribute('data-c'), $('#ofSearch').value.trim().toLowerCase());
      });
    });
    updateProgress();
  }

  /* ---------- 练习渲染 ---------- */
  function renderQuiz(id, q) {
    var h = '<div class="quiz" data-qid="' + id + '"><div class="qhead"><span class="qtag">' +
      (q.k === 'find' ? '🖱️ 看图找位置' : q.k === 'order' ? '🔀 拖拽排序' : '📝 选择题') + '</span>' +
      '<p class="qtext">' + q.q + '</p></div>';
    if (q.k === 'single') {
      h += '<div class="opts">';
      q.opts.forEach(function (o, i) {
        h += '<button class="opt" data-i="' + i + '"><span class="ol">' + 'ABCD'[i] + '</span>' + o + '</button>';
      });
      h += '</div>';
    } else if (q.k === 'find') {
      var svg = q.view === 'pp' ? VIZ.pp({ hit: q.hit })
        : q.view === 'serp' ? VIZ.serp({ hit: q.hit })
          : VIZ.sc({ hit: q.hit });
      h += '<div class="qviz">' + svg + '<div class="qhint">👆 在图上点击你认为正确的位置</div></div>';
    } else if (q.k === 'order') {
      var arr = q.items.map(function (t, i) { return { t: t, i: i }; });
      arr = shuffle(arr);
      h += '<ol class="draglist">';
      arr.forEach(function (it) {
        h += '<li draggable="true" data-i="' + it.i + '"><span class="dh">⋮⋮</span><span class="dt">' + it.t +
          '</span><span class="dctrl"><button data-mv="-1">↑</button><button data-mv="1">↓</button></span></li>';
      });
      h += '</ol><div class="qbtns"><button class="btn small" data-submit>提交答案</button></div>';
    }
    h += '<div class="qfb" hidden></div></div>';
    return h;
  }
  function confSVG(view, region, dir, label) {
    var hh = [{ region: region, num: '✓', label: label, dir: dir, color: '#2E7D32' }];
    return view === 'pp' ? VIZ.pp({ highlights: hh })
      : view === 'serp' ? VIZ.serp({ highlights: hh })
        : VIZ.sc({ highlights: hh });
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function bindQuiz() {
    $$('.quiz', view).forEach(function (box) {
      var id = box.getAttribute('data-qid');
      var q = findQ(id);
      if (!q) return;
      var fb = $('.qfb', box);
      var solved = S.quiz[id];

      $$('.opt', box).forEach(function (b) {
        b.addEventListener('click', function () {
          if (box.classList.contains('solved')) return;
          var i = +b.getAttribute('data-i');
          var ok = i === q.a;
          $$('.opt', box).forEach(function (x, xi) {
            x.classList.add(xi === q.a ? 'right' : (xi === i ? 'wrong' : 'dim'));
          });
          S.quiz[id] = ok ? 'ok' : 'no'; save();
          fb.hidden = false;
          fb.innerHTML = '<b class="' + (ok ? 'g' : 'r') + '">' + (ok ? '✅ 答对了' : '❌ 再想想') + '</b><p>' + q.why + '</p>';
          box.classList.add('solved');
        });
      });

      $$('.hit', box).forEach(function (r) {
        r.addEventListener('click', function () {
          if (box.classList.contains('solved')) return;
          var key = r.getAttribute('data-region');
          var ok = key === q.target;
          S.quiz[id] = ok ? 'ok' : 'no'; save();
          var svgEl = $('.viz', box);
          if (svgEl && ok) {
            svgEl.outerHTML = confSVG(q.view, q.target, q.view === 'pp' ? 'left' : 'right', '就是这里');
          }
          fb.hidden = false;
          fb.innerHTML = '<b class="' + (ok ? 'g' : 'r') + '">' + (ok ? '✅ 答对了' : '❌ 不对，正确位置已用绿色标出') + '</b><p>' + q.why + '</p>';
          box.classList.add('solved');
        });
      });

      var list = $('.draglist', box);
      if (list) {
        var dragEl = null;
        $$('li', list).forEach(function (li) {
          li.addEventListener('dragstart', function () { dragEl = li; li.classList.add('dragging'); });
          li.addEventListener('dragend', function () { li.classList.remove('dragging'); });
          li.addEventListener('dragover', function (e) {
            e.preventDefault();
            if (!dragEl || dragEl === li) return;
            var items = $$('li', list);
            var di = items.indexOf(dragEl), ti = items.indexOf(li);
            if (di < ti) li.parentNode.insertBefore(dragEl, li.nextSibling);
            else li.parentNode.insertBefore(dragEl, li);
          });
          $$('[data-mv]', li).forEach(function (btn) {
            btn.addEventListener('click', function () {
              var d = +btn.getAttribute('data-mv');
              if (d < 0 && li.previousElementSibling) li.parentNode.insertBefore(li, li.previousElementSibling);
              if (d > 0 && li.nextElementSibling) li.parentNode.insertBefore(li.nextElementSibling, li);
            });
          });
        });
        $('[data-submit]', box).addEventListener('click', function () {
          if (box.classList.contains('solved')) return;
          var order = $$('li', list).map(function (li) { return +li.getAttribute('data-i'); });
          var ok = order.every(function (v, i) { return v === i; });
          S.quiz[id] = ok ? 'ok' : 'no'; save();
          $$('li', list).forEach(function (li, i) {
            li.classList.add(+li.getAttribute('data-i') === i ? 'right' : 'wrong');
          });
          fb.hidden = false;
          fb.innerHTML = '<b class="' + (ok ? 'g' : 'r') + '">' + (ok ? '✅ 顺序完全正确' : '❌ 顺序不对，正确顺序已标出') +
            '</b><p>' + q.why + '</p><p class="ans">正确顺序：' + q.items.map(function (t, i) { return (i + 1) + '. ' + t; }).join(' → ') + '</p>';
          box.classList.add('solved');
        });
      }
      if (solved) markSolved(box, q, solved, false);
    });
  }
  function markSolved(box, q, res, silent) {
    box.classList.add('solved');
    var fb = $('.qfb', box); if (!fb) return;
    fb.hidden = false;
    fb.innerHTML = '<b class="' + (res === 'ok' ? 'g' : 'r') + '">' + (res === 'ok' ? '✅ 你之前答对了' : '📌 这题做过') + '</b><p>' + q.why + '</p>';
    if (q.k === 'single') {
      $$('.opt', box).forEach(function (x, xi) { x.classList.add(xi === q.a ? 'right' : 'dim'); });
    } else if (q.k === 'find') {
      var svgEl = $('.viz', box);
      if (svgEl) {
        svgEl.outerHTML = confSVG(q.view, q.target, q.view === 'pp' ? 'left' : 'right', '答案在这里');
      }
    } else if (q.k === 'order') {
      var list = $('.draglist', box);
      if (list) $$('li', list).forEach(function (li, i) {
        li.classList.add(+li.getAttribute('data-i') === i ? 'right' : 'wrong');
      });
    }
  }
  function findQ(id) {
    if (id && id.indexOf('ex-') === 0) return findExamQ(id);
    for (var i = 0; i < MODULES.length; i++) {
      var qs = MODULES[i].quiz || [];
      for (var j = 0; j < qs.length; j++) if (MODULES[i].id + '-q' + j === id) return qs[j];
    }
    return null;
  }

  /* ---------- 练习中心 ---------- */
  function practicePage(f) {
    renderSidebar('__practice');
    var h = '<h1 class="ptitle">✏️ 练习中心</h1><p class="psub">全部题目汇总。做错的题可以点「重做」再试一次。</p>';
    h += '<div class="filters"><button class="fbtn on" data-f="all">全部</button>';
    MODULES.forEach(function (m) {
      if (m.quiz && m.quiz.length) h += '<button class="fbtn" data-f="' + m.id + '">' + m.icon + ' ' + m.title + '</button>';
    });
    h += '<button class="fbtn reset" data-reset>🧹 清空答题记录</button></div><div id="qlist"></div>';
    view.innerHTML = h;
    $$('[data-f]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-f]', view).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on'); renderQList(b.getAttribute('data-f'));
      });
    });
    $('[data-reset]', view).addEventListener('click', function () {
      S.quiz = {}; save(); renderQList($('.fbtn.on').getAttribute('data-f')); toast('已清空答题记录');
    });
    renderQList(f || 'all');
    updateProgress();
  }
  function renderQList(f) {
    var box = $('#qlist'), h = '';
    MODULES.forEach(function (m) {
      if (f !== 'all' && f !== m.id) return;
      if (!m.quiz || !m.quiz.length) return;
      h += '<h2 class="sec">' + m.icon + ' ' + m.num + ' ' + m.title + '</h2>';
      m.quiz.forEach(function (q, i) { h += renderQuiz(m.id + '-q' + i, q); });
    });
    box.innerHTML = h;
    bindQuiz();
  }

  /* ---------- 附录：常用工具网站 ---------- */
  function toolsBlock() {
    var cats = {};
    AMZ.tools.forEach(function (t) { (cats[t.cat] = cats[t.cat] || []).push(t); });
    var h = '<section class="toolwrap"><h2 class="sec">🧰 常用工具网站（点击直达）</h2>';
    Object.keys(cats).forEach(function (c) {
      h += '<h3 class="toolcat">' + c + '</h3><div class="toolgrid">';
      cats[c].forEach(function (t) {
        h += '<a class="toolcard" href="' + t.url + '" target="_blank" rel="noopener">' +
          '<div class="tchead"><b>' + t.n + '</b>' + (t.tag ? '<span class="tctag">' + t.tag + '</span>' : '') + '</div>' +
          '<p class="tcen">' + t.en + '</p><p class="tcd">' + t.d + '</p>' +
          '<span class="tclink">' + t.url.replace(/^https?:\/\//, '').replace(/\/$/, '') + ' ↗</span></a>';
      });
      h += '</div>';
    });
    return h + '<p class="tip">提示：外部网站需要在浏览器中打开；手机上建议加入书签。</p></section>';
  }

  /* ---------- 词汇表 ---------- */
  function glossaryPage() {
    renderSidebar('__gl');
    var groups = [];
    AMZ.glossary.forEach(function (g) { if (g[3] && groups.indexOf(g[3]) < 0) groups.push(g[3]); });
    var h = '<h1 class="ptitle">🔤 中英词汇 & 缩写速查</h1>' +
      '<p class="psub">后台全是英文和缩写。按分组浏览，或直接搜索中文/英文。</p>' +
      '<input class="search" id="glSearch" placeholder="搜索：例如 ACOS / 库存 / 竞价 / Buy Box">' +
      '<div class="filters"><button class="fbtn on" data-g="all">全部 ' + AMZ.glossary.length + '</button>' +
      groups.map(function (g) {
        return '<button class="fbtn" data-g="' + g + '">' + g + '</button>';
      }).join('') + '</div><div class="glgrid" id="glGrid"></div>';
    view.innerHTML = h;

    function render(filter, key) {
      var box = $('#glGrid'), s = '';
      AMZ.glossary.forEach(function (g) {
        if (filter !== 'all' && g[3] !== filter) return;
        var k = (g[0] + ' ' + g[1] + ' ' + g[2] + ' ' + (g[3] || '')).toLowerCase();
        if (key && k.indexOf(key) < 0) return;
        s += '<div class="gl"><div class="gltop"><b>' + g[0] + '</b>' +
          (g[3] ? '<span class="gltag">' + g[3] + '</span>' : '') + '</div>' +
          '<span class="gen">' + g[1] + '</span><p>' + g[2] + '</p></div>';
      });
      box.innerHTML = s || '<p class="tip">没有找到，换个关键词试试。</p>';
    }
    render('all', '');
    $('#glSearch').addEventListener('input', function () {
      var cur = $('.fbtn.on', view);
      render(cur ? cur.getAttribute('data-g') : 'all', this.value.trim().toLowerCase());
    });
    $$('[data-g]', view).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-g]', view).forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        render(b.getAttribute('data-g'), $('#glSearch').value.trim().toLowerCase());
      });
    });
    updateProgress();
  }

  /* ---------- 产品全流程演练页 ---------- */
  function simPage() {
    renderSidebar('__sim');
    view.innerHTML = '<h1 class="ptitle">🎯 一个产品走完全流程</h1>' +
      '<p class="psub">用一个虚拟产品把 ⑤~⑬ 全部串起来：点开每一步，看这一步要做什么、产出什么、对应哪个模块。</p>' +
      '<div id="simPage"></div>' +
      '<p class="tip">想练「遇到问题怎么判断」，去 <a href="#/train">🧩 运营场景训练</a>。</p>';
    renderSim($('#simPage'));
    updateProgress();
  }

  /* ---------- Toast / 抽屉 / PWA ---------- */
  var tt;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('show'); }, 2000);
  }
  $('#drawerBtn').addEventListener('click', function () { sidebar.classList.toggle('open'); });

  var deferred;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    var b = $('#installBtn'); b.hidden = false;
    b.addEventListener('click', function () {
      b.hidden = true; deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; });
    });
  });
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { });
    });
  }

  /* ---------- 启动 ---------- */
  route();
  // 模块页内嵌的模拟实战
  var si = $('#simInline'); if (si) renderSim(si);
  // AI 问答助手
  try { if (window.AI) AI.init(); } catch (e) { }
})();
