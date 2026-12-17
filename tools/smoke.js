/* 冒烟测试：在 Node 里加载所有前端脚本，渲染每个知识点图示与题目结构 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.dirname(__dirname);
const ctx = {
  console, Math, JSON, Date, String, Number, Array, Object, RegExp, isNaN,
  setTimeout, clearTimeout,
};
ctx.window = ctx;
ctx.global = ctx;
ctx.document = {
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener: () => { },
};
ctx.localStorage = { getItem: () => null, setItem: () => { } };
ctx.navigator = {};
ctx.location = { hash: '', protocol: 'file:' };
vm.createContext(ctx);

const files = ['js/viz.js', 'js/data.js', 'js/data0.js', 'js/dataW.js', 'js/data1.js', 'js/data2.js',
  'js/data4.js', 'js/data3.js', 'js/data5.js', 'js/quizextra.js',
  'js/dataOf.js', 'js/dataCoach.js', 'js/dataTrain.js', 'js/dataExam.js', 'js/ai.js'];
for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  vm.runInContext(code, ctx, { filename: f });
}

let fails = [];
let ok = 0;
const MODULES = ctx.MODULES, AMZ = ctx.AMZ, VIZ = ctx.VIZ;

console.log('模块数：', MODULES.length);
console.log('词汇表条目：', AMZ.glossary.length);
console.log('后台菜单：', AMZ.scMenu.length);

for (const m of MODULES) {
  for (const l of m.lessons || []) {
    if (typeof l.viz !== 'function') { fails.push(m.id + '/' + l.id + ' 缺少 viz'); continue; }
    try {
      const html = l.viz();
      if (typeof html !== 'string' || html.length < 60) fails.push(m.id + '/' + l.id + ' 输出过短');
      else ok++;
    } catch (e) { fails.push(m.id + '/' + l.id + ' 渲染异常: ' + e.message); }
  }
  (m.quiz || []).forEach((q, i) => {
    const tag = m.id + '-q' + i;
    if (q.k === 'single' && (!q.opts || q.opts.length < 2 || typeof q.a !== 'number')) fails.push(tag + ' 选择题结构错误');
    if (q.k === 'find') {
      const pool = q.view === 'pp' ? VIZ.PP : q.view === 'serp' ? VIZ.SERP : VIZ.SC;
      if (!pool[q.target]) fails.push(tag + ' target 未定义: ' + q.target);
      (q.hit || []).forEach(h => { if (!pool[h]) fails.push(tag + ' hit 未定义: ' + h); });
      if (!(q.hit || []).includes(q.target)) fails.push(tag + ' target 不在 hit 里');
    }
    if (q.k === 'order' && (!q.items || q.items.length < 2)) fails.push(tag + ' 排序题结构错误');
    if (!q.why) fails.push(tag + ' 缺少解析');
  });
}

// 统计题量
let qn = 0; MODULES.forEach(m => qn += (m.quiz || []).length);
console.log('知识点渲染成功：', ok, ' 题目数：', qn);

// 单独测各图示函数
const probes = [
  ['serp', () => VIZ.serp({})], ['cycle', () => VIZ.cycle([{ t: 'a' }, { t: 'b' }, { t: 'c' }])],
  ['timeline', () => VIZ.timeline([{ t: 'a', d: 'b' }, { t: 'c', d: 'd' }])],
  ['stock', () => VIZ.stock()], ['decision', () => VIZ.decision()],
  ['tree', () => VIZ.tree('r', [{ t: 'x', kids: ['1', '2'] }])],
  ['funnel', () => VIZ.funnel([{ t: 'a' }, { t: 'b' }])],
  ['stack', () => VIZ.stackBar([{ t: 'a', v: 1, c: '#000' }, { t: 'b', v: 2, c: '#fff' }])],
  ['pp/hit', () => VIZ.pp({ hit: ['title', 'rating'] })],
  ['sc/hit', () => VIZ.sc({ hit: ['nav.orders'] })],
  ['serp/hit', () => VIZ.serp({ hit: ['row0'] })],
  ['serp/hl', () => VIZ.serp({ highlights: [{ region: 'row1', num: 1, label: 'test' }] })],
  ['trend', () => VIZ.trend({ labels: ['a', 'b', 'c'], series: [{ t: 'x', c: '#000', v: [1, 2, 3] }], marks: [{ i: 1, t: 'm' }] })],
  ['barsH', () => VIZ.barsH([{ t: 'a', v: 3, d: 'x' }, { t: 'b', v: 9, d: 'y' }], { title: 'T' })],
  ['listTree', () => VIZ.listTree('root', [{ en: 'Home', cn: '首页', icon: '🏠', d: 'x', tag: 't' }])],
  ['loop', () => VIZ.loop([{ t: 'a' }, { t: 'b' }, { t: 'c' }, { t: 'd' }], { center: 'C' })],
];
probes.forEach(([n, fn]) => {
  try { const r = fn(); if (!r || r.length < 50) fails.push('probe ' + n + ' 输出异常'); }
  catch (e) { fails.push('probe ' + n + ' 异常: ' + e.message); }
});

// 模拟实战引用的模块必须存在
AMZ.sim.steps.forEach(s => {
  if (!MODULES.some(m => m.id === s.go)) fails.push('sim step ' + s.n + ' 引用了不存在的模块 ' + s.go);
});

// 工具网站必须带合法 url
AMZ.tools.forEach(t => {
  if (!/^https?:\/\//.test(t.url || '')) fails.push('工具 ' + t.n + ' 缺少合法网址');
});
// 运营场景训练结构
const TRAIN = AMZ.train || [];
TRAIN.forEach(sc => {
  if (!sc.steps || !sc.steps.length) { fails.push('场景 ' + sc.id + ' 没有步骤'); return; }
  sc.steps.forEach((st, i) => {
    if (!st.opts || st.opts.length < 2) fails.push('场景 ' + sc.id + ' 第' + (i + 1) + '步选项不足');
    if (!st.opts.some(o => o.ok)) fails.push('场景 ' + sc.id + ' 第' + (i + 1) + '步没有正确项');
    st.opts.forEach(o => { if (!o.fb) fails.push('场景 ' + sc.id + ' 选项缺少反馈'); });
  });
  if (!sc.logic || !sc.logic.length) fails.push('场景 ' + sc.id + ' 缺少正确排查逻辑');
  if (!MODULES.some(m => m.id === sc.go)) fails.push('场景 ' + sc.id + ' 关联模块不存在: ' + sc.go);
});
console.log('运营场景：', TRAIN.length, '个 /', TRAIN.reduce((n, s) => n + s.steps.length, 0), '步');

// 新人考试结构
const EX = ctx.EXAM;
if (!EX) fails.push('没有加载考试数据');
else {
  let total = 0;
  const dimIds = EX.dims.map(d => d.id);
  EX.sections.forEach(s => {
    s.qs.forEach((q, i) => {
      total++;
      if (!q.dim || dimIds.indexOf(q.dim) < 0) fails.push('考试题维度错误: ' + s.id + '-' + i);
      if (q.k === 'single' && (!q.opts || q.opts.length < 2 || typeof q.a !== 'number')) fails.push('考试题结构错误: ' + s.id + '-' + i);
      if (q.k === 'find') {
        const pool = VIZ.SC;
        if (!pool[q.target]) fails.push('考试题 target 未定义: ' + q.target);
        (q.hit || []).forEach(h => { if (!pool[h]) fails.push('考试题 hit 未定义: ' + h); });
      }
      if (!q.why) fails.push('考试题缺少解析: ' + s.id + '-' + i);
    });
  });
  EX.dims.forEach(d => {
    (d.mods || []).forEach(mid => { if (!MODULES.some(m => m.id === mid)) fails.push('维度 ' + d.id + ' 关联模块不存在: ' + mid); });
  });
  console.log('新人考试：', total, '题 /', EX.dims.length, '个能力维度');
}
// 官方知识库结构
const OFL = AMZ.official || [];
OFL.forEach((it, i) => {
  if (it.length < 6) fails.push('官方资料字段不足: #' + i);
  if (!/^https?:\/\//.test(it[5] || '')) fails.push('官方资料缺少合法链接: ' + (it[1] || i));
  if (!AMZ.officialCats.some(c => c.id === it[0])) fails.push('官方资料分类未定义: ' + it[0]);
});
console.log('官方知识库：', OFL.length, '条 /', AMZ.officialCats.length, '个分类');
// 教练卡片结构
(AMZ.coach || []).forEach(c => {
  if (!c.simple || !c.example || !c.use) fails.push('教练卡片缺少四段式内容: ' + c.id);
  if (!c.check || !c.check.q || !c.check.ok) fails.push('教练卡片缺少「检查一下」: ' + c.id);
  if (c.official && !/^https?:\/\//.test(c.official.url || '')) fails.push('教练卡片官方链接非法: ' + c.id);
});
console.log('教练卡片：', (AMZ.coach || []).length, '张');

// AI 检索能力自检
if (ctx.AI && typeof ctx.AI.ask === 'function') {
  const cases = [
    ['ASIN 是什么', 'ASIN'], ['去哪里看库存', '库存'], ['怎么回复买家消息', '消息'],
    ['ACOS 太高怎么办', 'ACOS'], ['与淘宝有什么不同', '淘宝']
  ];
  cases.forEach(([q, kw]) => {
    const r = ctx.AI.ask(q);
    if (!r.hits || !r.hits.length) fails.push('AI 检索无结果：' + q);
    else if (r.hits[0].title.indexOf(kw) < 0 && r.hits.map(h => h.title).join('|').indexOf(kw) < 0)
      fails.push('AI 结果不相关：' + q + ' → ' + r.hits[0].title);
  });
} else fails.push('AI 模块未加载');

let out = '模块数：' + MODULES.length + '\n词汇表：' + AMZ.glossary.length + '\n后台菜单：' + AMZ.scMenu.length +
  '\n工具站点：' + AMZ.tools.length + '\n知识点渲染成功：' + ok + '\n题目数：' + qn +
  '\n运营场景：' + TRAIN.length + ' 个 / ' + TRAIN.reduce((n, s) => n + s.steps.length, 0) + ' 步' +
  '\n新人考试：' + (EX ? EX.sections.reduce((n, s) => n + s.qs.length, 0) : 0) + ' 题 / ' + (EX ? EX.dims.length : 0) + ' 个能力维度' +
  '\n官方知识库：' + OFL.length + ' 条 / ' + AMZ.officialCats.length + ' 个分类' +
  '\n教练卡片：' + (AMZ.coach || []).length + ' 张\n';
// AI 教练式回答自检（四段式 + 官方资料）
if (ctx.AI && ctx.AI.coach) {
  const r = ctx.AI.coach('FBA 是什么？');
  if (!r || r.source !== 'course') fails.push('AI 教练未命中课程卡片：FBA');
  else {
    if (!r.simple || !r.example || !r.use) fails.push('AI 教练四段式缺失');
    if (!r.check || !r.check.q) fails.push('AI 教练缺少「检查一下」');
    if (!(r.official || []).length) fails.push('AI 教练缺少官方资料');
  }
  const r2 = ctx.AI.coach('qqqzzz');
  if (!r2 || r2.source !== 'none') fails.push('AI 未在无答案时明确告知');
}

out += fails.length ? fails.map(f => 'X ' + f).join('\n') + '\nRESULT FAIL' : 'RESULT PASS 全部通过';
fs.writeFileSync(path.join(root, 'tools', 'smoke_out.txt'), out, 'utf8');
console.log(out);
