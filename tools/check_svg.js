/* 检查所有图示输出中是否出现 NaN / undefined / 越界坐标 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.dirname(__dirname);
const ctx = { console, Math, JSON, Date, String, Number, Array, Object, RegExp, isNaN, setTimeout, clearTimeout };
ctx.window = ctx; ctx.global = ctx;
ctx.document = { querySelector: () => null, querySelectorAll: () => [], addEventListener: () => { } };
ctx.localStorage = { getItem: () => null, setItem: () => { } };
ctx.navigator = {}; ctx.location = { hash: '', protocol: 'file:' };
vm.createContext(ctx);
['js/viz.js', 'js/data.js', 'js/data0.js', 'js/dataW.js', 'js/data1.js', 'js/data2.js',
  'js/data4.js', 'js/data3.js', 'js/data5.js', 'js/quizextra.js']
  .forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));

const VIZ = ctx.VIZ, MODULES = ctx.MODULES, AMZ = ctx.AMZ;
let bad = [], count = 0;

function inspect(name, svg) {
  count++;
  if (String(svg).indexOf('<svg') < 0) return; // 表格类输出跳过几何检查
  if (/NaN|undefined|Infinity/.test(svg)) bad.push(name + ' 含非法数值');
  if (/\n/.test(svg.replace(/<\/?(svg|text)[^>]*>/g, ''))) bad.push(name + ' 文本含换行（不会换行渲染）');
  // 提取 viewBox 与所有 x/y/cx/cy，检查是否超出画布
  const vb = /viewBox="0 0 ([\d.-]+) ([\d.-]+)"/.exec(svg);
  if (!vb) { bad.push(name + ' 缺少 viewBox'); return; }
  const W = parseFloat(vb[1]), H = parseFloat(vb[2]);
  let m, re = /\b(x|x1|x2|cx)="(-?[\d.]+)"/g;
  while ((m = re.exec(svg))) {
    const v = parseFloat(m[2]);
    if (v < -20 || v > W + 20) bad.push(name + ' x 越界: ' + v + ' (W=' + W + ')');
  }
  re = /\b(y|y1|y2|cy)="(-?[\d.]+)"/g;
  while ((m = re.exec(svg))) {
    const v = parseFloat(m[2]);
    if (v < -20 || v > H + 20) bad.push(name + ' y 越界: ' + v + ' (H=' + H + ')');
  }
  // 检查标签文本是否超出画布宽度（估算）
  re = /<text x="(-?[\d.]+)" y="(-?[\d.]+)"[^>]*font-size="([\d.]+)"[^>]*>([^<]*)<\/text>/g;
  while ((m = re.exec(svg))) {
    const x = parseFloat(m[1]), fs_ = parseFloat(m[3]), t = m[4];
    let w = 0; for (const ch of t) w += /[⺀-鿿＀-￯　-〿]/.test(ch) ? fs_ : fs_ * 0.56;
    if (x + w > W + 30) bad.push(name + ' 文本可能溢出: "' + t + '" (x=' + x + ' w=' + w.toFixed(0) + ' W=' + W + ')');
  }
}

MODULES.forEach(m => (m.lessons || []).forEach(l => {
  try { inspect(m.id + '/' + l.id, l.viz()); } catch (e) { bad.push(m.id + '/' + l.id + ' ' + e.message); }
}));
AMZ.scMenu.forEach(it => {
  try {
    inspect('map/' + it.id, VIZ.sc({ active: it.region, kpi: it.viz.kpi, heads: it.viz.heads,
      highlights: [{ region: it.region, num: 1, label: '① ' + it.en + ' ' + it.cn, dir: 'right' },
                   { region: 'main.btn', num: 2, label: '② 主操作按钮', dir: 'left' }] }));
  } catch (e) { bad.push('map/' + it.id + ' ' + e.message); }
});
inspect('pp/full', VIZ.pp({}));
inspect('sc/full', VIZ.sc({}));
inspect('serp/hl', VIZ.serp({ highlights: [{ region: 'row0', num: 1, label: '① 广告位 Sponsored', dir: 'right' }, { region: 'row1', num: 2, label: '② 广告位', dir: 'left' }] }));
inspect('trend', VIZ.trend({ title: '近两周趋势', sub: 'x', labels: ['周一', '周二', '周三'], series: [{ t: 'CVR', c: '#E53935', v: [11, 7, 9] }], marks: [{ i: 1, t: '换了主图' }] }));
inspect('barsH', VIZ.barsH([{ t: '美国站', v: 5, d: '大' }, { t: '欧洲站', v: 3, d: '中', note: '需 VAT' }], { title: '站点体量' }));
inspect('listTree', VIZ.listTree('Seller Central', [{ icon: '🏠', en: 'Home', cn: '首页', d: '今天有什么事情需要处理？', tag: '每天先看' }, { en: 'Catalog', cn: '目录', d: '管理 Listing' }]));
inspect('loop', VIZ.loop([{ icon: '👀', t: '① 看数据', d: '销量流量' }, { icon: '🔍', t: '② 找异常', d: '对比' }, { icon: '🧠', t: '③ 分析', d: '假设' }, { icon: '🛠️', t: '④ 处理', d: '动作' }, { icon: '📝', t: '⑤ 记录', d: '归档' }, { icon: '📈', t: '⑥ 跟踪', d: '验证' }], { center: '日常循环', csub: 'x', h: 320 }));
inspect('decision', VIZ.decision());
inspect('stock', VIZ.stock());
inspect('sitemap', VIZ.sitemap());
inspect('wheel', VIZ.wheel({ t: 'a', d: 'b' }, [
  { icon: '1', t: 'aaaa', d: 'bbbb', c: '#000' }, { icon: '2', t: 'aaaa', d: 'bbbb' },
  { icon: '3', t: 'aaaa', d: 'bbbb' }, { icon: '4', t: 'aaaa', d: 'bbbb' },
  { icon: '5', t: 'aaaa', d: 'bbbb' }, { icon: '6', t: 'aaaa', d: 'bbbb' }]));
inspect('dayplan', VIZ.dayplan([['09:00', 'aaaa', '#000', 'bbbb'], ['10:00', 'aaaa']]));

let out = '检查图示数：' + count + '\n';
out += bad.length ? bad.slice(0, 40).map(b => 'X ' + b).join('\n') + '\n共 ' + bad.length + ' 个问题' : 'OK 无越界/非法值';
fs.writeFileSync(path.join(root, 'tools', 'check_svg.txt'), out, 'utf8');
console.log(out);
