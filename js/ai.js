/* ============================================================
 * AI 学习助手 —— 定位「Amazon 运营新人教练」
 * 检索顺序：
 *   ① 新人课程知识库（教练卡片 → 课程/词汇/后台/工具）
 *   ② Amazon 官方知识库（Seller University / Seller Central / Amazon Ads）
 *   ③ 都没有 → 明确告知「知识库里没有找到相关资料」，绝不编造
 * 回答结构：【简单理解】【举个例子】【运营怎么用】+ 官方资料 + 🧠 检查一下
 * ============================================================ */
window.AI = (function () {
  var DOCS = [], TERMS = [], DF = null;
  var STOP = ('什么 怎么 如何 怎么办 回事 意思 区别 哪里 那里 可以 需要 这是 是不是 为什么 一个 多少 我要 我想 请问 一下 如果 还是 有没有 有关 关于 的话 才能 应该 说说 讲讲').split(' ');
  function isStop(t) { return STOP.indexOf(t) >= 0; }

  function strip(s) {
    return String(s == null ? '' : s)
      .replace(/<br\s*\/?>/gi, ' ').replace(/<\/p>/gi, ' ')
      .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function terms(text) {
    var out = [], t = String(text || '').toLowerCase(), i;
    var lat = t.match(/[a-z][a-z0-9\.\-]{1,}/g) || [];
    for (i = 0; i < lat.length; i++) out.push(lat[i]);
    var cjk = t.replace(/[^一-龥]/g, '');
    for (i = 0; i < cjk.length; i++) {
      out.push(cjk[i]);
      if (i + 1 < cjk.length) out.push(cjk.substr(i, 2));
    }
    return out;
  }
  function addDoc(d) {
    var id = DOCS.length;
    var body = strip(d.body);
    var full = (d.title + ' ' + (d.tags || '') + ' ' + body);
    var map = Object.create(null), ts = terms(d.title + ' ' + (d.tags || '')), i;
    for (i = 0; i < ts.length; i++) map[ts[i]] = (map[ts[i]] || 0) + 3;
    ts = terms(body + ' ' + (d.simple || '') + ' ' + (d.use || ''));
    for (i = 0; i < ts.length; i++) map[ts[i]] = (map[ts[i]] || 0) + 1;
    TERMS[id] = map;
    Object.keys(map).forEach(function (k) { DF[k] = (DF[k] || 0) + 1; });
    DOCS.push({
      title: d.title, body: body, link: d.link, linkText: d.linkText || '去这里看原文 →',
      tags: d.tags || '', simple: d.simple || '', example: d.example || '', use: d.use || ''
    });
  }

  function buildIndex() {
    DOCS = []; TERMS = []; DF = Object.create(null);
    (window.MODULES || []).forEach(function (m) {
      addDoc({
        title: m.icon + ' ' + m.num + ' ' + m.title + '（模块）',
        tags: m.title + ' ' + (m.en || ''), body: m.desc || '',
        simple: m.desc || '', use: '',
        link: '#/m/' + m.id, linkText: '打开 ' + m.num + ' ' + m.title + ' →'
      });
      (m.lessons || []).forEach(function (l) {
        addDoc({
          title: l.icon + ' ' + l.t + '（' + m.num + ' ' + m.title + '）',
          tags: (l.t || '') + ' ' + (l.en || ''),
          body: [l.one, l.what, l.where, l.how, l.when, l.case].filter(Boolean).join(' '),
          simple: l.one || '', example: l.case || l.how || '', use: l.when || l.where || '',
          link: '#/m/' + m.id, linkText: '去 ' + m.num + ' ' + m.title + ' 看这一节 →'
        });
      });
    });
    (AMZ.scMenu || []).forEach(function (s) {
      addDoc({
        title: '🗺️ 后台 ' + s.en + ' / ' + s.cn,
        tags: s.en + ' ' + s.cn + ' 后台菜单',
        body: [s.what, s.when, s.tips, (s.btns || []).map(function (b) { return b[0] + ' = ' + b[1]; }).join('；')].join(' '),
        simple: s.what || '', use: s.when || '',
        link: '#/m/MSC', linkText: '打开 ③ 认识卖家后台 →'
      });
    });
    (AMZ.glossary || []).forEach(function (g) {
      addDoc({
        title: '🔤 ' + g[0] + ' = ' + g[1],
        tags: g[0] + ' ' + (g[3] || '') + ' 词汇',
        body: g[2] || '', simple: g[2] || '',
        link: '#/glossary', linkText: '打开词汇表 →'
      });
    });
    (AMZ.tools || []).forEach(function (t) {
      addDoc({
        title: '🧰 工具：' + t.n + '（' + t.cat + '）',
        tags: t.n + ' ' + (t.en || '') + ' ' + t.cat + ' 工具',
        body: t.d + ' 网址：' + t.url, simple: t.d || '',
        link: t.url, linkText: '打开网站：' + t.url
      });
    });
    if (AMZ.sim) {
      AMZ.sim.steps.forEach(function (st) {
        addDoc({
          title: '🎯 实战第 ' + st.n + ' 步：' + st.t,
          tags: '模拟实战 ' + st.t + ' 运营场景训练',
          body: st.task + ' ' + st.out, simple: st.task || '', example: st.out || '',
          link: '#/m/msim', linkText: '打开运营场景训练 →'
        });
      });
    }
    if (AMZ.train) {
      AMZ.train.forEach(function (sc) {
        addDoc({
          title: '🧩 场景训练：' + sc.t,
          tags: sc.t + ' 场景训练 排查 运营判断 ' + sc.id,
          body: sc.brief + ' ' + sc.goal + ' ' + (sc.logic || []).join(' '),
          simple: sc.brief || '', use: '训练目标：' + (sc.goal || ''),
          link: '#/m/msim', linkText: '去做这个场景训练 →'
        });
      });
    }
  }

  function snippet(body, qs, len) {
    len = len || 190;
    var low = body.toLowerCase(), pos = -1, i;
    for (i = 0; i < qs.length; i++) {
      var p = low.indexOf(qs[i]);
      if (p >= 0 && qs[i].length >= 2) { pos = p; break; }
    }
    if (pos < 0) pos = 0;
    var s = body.substr(Math.max(0, pos - 40), len);
    return (pos > 40 ? '…' : '') + s + (body.length > pos + len ? '…' : '');
  }

  /* ---------- 第一层：新人课程知识库 ---------- */
  function searchCourse(q) {
    if (!DOCS.length) buildIndex();
    var qs = terms(q);
    if (!qs.length) return null;
    var seen = Object.create(null), uq = [], i;
    for (i = 0; i < qs.length; i++) { if (!seen[qs[i]]) { seen[qs[i]] = 1; uq.push(qs[i]); } }
    var N = DOCS.length;
    var latin = (String(q).toLowerCase().match(/[a-z][a-z0-9\.\-]{1,}/g) || []);
    var scored = [];
    for (var d = 0; d < DOCS.length; d++) {
      var map = TERMS[d], score = 0, hit = 0;
      for (var j = 0; j < uq.length; j++) {
        var t = uq[j], c = map[t];
        if (!c) continue;
        if (t.length < 2 && !/[a-z]/.test(t)) continue;
        var idf = Math.log(1 + N / (1 + (DF[t] || 1))) + 0.4;
        var w = isStop(t) ? 0.35 : (/^[a-z]/.test(t) ? 2.2 : 1);
        score += Math.min(c, 6) * idf * w; hit++;
      }
      var lt = DOCS[d].title.toLowerCase();
      for (i = 0; i < latin.length; i++) if (lt.indexOf(latin[i]) >= 0) score += 9;
      if (lt.indexOf(String(q).toLowerCase()) >= 0) score += 12;
      if (hit) scored.push({ d: DOCS[d], s: score });
    }
    scored.sort(function (a, b) { return b.s - a.s; });
    if (!scored.length || scored[0].s < 6) return null;
    return scored.slice(0, 3);
  }

  /* ---------- 教练卡片匹配（课程层的"精讲"内容） ---------- */
  function matchCard(q) {
    if (!AMZ.coach) return null;
    var low = String(q).toLowerCase().replace(/\s+/g, '');
    var best = null;
    AMZ.coach.forEach(function (c) {
      var s = 0;
      c.keys.forEach(function (k) {
        var kk = String(k).toLowerCase();
        if (low.indexOf(kk) >= 0) s += kk.length >= 4 ? 12 : 8;
        if (kk.indexOf(low) >= 0 && low.length >= 2) s += 6;
      });
      if (s > 0 && (!best || s > best.s)) best = { c: c, s: s };
    });
    return best && best.s >= 6 ? best.c : null;
  }

  /* ---------- 第二层：Amazon 官方知识库 ---------- */
  function searchOfficial(q) {
    if (!AMZ.officialSearch) return [];
    return AMZ.officialSearch(q);
  }

  function matchCheck(text) {
    var low = String(text || '').toLowerCase();
    var cards = AMZ.coach || [];
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      for (var j = 0; j < c.keys.length; j++) {
        var k = String(c.keys[j]).toLowerCase();
        if (k.length >= 2 && low.indexOf(k) >= 0) return { id: c.id, q: c.check.q, ok: c.check.ok, hint: c.check.hint };
      }
    }
    return null;
  }

  /* ---------- 教练式回答 ---------- */
  function coach(q) {
    q = String(q || '').trim();
    if (!q) return { source: 'empty' };
    if (!DOCS.length) buildIndex();

    /* ① 教练卡片 */
    var card = matchCard(q);
    if (card) {
      return {
        source: 'course', title: card.t,
        simple: card.simple, example: card.example, use: card.use,
        official: card.official ? [card.official] : [],
        officialMore: searchOfficial(q).slice(0, 2),
        check: { id: card.id, q: card.check.q, ok: card.check.ok, hint: card.check.hint },
        course: card.course
      };
    }

    /* ① 课程库检索 */
    var hits = searchCourse(q);
    if (hits) {
      var d = hits[0].d;
      var chk = matchCheck(d.title + ' ' + d.tags + ' ' + q);
      return {
        source: 'course', title: d.title,
        simple: d.simple || snippet(d.body, terms(q), 200),
        example: d.example || '',
        use: d.use || '',
        official: [],
        officialMore: searchOfficial(q).slice(0, 2),
        check: chk,
        course: { link: d.link, t: d.linkText },
        more: hits.slice(1).map(function (x) {
          return { title: x.d.title, text: snippet(x.d.body, terms(q), 120), link: x.d.link, linkText: x.d.linkText };
        })
      };
    }

    /* ② Amazon 官方知识库 */
    var of = searchOfficial(q);
    if (of.length) {
      var o = of[0];
      return {
        source: 'official', title: o.t,
        simple: '新人课程知识库里暂时没有这一条，以下是 Amazon 官方知识库中的相关资料：' + o.d,
        example: '', use: '',
        official: of.slice(0, 3),
        officialMore: [],
        check: matchCheck(q),
        course: null,
        note: '说明：以上内容来自官方资料摘要，涉及规则、政策、流程的完整表述请以官方页面为准（点击下方「查看官方资料」）。'
      };
    }

    /* ③ 都没有 */
    return {
      source: 'none',
      note: '当前知识库里没有找到相关资料 —— 我不会凭印象编答案。你可以：换个更具体的说法（例如「FBA 是什么」「去哪里看库存」「ACOS 太高怎么办」），或到 📖 Amazon 官方知识库按分类查找官方资料。'
    };
  }

  function ask(q) {
    var c = coach(q);
    if (c.source === 'none' || c.source === 'empty') return { hits: [], note: c.note || '' };
    return { hits: [{ title: c.title, text: c.simple, link: (c.course && c.course.link) || '#/', linkText: (c.course && c.course.t) || '去看看 →' }] };
  }

  /* 判断新人对「检查一下」的回答 */
  function judge(chk, answer) {
    var a = String(answer || '').toLowerCase();
    if (!a) return { ok: false, msg: '还没写答案呢，说说你的想法～' };
    var hit = null;
    (chk.ok || []).forEach(function (k) { if (!hit && a.indexOf(String(k).toLowerCase()) >= 0) hit = k; });
    if (hit) {
      return {
        ok: true,
        msg: '👍 思路对！你抓住了「' + hit + '」这个关键点。' +
          '真实工作里就是这样：先判断问题性质，再决定动作，而不是凭直觉下手。'
      };
    }
    return {
      ok: false,
      msg: '🤔 方向还可以再想想。' + (chk.hint || '') +
        '（答不出来也没关系，回上面把【举个例子】再看一遍，然后想想"如果这件事发生，会连锁影响哪些指标"。）'
    };
  }

  /* ---------------- UI ---------------- */
  var CHIPS = [
    'FBA 是什么？', 'ASIN 是什么？', 'ACOS 太高怎么办？', '销量下降怎么排查？',
    '去哪里看库存？', '怎么回复买家消息？', 'Buy Box 是什么？', '亚马逊和淘宝有什么不同？',
    '库存不够了怎么办？', '新手第一个月做什么？'
  ];
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var pending = null;
  var UI = null;
  var inited = false;

  /* 供页面其它入口唤起：AI.open('问题') —— 展开面板并直接提问 */
  function openWith(q) {
    if (!UI) return;
    UI.toggle(true);
    if (q) { UI.input.value = String(q); UI.send(); }
  }

  function init() {
    if (inited) return;                    // 只初始化一次，避免重复绑定、重复建会话
    buildIndex();
    var btn = document.getElementById('aiBtn');
    var panel = document.getElementById('aiPanel');
    var body = document.getElementById('aiBody');
    var close = document.getElementById('aiClose');
    var min = document.getElementById('aiMin');
    var form = document.getElementById('aiForm');
    var input = document.getElementById('aiInput');
    var chips = document.getElementById('aiChips');
    if (!btn || !panel) return;
    inited = true;

    /* 唯一的显示状态：panel.hidden。DOM 始终保留 → 聊天记录、草稿、上下文都不丢 */
    var isOpen = function () { return !panel.hidden; };

    function toggle(open) {
      var willOpen = (open === undefined) ? !isOpen() : !!open;
      if (willOpen === isOpen()) return;   // 状态相同不重复处理，可反复切换
      panel.hidden = !willOpen;
      btn.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      btn.setAttribute('aria-label', willOpen ? '收起 AI 学习助手' : '打开 AI 学习助手');
      btn.title = willOpen ? '收起 AI 学习助手' : '打开 AI 学习助手';
      if (willOpen) {
        body.scrollTop = body.scrollHeight;
        setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { } }, 60);
      } else {
        try { btn.focus({ preventScroll: true }); } catch (e) { }
      }
    }
    UI = { toggle: toggle, input: input, send: send };

    function bubble(cls, html) {
      var d = document.createElement('div');
      d.className = 'aimsg ' + cls;
      d.innerHTML = html;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
      return d;
    }

    bubble('bot', '<b>👋 我是你的 Amazon 运营新人教练</b>' +
      '<p>我的答案分两层：先查<b>新人课程知识库</b>，查不到再查 <b>Amazon 官方知识库</b>；两边都没有，我会直接告诉你"没找到"，不会瞎编。</p>' +
      '<p>每个知识点我会按 <b>简单理解 → 举个例子 → 运营怎么用 → 检查一下</b> 四步讲。你随时可以在这里问：</p>' +
      '<ul class="aitips"><li>某个名词是什么意思（如 FBA、ACOS）</li><li>某个操作去后台哪里找（如回买家消息）</li><li>遇到问题怎么排查（如销量下滑）</li></ul>');

    if (chips) {
      chips.innerHTML = '';
      CHIPS.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'aichip'; b.textContent = c;
        b.addEventListener('click', function () { input.value = c; send(); });
        chips.appendChild(b);
      });
    }

    function renderAnswer(c) {
      if (c.source === 'none' || c.source === 'empty') {
        bubble('bot', '<div class="acnone"><b>🔍 知识库里没有找到相关资料</b><p>' + esc(c.note) + '</p></div>');
        return;
      }
      var h = '<div class="aicoach">';
      h += '<div class="actitle">' + esc(c.title) +
        '<span class="acsrc ' + (c.source === 'official' ? 'of' : '') + '">' +
        (c.source === 'official' ? '来源：Amazon 官方知识库' : '来源：新人课程知识库') + '</span></div>';
      if (c.simple) h += '<div class="acsec"><span class="aclab">【简单理解】</span><p>' + esc(c.simple) + '</p></div>';
      if (c.example) h += '<div class="acsec"><span class="aclab">【举个例子】</span><p>' + esc(c.example) + '</p></div>';
      if (c.use) h += '<div class="acsec"><span class="aclab">【运营怎么用】</span><p>' + esc(c.use) + '</p></div>';

      var ofs = (c.official || []).concat(c.officialMore || []);
      var seen = {}, uniq = [];
      ofs.forEach(function (o) { if (o && o.url && !seen[o.url + o.t]) { seen[o.url + o.t] = 1; uniq.push(o); } });
      if (uniq.length) {
        h += '<div class="acof"><div class="acofh">📌 官方资料</div>';
        uniq.slice(0, 3).forEach(function (o) {
          h += '<div class="acofi"><div class="acofsrc">来源：' + esc(o.src || 'Amazon 官方') + '《' + esc(o.t || '') + '》</div>' +
            '<a class="acoflink" href="' + esc(o.url) + '" target="_blank" rel="noopener">📖 查看官方资料</a></div>';
        });
        h += '</div>';
      }
      if (c.note) h += '<p class="acnote">' + esc(c.note) + '</p>';
      if (c.course && c.course.link) {
        h += '<a class="accourse" href="' + esc(c.course.link) + '">' +
          (c.course.t ? esc(c.course.t) : '去课程里看这一节 →') + '</a>';
      }
      if (c.check) {
        pending = c.check;
        h += '<div class="accheck"><b>🧠 检查一下</b><p>' + esc(c.check.q) + '</p>' +
          '<div class="accheckf"><input type="text" class="accheckin" placeholder="说说你的想法…">' +
          '<button type="button" class="accheckbtn">提交</button></div></div>';
      }
      h += '</div>';
      var box = bubble('bot', h);

      var cb = box.querySelector('.accheckbtn');
      if (cb) {
        cb.addEventListener('click', function () {
          var inp = box.querySelector('.accheckin');
          var v = inp.value;
          if (!String(v).trim()) { inp.focus(); return; }
          bubble('me', esc(v));
          var r = judge(pending, v);
          bubble('bot', '<div class="acjudge ' + (r.ok ? 'ok' : 'no') + '">' + esc(r.msg) + '</div>');
          box.querySelector('.accheckf').remove();
          pending = null;
        });
        box.querySelector('.accheckin').addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); cb.click(); }
        });
      }
      if (c.more && c.more.length) {
        var mh = '<p class="acmore">相关课程：</p>';
        c.more.forEach(function (x) {
          mh += '<div class="aicard"><b>' + esc(x.title) + '</b><p>' + esc(x.text) + '</p>' +
            '<a class="ailink" href="' + esc(x.link) + '">' + esc(x.linkText) + '</a></div>';
        });
        bubble('bot', mh);
      }
    }

    function send() {
      var q = input.value.trim();
      if (!q) return;
      input.value = '';
      bubble('me', esc(q));
      try { renderAnswer(coach(q)); } catch (e) {
        bubble('bot', '<p>回答时出了点问题，换个说法再问一次试试。</p>');
      }
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); send(); });
    /* 悬浮入口：点一下展开，再点一下收起 */
    btn.addEventListener('click', function (e) { e.preventDefault(); toggle(); });
    /* 右上角「–」收起 / 「✕」关闭：都只是隐藏窗口，不销毁会话 */
    if (min) min.addEventListener('click', function () { toggle(false); });
    if (close) close.addEventListener('click', function () { toggle(false); });
    /* Esc 收起（只在打开时响应） */
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && isOpen()) { toggle(false); }
    });

    toggle(false);
  }

  return { init: init, ask: ask, coach: coach, judge: judge, searchOfficial: searchOfficial, open: openWith };
})();
