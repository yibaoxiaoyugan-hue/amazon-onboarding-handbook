/* 模块 ⑧ ⑨：上架与 FBA / 广告推广 */
MODULES.push({
  id: 'mfba', num: '⑧', part: 'flow', icon: '🚚', title: '上架与 FBA', en: 'Listing & FBA',
  desc: '把货送到 Amazon 仓库，之后它替你发货。',
  lessons: [
    {
      id: 'm5-1', icon: '⚖️', t: 'FBA 还是自发货 FBM', en: 'FBA vs FBM',
      one: 'FBA = Amazon 帮你发货；FBM = 你自己发货。新手默认 FBA。',
      what: 'FBA（Fulfillment by Amazon）：你把货批量送到 Amazon 仓库，买家下单后由 Amazon 拣货、打包、配送、处理退货和客服。',
      where: '后台 Inventory → 选择 FBA 发货计划。',
      how: '选 FBA 的好处：配送快（Prime 标志）、转化率高、客服省事；代价是仓储费和配送费。',
      when: '绝大多数标品、体积小重量轻的产品都用 FBA。',
      case: '19.99 的滤杯用 FBA：配送费约 $4.75，但带 Prime 标志，转化率通常明显高于自发货。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'FBA', d: '推荐（新手默认）' }, { t: 'FBM 自发货', d: '特殊情况用' }],
          [
            ['谁打包发货', 'Amazon', '你自己'],
            ['配送速度', '1~2 天（Prime）', '3~15 天'],
            ['客服/退货', 'Amazon 处理', '你自己处理'],
            ['成本', '仓储 + 配送费', '国际运费 + 人工'],
            ['适合', '✓ 小轻标品、走量', '大件、定制、低销量']
          ], { corner: '对比项' }) +
          '<div class="viz-gap"></div>' +
          VIZ.flow([
            { icon: '🏭', t: '卖家 / 工厂', d: '生产 + 贴 FNSKU 标签' },
            { icon: '🚢', t: '头程发到 FBA 仓', d: '空运 7~12 天 / 海运 30~45 天' },
            { icon: '🏬', t: 'Amazon 仓库', d: '入仓、上架、变可售' },
            { icon: '🛒', t: '买家下单', d: 'Amazon 自动拣货打包' },
            { icon: '🚚', t: 'Amazon 配送', d: '买家收货' },
            { icon: '↩️', t: '退货 / 客服', d: 'Amazon 处理' }
          ], { dir: 'h' });
      }
    },
    {
      id: 'm5-2', icon: '🏷️', t: 'FNSKU 标签与贴标', en: 'FNSKU Label',
      one: '进 FBA 仓的每一件商品都要有可扫描的条码（FNSKU 或原厂 UPC）。',
      what: 'FNSKU 是 Amazon 仓内的商品编号。贴了它，Amazon 才知道这件货属于你的哪个 SKU。',
      where: '后台创建 FBA 商品时生成；打印在 50×25mm 不干胶标签上。',
      how: '两种选择：用原厂条码（Manufacturer barcode，需有 UPC）或用 Amazon 条码（Amazon barcode / FNSKU，更推荐，可防混仓跟卖）。',
      when: '工厂出货前贴好，或头程仓代贴。',
      case: '500 个滤杯，每个彩盒外贴一张 FNSKU 标签（X001ABC123），扫码即可入仓。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'FNSKU（Amazon 条码）', d: '推荐' }, { t: 'UPC（原厂条码）', d: '也可' }],
          [
            ['长相', 'X001ABC123', '8 开头 12 位数字'],
            ['谁生成', 'Amazon', 'GS1 购买'],
            ['防混仓', '✓ 强', '✗ 弱（同款会混）'],
            ['成本', '免费', '需买码'],
            ['新手建议', '✓ 选这个', '有品牌码再用']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'm5-3', icon: '➕', t: '后台创建商品', en: 'Create Listing',
      one: 'Catalog → Add Products → 填完必填项 → 保存，就生成 ASIN。',
      what: '把一个新产品录入 Amazon 的过程：选类目 → 填品牌/标题/属性 → 传图 → 填五点/描述/关键词 → 填价格和数量。',
      where: '后台 Catalog → Add Products。',
      how: '红色星号是必填。填完后台会做校验，有报错去 Fix Product Issues 修。',
      when: '每个新品上架时。',
      case: '填完后得到 ASIN B0C8XAMPLE，此时商品还没有库存，需要下一步建 FBA 发货计划。',
      viz: function () {
        return VIZ.sc({
          active: 'nav.catalog', pageTitle: 'Catalog · Add Products', btnText: 'Add Products',
          heads: ['图片', '商品名称 / SKU', '必填项', '状态', '操作'],
          highlights: [{ region: 'nav.catalog', num: 1, label: '① 点 Catalog', dir: 'right' },
          { region: 'main.btn', num: 2, label: '② 右上角 Add Products', dir: 'left' },
          { region: 'main.table', num: 3, label: '③ 填必填项（红色星号）', dir: 'above' }]
        });
      }
    },
    {
      id: 'm5-4', icon: '📤', t: '发货计划 Send to Amazon', en: 'Inbound Plan',
      one: '选 SKU → 填数量 → 打印标签 → 交物流 → 入仓变可售。',
      what: '把货从工厂送到 FBA 仓库的整套流程，后台叫 Send to Amazon（旧称 Shipping Plan）。',
      where: 'Inventory → Manage FBA Shipments → Send to Amazon。',
      how: '六步走，每步都要检查数量，因为发错会多花运费且无法立刻改。',
      when: '首批备货和每次补货时。',
      case: '首批 500 个走海运（35 天，便宜）应急补 100 个走空运（7 天，贵）→ 这就是常见的“海空搭配”。',
      viz: function () {
        return VIZ.flow([
          { icon: '1️⃣', t: '创建发货计划', d: '选择要发的 SKU' },
          { icon: '2️⃣', t: '填发货数量', d: '每个 SKU 各发多少' },
          { icon: '3️⃣', t: '打印标签', d: '商品 FNSKU + 箱唛' },
          { icon: '4️⃣', t: '选择物流', d: '空运 / 海运 / 快递' },
          { icon: '5️⃣', t: '发货并填追踪号', d: '交给货代' },
          { icon: '6️⃣', t: '入仓变可售', d: '通常 3~10 天上架' }
        ]);
      }
    },
    {
      id: 'm5-5', icon: '📊', t: '库存三态：在途 / 预留 / 可售', en: 'Inventory States',
      one: '总库存 = 在途 + 预留 + 可售。只有“可售”能被买家买到。',
      what: '新人最容易搞混：后台显示有 500 件，但买家能买的可能只有 380 件。',
      where: 'Inventory → Manage All Inventory，看 Available / Inbound / Reserved 三列。',
      how: '在途 = 货在路上；预留 = 已卖出待发/在调仓/不可售；可售 = 真正能卖。补货只看“可售”。',
      when: '每天早上；断货往往是因为只看总数。',
      case: '总数 1,000：在途 300、预留 200、可售 500。按日销 20 件算，可售天数 = 500 ÷ 20 = 25 天。',
      viz: function () { return VIZ.stock(); }
    },
    {
      id: 'm5-6', icon: '🚧', t: '上架常见的 6 个坑', en: 'Common Errors',
      one: '变体报错、UPC 不匹配、图片被拒、类目需审核——提前知道，少开 Case。',
      what: '上架卡住通常不是大问题，而是格式或资质没对齐。',
      where: 'Catalog → Fix Product Issues 会集中显示。',
      how: '按顺序自查：类目 → 条码 → 图片 → 变体主题 → 属性必填 → 类目审核。',
      when: '上架被卡住时。',
      case: '图片被拒：主图带了文字水印 → 去掉重新上传，24 小时内会重新审核通过。',
      viz: function () {
        return VIZ.cards([
          { icon: '🌳', t: '变体主题不对', d: '只能用平台允许的\n颜色/尺寸组合', badge: '高发', bar: '#E53935' },
          { icon: '🔢', t: 'UPC 不匹配', d: '码已被别人用过\n申请 GTIN 豁免', badge: '高发', bar: '#E53935' },
          { icon: '🖼️', t: '图片被拒', d: '非白底/带文字\n/像素不够', badge: '高发', bar: '#E53935' },
          { icon: '🔒', t: '类目需审核', d: '玩具/食品/个护\n要提交资质', badge: '别慌' },
          { icon: '📋', t: '必填属性漏填', d: '看红色星号\nFix Product Issues', badge: '自查' },
          { icon: '🧪', t: '危险品审核', d: '带电池/液体\n要提交 SDS', badge: '敏感', bar: '#7B4FBE' }
        ], { cols: 3 });
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: '使用 FBA 时，买家下单后由谁负责拣货打包和配送？',
      opts: ['卖家自己', 'Amazon', '买家自提', '货代'], a: 1,
      why: 'FBA 的核心就是 Amazon 替你履约，包括配送、客服和退货。'
    },
    {
      k: 'order', q: '把发 FBA 货的正确顺序拖出来：',
      items: ['创建发货计划', '填写发货数量', '打印 FNSKU 和箱唛', '交给物流发货', '入仓后变可售'],
      why: '漏打标签会导致无法入仓，是最常见的翻车点。'
    },
    {
      k: 'find', view: 'sc', q: '要在后台“创建/添加一个商品”，应该点右上角哪个按钮？',
      hit: ['nav.inventory', 'main.btn', 'main.table', 'main.filter'], target: 'main.btn',
      why: '内容区右上角是主操作按钮（如 Add a Product），这是后台通用规律。'
    },
    {
      k: 'single', q: '可售 500 件，日销 20 件，可售天数是多少？',
      opts: ['25 天', '50 天', '10 天', '100 天'], a: 0,
      why: '可售天数 = 可售数量 ÷ 日均销量 = 500 ÷ 20 = 25 天。海运补货要 35 天 → 现在就该下单了。'
    }
  ]
});

MODULES.push({
  id: 'mads', num: '⑨', part: 'flow', icon: '📣', title: '广告推广基础', en: 'Advertising',
  desc: '花钱买曝光：Auto 跑词，Manual 收割，看 ACOS 决定加减。',
  lessons: [
    {
      id: 'm6-1', icon: '💡', t: '广告是什么', en: 'Why Ads',
      one: '新 Listing 没有自然排名，广告是唯一能立刻拿到曝光的方式。',
      what: 'Sponsored（赞助广告）让商品出现在搜索结果页更靠前的位置，按<b>点击</b>付费（CPC），展示不收费。',
      where: '后台 Advertising → Campaign Manager。',
      how: '先让商品“被看见”，积累点击和订单后，自然排名会慢慢上升，再逐步降低广告依赖。',
      when: '新品上架后立刻开；老品用来守排名和打竞品。',
      case: '搜索 "collapsible coffee dripper" 时，前两排带 Sponsored 标记的就是广告位。',
      viz: function () {
        return VIZ.serp({ searchText: 'collapsible coffee dripper' });
      }
    },
    {
      id: 'm6-2', icon: '🌲', t: '广告的三层结构', en: 'Campaign Structure',
      one: 'Campaign（活动）→ Ad Group（广告组）→ 关键词/商品。',
      what: 'Campaign 定预算和类型；Ad Group 定竞价和关键词；一个 ASIN 可以放在多个广告里。',
      where: 'Advertising → Campaign Manager → Create Campaign。',
      how: '新人标准结构：<b>1 个 Auto + 1 个 Manual 精准 + 1 个 Manual 广泛</b>，跑两周再合并优化。',
      when: '建广告前先画结构，避免后期数据混在一起看不清。',
      case: 'Campaign「BB-Dripper-Auto」预算 $20/天 → Ad Group A → 投放 ASIN B0C8XAMPLE → Amazon 自动匹配词。',
      viz: function () {
        return VIZ.tree('Campaign 广告活动（预算 $20/天）',
          [{ t: 'Ad Group：Auto 自动', kids: ['ASIN B0C8XAMPLE', '自动匹配词'] },
          { t: 'Ad Group：Manual 精准', kids: ['coffee dripper', 'collapsible drip'] },
          { t: 'Ad Group：Manual 广泛', kids: ['pour over coffee', 'travel coffee'] }]);
      }
    },
    {
      id: 'm6-3', icon: '🤖', t: 'Auto 自动 vs Manual 手动', en: 'Auto vs Manual',
      one: 'Auto 让 Amazon 帮你找词；Manual 你自己指定词和出价。',
      what: 'Auto = 系统自动匹配买家搜索词，用来“发现新词”；Manual = 你精确控制哪些词、出多少钱。',
      where: '创建 Campaign 时选择 Targeting：Automatic / Manual。',
      how: '<b>标准打法</b>：先开 Auto 跑 2 周 → 下载 Search Term 报告 → 有出单的词搬到 Manual 精准 → 没用的词加否定。',
      when: '新品期 Auto 为主；成长期 Manual 精准为主。',
      case: 'Auto 跑出 "camping coffee maker" 出了 5 单 → 把它加进 Manual 精准，出价 $0.85，抢更靠前的位。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'Auto 自动', d: '让系统找词' }, { t: 'Manual 手动', d: '你指定词' }],
          [
            ['谁选词', 'Amazon', '你'],
            ['用途', '✓ 发现新词、测市场', '✓ 精准收割、控成本'],
            ['竞价控制', '粗（统一 bid）', '✓ 细（每词不同 bid）'],
            ['新人阶段', '第 1~2 周', '第 3 周起'],
            ['常见错误', '跑太久不管', '一开始就大量加词']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'm6-4', icon: '🎯', t: '匹配类型 Broad / Phrase / Exact', en: 'Match Types',
      one: '广泛 = 沾边就触发；词组 = 顺序不变；精准 = 几乎一模一样。',
      what: '匹配类型决定“买家搜的词和你投的词差多远时，广告还会出现”。',
      where: 'Manual 广告里，每个关键词单独设置。',
      how: '广泛用来拓量（配合否定词），精准用来收割。关键词加进去后一定要配否定词，否则钱会漏。',
      when: '每次加词时都要选。',
      case: '投 "coffee dripper"：广泛可能匹配到 "coffee maker drip"；精准只在搜 "coffee dripper" 时出现。',
      viz: function () {
        var rows = [
          ['Broad 广泛', 'coffee dripper', 'best coffee dripper for travel', '词序可变、可加词 → 流量大，需配否定'],
          ['Phrase 词组', 'coffee dripper', 'collapsible coffee dripper set', '必须包含完整词组，前后可加词'],
          ['Exact 精准', 'coffee dripper', 'coffee dripper', '几乎完全一致 → 流量小但转化高'],
          ['Negative 否定', 'coffee machine', '搜这个词不展示', '省钱的关键动作']
        ];
        var s = '<table class="en table"><thead><tr><th>类型</th><th>你投的词</th><th>会被匹配到的搜索词</th><th>说明</th></tr></thead><tbody>';
        rows.forEach(function (r) { s += '<tr><td><b>' + r[0] + '</b></td><td><code>' + r[1] + '</code></td><td>' + r[2] + '</td><td class="mut">' + r[3] + '</td></tr>'; });
        return s + '</tbody></table>';
      }
    },
    {
      id: 'm6-5', icon: '💰', t: '竞价 Bid 与预算 Budget', en: 'Bid & Budget',
      one: 'Bid = 一次点击你最多付多少；Budget = 每天最多花多少。',
      what: '广告按点击扣费（CPC），但通常<b>实际扣费低于你的出价</b>。预算花完，广告当天就不再展示。',
      where: 'Campaign 设置里的 Daily Budget；Ad Group / 关键词里的 Bid。',
      how: '新品保守起步：Bid 用系统建议价的中位数，预算 $10~$20/天，跑一周看数据再调。<b>不要一天改好几次</b>，每次改动至少观察 3 天。',
      when: '开广告时设定；之后每周微调一次。',
      case: '预算 $20/天，平均 CPC $0.7 → 一天约 28 次点击；若转化率 10%，约 2.8 单/天。',
      viz: function () {
        return VIZ.cards([
          { icon: '🎯', t: 'Bid 竞价', d: '单次点击最高出价\n建议从系统建议中位开始', badge: '按点击付' },
          { icon: '💳', t: 'Daily Budget', d: '每天花费上限\n花完当天停展示', badge: '控总账', bar: '#7B4FBE' },
          { icon: '📍', t: 'Placement 加价', d: '搜索结果顶部\n可额外加价 20~50%', badge: '进阶' },
          { icon: '⏳', t: '观察周期', d: '每次改动后\n至少看 3 天数据', badge: '纪律', bar: '#2E7D32' }
        ], { cols: 2, h: 118 });
      }
    },
    {
      id: 'm6-6', icon: '📐', t: 'ACOS 与 TACOS', en: 'ACOS',
      one: 'ACOS = 广告花费 ÷ 广告销售额。它必须低于你的毛利率才不亏。',
      what: 'ACOS 衡量广告效率；TACOS 衡量广告对整个店铺的依赖度。',
      where: 'Campaign Manager 列表里直接显示。',
      how: 'ACOS 30% 意思：每带来 $100 的广告销售额，花掉 $30 广告费。<b>盈亏线 = 你的毛利率</b>；毛利率 25% 时，ACOS 高于 25% 就是在亏（仅看广告本身）。',
      when: '每天看；每周决定是否加/减 bid。',
      case: '毛利率 25%：ACOS 20% = 赚钱；ACOS 45%（新品期常见）= 暂时亏，但换排名和评论，可接受一段时间。',
      viz: function () {
        return VIZ.cards([
          { icon: '✅', t: 'ACOS < 毛利率', d: '广告本身赚钱\n可以加大预算', badge: '加码', bar: '#2E7D32', fill: '#F1F8F2' },
          { icon: '⚠️', t: 'ACOS ≈ 毛利率', d: '打平，换排名和 Review\n新品期可接受', badge: '观察', fill: '#FFF9EC' },
          { icon: '🔻', t: 'ACOS > 毛利率', d: '每单都在亏\n降 bid / 加否定词', badge: '要处理', bar: '#E53935', fill: '#FFF3F3' },
          { icon: '📉', t: 'TACOS 下降', d: '自然单占比上升\n说明广告在起作用', badge: '健康信号', bar: '#2E7D32', fill: '#F1F8F2' }
        ], { cols: 2, h: 124 }) +
          '<div class="viznote">公式：ACOS = 广告花费 ÷ 广告销售额 × 100%　　TACOS = 广告花费 ÷ 总销售额 × 100%</div>';
      }
    },
    {
      id: 'm6-7', icon: '🔄', t: '广告优化循环', en: 'Optimization Loop',
      one: '跑数据 → 看搜索词报告 → 好词加精准、坏词加否定 → 调价。每 7 天一轮。',
      what: '广告不是设完就放着。核心动作只有一个：让钱只花在<b>能出单的词</b>上。',
      where: 'Advertising → Campaign Manager → Search Term Report（搜索词报告）。',
      how: '按下面的循环执行：出单 ≥ 2 且 ACOS 达标的词 → 搬进 Manual 精准；花了钱没单的词 → 加为否定词；长期不出单的词 → 降 bid 或暂停。',
      when: '每周固定一次（建议周一或周五）。',
      case: '"travel coffee dripper" 花 $12 出 0 单 → 加否定；"collapsible pour over" 花 $8 出 3 单 → 加到 Manual 精准并提价。',
      viz: function () {
        return VIZ.cycle([
          { t: '跑数据', d: 'Auto 先跑 7~14 天' },
          { t: '下载搜索词报告', d: 'Search Term Report' },
          { t: '挑词', d: '出单词 / 漏词' },
          { t: '好词 → Manual 精准', d: '单独出价抢位' },
          { t: '坏词 → 否定', d: '省下无效花费' },
          { t: '调 bid / 预算', d: '达标的加，超标的减' }
        ]);
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: 'ACOS 是 30%，表示什么？',
      opts: ['利润率为 30%', '每 $100 广告销售额花了 $30 广告费', '点击率是 30%', '转化率是 30%'], a: 1,
      why: 'ACOS = 广告花费 ÷ 广告销售额。它要低于毛利率才不亏。'
    },
    {
      k: 'single', q: 'Auto 自动广告最大的价值是什么？',
      opts: ['最便宜', '让 Amazon 自动匹配，用来发现新关键词', '不需要预算', '只在商品页展示'], a: 1,
      why: 'Auto 是“探词工具”，跑出数据后把好词搬进 Manual 精准。'
    },
    {
      k: 'find', view: 'sc', q: '要创建/管理广告活动，应该点哪个菜单？',
      hit: ['nav.inventory', 'nav.orders', 'nav.advertising', 'nav.payments'], target: 'nav.advertising',
      why: 'Advertising → Campaign Manager 是所有广告操作的入口。'
    },
    {
      k: 'order', q: '把广告优化的正确循环拖出来：',
      items: ['开 Auto 跑数据', '下载搜索词报告', '好词搬进 Manual 精准', '坏词加为否定词', '调整 bid 和预算'],
      why: '这就是每周固定要跑一遍的闭环，跑顺了 ACOS 会持续下降。'
    }
  ]
});
