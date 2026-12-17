/* 统计运行时每个模块的课时 / 题目数（含 quizextra 补充） */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.dirname(__dirname);
const ctx = { console, Math, JSON, Date, String, Number, Array, Object, RegExp, isNaN, setTimeout, clearTimeout };
ctx.window = ctx; ctx.global = ctx;
ctx.document = { querySelector: () => null, querySelectorAll: () => [], addEventListener: () => { } };
ctx.localStorage = { getItem: () => null, setItem: () => { } };
ctx.navigator = {}; ctx.location = { hash: '', protocol: 'file:' };
vm.createContext(ctx);
const files = ['js/viz.js', 'js/data.js', 'js/data0.js', 'js/dataW.js', 'js/data1.js', 'js/data2.js',
  'js/data4.js', 'js/data3.js', 'js/data5.js', 'js/quizextra.js', 'js/ai.js'];
files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));

const MODULES = ctx.MODULES, AMZ = ctx.AMZ;
let out = [], tl = 0, tq = 0, map = {};
MODULES.forEach(m => {
  const L = (m.lessons || []).length, Q = (m.quiz || []).length;
  tl += L; tq += Q;
  map[m.id] = { part: m.part, L, Q, num: m.num, title: m.title };
  out.push(m.num + ' ' + m.id.padEnd(9) + ' [' + m.part + '] 课时=' + L + ' 题=' + Q);
});
out.push('---');
out.push('总计：' + MODULES.length + ' 模块 / ' + tl + ' 课时 / ' + tq + ' 题 / 词汇 ' +
  AMZ.glossary.length + ' 条 / 菜单 ' + AMZ.scMenu.length + ' / 工具 ' + AMZ.tools.length + ' / 实战 ' + AMZ.sim.steps.length + ' 步');
fs.writeFileSync(path.join(root, 'tools', 'count.txt'), out.join('\n'), 'utf8');
console.log(out.join('\n'));
