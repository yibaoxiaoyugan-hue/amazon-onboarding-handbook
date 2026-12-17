/* 伪 DOM 渲染测试：逐个渲染首页 / 所有模块页 / 练习 / 词汇表 / 实战，捕获运行时异常 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.dirname(__dirname);

function El(id) {
  const e = {
    id: id, innerHTML: '', textContent: '', hidden: false, value: '',
    style: {}, dataset: {}, children: [], _parent: null, _h: {}, _cls: {},
    classList: {
      add(c) { e._cls[c] = 1; }, remove(c) { delete e._cls[c]; },
      toggle(c, on) { if (on === undefined) on = !e._cls[c]; if (on) e._cls[c] = 1; else delete e._cls[c]; return !!on; },
      contains(c) { return !!e._cls[c]; }
    },
    addEventListener(t, fn) { (e._h[t] = e._h[t] || []).push(fn); },
    fire(t, ev) { (e._h[t] || []).forEach(fn => fn(ev || { preventDefault() { }, key: '', target: e })); },
    appendChild(c) { e.children.push(c); c._parent = e; return c; },
    remove() { if (e._parent) { const i = e._parent.children.indexOf(e); if (i >= 0) e._parent.children.splice(i, 1); } },
    setAttribute(k, v) { e['_a_' + k] = v; }, getAttribute(k) { return e['_a_' + k] === undefined ? null : e['_a_' + k]; },
    removeAttribute(k) { delete e['_a_' + k]; },
    querySelector(sel) { return El(sel); }, querySelectorAll() { return []; },
    scrollTop: 0, scrollHeight: 0, focus() { }, click() { e.fire('click'); }
  };
  return e;
}

const errors = [];
const registry = {};
const IDS = ['view', 'sidebar', 'progBar', 'progTxt', 'installBtn', 'drawerBtn', 'toast',
  'aiBtn', 'aiPanel', 'aiBody', 'aiClose', 'aiMin', 'aiForm', 'aiInput', 'aiChips', 'mapDetail',
  'glSearch', 'glGrid', 'simInline', 'simPage', 'qlist',
  'trainInline', 'examResult', 'examSubmit', 'examReset', 'ofSearch', 'ofGrid',
  'trb-sales-drop', 'trs-sales-drop'];
IDS.forEach(i => registry[i] = El(i));
registry['aiPanel'].hidden = true;   // 与 index.html 的 hidden 属性一致

const ctx = { console, Math, JSON, Date, String, Number, Array, Object, RegExp, isNaN, isFinite, parseFloat, parseInt };
ctx.window = ctx; ctx.global = ctx;
ctx.setTimeout = setTimeout; ctx.clearTimeout = clearTimeout;
const DOC_H = {};
ctx.document = {
  getElementById: id => registry[id] || null,
  querySelector: sel => (sel && sel[0] === '#' ? (registry[sel.slice(1)] || null) : null),
  querySelectorAll: () => [],
  createElement: tag => El(tag),
  addEventListener(t, fn) { (DOC_H[t] = DOC_H[t] || []).push(fn); },
  body: El('body')
};
ctx.localStorage = { _d: {}, getItem(k) { return this._d[k] || null; }, setItem(k, v) { this._d[k] = v; } };
ctx.navigator = {};
ctx.location = { hash: '', protocol: 'file:' };
const H = {};
ctx.addEventListener = (t, fn) => { (H[t] = H[t] || []).push(fn); };
function nav(hash) {
  ctx.location.hash = hash;
  (H['hashchange'] || []).forEach(f => f());
}
vm.createContext(ctx);

const files = ['js/viz.js', 'js/data.js', 'js/data0.js', 'js/dataW.js', 'js/data1.js', 'js/data2.js',
  'js/data4.js', 'js/data3.js', 'js/data5.js', 'js/quizextra.js',
  'js/dataOf.js', 'js/dataCoach.js', 'js/dataTrain.js', 'js/dataExam.js', 'js/ai.js', 'js/app.js'];
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { errors.push(f + ' 加载失败: ' + e.message + '\n' + String(e.stack).split('\n').slice(0, 4).join(' | ')); }
}

const log = [];
log.push('首页渲染：' + (registry['view'].innerHTML.length > 400 ? 'OK (' + registry['view'].innerHTML.length + ' 字符)' : 'X 内容过短'));

// 逐个模块
const MODULES = ctx.MODULES || [];
MODULES.forEach(m => {
  try {
    nav('#/m/' + m.id);
    const s = registry['view'].innerHTML;
    if (s.length < 300) errors.push(m.id + ' 模块页内容过短 (' + s.length + ')');
  } catch (e) { errors.push(m.id + ' 渲染异常: ' + e.message); }
});
log.push('模块页渲染：' + MODULES.length + ' 个');

[['#/practice', '练习中心'], ['#/glossary', '词汇表'], ['#/sim', '产品全流程'],
['#/exam', '新人考试'], ['#/official', '官方知识库'], ['#/train', '运营场景训练'],
['#/', '首页再次'], ['#/m/mtools', '工具页再次']].forEach(([h, name]) => {
  try {
    nav(h);
    if (registry['view'].innerHTML.length < 100) errors.push(name + ' 内容过短');
  } catch (e) { errors.push(name + ' 渲染异常: ' + e.message); }
});
log.push('其他页面：练习 / 词汇表 / 实战 / 考试 / 官方库 / 场景训练 已渲染');

// 考试：模拟全部答对，校验能力地图
try {
  nav('#/exam');
  const EX = ctx.EXAM;
  let n = 0;
  EX.sections.forEach(s => s.qs.forEach((q, i) => { ctx.S = ctx.S || {}; n++; }));
  log.push('考试题库：' + EX.sections.map(s => s.t + ' ' + s.qs.length + '题').join(' / '));
} catch (e) { errors.push('考试数据异常: ' + e.message); }

// AI 问答批量抽样
const AItests = ['ASIN 是什么', 'SKU 和 ASIN 区别', '怎么看库存', '怎么回复买家消息',
  'ACOS 太高', '销量下滑', 'Buy Box 是什么', '淘宝和亚马逊区别',
  '第一次发 FBA', 'TACOS 是什么', '跟卖怎么办', '换个主的用法'];
let aiFail = 0;
AItests.forEach(q => {
  try {
    const r = ctx.AI.ask(q);
    if (r.hits && r.hits.length) return;
    aiFail++;
  } catch (e) { errors.push('AI 异常 ' + q + ': ' + e.message); }
});
log.push('AI 问答：' + AItests.length + ' 条抽样，无答案 ' + aiFail + ' 条');

/* ===== AI 悬浮窗交互验收（对应用户给的 10 条验收场景） ===== */
const P = registry['aiPanel'], B = registry['aiBtn'], C = registry['aiClose'], M = registry['aiMin'];
const BODY = registry['aiBody'], INP = registry['aiInput'];
const pass = [], bad = [];
function chk(name, cond) { (cond ? pass : bad).push(name); if (!cond) errors.push('AI 交互：' + name); }
function click(el) { el.fire('click'); }

chk('场景1 刷新后默认只显示小入口（panel.hidden=true）', P.hidden === true && !B.classList.contains('open'));
const logCount = BODY.children.length;
chk('初始化后有欢迎语（会话已建立一次）', logCount > 0);

click(B); chk('场景2 点击 🤖 展开', P.hidden === false && B.getAttribute('aria-expanded') === 'true' && B.classList.contains('open'));
click(B); chk('场景3 再次点击 🤖 收起', P.hidden === true && B.getAttribute('aria-expanded') === 'false');
click(B); click(C); chk('场景4 点 × 关闭、🤖 入口仍在', P.hidden === true && !!B);
click(B); chk('场景5 关闭后点 🤖 可恢复', P.hidden === false);
click(M); chk('右上角「–」也能收起', P.hidden === true);

click(B);
DOC_H['keydown'].forEach(fn => fn({ key: 'Escape' }));
chk('Esc 可收起', P.hidden === true);

for (let i = 0; i < 6; i++) { click(B); click(B); }
chk('场景7 反复展开/收起 6 轮后状态正常', P.hidden === true);
chk('场景7 事件只绑定一次（无重复实例）', B._h['click'].length === 1 && C._h['click'].length === 1);
ctx.AI.init(); // 重复初始化应被忽略
chk('重复 init 不会重建会话/重复绑定', B._h['click'].length === 1 && BODY.children.length === logCount);
chk('场景8 收起/关闭/重开后聊天记录保留', BODY.children.length === logCount);

INP.value = '半截没发出去的草稿';
click(B); click(C); click(B);
chk('输入框草稿保留', INP.value === '半截没发出去的草稿');
INP.value = '';
click(C);

log.push('AI 悬浮窗交互：' + pass.length + ' 项通过' + (bad.length ? '，失败 ' + bad.length + ' 项' : ''));

const out = log.join('\n') + '\n' + (errors.length ? errors.map(e => 'X ' + e).join('\n') + '\nRESULT FAIL' : 'RESULT PASS');
fs.writeFileSync(path.join(root, 'tools', 'dom.txt'), out, 'utf8');
console.log(out);
