/* VIZ —— 可视化图示引擎：把知识点画成图（模拟 Amazon 后台 / 商品页 / 流程 / 对比） */
window.VIZ = (function () {
  var C = {
    orange: '#FF9900', dark: '#232F3E', nav: '#131921', gray: '#F0F2F2',
    line: '#DDE1E3', red: '#E53935', green: '#2E7D32', blue: '#146EB4',
    text: '#232F3E', muted: '#6B7579', yellow: '#FFD814', purple: '#7B4FBE',
    soft: '#FFF6E6'
  };
  var FONT = "'Segoe UI','PingFang SC','Microsoft YaHei',system-ui,sans-serif";
  var uid = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function tw(s, fs) {
    var w = 0; s = String(s == null ? '' : s);
    for (var i = 0; i < s.length; i++) {
      w += (/[\u2E80-\u9FFF\uFF00-\uFFEF\u3000-\u303F]/.test(s[i]) ? fs : fs * 0.56);
    }
    return w;
  }
  function txt(x, y, s, o) {
    o = o || {};
    var fs = o.size || 13, fill = o.fill || C.text;
    var fw = o.bold ? '700' : (o.weight || '400');
    var anchor = o.anchor || 'start';
    return '<text x="' + x + '" y="' + y + '" font-family="' + FONT + '" font-size="' + fs +
      '" fill="' + fill + '" font-weight="' + fw + '" text-anchor="' + anchor + '">' + esc(s) + '</text>';
  }
  function rect(x, y, w, h, o) {
    o = o || {};
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (o.r == null ? 4 : o.r) + '" fill="' + (o.fill || '#fff') +
      '" stroke="' + (o.stroke || C.line) + '" stroke-width="' + (o.sw || 1) + '"' +
      (o.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
  }
  function Builder() { this.d = []; this.b = []; }
  Builder.prototype.marker = function (color) {
    var id = 'mk' + (++uid);
    this.d.push('<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + (color || C.text) + '"/></marker>');
    return id;
  };
  Builder.prototype.arrow = function (x1, y1, x2, y2, color) {
    var id = this.marker(color);
    this.b.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + (color || C.text) + '" stroke-width="2" marker-end="url(#' + id + ')"/>');
    return this;
  };
  Builder.prototype.add = function (s) { this.b.push(s); return this; };
  Builder.prototype.html = function (w, h, cls) {
    return '<svg class="viz ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h +
      '" preserveAspectRatio="xMidYMid meet" role="img">' +
      (this.d.length ? '<defs>' + this.d.join('') + '</defs>' : '') + this.b.join('') + '</svg>';
  };

  /* ---------- 通用：高亮框 + 编号 + 标注 ---------- */
  function highlight(b, r, num, label, dir, color) {
    var x = r[0], y = r[1], w = r[2], h = r[3], pad = 6;
    var col = color || C.red;
    b.add('<rect x="' + (x - pad) + '" y="' + (y - pad) + '" width="' + (w + 2 * pad) +
      '" height="' + (h + 2 * pad) + '" fill="none" stroke="' + col + '" stroke-width="3" rx="6"/>');
    if (num) {
      b.add('<circle cx="' + (x - pad) + '" cy="' + (y - pad) + '" r="11" fill="' + col + '"/>');
      b.add(txt(x - pad, y - pad + 4, num, { size: 13, fill: '#fff', bold: true, anchor: 'middle' }));
    }
    if (!label) return;
    var fs = 13, lx, ly, anchor = 'start';
    var lwid = tw(label, fs) + 18, lh = 26;
    if (dir === 'left') { lx = x - pad - 14 - lwid; ly = y + h / 2; anchor = 'start'; }
    else if (dir === 'below') { lx = x + w / 2 - lwid / 2; ly = y + h + pad + 16; }
    else if (dir === 'above') { lx = x + w / 2 - lwid / 2; ly = y - pad - 16 - lh; }
    else { lx = x + w + pad + 16; ly = y + h / 2; }
    if (lx < 4) lx = 4;
    if (lx + lwid > 896) lx = 896 - lwid;
    b.add(rect(lx, ly, lwid, lh, { fill: '#fff', stroke: col, sw: 1.5, r: 13 }));
    b.add(txt(lx + 9, ly + 18, label, { size: fs, fill: col }));
    var sx = (dir === 'left') ? lx + lwid : (dir === 'right' ? lx : lx + lwid / 2);
    var sy = ly + lh / 2;
    var ex = (dir === 'left') ? x - pad : (dir === 'right' ? x + w + pad : x + w / 2);
    var ey = (dir === 'below') ? y + h + pad : (dir === 'above' ? y - pad : y + h / 2);
    b.add('<line x1="' + sx + '" y1="' + sy + '" x2="' + ex + '" y2="' + ey +
      '" stroke="' + col + '" stroke-width="1.5" stroke-dasharray="4 3"/>');
  }

  /* ---------- 流程图（竖向 / 横向） ---------- */
  function flow(steps, o) {
    o = o || [];
    var n = steps.length, W = 900;
    if (o.dir === 'h') {
      var bw = Math.min(150, (W - 60 - (n - 1) * 22) / n), bh = 66;
      var b = new Builder(), y = 40;
      for (var i = 0; i < n; i++) {
        var x = 30 + i * (bw + 22);
        b.add(rect(x, y, bw, bh, { fill: '#fff', stroke: C.orange, sw: 2, r: 8 }));
        b.add(txt(x + bw / 2, y + 26, steps[i].icon || '', { size: 20, anchor: 'middle' }));
        b.add(txt(x + bw / 2, y + 50, steps[i].t, { size: 12.5, bold: true, anchor: 'middle' }));
        if (i < n - 1) b.arrow(x + bw + 3, y + bh / 2, x + bw + 19, y + bh / 2, C.orange);
      }
      return b.html(W, 130);
    }
    var B = new Builder(), bw2 = o.w || 340, bh2 = 58, gap = 30, top = 16;
    var cx = W / 2;
    for (var j = 0; j < n; j++) {
      var yy = top + j * (bh2 + gap), x2 = cx - bw2 / 2;
      b = B;
      b.add(rect(x2, yy, bw2, bh2, { fill: '#fff', stroke: C.orange, sw: 2, r: 8 }));
      b.add(rect(x2, yy, 6, bh2, { fill: C.orange, stroke: 'none', r: 3 }));
      if (steps[j].icon) b.add(txt(x2 + 22, yy + 36, steps[j].icon, { size: 20 }));
      b.add(txt(x2 + 54, yy + 25, steps[j].t, { size: 13.5, bold: true }));
      if (steps[j].d) b.add(txt(x2 + 54, yy + 44, steps[j].d, { size: 11.5, fill: C.muted }));
      if (j < n - 1) b.arrow(cx, yy + bh2 + 3, cx, yy + bh2 + gap - 3, C.orange);
    }
    return B.html(W, top + n * bh2 + (n - 1) * gap + 16);
  }

  /* ---------- 循环图（广告优化闭环） ---------- */
  function cycle(steps) {
    var n = steps.length, W = 900, H = 300, b = new Builder();
    var cx = W / 2, cy = 150, rx = 320, ry = 108, bw = 150, bh = 56;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      var x = cx + rx * Math.cos(a) - bw / 2, y = cy + ry * Math.sin(a) - bh / 2;
      b.add(rect(x, y, bw, bh, { fill: '#fff', stroke: C.orange, sw: 2, r: 8 }));
      b.add(txt(x + bw / 2, y + 24, steps[i].t, { size: 12.5, bold: true, anchor: 'middle' }));
      if (steps[i].d) b.add(txt(x + bw / 2, y + 42, steps[i].d, { size: 11, fill: C.muted, anchor: 'middle' }));
      var a2 = -Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n;
      var px = cx + (rx - 78) * Math.cos(a2), py = cy + (ry - 40) * Math.sin(a2);
      var a3 = -Math.PI / 2 + (i + 1 - 0.42) * 2 * Math.PI / n;
      var qx = cx + (rx - 74) * Math.cos(a3), qy = cy + (ry - 38) * Math.sin(a3);
      b.arrow(px, py, qx, qy, C.orange);
    }
    b.add(txt(cx, cy + 8, '持续优化', { size: 15, bold: true, fill: C.orange, anchor: 'middle' }));
    b.add(txt(cx, cy + 28, '每 7 天跑一轮', { size: 11.5, fill: C.muted, anchor: 'middle' }));
    return b.html(W, H);
  }

  /* ---------- 对比表 ---------- */
  function compare(cols, rows, o) {
    o = o || {};
    var W = 900, pad = 20, first = o.first || 210;
    var cw = (W - pad * 2 - first) / cols.length;
    var rh = 46, H = pad + 46 + rows.length * rh + 10;
    var b = new Builder();
    b.add(rect(pad, pad, W - pad * 2, H - pad * 2 - 10, { fill: '#fff', stroke: C.line }));
    b.add(rect(pad, pad, W - pad * 2, 46, { fill: C.dark, stroke: 'none', r: 4 }));
    b.add(txt(pad + 14, pad + 29, o.corner || '对比项', { size: 13, fill: '#fff', bold: true }));
    for (var i = 0; i < cols.length; i++) {
      var cxx = pad + first + i * cw;
      if (i) b.add('<line x1="' + cxx + '" y1="' + pad + '" x2="' + cxx + '" y2="' + (pad + 46) + '" stroke="#3d4c5c"/>');
      b.add(txt(cxx + 14, pad + 22, cols[i].t, { size: 13, fill: '#fff', bold: true }));
      if (cols[i].d) b.add(txt(cxx + 14, pad + 38, cols[i].d, { size: 11, fill: '#C7CDD1' }));
    }
    for (var r = 0; r < rows.length; r++) {
      var y = pad + 46 + r * rh;
      if (r % 2 === 1) b.add(rect(pad, y, W - pad * 2, rh, { fill: '#FAFBFC', stroke: 'none', r: 0 }));
      b.add('<line x1="' + pad + '" y1="' + y + '" x2="' + (W - pad) + '" y2="' + y + '" stroke="' + C.line + '"/>');
      b.add(txt(pad + 14, y + 28, rows[r][0], { size: 12.5, bold: true }));
      for (var j = 0; j < cols.length; j++) {
        var v = rows[r][j + 1] || '';
        var col = /^[✓✔]/.test(v) ? C.green : (/^[✗✘×]/.test(v) ? C.red : C.text);
        b.add(txt(pad + first + j * cw + 14, y + 28, v, { size: 12.5, fill: col }));
      }
    }
    return b.html(W, H);
  }

  /* ---------- 卡片网格 ---------- */
  function cards(items, o) {
    o = o || {};
    var cols = o.cols || 3, W = 900, pad = 14, gap = 14;
    var cw = (W - pad * 2 - gap * (cols - 1)) / cols, ch = o.h || 108;
    var rows = Math.ceil(items.length / cols), H = pad * 2 + rows * ch + gap * (rows - 1);
    var b = new Builder();
    for (var i = 0; i < items.length; i++) {
      var it = items[i], r = Math.floor(i / cols), c = i % cols;
      var x = pad + c * (cw + gap), y = pad + r * (ch + gap);
      b.add(rect(x, y, cw, ch, { fill: it.fill || '#fff', stroke: it.stroke || C.line, sw: 1.5, r: 10 }));
      b.add(rect(x, y, 5, ch, { fill: it.bar || C.orange, stroke: 'none', r: 3 }));
      if (it.icon) b.add(txt(x + 18, y + 34, it.icon, { size: 22 }));
      b.add(txt(x + (it.icon ? 50 : 18), y + 32, it.t, { size: 13.5, bold: true }));
      if (it.badge) {
        var bw2 = tw(it.badge, 11) + 16;
        b.add(rect(x + cw - bw2 - 12, y + 12, bw2, 22, { fill: it.badgeFill || C.soft, stroke: 'none', r: 11 }));
        b.add(txt(x + cw - bw2 / 2 - 12, y + 27, it.badge, { size: 11, fill: C.orange, anchor: 'middle', bold: true }));
      }
      var lines = String(it.d || '').split('\n');
      for (var k = 0; k < lines.length; k++) {
        b.add(txt(x + 18, y + 58 + k * 19, lines[k], { size: 12, fill: C.muted }));
      }
    }
    return b.html(W, H);
  }

  /* ---------- 漏斗 ---------- */
  function funnel(items) {
    var W = 900, H = 60 + items.length * 66, b = new Builder();
    var maxW = 620, minW = 150, cx = W / 2;
    for (var i = 0; i < items.length; i++) {
      var w = maxW - (maxW - minW) * (i / Math.max(1, items.length - 1));
      var y = 24 + i * 66, x = cx - w / 2;
      b.add('<path d="M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w - 18) + ',' + (y + 46) +
        ' L' + (x + 18) + ',' + (y + 46) + ' z" fill="' + (items[i].color || C.orange) +
        '" opacity="' + (1 - i * 0.12) + '"/>');
      b.add(txt(cx, y + 29, items[i].t, { size: 13.5, bold: true, fill: '#fff', anchor: 'middle' }));
      if (items[i].d) b.add(txt(cx + w / 2 - 24, y + 30, items[i].d, { size: 12, fill: C.text, anchor: 'end' }));
    }
    return b.html(W, H);
  }

  /* ---------- 结构树（Campaign → Ad Group → Ads） ---------- */
  function tree(root, lv1, lv2) {
    var W = 900, b = new Builder();
    b.add(rect(370, 14, 160, 46, { fill: C.dark, stroke: 'none', r: 8 }));
    b.add(txt(450, 42, root, { size: 13, fill: '#fff', bold: true, anchor: 'middle' }));
    var n = lv1.length, cw = Math.min(230, (W - 60) / n), gap = 14;
    var totalW = n * cw + (n - 1) * gap, sx = (W - totalW) / 2;
    for (var i = 0; i < n; i++) {
      var x = sx + i * (cw + gap), y = 110;
      b.arrow(450, 62, x + cw / 2, y - 6, C.orange);
      b.add(rect(x, y, cw, 44, { fill: '#fff', stroke: C.orange, sw: 2, r: 8 }));
      b.add(txt(x + cw / 2, y + 27, lv1[i].t, { size: 12.5, bold: true, anchor: 'middle' }));
      var kids = lv1[i].kids || [];
      var kcw = Math.min(200, (cw - 10) / Math.max(1, kids.length));
      for (var k = 0; k < kids.length; k++) {
        var kx = x + (cw - kids.length * kcw - (kids.length - 1) * 8) / 2 + k * (kcw + 8), ky = 190;
        b.arrow(x + cw / 2, y + 46, kx + kcw / 2, ky - 6, '#B7BFC4');
        b.add(rect(kx, ky, kcw, 40, { fill: C.gray, stroke: C.line, r: 6 }));
        b.add(txt(kx + kcw / 2, ky + 25, kids[k], { size: 11.5, anchor: 'middle' }));
      }
    }
    return b.html(W, 250);
  }

  /* ---------- 堆叠条（利润拆解） ---------- */
  function stackBar(items, o) {
    o = o || {};
    var W = 900, H = o.h || 210, x0 = 30, bw = W - 60, bh = 54, y = 40;
    var total = 0; items.forEach(function (i) { total += i.v; });
    var b = new Builder(), cx = x0;
    b.add(txt(x0, 24, o.title || '', { size: 13, bold: true }));
    for (var i = 0; i < items.length; i++) {
      var w = bw * items[i].v / total;
      b.add(rect(cx, y, w, bh, { fill: items[i].c, stroke: '#fff', sw: 2, r: 0 }));
      if (w > 52) b.add(txt(cx + w / 2, y + 34, items[i].v.toFixed(2), { size: 12.5, fill: '#fff', bold: true, anchor: 'middle' }));
      cx += w;
    }
    var ly = y + bh + 34;
    for (var j = 0; j < items.length; j++) {
      var col = j % 3, row = Math.floor(j / 3);
      var lx = x0 + col * 290, lyy = ly + row * 26;
      b.add(rect(lx, lyy - 11, 14, 14, { fill: items[j].c, stroke: 'none', r: 3 }));
      b.add(txt(lx + 22, lyy + 1, items[j].t + '  ' + items[j].v.toFixed(2) + ' (' + (items[j].v / total * 100).toFixed(0) + '%)', { size: 12, fill: C.text }));
    }
    return b.html(W, Math.max(H, ly + Math.ceil(items.length / 3) * 26 + 10));
  }

  /* ---------- 时间轴 ---------- */
  function timeline(items) {
    var W = 900, H = 190, b = new Builder();
    b.add('<line x1="100" y1="70" x2="800" y2="70" stroke="' + C.orange + '" stroke-width="3"/>');
    var n = items.length, step = 700 / (n - 1 || 1);
    for (var i = 0; i < n; i++) {
      var x = 100 + i * step;
      b.add('<circle cx="' + x + '" cy="70" r="9" fill="#fff" stroke="' + C.orange + '" stroke-width="3"/>');
      var up = i % 2 === 0;
      var ty = up ? 40 : 118;
      b.add('<line x1="' + x + '" y1="' + (up ? 61 : 79) + '" x2="' + x + '" y2="' + (up ? ty + 6 : ty - 18) + '" stroke="' + C.line + '" stroke-dasharray="3 3"/>');
      b.add(rect(x - 88, up ? ty - 22 : ty - 4, 176, 40, { fill: '#fff', stroke: C.orange, sw: 1.5, r: 8 }));
      b.add(txt(x, up ? ty + 2 : ty + 20, items[i].t, { size: 12.5, bold: true, anchor: 'middle' }));
      b.add(txt(x, up ? ty + 16 : ty + 34, items[i].d || '', { size: 11, fill: C.muted, anchor: 'middle' }));
    }
    return b.html(W, H);
  }

  /* ---------- 模拟 Seller Central 后台 ---------- */
  var SC = {
    'top.logo': [14, 8, 150, 28], 'top.search': [172, 8, 392, 28], 'top.help': [700, 10, 64, 26],
    'top.bell': [776, 10, 32, 26], 'top.avatar': [826, 10, 46, 26],
    'nav.home': [8, 56, 174, 30], 'nav.catalog': [8, 92, 174, 30], 'nav.inventory': [8, 128, 174, 30],
    'nav.orders': [8, 164, 174, 30], 'nav.advertising': [8, 200, 174, 30], 'nav.reports': [8, 236, 174, 30],
    'nav.performance': [8, 272, 174, 30], 'nav.payments': [8, 308, 174, 30],
    'nav.settings': [8, 344, 174, 30], 'nav.promo': [8, 380, 174, 30], 'nav.brands': [8, 416, 174, 30],
    'main.title': [206, 56, 320, 28], 'main.btn': [700, 52, 172, 34],
    'main.card1': [206, 100, 190, 74], 'main.card2': [412, 100, 190, 74], 'main.card3': [618, 100, 190, 74],
    'main.filter': [206, 150, 632, 34], 'main.table': [206, 196, 632, 292], 'main.row1': [206, 236, 632, 42]
  };
  var SC_MENU = [
    ['nav.home', 'Home', '主页'], ['nav.catalog', 'Catalog', '目录'],
    ['nav.inventory', 'Inventory', '库存'], ['nav.orders', 'Orders', '订单'],
    ['nav.advertising', 'Advertising', '广告'], ['nav.reports', 'Reports', '报表'],
    ['nav.performance', 'Performance', '绩效'], ['nav.payments', 'Payments', '付款'],
    ['nav.settings', 'Settings', '设置']
  ];
  function sc(o) {
    o = o || {};
    var b = new Builder(), W = 900, H = 520;
    b.add(rect(0, 0, W, 44, { fill: C.nav, stroke: 'none', r: 0 }));
    b.add(txt(20, 28, 'amazon', { size: 18, bold: true, fill: '#fff' }));
    b.add(txt(78, 28, 'seller central', { size: 12, fill: '#FF9900' }));
    b.add(rect(172, 8, 392, 28, { fill: '#fff', stroke: 'none', r: 3 }));
    b.add(txt(184, 26, o.searchText || '搜索菜单 / 输入订单号、ASIN…', { size: 12, fill: C.muted }));
    b.add(rect(534, 8, 30, 28, { fill: C.orange, stroke: 'none', r: 3 }));
    b.add(txt(549, 27, '🔍', { size: 13, anchor: 'middle' }));
    b.add(txt(732, 26, 'Help', { size: 12, fill: '#ddd' }));
    b.add(txt(792, 26, '🔔', { size: 13 }));
    b.add('<circle cx="849" cy="22" r="12" fill="#4A5A6A"/>');
    b.add(rect(0, 44, 190, H - 44, { fill: C.gray, stroke: 'none', r: 0 }));
    for (var i = 0; i < SC_MENU.length; i++) {
      var key = SC_MENU[i][0], r = SC[key];
      var on = o.active === key;
      b.add(rect(r[0], r[1], r[2], r[3], { fill: on ? C.orange : 'none', stroke: on ? C.orange : 'none', r: 4 }));
      b.add(rect(r[0] + 12, r[1] + 8, 14, 14, { fill: on ? '#fff' : '#C7CDD1', stroke: 'none', r: 3 }));
      b.add(txt(r[0] + 36, r[1] + 20, SC_MENU[i][1], { size: 12.5, fill: on ? '#fff' : C.text, bold: on }));
      b.add(txt(r[0] + 96, r[1] + 20, SC_MENU[i][2], { size: 11, fill: on ? '#FFF0D8' : C.muted }));
    }
    b.add(rect(190, 44, W - 190, H - 44, { fill: '#fff', stroke: 'none', r: 0 }));
    b.add(txt(212, 76, o.pageTitle || 'Manage All Inventory', { size: 19, bold: true }));
    b.add(rect(700, 52, 172, 34, { fill: C.orange, stroke: 'none', r: 17 }));
    b.add(txt(786, 74, o.btnText || 'Add a Product', { size: 12.5, fill: '#fff', bold: true, anchor: 'middle' }));
    var kpi = o.kpi || [['今日销量', '138'], ['待发货', '24'], ['可售库存', '5,120']];
    for (var k = 0; k < 3; k++) {
      var kx = 206 + k * 206;
      b.add(rect(kx, 100, 190, 74, { fill: '#fff', stroke: C.line, r: 8 }));
      b.add(txt(kx + 16, 126, kpi[k][0], { size: 11.5, fill: C.muted }));
      b.add(txt(kx + 16, 156, kpi[k][1], { size: 22, bold: true, fill: C.dark }));
    }
    b.add(rect(206, 150, 632, 34, { fill: C.gray, stroke: C.line, r: 5 }));
    b.add(txt(220, 172, o.filterText || '筛选：状态 / 类目 / 关键词       排序：销量 ↓', { size: 11.5, fill: C.muted }));
    b.add(rect(206, 196, 632, 292, { fill: '#fff', stroke: C.line, r: 6 }));
    b.add(rect(206, 196, 632, 40, { fill: '#F7F9FA', stroke: C.line, r: 6 }));
    var heads = o.heads || ['图片', '商品名称 / SKU', '价格', '库存', '状态'];
    var hx = [220, 340, 640, 720, 800];
    for (var h = 0; h < heads.length; h++) b.add(txt(hx[h], 221, heads[h], { size: 11.5, fill: C.muted, bold: true }));
    for (var r2 = 0; r2 < 6; r2++) {
      var y = 236 + r2 * 42;
      b.add('<line x1="206" y1="' + y + '" x2="838" y2="' + y + '" stroke="' + C.line + '"/>');
      b.add(rect(220, y + 8, 30, 26, { fill: '#EDEFF1', stroke: 'none', r: 3 }));
      b.add(txt(260, y + 20, 'Product ' + (r2 + 1) + ' 硅胶铲 / SKU-BB-00' + (r2 + 1), { size: 11.5 }));
      b.add(txt(640, y + 20, '$19.99', { size: 11.5 }));
      b.add(txt(720, y + 20, (120 - r2 * 15) + '', { size: 11.5 }));
      b.add(rect(796, y + 10, 40, 22, { fill: '#E8F5E9', stroke: 'none', r: 11 }));
      b.add(txt(816, y + 25, 'Active', { size: 10, fill: C.green, anchor: 'middle' }));
    }
    (o.highlights || []).forEach(function (hh, i) {
      var rg = SC[hh.region]; if (!rg) return;
      highlight(b, rg, hh.num || (i + 1), hh.label, hh.dir || 'right', hh.color);
    });
    if (o.hit) {
      o.hit.forEach(function (k) {
        var rg = SC[k]; if (!rg) return;
        b.add('<rect class="hit" data-region="' + k + '" x="' + rg[0] + '" y="' + rg[1] + '" width="' + rg[2] +
          '" height="' + rg[3] + '" fill="transparent" style="cursor:pointer"/>');
      });
    }
    return b.html(W, H);
  }

  /* ---------- 模拟 Amazon 商品详情页 ---------- */
  var PP = {
    'nav.search': [200, 8, 420, 30], 'bc': [24, 78, 320, 20],
    'img': [30, 110, 300, 300], 'thumbs': [30, 420, 300, 54],
    'title': [344, 100, 296, 48], 'brand': [344, 156, 200, 18],
    'rating': [344, 178, 230, 26], 'badge': [344, 212, 200, 28],
    'price': [344, 252, 220, 40], 'bullets': [344, 296, 296, 130],
    'buybox': [660, 110, 210, 240], 'cart': [676, 186, 178, 42], 'buynow': [676, 236, 178, 42],
    'aplus': [30, 500, 840, 160], 'reviews': [30, 676, 840, 86], 'qna': [30, 676, 400, 86]
  };
  function pp(o) {
    o = o || {};
    var b = new Builder(), W = 900, H = 832;
    b.add(rect(0, 0, W, 44, { fill: C.nav, stroke: 'none', r: 0 }));
    b.add(txt(22, 29, 'amazon', { size: 19, bold: true, fill: '#fff' }));
    b.add(txt(90, 29, '.com', { size: 12, fill: '#FF9900' }));
    b.add(rect(200, 8, 420, 30, { fill: '#fff', stroke: 'none', r: 4 }));
    b.add(txt(214, 28, o.searchText || 'silicone spatula set', { size: 12.5, fill: C.text }));
    b.add(rect(600, 8, 20, 30, { fill: C.orange, stroke: 'none', r: 3 }));
    b.add(txt(610, 28, '🔍', { size: 12, anchor: 'middle' }));
    b.add(txt(700, 28, '🛒 Cart (3)', { size: 12, fill: '#fff' }));
    b.add(rect(0, 44, W, 30, { fill: C.dark, stroke: 'none', r: 0 }));
    b.add(txt(22, 64, 'Deliver to Beijing  |  All  |  Today\'s Deals  |  Buy Again  |  Customer Service', { size: 11.5, fill: '#ccc' }));
    b.add(txt(24, 92, 'Home › Kitchen › Utensils › Spatulas', { size: 11.5, fill: C.muted }));
    b.add(rect(30, 110, 300, 300, { fill: '#fff', stroke: C.line, sw: 2, r: 4 }));
    b.add(rect(96, 178, 168, 164, { fill: '#EDEFF1', stroke: 'none', r: 6 }));
    b.add(txt(180, 268, '📷 主图', { size: 14, fill: '#9AA3A8', anchor: 'middle' }));
    b.add(txt(180, 292, '纯白底 · 商品占 85%', { size: 11.5, fill: '#9AA3A8', anchor: 'middle' }));
    for (var t = 0; t < 5; t++) {
      b.add(rect(30 + t * 62, 420, 54, 54, { fill: '#fff', stroke: t === 0 ? C.orange : C.line, sw: t === 0 ? 2.5 : 1, r: 4 }));
    }
    b.add(txt(30, 494, '共 7 张图：主图 / 场景 / 细节 / 尺寸 / 对比 / 使用 / 包装', { size: 11, fill: C.muted }));
    b.add(txt(344, 118, o.pTitle1 || 'BrewBuddy 硅胶铲套装（3 件）', { size: 14.5, bold: true, fill: C.blue }));
    b.add(txt(344, 142, o.pTitle2 || '耐热 600°F，不粘锅专用，一体成型', { size: 14.5, bold: true, fill: C.blue }));
    b.add(txt(344, 170, 'Visit the BrewBuddy Store', { size: 12, fill: C.blue }));
    for (var s = 0; s < 5; s++) star(b, 346 + s * 17, 188, s < 4 ? 1 : 0.5);
    b.add(txt(440, 196, '4.5', { size: 13, fill: C.blue }));
    b.add(txt(474, 196, '1,342 ratings', { size: 12, fill: C.blue }));
    b.add(rect(344, 212, 200, 28, { fill: '#FFF0D8', stroke: C.orange, r: 4 }));
    b.add(txt(354, 231, '🏆 #1 Best Seller in Spatulas', { size: 11.5, fill: '#B35C00' }));
    b.add(txt(344, 280, '$19.99', { size: 26, bold: true }));
    b.add(txt(432, 280, 'List: $29.99', { size: 12, fill: C.muted }));
    var bul = o.bullets || ['耐热 600°F：一体成型硅胶，不融化不变形', '不粘锅友好：柔软边缘，不刮花涂层', '易清洗： dishwasher safe，无死角', '人体工学手柄：防滑防烫，握感舒适', '套装 3 件：小 / 中 / 大，覆盖全部场景'];
    for (var i = 0; i < bul.length; i++) {
      b.add(txt(352, 314 + i * 24, '•', { size: 13, fill: C.text }));
      b.add(txt(366, 314 + i * 24, bul[i], { size: 12, fill: C.text }));
    }
    b.add(rect(660, 110, 210, 240, { fill: '#fff', stroke: C.line, r: 8 }));
    b.add(txt(676, 136, '$19.99', { size: 20, bold: true }));
    b.add(txt(676, 160, 'In Stock', { size: 13, fill: C.green, bold: true }));
    b.add(txt(676, 180, 'Ships from Amazon', { size: 11.5, fill: C.muted }));
    b.add(rect(676, 186, 178, 42, { fill: C.yellow, stroke: '#F0C000', r: 21 }));
    b.add(txt(765, 212, 'Add to Cart', { size: 13, bold: true, anchor: 'middle' }));
    b.add(rect(676, 236, 178, 42, { fill: C.orange, stroke: '#E08800', r: 21 }));
    b.add(txt(765, 262, 'Buy Now', { size: 13, fill: '#fff', bold: true, anchor: 'middle' }));
    b.add(txt(676, 296, 'Sold by: BrewBuddy', { size: 11.5, fill: C.muted }));
    b.add(txt(676, 316, 'Fulfilled by Amazon', { size: 11.5, fill: C.muted }));
    b.add(txt(676, 336, '30-day returns', { size: 11.5, fill: C.muted }));
    b.add(rect(30, 500, 840, 160, { fill: '#FAFBFC', stroke: C.line, r: 8 }));
    b.add(txt(46, 528, 'A+ Content 图文版块（需品牌备案）', { size: 13, bold: true }));
    b.add(rect(46, 542, 400, 100, { fill: '#fff', stroke: C.line, r: 6 }));
    b.add(rect(466, 542, 190, 100, { fill: '#fff', stroke: C.line, r: 6 }));
    b.add(rect(676, 542, 178, 100, { fill: '#fff', stroke: C.line, r: 6 }));
    b.add(txt(246, 600, '图文 1：场景卖点', { size: 12, fill: C.muted, anchor: 'middle' }));
    b.add(txt(561, 600, '图文 2：细节', { size: 12, fill: C.muted, anchor: 'middle' }));
    b.add(txt(765, 600, '对比表', { size: 12, fill: C.muted, anchor: 'middle' }));
    b.add(rect(30, 676, 840, 86, { fill: '#fff', stroke: C.line, r: 8 }));
    b.add(txt(46, 704, 'Customer reviews  4.5 ★★★★☆   1,342 ratings', { size: 13, bold: true }));
    b.add(txt(46, 730, '“Very sturdy, love the heat resistance.”  — Verified Purchase', { size: 12, fill: C.muted }));
    b.add(txt(46, 750, '“Handle got a bit warm but okay.”  — 3★', { size: 12, fill: C.muted }));
    (o.highlights || []).forEach(function (hh, i) {
      var rg = PP[hh.region]; if (!rg) return;
      highlight(b, rg, hh.num || (i + 1), hh.label, hh.dir || 'left', hh.color);
    });
    if (o.hit) {
      o.hit.forEach(function (k) {
        var rg = PP[k]; if (!rg) return;
        b.add('<rect class="hit" data-region="' + k + '" x="' + rg[0] + '" y="' + rg[1] + '" width="' + rg[2] +
          '" height="' + rg[3] + '" fill="transparent" style="cursor:pointer"/>');
      });
    }
    return b.html(W, H);
  }
  function star(b, x, y, frac) {
    var p = 'M' + x + ',' + (y - 6) + ' L' + (x + 3.6) + ',' + (y + 4) + ' L' + (x + 14) + ',' + (y + 4) +
      ' L' + (x + 6) + ',' + (y + 10) + ' L' + (x + 9) + ',' + (y + 20) + ' L' + x + ',' + (y + 13) +
      ' L' + (x - 9) + ',' + (y + 20) + ' L' + (x - 6) + ',' + (y + 10) + ' L' + (x - 14) + ',' + (y + 4) +
      ' L' + (x - 3.6) + ',' + (y + 4) + ' z';
    b.add('<path d="' + p + '" fill="' + C.orange + '" opacity="' + (frac >= 1 ? 1 : frac >= 0.5 ? 0.55 : 0.25) + '"/>');
  }

  /* ---------- 网站结构：买家逛店的 4 个页面 ---------- */
  function sitemap() {
    var b = new Builder(), W = 900, H = 300;
    var pages = [
      { t: '① 首页', d: '搜索框 + 推荐位', k: 'home' },
      { t: '② 搜索结果页', d: '广告位 + 自然位', k: 'serp' },
      { t: '③ 商品详情页', d: '决定买不买', k: 'pp' },
      { t: '④ 购物车 / 结账', d: 'Add to Cart → 付款', k: 'cart' }
    ];
    for (var i = 0; i < 4; i++) {
      var x = 20 + i * 215, y = 26, w = 188, h = 214;
      b.add(rect(x, y, w, h, { fill: '#fff', stroke: i === 2 ? C.orange : C.line, sw: i === 2 ? 2.5 : 1.2, r: 10 }));
      b.add(rect(x, y, w, 26, { fill: C.nav, stroke: 'none', r: 0 }));
      b.add(txt(x + 10, y + 18, 'amazon', { size: 11, bold: true, fill: '#fff' }));
      b.add(rect(x + 12, y + 34, w - 24, 16, { fill: '#fff', stroke: C.line, r: 3 }));
      b.add(txt(x + 18, y + 46, '🔍 搜索', { size: 9, fill: C.muted }));
      if (i === 0) {
        for (var r = 0; r < 2; r++) for (var c = 0; c < 3; c++)
          b.add(rect(x + 12 + c * 56, y + 60 + r * 62, 48, 54, { fill: '#EDEFF1', stroke: 'none', r: 4 }));
      } else if (i === 1) {
        for (var j = 0; j < 4; j++) {
          b.add(rect(x + 12, y + 60 + j * 42, w - 24, 36, { fill: j === 0 ? C.soft : '#fff', stroke: j === 0 ? C.orange : C.line, r: 4 }));
          b.add(rect(x + 18, y + 66 + j * 42, 24, 24, { fill: '#EDEFF1', stroke: 'none', r: 3 }));
          if (j === 0) b.add(txt(x + 112, y + 78, 'Sponsored', { size: 8, fill: C.orange, anchor: 'middle', bold: true }));
        }
      } else if (i === 2) {
        b.add(rect(x + 12, y + 58, 92, 92, { fill: '#EDEFF1', stroke: 'none', r: 4 }));
        b.add(txt(x + 58, y + 118, '主图', { size: 10, fill: '#9AA3A8', anchor: 'middle' }));
        for (var k = 0; k < 3; k++) b.add(rect(x + 110, y + 60 + k * 16, 66, 9, { fill: '#E4E8EA', stroke: 'none', r: 2 }));
        b.add(txt(x + 110, y + 128, '$19.99', { size: 14, bold: true }));
        b.add(rect(x + 110, y + 138, 66, 18, { fill: C.yellow, stroke: '#F0C000', r: 9 }));
        b.add(txt(x + 143, y + 151, 'Cart', { size: 9, bold: true, anchor: 'middle' }));
        for (var m = 0; m < 2; m++) b.add(rect(x + 12, y + 158 + m * 14, w - 24, 9, { fill: '#E4E8EA', stroke: 'none', r: 2 }));
      } else {
        for (var n = 0; n < 3; n++) {
          b.add(rect(x + 12, y + 60 + n * 34, w - 24, 28, { fill: '#fff', stroke: C.line, r: 4 }));
          b.add(rect(x + 18, y + 65 + n * 34, 18, 18, { fill: '#EDEFF1', stroke: 'none', r: 3 }));
          b.add(rect(x + 44, y + 69 + n * 34, 70, 8, { fill: '#E4E8EA', stroke: 'none', r: 2 }));
        }
        b.add(rect(x + 12, y + 164, w - 24, 30, { fill: C.orange, stroke: 'none', r: 15 }));
        b.add(txt(x + w / 2, y + 184, 'Proceed to checkout', { size: 10, fill: '#fff', bold: true, anchor: 'middle' }));
      }
      b.add(txt(x + w / 2, y + 246, pages[i].t, { size: 13, bold: true, anchor: 'middle' }));
      b.add(txt(x + w / 2, y + 264, pages[i].d, { size: 10.5, fill: C.muted, anchor: 'middle' }));
      if (i < 3) b.arrow(x + w + 6, y + 100, x + w + 22, y + 100, C.orange);
    }
    return b.html(W, H);
  }

  /* ---------- 工作全景轮盘 ---------- */
  function wheel(center, items) {
    var b = new Builder(), W = 900, H = 400, cx = 450, cy = 200;
    var n = items.length;
    b.add('<circle cx="' + cx + '" cy="' + cy + '" r="86" fill="' + C.dark + '"/>');
    b.add(txt(cx, cy - 4, center.t, { size: 15, fill: '#fff', bold: true, anchor: 'middle' }));
    b.add(txt(cx, cy + 18, center.d, { size: 11, fill: '#FF9900', anchor: 'middle' }));
    var bw = 176, bh = 58, rx = 320, ry = 138;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      var x = cx + rx * Math.cos(a) - bw / 2, y = cy + ry * Math.sin(a) - bh / 2;
      var it = items[i];
      b.add('<line x1="' + (cx + 90 * Math.cos(a)) + '" y1="' + (cy + 90 * Math.sin(a)) +
        '" x2="' + (cx + (rx - 92) * Math.cos(a)) + '" y2="' + (cy + (ry - 40) * Math.sin(a)) +
        '" stroke="' + C.orange + '" stroke-width="2" stroke-dasharray="5 4"/>');
      b.add(rect(x, y, bw, bh, { fill: '#fff', stroke: it.c || C.orange, sw: 2, r: 9 }));
      b.add(txt(x + 14, y + 24, it.icon + '  ' + it.t, { size: 12.5, bold: true }));
      b.add(txt(x + 14, y + 44, it.d, { size: 10.5, fill: C.muted }));
    }
    return b.html(W, H);
  }

  /* ---------- 一天的时间表 ---------- */
  function dayplan(rows) {
    var b = new Builder(), W = 900, H = rows.length * 62 + 30;
    b.add('<line x1="120" y1="20" x2="120" y2="' + (H - 20) + '" stroke="' + C.orange + '" stroke-width="3"/>');
    for (var i = 0; i < rows.length; i++) {
      var y = 30 + i * 62;
      b.add('<circle cx="120" cy="' + (y + 20) + '" r="7" fill="#fff" stroke="' + C.orange + '" stroke-width="3"/>');
      b.add(txt(104, y + 25, rows[i][0], { size: 13, bold: true, anchor: 'end', fill: C.orange + '' }));
      b.add(rect(146, y, 730, 50, { fill: '#fff', stroke: C.line, r: 9 }));
      b.add(rect(146, y, 5, 50, { fill: rows[i][2] || C.orange, stroke: 'none', r: 3 }));
      b.add(txt(166, y + 21, rows[i][1], { size: 13, bold: true }));
      b.add(txt(166, y + 40, rows[i][3] || '', { size: 11.5, fill: C.muted }));
    }
    return b.html(W, H);
  }

  /* ---------- 搜索结果页（广告位） ---------- */
  var SERP = {
    'row0': [24, 96, 852, 92], 'row1': [24, 200, 852, 92],
    'row2': [24, 304, 852, 92], 'row3': [24, 408, 852, 92]
  };
  function serp(o) {
    o = o || {};
    var b = new Builder(), W = 900, H = 520;
    b.add(rect(0, 0, W, 44, { fill: C.nav, stroke: 'none', r: 0 }));
    b.add(txt(22, 29, 'amazon', { size: 18, bold: true, fill: '#fff' }));
    b.add(rect(200, 8, 420, 30, { fill: '#fff', stroke: 'none', r: 4 }));
    b.add(txt(214, 28, o.searchText || 'silicone spatula set', { size: 12.5 }));
    b.add(rect(600, 8, 20, 30, { fill: C.orange, stroke: 'none', r: 3 }));
    b.add(txt(610, 28, '🔍', { size: 12, anchor: 'middle' }));
    b.add(txt(24, 76, '1-48 of 5,000 results for  “' + (o.searchText || 'silicone spatula set') + '”', { size: 12, fill: C.muted }));
    var items = o.items || [
      { sp: true, t: 'Sponsored · 硅胶铲套装 3 件', p: '$19.99', r: '4.5★ (1,342)' },
      { sp: true, t: 'Sponsored · 耐热硅胶铲 单只', p: '$12.99', r: '4.3★ (860)' },
      { sp: false, t: '自然位 · 硅胶铲套装（BSR #3）', p: '$21.99', r: '4.6★ (3,201)' },
      { sp: false, t: '自然位 · 木质手柄硅胶铲', p: '$24.50', r: '4.2★ (410)' }
    ];
    for (var i = 0; i < items.length; i++) {
      var y = 96 + i * 104, x = 24, w = 852, h = 92;
      b.add(rect(x, y, w, h, { fill: '#fff', stroke: items[i].sp ? C.orange : C.line, sw: items[i].sp ? 2 : 1, r: 6 }));
      b.add(rect(x + 12, y + 12, 68, 68, { fill: '#EDEFF1', stroke: 'none', r: 4 }));
      b.add(txt(x + 96, y + 34, items[i].t, { size: 13, bold: true, fill: items[i].sp ? C.text : C.blue }));
      if (items[i].sp) {
        b.add(rect(x + 96, y + 44, 74, 20, { fill: C.soft, stroke: 'none', r: 10 }));
        b.add(txt(x + 133, y + 58, '广告位', { size: 11, fill: C.orange, anchor: 'middle', bold: true }));
      }
      b.add(txt(x + 96, y + 78, items[i].p, { size: 15, bold: true }));
      b.add(txt(x + 180, y + 78, items[i].r, { size: 11.5, fill: C.muted }));
    }
    (o.highlights || []).forEach(function (hh, i) {
      var rg = SERP[hh.region]; if (!rg) return;
      highlight(b, rg, hh.num || (i + 1), hh.label, hh.dir || 'right', hh.color);
    });
    if (o.hit) {
      o.hit.forEach(function (k) {
        var rg = SERP[k]; if (!rg) return;
        b.add('<rect class="hit" data-region="' + k + '" x="' + rg[0] + '" y="' + rg[1] + '" width="' + rg[2] +
          '" height="' + rg[3] + '" fill="transparent" style="cursor:pointer"/>');
      });
    }
    return b.html(W, H);
  }

  /* ---------- 库存三态 ---------- */
  function stock(o) {
    o = o || {};
    var b = new Builder(), W = 900, H = 240;
    var st = o.states || [['在途 Inbound', '货在路上 / 未入仓', 300, '#7B4FBE'], ['预留 Reserved', '调仓 / 买家已下单', 180, '#FF9900'], ['可售 Available', '能被买家买到', 520, '#2E7D32']];
    var total = 0; st.forEach(function (s) { total += s[2]; });
    var cx = 40, bw = W - 80;
    for (var i = 0; i < st.length; i++) {
      var w = bw * st[i][2] / total;
      b.add(rect(cx, 40, w, 60, { fill: st[i][3], stroke: '#fff', sw: 2, r: 0 }));
      b.add(txt(cx + w / 2, 76, st[i][0], { size: 12.5, fill: '#fff', bold: true, anchor: 'middle' }));
      cx += w;
    }
    b.add(txt(40, 26, '一个 SKU 的库存 = 三种状态相加', { size: 13, bold: true }));
    for (var j = 0; j < st.length; j++) {
      var x = 40 + j * 290;
      b.add(rect(x, 130, 270, 84, { fill: '#fff', stroke: C.line, r: 8 }));
      b.add(rect(x, 130, 5, 84, { fill: st[j][3], stroke: 'none', r: 3 }));
      b.add(txt(x + 18, 156, st[j][0], { size: 12.5, bold: true }));
      b.add(txt(x + 18, 178, st[j][1], { size: 11.5, fill: C.muted }));
      b.add(txt(x + 18, 200, st[j][2] + ' 件', { size: 14, bold: true, fill: st[j][3] }));
    }
    return b.html(W, H);
  }

  /* ---------- 折线趋势图（数据分析） ---------- */
  function trend(o) {
    o = o || {};
    var W = 900, H = o.h || 340, L = 66, R = 30, T = 54, B = 54;
    var b = new Builder();
    var labels = o.labels || [], series = o.series || [], n = labels.length;
    if (!n || !series.length) { b.add(txt(24, 30, '（暂无数据）', { size: 12 })); return b.html(W, 90); }
    var pw = W - L - R, ph = H - T - B, max = 0, i, k;
    series.forEach(function (s) { (s.v || []).forEach(function (v) { if (v > max) max = v; }); });
    if (max <= 0) max = 1;
    max = max * 1.18;
    var rows = 4;
    for (i = 0; i <= rows; i++) {
      var gy = T + ph * i / rows;
      b.add('<line x1="' + L + '" y1="' + gy + '" x2="' + (W - R) + '" y2="' + gy + '" stroke="' + C.line + '" stroke-width="1"/>');
      var gv = max * (1 - i / rows);
      b.add(txt(L - 8, gy + 4, (o.fmt ? o.fmt(gv) : String(Math.round(gv))), { size: 11, fill: C.muted, anchor: 'end' }));
    }
    b.add(txt(L, T - 24, o.title || '', { size: 13.5, bold: true }));
    if (o.sub) b.add(txt(L + tw(o.title || '', 13.5) + 12, T - 24, o.sub, { size: 11.5, fill: C.muted }));
    var step = n > 1 ? pw / (n - 1) : 0;
    function px(idx) { return L + idx * step; }
    function py(v) { var r = T + ph * (1 - v / max); return isFinite(r) ? r : T + ph; }
    series.forEach(function (s, si) {
      var pts = [], v;
      for (i = 0; i < n; i++) { v = (s.v[i] == null ? 0 : s.v[i]); pts.push(px(i) + ',' + py(v)); }
      b.add('<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + s.c + '" stroke-width="2.5" stroke-linejoin="round"/>');
      for (i = 0; i < n; i++) {
        v = (s.v[i] == null ? 0 : s.v[i]);
        b.add('<circle cx="' + px(i) + '" cy="' + py(v) + '" r="4" fill="#fff" stroke="' + s.c + '" stroke-width="2.5"/>');
      }
      var lw = tw(s.t, 11.5) + 26, lxp = L + si * (Math.min(220, lw + 20));
      if (lxp + lw > W - 10) lxp = W - 10 - lw;
      b.add(rect(lxp, H - 26, 14, 14, { fill: s.c, stroke: 'none', r: 3 }));
      b.add(txt(lxp + 20, H - 14, s.t, { size: 11.5, bold: true }));
    });
    for (k = 0; k < n; k++) b.add(txt(px(k), T + ph + 24, labels[k], { size: 11, fill: C.muted, anchor: 'middle' }));
    (o.marks || []).forEach(function (m) {
      if (m.i < 0 || m.i >= n) return;
      var mx = px(m.i), sv = series[0].v[m.i] || 0;
      b.add('<line x1="' + mx + '" y1="' + T + '" x2="' + mx + '" y2="' + (T + ph) + '" stroke="' + C.red + '" stroke-width="1.5" stroke-dasharray="5 4"/>');
      b.add('<circle cx="' + mx + '" cy="' + py(sv) + '" r="7" fill="none" stroke="' + C.red + '" stroke-width="2.5"/>');
      var twid = tw(m.t, 11.5) + 22, tx = mx - twid / 2;
      if (tx < 6) tx = 6; if (tx + twid > W - 6) tx = W - 6 - twid;
      b.add(rect(tx, T - 44, twid, 26, { fill: '#fff', stroke: C.red, sw: 1.5, r: 13 }));
      b.add(txt(tx + 11, T - 26, m.t, { size: 11.5, fill: C.red }));
    });
    return b.html(W, H);
  }

  /* ---------- 横向条形对比 ---------- */
  function barsH(items, o) {
    o = o || {};
    var W = 900, rowH = o.rowH || 48, max = 0, i;
    var H = 44 + items.length * rowH;
    items.forEach(function (it) { if (it.v > max) max = it.v; });
    if (max <= 0) max = 1;
    var b = new Builder();
    b.add(txt(24, 22, o.title || '', { size: 13.5, bold: true }));
    if (o.sub) b.add(txt(24 + tw(o.title || '', 13.5) + 12, 22, o.sub, { size: 11.5, fill: C.muted }));
    var x0 = o.labelW || 178, bw = W - x0 - 120;
    for (i = 0; i < items.length; i++) {
      var it = items[i], y = 34 + i * rowH, hh = rowH - 18;
      b.add(txt(24, y + 21, it.t, { size: 12.5, bold: true }));
      b.add(rect(x0, y + 6, bw, hh, { fill: '#F2F5F6', stroke: 'none', r: 7 }));
      var w = Math.max(6, bw * it.v / max);
      b.add(rect(x0, y + 6, w, hh, { fill: it.c || C.orange, stroke: 'none', r: 7 }));
      b.add(txt(x0 + w + 10, y + 22, it.d || String(it.v), { size: 12, bold: true }));
      if (it.note) b.add(txt(x0, y + 1, it.note, { size: 10.5, fill: C.muted }));
    }
    return b.html(W, H);
  }

  /* ---------- 竖向菜单树（后台结构） ---------- */
  function listTree(rootTitle, items, o) {
    o = o || {};
    var W = 900, rowH = o.rowH || 58, i;
    var H = 74 + items.length * rowH;
    var b = new Builder();
    b.add(rect(24, 12, 232, 46, { fill: C.nav, stroke: 'none', r: 9 }));
    b.add(txt(140, 41, rootTitle, { size: 13.5, fill: '#fff', bold: true, anchor: 'middle' }));
    b.add('<line x1="140" y1="58" x2="140" y2="' + (H - 30) + '" stroke="' + C.orange + '" stroke-width="2.5"/>');
    for (i = 0; i < items.length; i++) {
      var it = items[i], y = 68 + i * rowH, hh = rowH - 12;
      b.add('<line x1="140" y1="' + (y + hh / 2) + '" x2="172" y2="' + (y + hh / 2) + '" stroke="' + C.orange + '" stroke-width="2.5"/>');
      b.add(rect(172, y, W - 196, hh, { fill: '#fff', stroke: C.line, r: 9 }));
      var head = (it.icon ? it.icon + ' ' : '') + it.en;
      b.add(txt(190, y + 22, head, { size: 13.5, bold: true, fill: C.dark }));
      if (it.cn) {
        var cw2 = tw(it.cn, 12) + 22;
        b.add(rect(190 + tw(head, 13.5) + 14, y + 6, cw2, 22, { fill: C.soft, stroke: C.orange, sw: 1, r: 11 }));
        b.add(txt(190 + tw(head, 13.5) + 25, y + 21, it.cn, { size: 12, fill: '#8A5A00', bold: true }));
      }
      if (it.d) b.add(txt(190, y + 41, it.d, { size: 11.5, fill: C.muted }));
      if (it.tag) b.add(txt(W - 214, y + 22, it.tag, { size: 11.5, fill: C.orange, bold: true, anchor: 'end' }));
    }
    return b.html(W, H);
  }

  /* ---------- 复盘循环（6 步） ---------- */
  function loop(steps, o) {
    o = o || {};
    var W = 900, H = o.h || 300, cx = 450, cy = H / 2, r = Math.min(330, (H - 70) / 2);
    var b = new Builder(), n = steps.length, i;
    b.add(txt(24, 26, o.title || '', { size: 13.5, bold: true }));
    for (i = 0; i < n; i++) {
      var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
      var x = cx + r * Math.cos(ang), y = cy + r * Math.sin(ang);
      var bw2 = 150, bh2 = 44;
      b.add(rect(x - bw2 / 2, y - bh2 / 2, bw2, bh2, { fill: '#fff', stroke: (steps[i].c || C.orange), sw: 2, r: 9 }));
      b.add(txt(x, y + 1, (steps[i].icon ? steps[i].icon + ' ' : '') + steps[i].t, { size: 12, bold: true, anchor: 'middle' }));
      if (steps[i].d) b.add(txt(x, y + 15, steps[i].d, { size: 10.5, fill: C.muted, anchor: 'middle' }));
      var na = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n;
      var nx = cx + r * Math.cos(na), ny = cy + r * Math.sin(na);
      b.arrow(x + Math.cos(ang + 0.62) * 22, y + Math.sin(ang + 0.62) * 22 * 1.4,
        nx - Math.cos(na + 0.62) * 30, ny - Math.sin(na + 0.62) * 30 * 1.4, C.text);
    }
    b.add(txt(cx, cy - 6, o.center || '', { size: 14, bold: true, anchor: 'middle' }));
    if (o.csub) b.add(txt(cx, cy + 14, o.csub, { size: 11.5, fill: C.muted, anchor: 'middle' }));
    return b.html(W, H);
  }

  /* ---------- 排查决策树 ---------- */
  function decision(o) {
    o = o || {};
    var b = new Builder(), W = 900, H = 430;
    b.add(rect(350, 16, 200, 46, { fill: C.red, stroke: 'none', r: 8 }));
    b.add(txt(450, 44, '销量突然下降', { size: 13.5, fill: '#fff', bold: true, anchor: 'middle' }));
    var qs = ['流量变少了？', '转化率变低了？', '广告没在跑？', '被跟卖/Listing被改？'];
    var ans = ['查曝光 & 关键词排名 → 加广告预算 / 优化关键词', '查价格 · 差评 · 断货 · 主图 → 修 Listing / 调价', '查预算耗尽 / 广告被拒 / 竞价过低 → 调 bid', '开 Case 申诉 / 品牌投诉 / 改回 Listing'];
    var xs = [40, 250, 460, 670];
    for (var i = 0; i < 4; i++) {
      b.arrow(450, 64, xs[i] + 90, 110, C.orange);
      b.add(rect(xs[i], 112, 180, 40, { fill: '#fff', stroke: C.orange, sw: 2, r: 8 }));
      b.add(txt(xs[i] + 90, 137, qs[i], { size: 12, bold: true, anchor: 'middle' }));
      b.arrow(xs[i] + 90, 154, xs[i] + 90, 186, '#B7BFC4');
      var lines = ans[i].split(' → ');
      b.add(rect(xs[i] - 10, 188, 200, 66 + (lines.length > 1 ? 18 : 0), { fill: '#F7F9FA', stroke: C.line, r: 8 }));
      for (var k = 0; k < lines.length; k++) {
        b.add(txt(xs[i], 210 + k * 20, lines[k], { size: 10.5, fill: C.text }));
      }
    }
    return b.html(W, H);
  }

  return {
    C: C, esc: esc, flow: flow, cycle: cycle, compare: compare, cards: cards,
    funnel: funnel, tree: tree, stackBar: stackBar, timeline: timeline,
    sc: sc, pp: pp, serp: serp, stock: stock, decision: decision, SC: SC, PP: PP, SERP: SERP,
    sitemap: sitemap, wheel: wheel, dayplan: dayplan, trend: trend, barsH: barsH,
    listTree: listTree, loop: loop
  };
})();
