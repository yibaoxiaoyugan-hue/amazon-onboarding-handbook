/* 模块 ① ② ③ */
MODULES.push({
  id: 'mmarket', num: '⑤', part: 'flow', icon: '🔍', title: '市场调研', en: 'Market Research',
  desc: '上架前先回答一个问题：这个市场，新手做得了吗？',
  lessons: [
    {
      id: 'm1-1', icon: '🏬', t: 'Amazon 是什么', en: 'What is Amazon',
      one: 'Amazon = 一个超大的线上超市。你是供货的人，Amazon 提供客流和仓配。',
      what: '买家来搜东西、比价、下单；卖家（你）把商品放上去卖。Amazon 负责流量、收银和（用 FBA 时）仓储配送。',
      where: '买家逛 amazon.com；卖家在 sellercentral.amazon.com（后台）操作。',
      how: '记住买卖两条线：<b>前台</b>是买家看到的商品页；<b>后台</b>是你每天操作的地方。',
      when: '任何时候。先分清“前台/后台”，后面所有内容都不会乱。',
      case: '你在 amazon.com 搜 "silicone spatula"，跳出来的几十个商品，每个都是一个卖家的 Listing。',
      viz: function () {
        return VIZ.flow([
          { icon: '🔎', t: '买家搜索关键词', d: 'silicone spatula' },
          { icon: '📋', t: '搜索结果页', d: '广告位 + 自然位' },
          { icon: '📄', t: '商品详情页 Listing', d: '标题/主图/五点/价格' },
          { icon: '🛒', t: '加购 → 下单', d: 'Add to Cart' },
          { icon: '📦', t: 'Amazon 发货', d: 'FBA 仓配' },
          { icon: '⭐', t: '收货 → 留评价', d: 'Review' }
        ], { dir: 'h' });
      }
    },
    {
      id: 'm1-2', icon: '📊', t: '市场调研看什么', en: 'What to Check',
      one: '看 6 个东西：需求、竞争、价格带、评分、Review 数、季节性。',
      what: '调研的目的不是“找最火的产品”，而是<b>找一个新手也有机会的缝隙</b>。',
      where: '前台搜索结果页 + 竞品商品页（本模块所有图都是模拟示意）。',
      how: '用下面的 6 张卡片逐项打勾，任一项踩红线就换品。',
      when: '选品阶段，一次约 30~60 分钟一个品类。',
      case: '硅胶铲：需求大，但前 10 名 Review 都 5000+、评分 4.6 → 新手硬碰硬很难，考虑更细分（如“儿童辅食硅胶铲”）。',
      viz: function () {
        return VIZ.cards([
          { icon: '📈', t: '需求量', d: '搜索量够不够大？\n主词月搜 > 1 万', badge: '越大越好', bar: '#2E7D32' },
          { icon: '🥊', t: '竞争度', d: '前排 Review 数\n>5000 = 很难打', badge: '红线', badgeFill: '#FFEBEE', bar: '#E53935' },
          { icon: '💵', t: '价格带', d: '找 $18~$35 主流带\n太低没利润', badge: '甜区' },
          { icon: '⭐', t: '评分', d: '前排均分 < 4.4\n说明痛点明显', badge: '机会', bar: '#2E7D32' },
          { icon: '💬', t: 'Review 结构', d: '看差评在抱怨什么\n那就是你的卖点', badge: '金矿' },
          { icon: '📅', t: '季节性', d: '圣诞/夏季品\n新手慎做', badge: '避开', badgeFill: '#FFEBEE', bar: '#E53935' }
        ], { cols: 3 });
      }
    },
    {
      id: 'm1-3', icon: '🔑', t: '关键词 = 需求', en: 'Keywords',
      one: '买家搜什么词，就是什么需求。关键词是所有运营动作的起点。',
      what: '关键词（Keyword）= 买家在搜索框输入的词。它决定了你的曝光、Listing 写法和广告投放。',
      where: '前台搜索框下拉联想、竞品标题与五点、后台 Brand Analytics（ABA）、第三方工具。',
      how: '收集 1 个核心词 + 10~20 个长尾词。判断三要素：<b>搜索量高 / 竞争度低 / 与产品高度相关</b>。',
      when: '选品、写 Listing、开广告——每一步都要回到关键词。',
      case: '"silicone spatula set" 是大词（流量大、贵、难），"heat resistant spatula for nonstick pans" 是长尾（便宜、精准、好切入）。',
      viz: function () {
        return VIZ.serp({ searchText: 'silicone spatula set' }) +
          '<div class="viz-gap"></div>' +
          VIZ.compare(
            [{ t: '大词 / 核心词', d: 'head term' }, { t: '长尾词', d: 'long-tail' }, { t: '不相关词' }],
            [
              ['例子', 'silicone spatula set', 'spatula for cast iron skillet', 'kitchen knife set'],
              ['搜索量', '很高', '中', '高但无关'],
              ['竞争', '很激烈', '较小', '—'],
              ['新手用法', 'Listing 里必须有，广告少量试', '广告主打，转化好', '加进否定词']
            ], { corner: '词的类型' });
      }
    },
    {
      id: 'm1-4', icon: '🥊', t: '竞品分析', en: 'Competitor Analysis',
      one: '看清楚对手凭什么排在前面，你就知道要补哪一课。',
      what: '挑 3~5 个排在前面的直接竞品，逐项拆：价格、评分、Review 数、主图、卖点、上架时间、BSR。',
      where: '搜索结果页前 20 名 + 每个竞品的商品页。',
      how: '做成一张表横向对比。重点看<b>差评</b>：差评里反复出现的问题，就是你的差异化卖点。',
      when: '确定一个细分方向之后，上架之前。',
      case: '三个竞品评分都在 4.3 以下，差评集中在“手柄发烫” → 你做“防烫手柄”并在主图/五点里明确展示。',
      viz: function () {
        return VIZ.compare(
          [{ t: '竞品 A', d: 'BSR #3 · 4.2★' }, { t: '竞品 B', d: 'BSR #11 · 4.4★' }, { t: '竞品 C', d: 'BSR #28 · 4.6★' }],
          [
            ['价格', '$21.99', '$18.50', '$26.90'],
            ['评分', '4.2', '4.4', '4.6'],
            ['Review 数', '3,201', '890', '210'],
            ['主要差评', '手柄发烫', '太小', '贵'],
            ['我的机会', '✓ 做防烫手柄', '✓ 做大号版本', '✗ 打不过']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'm1-5', icon: '🏆', t: 'BSR 与机会判断', en: 'Best Sellers Rank',
      one: 'BSR 是类目销量排名：数字越小，卖得越好。',
      what: 'BSR（Best Sellers Rank）显示在商品页的 Product information 里，是该商品在当前类目的销量排名，每小时更新。',
      where: '商品详情页往下翻 → Product information / Best Sellers Rank。',
      how: '经验值：BSR < 1,000 = 类目很热；1,000~5,000 = 有机会；> 20,000 = 需求偏小。',
      when: '判断这个市场“值不值得做”的最后一关。',
      case: '目标画像：BSR 1,000~5,000、评分 4.3 以下、价格 $18~$35、Review 差评集中 → 新手友好。',
      viz: function () {
        return VIZ.pp({
          highlights: [{ region: 'badge', num: 1, label: '① BSR 徽章 / 排名', dir: 'right' },
          { region: 'rating', num: 2, label: '② 评分 & Review 数', dir: 'right' },
          { region: 'price', num: 3, label: '③ 价格带', dir: 'right' }]
        });
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: '买家在 Amazon 搜索框里输入的词，对卖家来说叫什么？',
      opts: ['ASIN', '关键词 Keyword', 'SKU', 'Buy Box'], a: 1,
      why: '买家搜什么 = 什么需求。关键词贯穿选品、Listing 和广告。'
    },
    {
      k: 'single', q: '两个商品 BSR 分别是 800 和 18,000，哪个卖得更好？',
      opts: ['800', '18,000', '无法判断'], a: 0,
      why: 'BSR 数字越小 = 排名越靠前 = 卖得越好。'
    },
    {
      k: 'find', view: 'pp', q: '在商品页示意图中，点击「评分星级」所在的位置。',
      hit: ['title', 'rating', 'price', 'bullets', 'aplus'], target: 'rating',
      why: '星级 + ratings 数量在标题下方，是判断竞品强弱的第一眼指标。'
    },
    {
      k: 'order', q: '把市场调研的正确顺序拖出来：',
      items: ['选一个大类目', '收集关键词', '找出前排竞品', '对比 BSR/价格/评分', '判断能不能做'],
      why: '先定方向 → 再找需求词 → 再拆对手 → 最后决策。'
    }
  ]
});

MODULES.push({
  id: 'msource', num: '⑥', part: 'flow', icon: '📦', title: '选品与前期准备', en: 'Sourcing & Prep',
  desc: '选一个“小而稳”的品，算明白账，别踩合规的坑。',
  lessons: [
    {
      id: 'm2-1', icon: '🎯', t: '新手选品 5 原则', en: '5 Rules',
      one: '小、轻、不易碎、无合规风险、有利润空间。',
      what: '新手第一年不追求爆款，追求“不亏、不出事、能跑通流程”。',
      where: '这一步在电脑前完成，不需要后台。',
      how: '对着下面 5 张卡片逐项打勾，一项不符合就换品。',
      when: '选品阶段。',
      case: '折叠硅胶咖啡滤杯：小（折叠后 3cm）、轻（120g）、不怕摔、食品级硅胶有检测报告、售价 $19.99 有 25% 净利 → 全部符合。',
      viz: function () {
        return VIZ.cards([
          { icon: '📏', t: '小 & 轻', d: '体积小重量轻\nFBA 配送费低', badge: '省钱', bar: '#2E7D32' },
          { icon: '🛡️', t: '不易碎', d: '不用易碎泡沫\n降低破损差评', badge: '少售后' },
          { icon: '🚫', t: '非敏感品', d: '不带电池/液体/粉末\n不做儿童用品', badge: '红线', badgeFill: '#FFEBEE', bar: '#E53935' },
          { icon: '💵', t: '售价 $18~$35', d: '太低没利润\n太高转化慢', badge: '甜区' },
          { icon: '🔧', t: '有改进空间', d: '能做出差异化\n而不是纯抄', badge: '关键', bar: '#7B4FBE' }
        ], { cols: 3 });
      }
    },
    {
      id: 'm2-2', icon: '🧮', t: '成本与利润（最重要）', en: 'Profit Math',
      one: '售价 − 所有成本 = 利润。新手最容易只算采购价，然后白干。',
      what: '一个售价 $19.99 的商品，真正到手的钱要经过 6 道扣减。净利率建议 ≥ 15~20%。',
      where: '在 Excel 里做一张利润表（新人入职第一张表）。',
      how: '利润 = 售价 − 采购 − 头程 − FBA 配送费 − 平台佣金(8~15%) − 广告费 − 退货损耗。',
      when: '每谈一个供应商、每次调价、每次算广告预算时都要重算。',
      case: '售价 $19.99：采购 $4.2 + 头程 $0.8 + FBA $4.75 + 佣金 15%($3.0) + 广告 $2.0 + 损耗 $0.5 = $15.25 → 利润 $4.74（24%）。',
      viz: function () {
        return VIZ.stackBar([
          { t: '采购成本', v: 4.2, c: '#9AA3A8' },
          { t: '头程运费', v: 0.8, c: '#B7BFC4' },
          { t: 'FBA 配送费', v: 4.75, c: '#FF9900' },
          { t: '平台佣金 15%', v: 3.0, c: '#7B4FBE' },
          { t: '广告费', v: 2.0, c: '#146EB4' },
          { t: '退货损耗', v: 0.5, c: '#E53935' },
          { t: '净利润', v: 4.74, c: '#2E7D32' }
        ], { title: '售价 $19.99 拆开看：每一块钱去哪了' });
      }
    },
    {
      id: 'm2-3', icon: '🏭', t: '供应链与打样', en: 'Supply Chain',
      one: '找工厂 → 询价 → 打样 → 确认样品 → 大货 → 验货 → 发货。',
      what: '供应链决定你的成本、质量和交期。新手常见坑：只看价格不看交期，导致断货。',
      where: '1688 / 阿里国际 / 展会 / 现有供应商。',
      how: '同时问 3~5 家，比较：<b>单价 + MOQ（最小起订量）+ 交期 + 是否可定制 + 账期</b>。样品必须自己拿到手确认。',
      when: '确定产品后、下单前。',
      case: '报价单：A 厂 $4.2 / MOQ 500 / 20 天；B 厂 $3.8 / MOQ 2000 / 45 天。新手应选 A——少压货、快返单。',
      viz: function () {
        return VIZ.flow([
          { icon: '🔎', t: '找供应商', d: '1688 / 工厂 / 展会，问 3~5 家' },
          { icon: '💬', t: '询价 & 比价', d: '单价 · MOQ · 交期 · 账期' },
          { icon: '📦', t: '打样', d: '付样品费，亲自确认品质' },
          { icon: '✅', t: '确认大货', d: '签合同，付 30% 定金' },
          { icon: '🏭', t: '生产 & 验货', d: '出货前验货，拍照留证' },
          { icon: '🚢', t: '头程发货', d: '空运快 / 海运便宜' }
        ], { dir: 'h' });
      }
    },
    {
      id: 'm2-4', icon: '⚠️', t: '合规与认证', en: 'Compliance',
      one: '带电池、液体、粉末、儿童用品 = 敏感品，新手先绕开。',
      what: '不同类目需要不同认证。没有证书，轻则下架，重则账户受限。',
      where: '问供应商要证书；需要审核的类目后台会提示 Approval Required。',
      how: '对照下表确认你要的证书，并要求供应商提供<b>有效期内的原件</b>。',
      when: '下单大货之前（证书办理要 1~4 周）。',
      case: '食品级硅胶滤杯：需要 FDA（美国）/ LFGB（欧盟）食品接触检测报告 → 让工厂提供并自己留档。',
      viz: function () {
        return VIZ.cards([
          { icon: '🇺🇸', t: 'FDA', d: '食品接触材料\n（厨具、餐具）', badge: '美站常用' },
          { icon: '🇪🇺', t: 'CE / LFGB', d: '欧盟市场准入', badge: '欧站必备' },
          { icon: '📡', t: 'FCC', d: '带无线/蓝牙\n电子产品', badge: '红线', badgeFill: '#FFEBEE', bar: '#E53935' },
          { icon: '🧸', t: 'CPC', d: '儿童玩具/用品\n新手别碰', badge: '红线', badgeFill: '#FFEBEE', bar: '#E53935' },
          { icon: '🔋', t: 'UN38.3 / UL', d: '含锂电池或电器', badge: '红线', badgeFill: '#FFEBEE', bar: '#E53935' },
          { icon: '📄', t: '检测报告留档', d: '被抽查时\n24h 内要能提交', badge: '必做', bar: '#7B4FBE' }
        ], { cols: 3 });
      }
    },
    {
      id: 'm2-5', icon: '🏷️', t: '品牌、商标与 UPC', en: 'Brand & GTIN',
      one: '有商标 → 品牌备案 → 才有 A+、旗舰店、防跟卖。',
      what: 'Brand Registry（品牌备案）需要已申请/注册的商标（TM 或 R 标）。UPC/EAN 是上架用的条码，也可申请 GTIN 豁免。',
      where: '商标由服务商代申请；备案在后台 Brand Registry 页面。',
      how: '按流程走：注册商标 → 拿到申请号 → 后台备案 → 解锁 A+ / Sponsored Brands / 旗舰店 / 防跟卖工具。',
      when: '项目启动就办（商标下证要几个月，先用 TM 申请号备案）。',
      case: '先注册 BrewBuddy 商标 → 备案成功 → 可以上传 A+ 图文，转化率一般能提升 5%~10%。',
      viz: function () {
        return VIZ.flow([
          { icon: '✍️', t: '注册商标', d: '找服务商，美国站约 1~3 个月出申请号' },
          { icon: '📨', t: '拿到 TM 申请号', d: '不用等下证即可提交备案' },
          { icon: '✅', t: '后台品牌备案', d: 'Brand Registry 验证' },
          { icon: '🎁', t: '解锁能力', d: 'A+ 图文 / 品牌旗舰店 / 品牌推广广告 / 防跟卖' }
        ]);
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: '下面哪一项不是新手选品应该优先避开的特征？',
      opts: ['体积小重量轻', '含锂电池', '儿童玩具类目', '强季节性（如圣诞装饰）'], a: 0,
      why: '小轻产品 FBA 费用低、头程便宜，是新手最该优先的特征。'
    },
    {
      k: 'single', q: '售价 $29.99，采购 $6，FBA 配送费 $6.5，佣金 15%，广告 $3，头程 $1.5。利润约是多少？',
      opts: ['$8.5', '$17.5', '$12.5', '$3.0'], a: 0,
      why: '29.99 − 6 − 6.5 − 4.5（佣金）− 3 − 1.5 ≈ $8.49，净利率约 28%，健康。'
    },
    {
      k: 'order', q: '把供应链的正确顺序拖出来：',
      items: ['找供应商询价', '打样并确认样品', '付定金下大货', '生产完成后验货', '头程发货到 FBA'],
      why: '样品没确认就下大货，是新手最贵的错误。'
    }
  ]
});

MODULES.push({
  id: 'mlisting', num: '⑦', part: 'flow', icon: '📝', title: 'Listing（商品页）', en: 'Listing',
  desc: '标题、主图、五点、A+、关键词——买家看到的一切都在这里。',
  lessons: [
    {
      id: 'm3-1', icon: '🆔', t: 'Listing / ASIN / SKU 分清楚', en: 'IDs',
      one: 'ASIN 是 Amazon 给的身份证，SKU 是你自己编的编号。',
      what: 'Listing = 一个商品在 Amazon 上的完整页面。它由三个编号串起来：ASIN（平台）、SKU（你）、FNSKU（FBA 仓内）。',
      where: 'ASIN 在前台商品页 URL 和 Product information 里；SKU/FNSKU 在后台 Inventory。',
      how: '跟同事沟通时说 ASIN；写表格和贴标签时用 SKU / FNSKU。',
      when: '上架、对表、查数据、贴 FBA 标签时。',
      case: 'ASIN：B0C8XAMPLE（全站唯一，谁都能查）；SKU：BB-DRIP-BLK（你自己定）；FNSKU：X001ABC123（贴标签用）。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'ASIN', d: '平台身份证' }, { t: 'SKU', d: '你的内部编号' }, { t: 'FNSKU', d: 'FBA 仓内编号' }],
          [
            ['谁给的', 'Amazon 自动生成', '你自己编', 'Amazon 生成（FBA）'],
            ['位数', '10 位字母数字', '自定义', 'X00 开头'],
            ['在哪看', '前台页面 / URL', '后台 Inventory', 'FBA 商品标签'],
            ['能改吗', '✗ 不能', '✓ 能', '✗ 不能'],
            ['用途', '沟通、查竞品', '内部管理、报表', '入库、贴标']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'm3-2', icon: '📰', t: 'Title 标题怎么写', en: 'Title',
      one: '品牌 + 核心关键词 + 关键特性 + 规格 + 使用场景。',
      what: '标题是<b>权重最高的搜索字段</b>，也决定买家第一眼买不买。',
      where: '后台 Catalog / Inventory → Edit → Product Title。',
      how: '按公式填：品牌 → 核心词 → 材质/特性 → 尺寸/数量 → 场景。首字母大写，<b>不要全大写、不堆词、不写促销语</b>（如 Best / Sale / Free Shipping）。',
      when: '上架时，以及换季/改卖点时调整（改前先备份）。',
      case: 'BrewBuddy Collapsible Coffee Dripper, Food-Grade Silicone Pour Over Set with Stainless Stand, Travel Camping & Office, Black',
      viz: function () {
        var b = [];
        var segs = [
          ['BrewBuddy', '#232F3E', '品牌'],
          ['Collapsible Coffee Dripper', '#FF9900', '核心关键词'],
          ['Food-Grade Silicone', '#146EB4', '材质/特性'],
          ['with Stainless Stand', '#7B4FBE', '规格/配件'],
          ['Travel Camping & Office', '#2E7D32', '使用场景'],
          ['Black', '#9AA3A8', '变体属性']
        ];
        var x = 30, y = 70;
        segs.forEach(function (s, i) {
          var w = VIZ.esc(s[0]).length * 7.4 + 24;
          b.push('<div class="tseg" style="background:' + s[1] + '">' + VIZ.esc(s[0]) + '<span>' + s[2] + '</span></div>');
        });
        return '<div class="titlebar">' + b.join('<i>＋</i>') + '</div>' +
          '<div class="viznote">✅ 可以：首字母大写、用数字和单位、把核心词放前 80 字符　　❌ 禁止：全大写、堆砌重复词、促销词（Sale/Best/Free）、表情符号</div>';
      }
    },
    {
      id: 'm3-3', icon: '🖼️', t: '主图与 7 张图', en: 'Images',
      one: '主图纯白底，商品占 85%，长边 ≥ 1000px（可放大）。',
      what: '买家看不到实物，图片就是产品本身。主图影响点击，辅图影响转化。',
      where: '后台 Edit → Images；图片违规会在 Catalog 里被拒。',
      how: '7 张图的固定套路：主图 → 场景 → 细节 → 尺寸 → 对比 → 使用 → 包装。主图<b>必须纯白底 RGB(255,255,255)</b>、无水印无文字、商品占画面 85%。',
      when: '上架前，以及发现转化率明显低于类目均值时。',
      case: '主图：白底滤杯正视图；图2：露营场景冲咖啡；图3：硅胶厚度特写；图4：折叠后尺寸对比硬币；图5：与普通滤杯对比；图6：清洗示意；图7：包装盒。',
      viz: function () {
        var s = '';
        var names = ['主图 白底', '场景图', '细节图', '尺寸图', '对比图', '使用图', '包装图'];
        var notes = ['必须 255 白底', '生活场景', '放大看材质', '标具体尺寸', '和竞品/旧款比', '怎么用', '含什么'];
        for (var i = 0; i < 7; i++) {
          var x = 24 + i * 124;
          s += '<div class="imgslot' + (i === 0 ? ' main' : '') + '"><div class="ph">' + (i === 0 ? '📷' : '🖼️') + '</div><b>' + names[i] + '</b><span>' + notes[i] + '</span>' + (i === 0 ? '<em>①</em>' : '') + '</div>';
        }
        return '<div class="imggrid">' + s + '</div>' +
          '<div class="viznote">主图技术规格：长边 ≥ 1000px（支持放大镜）· 纯白 RGB(255,255,255) · 商品占 85% · 无水印/文字/边框 · 建议 2000px 以上</div>';
      }
    },
    {
      id: 'm3-4', icon: '5️⃣', t: '五点描述 Bullet Points', en: 'Bullets',
      one: '5 个点，每个点只讲一个卖点，前 2 行最重要。',
      what: '标题下方的 5 条要点，是买家决定是否下单的核心说服区。',
      where: '后台 Edit → Product Description / Bullet Points。',
      how: '写法：<b>大写引导词 + 具体说明</b>（带数字、材质、场景）。第 1、2 点放最强卖点和差异化，避免重复标题。',
      when: '上架时；差评集中出现某问题时，针对性补一条。',
      case: '差评都说“手柄发烫” → 第 1 点改成：ANTI-SCALD HANDLE — 加长硅胶手柄，实测 600°F 不导热。',
      viz: function () {
        return VIZ.pp({
          bullets: ['防烫加长手柄：一体成型硅胶，600°F 不导热', '食品级硅胶：FDA 认证，无异味，可接触热水', '折叠仅 3cm：配收纳袋，露营通勤随手带走', '不锈钢支架：稳固不摇晃，适配多数杯口', '一冲即净：无死角设计，可洗碗机清洗'],
          highlights: [{ region: 'bullets', num: 1, label: '① 五点描述：5 个卖点', dir: 'right' },
          { region: 'title', num: 2, label: '② 标题', dir: 'left' },
          { region: 'img', num: 3, label: '③ 主图', dir: 'below' }]
        });
      }
    },
    {
      id: 'm3-5', icon: '➕', t: 'A+ 页面与品牌故事', en: 'A+ Content',
      one: '品牌备案后才能用的富图文模块，能把转化率提升 5%~10%。',
      what: 'A+ Content 位于五点下方的“From the brand”区域，用图文模块讲品牌故事、参数表、对比表。',
      where: '后台 Advertising → A+ Content Manager（创建后需关联 ASIN）。',
      how: '选模板 → 填图+文 → 应用到 ASIN → 等待审核（通常 3~7 天）。',
      when: '品牌备案完成、Listing 上线后立刻补。',
      case: '用“模块对比表”把自家 3 个型号横向对比，减少买家犹豫，也能顺带推高客单价。',
      viz: function () {
        return VIZ.pp({
          highlights: [{ region: 'aplus', num: 1, label: '① A+ 图文区（需品牌备案）', dir: 'above' },
          { region: 'reviews', num: 2, label: '② 评价区', dir: 'below' }]
        });
      }
    },
    {
      id: 'm3-6', icon: '🔍', t: '后台关键词 Search Terms', en: 'Backend Keywords',
      one: '把标题里放不下的词，塞进后台 Search Terms（不用重复标题已有词）。',
      what: '买家看不到的隐藏关键词字段，但会被搜索索引。它是免费的流量补充。',
      where: '后台 Inventory → Edit → Keywords → Search Terms（部分类目还有 Subject Matter 等字段）。',
      how: '总长 ≤ 249 字符，<b>词与词用空格分隔</b>，不要加逗号/引号，不要重复标题和五点里已经出现的词，不要写竞品品牌名。',
      when: '上架时填一次；广告跑出新的高转化词后回来补充。',
      case: '标题已有 "collapsible coffee dripper" → 后台就补：pour over kit travel camping backpacking reusable filter cone cup',
      viz: function () {
        return VIZ.sc({
          active: 'nav.catalog', pageTitle: 'Edit Product Info · Keywords', btnText: 'Save and Finish',
          heads: ['字段', '内容（示意）', '字符数', '状态', '操作'],
          highlights: [{ region: 'nav.catalog', num: 1, label: '① Catalog → 找到商品 Edit', dir: 'right' },
          { region: 'main.table', num: 2, label: '② 关键词字段在这里填', dir: 'above' }]
        });
      }
    },
    {
      id: 'm3-7', icon: '🌳', t: '类目节点与变体', en: 'Category & Variations',
      one: '类目选错 = 流量错；变体是把同款不同色/尺寸聚在一起。',
      what: '类目节点决定了你能在哪个 BSR 榜排名、能参加哪些活动。变体（Variation）让买家在同一页面切换颜色/尺寸，共享 Review。',
      where: '后台 Edit → Product Category；Catalog → Manage Variations。',
      how: '上架前先用核心词去前台看同类商品放在哪个类目，跟着主流放。变体用“父体-子体”结构，主题只能是颜色/尺寸/款式等平台允许的组合。',
      when: '上架时；发现 BSR 榜不对或需要合并同款时。',
      case: '滤杯有黑色/米色 → 做一个父体，两个子体（B0C8XAMPLE1 / B0C8XAMPLE2），Review 合并计算，转化更快。',
      viz: function () {
        return VIZ.tree('父体 Parent（虚拟，不上架）',
          [{ t: '子体 A：黑色', kids: ['ASIN 1', 'SKU-BLK', 'FNSKU X001'] },
          { t: '子体 B：米色', kids: ['ASIN 2', 'SKU-CRM', 'FNSKU X002'] },
          { t: '子体 C：2 件装', kids: ['ASIN 3', 'SKU-2PK', 'FNSKU X003'] }]);
      }
    }
  ],
  quiz: [
    {
      k: 'single', q: 'ASIN 是什么？',
      opts: ['你自己编的商品编号', 'Amazon 给商品的 10 位身份证', 'FBA 仓库地址', '广告活动 ID'], a: 1,
      why: 'ASIN 全站唯一、前台可见，用来沟通和查竞品；SKU 才是你自己编的。'
    },
    {
      k: 'find', view: 'pp', q: '点击商品页里「五点描述 Bullet Points」的位置。',
      hit: ['title', 'rating', 'price', 'bullets', 'cart'], target: 'bullets',
      why: '五点在标题下方、A+ 上方，是转化的核心说服区。'
    },
    {
      k: 'single', q: '主图背景必须是？',
      opts: ['任意浅色', '纯白 RGB(255,255,255)', '品牌色', '生活场景'], a: 1,
      why: '主图必须纯白底、商品占 85%、无水印文字，否则会被拒或影响点击。'
    }
  ]
});
