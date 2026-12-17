/* 模块 ⑦ ⑧ ⑨ */
MODULES.push({
  id: 'mafter', num: '⑫', part: 'flow', icon: '🧾', title: '出单以后', en: 'After the Order',
  desc: '订单怎么走、数据怎么看、差评怎么处理。',
  lessons: [
    {
      id: 'm7-1', icon: '🚦', t: '一单货的完整旅程', en: 'Order Journey',
      one: '下单 → Amazon 拣货 → 发货 → 送达 → 14 天后结算 → 买家留评。',
      what: 'FBA 订单绝大部分由 Amazon 自动完成，你只需要盯住异常（退款、退货、缺货）。',
      where: 'Orders → Manage Orders，看订单状态列。',
      how: '记住状态词：Pending（待确认）→ Unshipped（未发货）→ Shipped（已发货）→ Delivered（已送达）。',
      when: '每天看一眼有无卡在 Pending 的订单。',
      case: '买家周一 10:00 下单 → 当天 Shipped → 周三 Delivered → 14 天后这笔钱进入 Payments 余额。',
      viz: function () {
        return VIZ.flow([
          { icon: '🛒', t: '买家下单', d: 'Orders 状态：Pending' },
          { icon: '📦', t: 'Amazon 拣货打包', d: 'Unshipped → Shipped' },
          { icon: '🚚', t: '配送中', d: '买家可查物流' },
          { icon: '✅', t: '已送达', d: 'Delivered' },
          { icon: '💰', t: '14 天后结算', d: '进入 Payments 余额' },
          { icon: '⭐', t: '买家留评价', d: 'Review / Feedback' }
        ], { dir: 'h' });
      }
    },
    {
      id: 'm7-2', icon: '📋', t: 'Orders 页面怎么用', en: 'Manage Orders',
      one: '看订单、处理退款退货、回复买家消息（必须 24 小时内）。',
      what: '订单管理 + 售后 + 客服的集中入口。买家消息超时会直接影响绩效指标。',
      where: 'Orders → Manage Orders / Manage Returns / Buyer-Seller Messages。',
      how: 'FBA 订单不用你发货，但<b>退款申请、退货、买家消息必须自己处理</b>。遇到差评先通过消息礼貌解决。',
      when: '每天至少一次，尤其是买家消息。',
      case: '买家留言“尺寸太大” → 24h 内回复道歉 + 说明退换流程 → 避免留下 1 星 Feedback。',
      viz: function () {
        return VIZ.sc({
          active: 'nav.orders', pageTitle: 'Manage Orders', btnText: 'Order Reports',
          heads: ['订单号', '商品 / ASIN', '金额', '状态', '日期'],
          kpi: [['今日订单', '138'], ['待处理', '6'], ['买家消息', '2']],
          highlights: [{ region: 'nav.orders', num: 1, label: '① Orders → Manage Orders', dir: 'right' },
          { region: 'main.table', num: 2, label: '② 订单列表（看状态列）', dir: 'above' }]
        });
      }
    },
    {
      id: 'm7-3', icon: '📈', t: '看懂销售数据', en: 'Sessions & CVR',
      one: 'Sessions 是进店人数，CVR 转化率是成交比例。销量 = Sessions × CVR。',
      what: '所有运营动作最终都落到这两个数：<b>流量够不够</b>、<b>转化好不好</b>。',
      where: 'Reports → Business Reports → Detail Page Sales and Traffic。',
      how: 'CVR = 订单数 ÷ Sessions。类目正常 10%~15%。低于 8% 说明 Listing/价格/ review 有问题；流量低说明曝光或关键词有问题。',
      when: '每天看趋势，每周做对比。',
      case: '昨天 1,200 Sessions，138 单 → CVR 11.5%，健康。若降到 6% → 先看是不是新增了差评或被跟卖。',
      viz: function () {
        return VIZ.funnel([
          { t: 'Sessions 访客 1,200', d: '看到你的人数', color: '#146EB4' },
          { t: 'Page Views 浏览 1,860', d: '平均看 1.55 页', color: '#3A7CA5' },
          { t: 'Add to Cart 加购 210', d: '加购率 17.5%', color: '#FF9900' },
          { t: 'Orders 订单 138', d: 'CVR 11.5% ✓', color: '#2E7D32' }
        ]);
      }
    },
    {
      id: 'm7-4', icon: '⭐', t: 'Review 与 Feedback', en: 'Review vs Feedback',
      one: 'Review 评商品（影响转化），Feedback 评服务（影响账户健康）。',
      what: '两者完全不同，但新手常混。差评要分清是“产品问题”还是“物流/服务问题”。',
      where: 'Review 在商品页；Feedback 在 Performance → Feedback。',
      how: '合规索评只能用后台 <b>Request a Review</b>（订单后 5~30 天内一次）；严禁刷评、返现换好评、诱导好评。',
      when: '每天看新评价；出现 3 星以下要立刻分析原因。',
      case: '买家 3 星抱怨“以为是玻璃的” → 产品没问题，是主图/五点没说清材质 → 改图改文案，而不是去求买家改评。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'Review 商品评价', d: '针对商品' }, { t: 'Feedback 店铺反馈', d: '针对服务' }],
          [
            ['在哪看', '商品页星级区', 'Performance → Feedback'],
            ['影响', '转化率 CVR', '账户健康 ODR'],
            ['能否删除', '✗ 一般不能', '符合条件可申请移除'],
            ['合规索评', '✓ Request a Review', '✓ 服务好自然有'],
            ['红线', '✗ 刷评/返现换好评', '✗ 骚扰买家']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'm7-5', icon: '🔁', t: '退货与库存补货', en: 'Returns & Restock',
      one: '可售天数 = 可售数量 ÷ 日均销量。断货 = 排名暴跌。',
      what: '退货率高会拉低利润并触发绩效；断货会让辛苦养起来的排名一夜归零。',
      where: 'Orders → Manage Returns；Inventory → Restock Inventory。',
      how: '补货提前量 = 生产天数 + 头程天数 + 入仓天数。海运 35~45 天，所以<b>可售天数低于 45 天就要下单</b>。',
      when: '每天看库存；每周看一次补货建议。',
      case: '日销 20 件、可售 500 件 → 25 天。海运补货要 40 天 → 现在已经晚了，必须空运补一批应急。',
      viz: function () {
        return VIZ.timeline([
          { t: '第 0 天 下单', d: '付定金' }, { t: '第 15 天 生产完', d: '验货' },
          { t: '第 20 天 装柜', d: '海运开船' }, { t: '第 55 天 到港', d: '清关' },
          { t: '第 62 天 入仓', d: '开始上架' }
        ]) + '<div class="viznote">⚠️ 从上一条 Timeline 可以看出：海运补货全程约 60 天，所以「可售天数 < 60 天」就得启动补货，否则必然断货。</div>';
      }
    },
    {
      id: 'm7-6', icon: '↩️', t: '退货率怎么排查', en: 'Return Rate',
      one: '退货率突然升高，通常是：描述不符 > 质量问题 > 物流破损。',
      what: '退货率一般 3%~8%；类目不同差异大。超过 10% 必须立刻排查。',
      where: 'Orders → Manage Returns + Business Reports 里的退货数据。',
      how: '看退货原因分布：如果是“与描述不符”，改 Listing；如果是“质量问题”，找工厂；如果是“破损”，改包装。',
      when: '每周一次；新品上架第一个月重点关注。',
      case: '退货原因 60% 是 "Item not as described" → 主图没体现真实尺寸 → 补一张带参照物的尺寸图。',
      viz: function () {
        return VIZ.cards([
          { icon: '📝', t: '描述不符', d: '改主图 / 五点 / 尺寸图\n补真实参照物', badge: '最常见', bar: '#E53935' },
          { icon: '🔧', t: '质量问题', d: '找工厂整改\n暂停广告', badge: '严重', bar: '#E53935' },
          { icon: '📦', t: '运输破损', d: '加强包装\n气泡 / 硬盒', badge: '可改善' },
          { icon: '📏', t: '尺寸问题', d: '尺寸图 + 尺码表\n写明单位', badge: '可改善' }
        ], { cols: 2, h: 116 });
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: 'Sessions 1,000，订单 100 单，CVR 转化率是多少？',
      opts: ['1%', '10%', '100%', '无法计算'], a: 1,
      why: 'CVR = 订单数 ÷ Sessions = 100 ÷ 1000 = 10%，属于健康区间。'
    },
    {
      k: 'single', q: 'Review 和 Feedback 的区别是？',
      opts: ['完全一样', 'Review 评商品（影响转化），Feedback 评服务（影响账户健康）', 'Review 只针对物流', 'Feedback 不能删除'], a: 1,
      why: 'Review 影响买家买不买，Feedback 影响你的账户健康分。'
    },
    {
      k: 'find', view: 'sc', q: '要处理退款和回复买家消息，应该去哪个菜单？',
      hit: ['nav.catalog', 'nav.orders', 'nav.reports', 'nav.performance'], target: 'nav.orders',
      why: 'Orders → Manage Returns / Buyer-Seller Messages，买家消息必须 24 小时内回复。'
    }
  ]
});

MODULES.push({
  id: 'mdaily', num: '⑬', part: 'flow', icon: '📊', title: '日常运营与异常处理', en: 'Daily Ops',
  desc: '每天看什么、发现异常怎么查、新人前两个月的节奏。',
  lessons: [
    {
      id: 'm8-1', icon: '☀️', t: '每天 10 分钟早读清单', en: 'Daily Checklist',
      one: 'Performance → Orders → Inventory → Advertising → Reports，走完一遍。',
      what: '运营不是“想到什么做什么”，而是每天固定检查同样的几件事，才能第一时间发现异常。',
      where: 'Seller Central（后台地图模块可以逐项对照）。',
      how: '按下面 6 项打勾，任何一项变红就进入排查流程。',
      when: '每天上班第一件事（10 分钟）。',
      case: '早上发现库存只剩 12 天销量 → 立刻下补货单，避免下周断货。',
      viz: function () {
        var items = [
          ['🛡️', 'Performance 绩效', '有没有红色警告 / 账户健康是否 Good'],
          ['🧾', 'Orders 订单', '退款、退货、买家消息（24h 内回）'],
          ['📦', 'Inventory 库存', '可售天数 < 45 天就补货'],
          ['📣', 'Advertising 广告', '花费是否超预算、ACOS 是否异常'],
          ['📊', 'Reports 数据', 'Sessions 和 CVR 有没有明显波动'],
          ['⭐', '新评价', '3 星以下立刻分析原因']
        ];
        var s = '<ol class="checklist" data-checklist="daily">';
        items.forEach(function (it, i) {
          s += '<li><label><input type="checkbox" data-ck="daily-' + i + '"><span class="ic">' + it[0] + '</span><b>' + it[1] + '</b><span class="mut">' + it[2] + '</span></label></li>';
        });
        return s + '</ol>';
      }
    },
    {
      id: 'm8-2', icon: '📟', t: '核心指标看板', en: 'KPI Board',
      one: '每天只看 8 个数：销量、Sessions、CVR、ACOS、可售、健康分、Buy Box、评分。',
      what: '指标太多会看花眼。新人只需要盯这 8 个，其他指标都是它们的细分。',
      where: 'Reports + Advertising + Performance 拼起来看。',
      how: '把这张卡片截图设为电脑壁纸，每天对照。',
      when: '每天。',
      case: 'Sessions 涨了但销量没涨 → 一定是转化率掉了（价格/差评/断货），而不是没流量。',
      viz: function () {
        return VIZ.cards([
          { icon: '🛒', t: 'Units 销量', d: '今天 / 昨天 / 7 天平均', badge: '138 件', bar: '#2E7D32' },
          { icon: '👀', t: 'Sessions 访客', d: '流量入口宽不宽', badge: '1,204', bar: '#146EB4' },
          { icon: '🎯', t: 'CVR 转化率', d: '健康 10%~15%', badge: '11.5%', bar: '#146EB4' },
          { icon: '📣', t: 'ACOS', d: '要低于毛利率', badge: '26%', bar: '#FF9900' },
          { icon: '📦', t: '可售天数', d: '<45 天要补货', badge: '58 天', bar: '#7B4FBE', fill: '#FFF9EC' },
          { icon: '🛡️', t: '账户健康', d: 'ODR < 1%', badge: 'Good', bar: '#2E7D32' },
          { icon: '🏆', t: 'Buy Box 占比', d: '低于 95% 要查跟卖', badge: '100%', bar: '#2E7D32' },
          { icon: '⭐', t: '评分', d: '低于 4.3 影响转化', badge: '4.5', bar: '#FF9900' }
        ], { cols: 4, h: 104 });
      }
    },
    {
      id: 'm8-3', icon: '🩺', t: '销量掉了怎么排查', en: 'Troubleshooting',
      one: '先判断：是流量少了，还是转化率低了。这决定完全不同的处理方式。',
      what: '销量 = Sessions × CVR。任何下降必然来自其中一项，用排除法定位。',
      where: 'Reports → Business Reports（按 ASIN 看 Sessions 和 CVR）。',
      how: '① Sessions 跌但 CVR 正常 → 流量问题（排名/广告预算/曝光）；② Sessions 正常但 CVR 跌 → 转化问题（价格/差评/断货/跟卖/Listing 被改）。',
      when: '销量连续 2~3 天异常时。',
      case: 'Sessions 从 1,200 掉到 700，CVR 还是 11% → 说明人没进来：查关键词排名是否下滑、广告预算是否提前花完。',
      viz: function () { return VIZ.decision(); }
    },
    {
      id: 'm8-4', icon: '📑', t: 'Business Reports 怎么用', en: 'Business Reports',
      one: 'Reports → Business Reports → Detail Page Sales and Traffic，按 ASIN 看流量和转化。',
      what: '这是最常用的一张表：每个 ASIN 的 Sessions、Page Views、转化率、销量，可按天/周/月看。',
      where: 'Reports → Business Reports。新人必看：Detail Page Sales and Traffic (by Child Item)。',
      how: '导出成 Excel，做一张“ASIN × 日期”的透视表，看趋势比看单天数字有用得多。',
      when: '每周一看上周数据；每月做一次汇总。',
      case: '把 3 个 ASIN 的 CVR 做成折线，发现 B 款从 12% 掉到 7% → 对应日期正好来了一条 1 星差评。',
      viz: function () {
        return VIZ.sc({
          active: 'nav.reports', pageTitle: 'Business Reports', btnText: 'Download',
          heads: ['报表名称', '维度', '粒度', '更新', '下载'],
          kpi: [['昨日 Sessions', '1,204'], ['转化率', '11.4%'], ['销量', '138']],
          highlights: [{ region: 'nav.reports', num: 1, label: '① Reports', dir: 'right' },
          { region: 'main.table', num: 2, label: '② Detail Page Sales and Traffic', dir: 'above' }]
        });
      }
    },
    {
      id: 'm8-5', icon: '🗓️', t: '新人前两个月的节奏', en: 'First 60 Days',
      one: '第 1 周看懂后台，第 2 周上架，第 3~4 周跑广告，第 2 个月做优化和补货。',
      what: '给新人一条清晰的时间线，避免“什么都想学，什么都没做”。',
      where: '配合本手册的 8 个模块按顺序走。',
      how: '每周一个主题，跟着下面的 Timeline，学完对应模块再做练习。',
      when: '入职当天就开始。',
      case: '第 1 周目标：能独立说出 9 个后台菜单的作用，能在 Inventory 里找到任意一个 SKU。',
      viz: function () {
        return VIZ.timeline([
          { t: '第 1 周', d: '看懂后台 + Listing 结构' },
          { t: '第 2 周', d: '上架 + 发第一批 FBA' },
          { t: '第 3~4 周', d: '开广告 + 看数据' },
          { t: '第 2 个月', d: '优化 + 补货 + 处理差评' }
        ]);
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: '销量突然下降，第一步应该做什么？',
      opts: ['立刻降价', '先判断是 Sessions 流量下降还是 CVR 转化率下降', '立刻加大广告预算', '重新上架'],
      a: 1, why: '销量 = Sessions × CVR。先定位是哪一项，才能对症下药，否则容易乱花钱。'
    },
    {
      k: 'single', q: '可售 900 件，日均销量 20 件，按海运补货需要 40 天，现在应该？',
      opts: ['不急，还有 45 天', '立刻下单补货', '等卖完再说', '改成自发货'], a: 1,
      why: '可售天数 900÷20 = 45 天，只比补货周期多 5 天，缓冲太薄，必须现在下单。'
    },
    {
      k: 'find', view: 'sc', q: '想按 ASIN 看流量和转化率，应该点哪个菜单？',
      hit: ['nav.inventory', 'nav.reports', 'nav.advertising', 'nav.home'], target: 'nav.reports',
      why: 'Reports → Business Reports → Detail Page Sales and Traffic。'
    }
  ]
});

MODULES.push({
  id: 'msim', num: '⑭', part: 'flow', icon: '🧩', title: '运营场景训练', en: 'Scenario Training',
  type: 'train',
  desc: '5 个真实运营场景一步步做决策 + 一个产品走完全流程。重点训练「发现问题 → 拆解指标 → 找原因 → 判断 → 采取行动」。',
  lessons: [],
  quiz: []
});
