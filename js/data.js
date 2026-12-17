/* 基础数据：后台菜单 / 中英词汇与缩写 / 常用工具网站 / 模拟实战 / 模块容器 */
window.MODULES = [];
window.AMZ = {};

/* ===== Seller Central 后台菜单（按新人找东西的顺序排） ===== */
AMZ.scMenu = [
  {
    id: 'home', en: 'Home', cn: '首页', icon: '🏠', region: 'nav.home',
    what: '一进后台看到的“仪表盘”：今天卖了多少、有没有待处理事项、账户是否健康。',
    when: '每天上班第一眼 —— 先看今天有没有事情要处理。',
    btns: [['Today\'s Sales', '今日销售额'], ['Action Required', '待处理事项'], ['Account Health', '账户健康分'], ['Buyer Messages', '买家消息']],
    tips: '新人每天只看 3 件事：销量、有没有红色警告、有没有未回的消息。',
    viz: { kpi: [['今日销量', '$1,284'], ['待处理', '24'], ['可售库存', '5,120']], pageTitle: 'Home', btnText: 'View Reports' }
  },
  {
    id: 'catalog', en: 'Catalog', cn: '目录 / 商品', icon: '📚', region: 'nav.catalog',
    what: '所有“商品信息”的家：创建新品、改标题图片五点、补全属性、管理变体。',
    when: '上架新品、改 Listing、补全报错信息。',
    btns: [['Add Products', '创建商品'], ['Complete Your Drafts', '补全草稿'], ['Manage Variations', '管理变体'], ['Fix Product Issues', '修复商品问题']],
    tips: '改 Listing 在这里；改价格 / 库存去 Inventory。',
    viz: { pageTitle: 'Catalog', btnText: 'Add Products', heads: ['图片', '商品名称 / SKU', '状态', '问题', '操作'] }
  },
  {
    id: 'inventory', en: 'Inventory', cn: '库存', icon: '📦', region: 'nav.inventory',
    what: '管理“货”和“卖”：所有在售商品、可售数量、价格、FBA 库存、补货。',
    when: '上架、改价格、看库存、补货、停售。',
    btns: [['Manage All Inventory', '管理所有库存'], ['Manage FBA Shipments', '管理 FBA 发货'], ['Add a Product', '添加商品'], ['Restock Inventory', '补货']],
    tips: '90% 的日常操作都在这里和 Orders。FBA 库存、可售数量、在途都看这里。',
    viz: { pageTitle: 'Manage All Inventory', btnText: 'Add a Product', heads: ['图片', '商品名称 / SKU', '价格', '库存', '状态'], kpi: [['可售库存', '5,120'], ['在途', '1,800'], ['低库存警告', '3']] }
  },
  {
    id: 'orders', en: 'Orders', cn: '订单', icon: '🧾', region: 'nav.orders',
    what: '所有买家订单：待发货、已发货、退款、退货，以及买家消息。',
    when: '看订单、处理退款退货、回复买家消息（24 小时内必须回）。',
    btns: [['Manage Orders', '管理订单'], ['Manage Returns', '管理退货'], ['Buyer-Seller Messages', '买家消息'], ['Order Reports', '订单报表']],
    tips: '回复买家消息只能在这里：Orders → Buyer-Seller Messages，不能用私人邮件。',
    viz: { pageTitle: 'Manage Orders', btnText: 'Order Reports', heads: ['订单号', '商品 / ASIN', '金额', '状态', '日期'], kpi: [['今日订单', '138'], ['待处理', '6'], ['退款申请', '2']] }
  },
  {
    id: 'advertising', en: 'Advertising', cn: '广告', icon: '📣', region: 'nav.advertising',
    what: '花钱买流量的地方：创建广告活动 Campaign、看花费和 ACOS、下载广告报表。',
    when: '新品开广告、每天看花费、每周做一次调控优化。',
    btns: [['Campaign Manager', '广告活动管理'], ['Sponsored Products', '商品推广'], ['Sponsored Brands', '品牌推广'], ['Sponsored Display', '展示型推广']],
    tips: '新人先只碰 Sponsored Products 的 Auto + Manual 两种。',
    viz: { pageTitle: 'Campaign Manager', btnText: 'Create Campaign', heads: ['广告活动', '类型', '花费', '销售额', 'ACOS'], kpi: [['今日花费', '$86.4'], ['广告销售额', '$312'], ['ACOS', '27.7%']] }
  },
  {
    id: 'reports', en: 'Reports', cn: '数据报告', icon: '📊', region: 'nav.reports',
    what: '下载数据的地方：销量、流量、转化率、库存、付款、广告报表。',
    when: '每天 / 每周看 Business Reports（按 ASIN 看流量和转化）。',
    btns: [['Business Reports', '业务报表（销量/流量）'], ['Fulfillment', 'FBA 履约报表'], ['Payments', '付款报表'], ['Advertising Reports', '广告报表']],
    tips: '最常用的：Business Reports → Detail Page Sales and Traffic（按 ASIN 看 Sessions 和转化率）。',
    viz: { pageTitle: 'Business Reports', btnText: 'Download', heads: ['报表名称', '维度', '粒度', '更新', '下载'], kpi: [['昨日 Sessions', '1,204'], ['转化率', '11.4%'], ['销量', '138']] }
  },
  {
    id: 'promo', en: 'Promotions', cn: '促销', icon: '🎯', region: 'nav.promo',
    what: '做活动的地方：优惠券、折扣、买一送一、秒杀、社交媒体优惠码。',
    when: '报名 Prime Day / 黑五，日常设置 Coupon 促进转化。',
    btns: [['Create Coupon', '创建优惠券'], ['Manage Promotions', '管理促销'], ['Social Promo Codes', '站外优惠码'], ['Prime Exclusive Discount', 'Prime 专属折扣']],
    tips: 'Coupon 是最常用的新手促销：门槛低、前台会有绿色标签。',
    viz: { pageTitle: 'Promotions', btnText: 'Create Coupon', heads: ['活动名称', '类型', '折扣', '状态', '时间'], kpi: [['进行中活动', '3'], ['已使用', '412'], ['花费', '$268']] }
  },
  {
    id: 'brands', en: 'Brands', cn: '品牌', icon: '⭐', region: 'nav.brands',
    what: '品牌备案后解锁的工具：A+ 图文、旗舰店、品牌分析 ABA、Vine、品牌旗舰店。',
    when: '做 A+ 页面、查品牌关键词数据、报名 Vine 索评。',
    btns: [['A+ Content Manager', 'A+ 图文'], ['Brand Analytics', '品牌分析（ABA）'], ['Vine', '合规索评'], ['Store Builder', '品牌旗舰店']],
    tips: '没有商标备案的话，这一整块菜单都是灰的 —— 这就是为什么公司要先注册商标。',
    viz: { pageTitle: 'A+ Content Manager', btnText: 'Create A+ Content', heads: ['模块名称', '类型', '语言', '状态', '应用 ASIN'], kpi: [['A+ 已覆盖', '18 个 ASIN'], ['品牌分析', '已解锁'], ['Vine 名额', '5/10']] }
  },
  {
    id: 'performance', en: 'Performance', cn: '绩效', icon: '🛡️', region: 'nav.performance',
    what: '账户“体检中心”：账户健康分、买家之声、差评 / Feedback、违规与申诉。',
    when: '每天看一眼；有红色警告必须立刻处理。',
    btns: [['Account Health', '账户健康'], ['Voice of the Customer', '买家之声'], ['Feedback', '店铺反馈'], ['Performance Notifications', '绩效通知']],
    tips: '三条红线：订单缺陷率 ODR < 1%、取消率 < 2.5%、迟发率 < 4%。',
    viz: { pageTitle: 'Account Health', btnText: 'View Case Log', heads: ['指标', '当前值', '目标', '状态', '说明'], kpi: [['账户健康', 'Good'], ['ODR', '0.32%'], ['待回复', '1']] }
  },
  {
    id: 'payments', en: 'Payments', cn: '付款', icon: '💰', region: 'nav.payments',
    what: '钱的地方：账户余额、14 天结算周期、每笔账单明细、发票。',
    when: '每两周结算后对账；查某笔钱为什么没到账。',
    btns: [['Dashboard', '付款总览'], ['Transactions', '交易明细'], ['Statements', '结算账单'], ['Date Range Reports', '区间报表']],
    tips: 'Amazon 每 14 天打款一次，新账号可能有资金预留（ Reserve ）。',
    viz: { pageTitle: 'Payments Dashboard', btnText: 'Download Report', heads: ['结算周期', '销售额', '费用', '净收入', '状态'], kpi: [['当前余额', '$8,420'], ['上期到账', '$5,133'], ['预留', '$1,200']] }
  },
  {
    id: 'settings', en: 'Settings', cn: '设置', icon: '⚙️', region: 'nav.settings',
    what: '账号配置：公司信息、税务、配送设置、用户权限、通知。',
    when: '入职时配好一次，之后很少动。',
    btns: [['Account Info', '账号信息'], ['User Permissions', '子账号权限'], ['Shipping Settings', '配送设置'], ['Notification Preferences', '通知设置']],
    tips: '新人一般只需要被主账号授权，不要自己改税务和收款信息。',
    viz: { pageTitle: 'Settings', btnText: 'Edit', heads: ['设置项', '当前值', '说明', '状态', '操作'] }
  }
];

/* ===== 中英词汇表：[英文/缩写, 英文全称｜中文名, 解释, 分组] ===== */
AMZ.glossary = [
  /* —— 高频缩写（每天都会遇到） —— */
  ['ASIN', 'Amazon Standard Identification Number｜商品身份证', 'Amazon 给每个商品自动生成的 10 位编号，前台网址里能看到。', '缩写'],
  ['SKU', 'Stock Keeping Unit｜库存单位', '你自己给商品编的内部编号，用来在后台认货。', '缩写'],
  ['FNSKU', 'Fulfillment Network SKU｜FBA 仓内编号', '做 FBA 时贴在商品上的条码编号，用来区分是谁的货。', '缩写'],
  ['MSKU', 'Merchant SKU｜卖家自定义编号', '卖家后台填的 SKU，常简称为 MSKU。', '缩写'],
  ['FBA', 'Fulfillment by Amazon｜亚马逊配送', '把货放 Amazon 仓库，它负责拣货、打包、配送、售后。', '缩写'],
  ['FBM', 'Fulfillment by Merchant｜卖家自发货', '自己打包发货，适合大件、冷门或试单阶段。', '缩写'],
  ['SFP', 'Seller Fulfilled Prime｜卖家自发货 Prime', '通过考核后自发货也能带 Prime 标志，门槛较高。', '缩写'],
  ['CVR', 'Conversion Rate｜转化率', '转化率 = 订单数 ÷ 访客数，大多数类目 10%~15%。', '缩写'],
  ['CTR', 'Click Through Rate｜点击率', '点击率 = 点击数 ÷ 曝光数，广告素材和相关性好不好看它。', '缩写'],
  ['CPC', 'Cost Per Click｜单次点击成本', '买家点一次你要付多少钱，类目不同差别很大。', '缩写'],
  ['ACOS', 'Advertising Cost of Sale｜广告销售成本比', '广告花费 ÷ 广告销售额。30% = 花 30 元带来 100 元广告销售额。', '缩写'],
  ['TACOS', 'Total Advertising Cost of Sale｜总广告占比', '广告花费 ÷ 总销售额，看整个盘子对广告的依赖程度。', '缩写'],
  ['ROAS', 'Return on Ad Spend｜广告支出回报', '广告销售额 ÷ 广告花费，就是 ACOS 的倒数 ×100%。', '缩写'],
  ['CPA', 'Cost Per Acquisition｜每个订单的广告成本', '广告花费 ÷ 广告订单数，判断一个订单的广告代价。', '缩写'],
  ['BSR', 'Best Sellers Rank｜热销排名', '类目销量排名，数字越小卖得越好。', '缩写'],
  ['ODR', 'Order Defect Rate｜订单缺陷率', '差评+索赔+信用卡拒付的订单占比，必须 < 1%。', '缩写'],
  ['MOQ', 'Minimum Order Quantity｜最小起订量', '工厂接单的最低数量，影响你的首批投入。', '缩写'],
  ['MOQ price', '起订价', '达到起订量时的单价，量大通常更便宜。', '缩写'],
  ['UPC / EAN', 'Universal Product Code｜商品条码', '上架常需的条码，可做 GTIN 豁免免除购买。', '缩写'],
  ['GTIN', 'Global Trade Item Number｜全球贸易项目代码', '商品条码的统称（含 UPC / EAN / ISBN）。', '缩写'],
  ['LTL / FCL / FOB', '物流术语', 'LTL 零担、FCL 整柜、FOB 离岸价，头程谈价常用。', '缩写'],
  ['DDP / DDU', '完税交货 / 未完税交货', '国际物流报价条款，决定关税由谁承担。', '缩写'],
  ['IPI', 'Inventory Performance Index｜库存绩效指数', 'Amazon 给库存健康状况的打分，太低会限制发货量。', '缩写'],
  ['PPC', 'Pay Per Click｜按点击付费', '泛指 Amazon 上的付费点击广告。', '缩写'],
  ['ABA', 'Amazon Brand Analytics｜品牌分析', '品牌备案后可用，能查关键词搜索量、竞品对比数据。', '缩写'],
  ['ERP', 'Enterprise Resource Planning｜企业管理系统', '公司内部用来管订单、库存、财务的系统。', '缩写'],
  ['VAT', 'Value Added Tax｜增值税', '欧洲站必须申报的税，不合规会被关店。', '缩写'],
  ['EPR', 'Extended Producer Responsibility｜生产者责任指令', '欧洲（尤其德法）对包装、电子品的环保注册要求。', '缩写'],
  ['FCC / CE / FDA', '各国合规认证', '美国 FCC（电子）、欧盟 CE、食品接触 FDA/LFGB。', '缩写'],
  ['PM', 'Product Manager｜产品经理', '公司里负责选品开发的人，不是你但你要跟他要货。', '缩写'],
  ['QA', 'Quality Assurance｜质检', '出货前的验货环节，出问题会导致大量差评。', '缩写'],

  /* —— 后台界面常见英文单词 —— */
  ['Seller Central', '卖家后台', '卖家管理店铺的唯一入口：sellercentral.amazon.com。', '后台单词'],
  ['Catalog', '商品目录', '管理商品信息的菜单：创建、修改、变体、草稿。', '后台单词'],
  ['Inventory', '库存', '管理可售数量、价格、补货、发货计划。', '后台单词'],
  ['Listing', '商品页面', '一个商品在 Amazon 上完整的展示页（标题+图+五点+A+）。', '后台单词'],
  ['Manage All Inventory', '管理所有库存', '最常打开的页面之一，能一次性看到所有商品状态。', '后台单词'],
  ['Variation', '变体', '同一款商品的不同规格（颜色/尺寸），挂在同一个父体下。', '后台单词'],
  ['Parent / Child ASIN', '父体 / 子体', '父体是“壳”，不单独卖；子体才是具体的规格 SKU。', '后台单词'],
  ['Buy Box', '黄金购物车', '商品页右侧“Add to Cart”那一块，价格/配送/绩效综合最好的卖家拿到。', '后台单词'],
  ['Feedback', '店铺反馈', '买家对你服务的评分（针对卖家），影响账户健康。', '后台单词'],
  ['Review', '商品评价', '针对商品本身的评价（带星级），影响转化率。', '后台单词'],
  ['Seller Support / Case', '卖家支持 / 工单', '后台开 Case 找官方客服，是解决后台问题的主要方式。', '后台单词'],
  ['Account Health', '账户健康', '账号是否被处罚的天花板指标，有颜色预警。', '后台单词'],
  ['Voice of the Customer', '买家之声', '根据买家负面体验打分 NCX，太差会被停售。', '后台单词'],
  ['Claim / Chargeback', '索赔 / 信用卡拒付', '买家找 Amazon 要钱的动作，会计入 ODR。', '后台单词'],
  ['A-to-Z Guarantee', 'A-to-Z 保障索赔', '买家对我们最容易造成伤害的索赔类型。', '后台单词'],
  ['Suppressed', '被抑制', 'Listing 前台搜不到或不显示，常见于缺主图、被举报。', '后台单词'],
  ['Stranded Inventory', '搁置库存', '有货但没有对应 Listing，卖不出去还照收仓储费。', '后台单词'],
  ['Reserved / Inbound / FC Transfer', '预留 / 在途 / 仓间调拨', 'FBA 库存的三种常见状态，都不等于可售。', '后台单词'],
  ['Shipment / Shipment ID', '发货计划 / 发货编号', '每次往 FBA 发货都会生成一个，用来追踪入仓进度。', '后台单词'],
  ['Buyer-Seller Messages', '买家消息', '官方唯一的沟通渠道，24 小时内必须回复。', '后台单词'],
  ['Draft', '草稿', '没完成提交的商品信息，在 Catalog 里能找回。', '后台单词'],
  ['Bulk Upload / Flat File', '批量上传 / 表格模板', '用 Excel 批量上架或修改大量商品的方式。', '后台单词'],

  /* —— 数据与物流指标 —— */
  ['Session', '访客次数', '24 小时内同一买家算 1 次，等于“进店人数”。', '数据指标'],
  ['Impression', '曝光量', '商品或广告被展示的次数，没点击也算。', '数据指标'],
  ['Page View', '页面浏览量', '商品页被打开的次数，Session 里可能看多页。', '数据指标'],
  ['Unit Session Percentage', '转化率（官方叫法）', 'Business Reports 里的转化率字段英文名。', '数据指标'],
  ['Buy Box Percentage', '购物车占有率', '你的商品拿到 Buy Box 的时间占比，越高越好。', '数据指标'],
  ['Weeks of Cover', '可售周数', '现有库存还能卖几周，补货决策的核心指标。', '数据指标'],
  ['Sell-through Rate', '售罄率', '一段时间卖掉的量 ÷ 期初库存，太低要清仓。', '数据指标'],
  ['Inventory Age', '库龄', '库存在仓库放了多久，超 181 天收长期仓储费。', '数据指标'],
  ['Lead Time', '备货周期', '下单到入仓的总天数 = 生产 + 头程 + 入仓上架。', '数据指标'],
  ['Daily Run Rate', '日均销量', '近期平均每天卖多少，用来算还能撑几天。', '数据指标'],
  ['Amazon Fee / Referral Fee', '平台佣金', '按类目收，多数 15% 左右。', '数据指标'],
  ['Storage Fee', '仓储费', '按体积按月收，旺季更贵。', '数据指标'],
  ['Net Margin', '净利润率', '扣掉所有成本后的利润 ÷ 销售额，健康值 15%~25%。', '数据指标'],
  ['Break-even', '盈亏平衡点', '不赚不亏的那个销量 / 价格，降价前必算。', '数据指标'],

  /* —— 广告投放 —— */
  ['Campaign', '广告活动', '广告的最外层，决定预算、投放类型、起止时间。', '广告'],
  ['Ad Group', '广告组', 'Campaign 下面一层，挂具体的关键词和商品。', '广告'],
  ['Sponsored Products / SP', '商品推广', '最常用：推单个商品，出现在搜索结果和商品页。', '广告'],
  ['Sponsored Brands / SB', '品牌推广', '推品牌+多个商品，出现在搜索结果顶部横幅。', '广告'],
  ['Sponsored Display / SD', '展示型推广', '投放到站内外其他位置，可以做再营销。', '广告'],
  ['Auto Targeting', '自动投放', '让 Amazon 自己匹配流量，用来捡词和跑初期。', '广告'],
  ['Manual Targeting', '手动投放', '自己指定关键词或 ASIN 投放，精准可控。', '广告'],
  ['Broad / Phrase / Exact', '广泛 / 词组 / 精准匹配', '买家搜索词与你关键词的匹配宽松程度。', '广告'],
  ['Negative Keyword', '否定关键词', '不希望被匹配到的词，省钱的第一手段。', '广告'],
  ['Bid', '竞价', '你愿意为一次点击付的最高价（实际按第二高价扣）。', '广告'],
  ['Placement', '广告位', '搜索结果顶部 / 商品页 / 其余位置，可单独加价。', '广告'],
  ['Search Term Report', '搜索词报告', '看买家实际搜了什么词触发广告，是优化的核心报表。', '广告'],
  ['Dayparting', '分时段投放', '把预算集中放到 Conversion 高的时段。', '广告'],
  ['Budget', '预算', '每天的广告花费上限，用完当天不再展示。', '广告']
];

/* ===== 常用工具网站（附录） ===== */
AMZ.tools = [
  { n: '卖家精灵', en: 'SellerSprite', cat: '选品 / 关键词', url: 'https://www.sellersprite.com/', d: '国内最常用的一体化工具：选品、关键词、竞品监控、市场分析都有，带浏览器插件。', tag: '新人首选' },
  { n: '紫鸟浏览器', en: 'Ziniao', cat: '多账号安全', url: 'https://www.ziniao.com/', d: '多店铺独立 IP 隔离，防止账号关联。公司有多店铺/多人运营时必用。', tag: '防关联' },
  { n: '知无不言', en: 'WeAreSellers', cat: '学习社区', url: 'https://www.wearesellers.com/', d: '跨境电商知识问答社区，遇到问题先来这里搜，干货最多的中文社区之一。', tag: '提问/学习' },
  { n: '西柚找词（西柚洞察）', en: 'XiYouZhaoCi', cat: '关键词 / 流量', url: 'https://www.xiyouzhaoci.com/', d: '主打每小时更新的关键词自然/广告排名、竞品流量结构拆解，精细化运营常用。', tag: '看排名' },
  { n: 'AMZ123', en: 'AMZ123', cat: '导航 / 资讯', url: 'https://www.amz123.com/', d: '跨境卖家一站式导航，找工具、找资讯、找活动的第一站。', tag: '导航' },
  { n: 'Helium 10', en: 'Helium 10', cat: '选品 / 关键词', url: 'https://www.helium10.com/', d: '海外主流工具套件， Cerebro（反查词）、Magnet（找词）很有名。', tag: '海外常用' },
  { n: 'Keepa', en: 'Keepa', cat: '数据追踪', url: 'https://keepa.com/', d: '查看任意 ASIN 的历史价格、BSR 变化、促销节奏，判断竞品打法必备。', tag: '看历史' },
  { n: 'SIF', en: 'SIF', cat: '流量结构', url: 'https://www.sif.com/', d: '查关键词流量来源、广告架构，适合分析自然位与广告位的配合。', tag: '查流量' },
  { n: 'Google Trends', en: 'Google Trends', cat: '趋势判断', url: 'https://trends.google.com/', d: '免费的季节性/长期趋势验证工具，判断产品是不是季节性产品。', tag: '免费' },
  { n: '领星 ERP', en: 'LingXing', cat: 'ERP / 财务', url: 'https://www.lingxing.com/', d: 'ERP 系统：广告、库存、财务、供应链一体化，公司规模变大后会用到。', tag: '团队用' },
  { n: '雨果跨境', en: 'Cifnews', cat: '资讯', url: 'https://www.cifnews.com/', d: '跨境行业资讯与平台政策更新，早上刷一刷了解新规。', tag: '资讯' },
  { n: 'Amazon 卖家大学', en: 'Sell.Amazon', cat: '官方学习', url: 'https://sell.amazon.com/', d: 'Amazon 官方的新手开店与政策指引，规则类问题以这里为准。', tag: '官方' },
  { n: 'Advertising Amazon', en: 'Amazon Ads', cat: '广告学习', url: 'https://advertising.amazon.com/', d: '官方广告学习平台，讲最新广告产品和投放策略。', tag: '官方' },
  { n: 'Amazon Best Sellers', en: 'Best Sellers', cat: '选市场', url: 'https://www.amazon.com/Best-Sellers/', d: '类目热销榜，每天更新，看市场概况和榜单趋势最直观。', tag: '免费' },
  { n: 'Amazon 侵权投诉', en: 'Report Infringement', cat: '品牌维权', url: 'https://www.amazon.com/report/infringement', d: '品牌备案后投诉跟卖和侵权的官方入口。', tag: '官方' },
  { n: 'Amazon 利润计算器', en: 'FBA Calculator', cat: '算利润', url: 'https://sellercentral.amazon.com/fba/profitabilitycalculator', d: '官方 FBA 费用/利润计算器，选品阶段先算清楚再决定。', tag: '免费' },
  { n: '卖家后台', en: 'Seller Central', cat: '每天必开', url: 'https://sellercentral.amazon.com/', d: '你每天干活的地方。加入浏览器收藏夹第一个。', tag: '每天用' },
  { n: 'GS1 条码', en: 'GS1', cat: '上架必备', url: 'https://www.gs1.org/', d: '正规 UPC 条码的官方组织，大批量备货前要买正版码。', tag: '合规' }
];

/* ===== 模拟实战：BrewBuddy 折叠硅胶咖啡滤杯 ===== */
AMZ.sim = {
  name: 'BrewBuddy 折叠硅胶咖啡滤杯',
  asin: 'B0C8XAMPLE',
  price: '$19.99',
  steps: [
    { n: 1, t: '看市场', icon: '🔍', go: 'mmarket', task: '搜索 "pour over coffee dripper collapsible"，记录前 10 名的价格、评分、Review 数、BSR。', out: '结论：均价 $18-26，前排评分 4.2~4.5，有改进空间。' },
    { n: 2, t: '算利润', icon: '🧮', go: 'msource', task: '采购 $4.2 + 头程 $0.8 + FBA $4.75 + 佣金 15% + 广告 $2.0。', out: '售价 $19.99 时净利 ≈ $5.1，净利率 25% → 可做。' },
    { n: 3, t: '准备合规', icon: '🛡️', go: 'msource', task: '食品接触材料需 FDA / LFGB 检测报告；硅胶本体无电池无磁性。', out: '拿到检测报告 + 工厂资质，规避下架风险。' },
    { n: 4, t: '写 Listing', icon: '📝', go: 'mlisting', task: '标题写核心词，主图白底 + 6 张辅图，五点写“折叠便携/食品级/易清洗”。', out: '一套完整 Listing 素材包。' },
    { n: 5, t: '后台建商品', icon: '🗺️', go: 'MSC', task: 'Catalog → Add Products，填品牌、类目、变体（颜色 2 色）。', out: '生成 ASIN：B0C8XAMPLE，得到 FNSKU 标签。' },
    { n: 6, t: '发 FBA', icon: '🚚', go: 'mfba', task: '建发货计划 500 个，海运头程（35 天），打印箱唛入仓。', out: '入仓后可售 500 件，预留 30 天销量。' },
    { n: 7, t: '开广告', icon: '📣', go: 'mads', task: '先开 Auto 跑 2 周收集词，再把高转化词放进 Manual 精准。', out: 'ACOS 从 55% 降到 26%，自然位开始出单。' },
    { n: 8, t: '调控广告', icon: '🎛️', go: 'madtune', task: '每周看搜索词报告：加否定词、把高转化词单独开精准、降价 ACOS 高的词。', out: 'ACOS 稳定在 22%，广告订单占比下降到 35%。' },
    { n: 9, t: '看数据', icon: '📊', go: 'mdata', task: 'Sessions 涨到 1,600，CVR 从 8% 提到 12%；发现某个关键词流量掉了一半。', out: '定位到是竞品降价抢排名，跟进 Coupon 应对。' },
    { n: 10, t: '日常运营', icon: '🧾', go: 'mdaily', task: '可售天数剩 28 天 → 立刻补货 800 个；处理一条 3 星差评（尺寸误会）。', out: '不断货、ACOS 稳定，评分回到 4.5，进入正循环。' }
  ]
};
