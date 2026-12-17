/* ============================================================
 * Amazon 官方知识库（第二层知识）
 * 定位：官方定义 / 规则 / 流程 / 操作说明的权威来源
 * 规则：只保留官方资料名称 + 原始入口，不复制全文；
 *       能确认的页面给深链，其余给官方入口并注明"在站内搜索课程名"
 * ============================================================ */
window.AMZ = window.AMZ || {};

/* 官方入口常量（均为 Amazon 官方站点） */
var OF = {
  SU: 'https://sell.amazon.com/learn',                 /* Seller University 卖家大学 */
  SU_CN: 'https://sell.amazon.com/zh/learn/seller-university',
  SOA: 'https://sell.amazon.com/',                     /* Sell on Amazon */
  SC: 'https://sellercentral.amazon.com/',             /* Seller Central */
  SC_INV: 'https://sellercentral.amazon.com/help/hub/reference/external/G41', /* Manage All Inventory */
  ADS: 'https://advertising.amazon.com/',              /* Amazon Ads */
  BR: 'https://brandservices.amazon.com/',             /* Brand Registry */
  CALC: 'https://sellercentral.amazon.com/fba/profitabilitycalculator',
  INFR: 'https://www.amazon.com/report/infringement',
  GS1: 'https://www.gs1.org/'
};
AMZ.ofLinks = OF;

AMZ.officialCats = [
  { id: 'basic', icon: '🌱', t: '亚马逊基础' },
  { id: 'sc', icon: '🗺️', t: 'Seller Central 后台' },
  { id: 'listing', icon: '📝', t: 'Listing / 商品' },
  { id: 'fba', icon: '🚚', t: 'FBA / FBM' },
  { id: 'inv', icon: '📦', t: '库存与物流' },
  { id: 'ads', icon: '📣', t: '广告' },
  { id: 'promo', icon: '🎯', t: '促销' },
  { id: 'data', icon: '📊', t: '数据与报告' },
  { id: 'health', icon: '🛡️', t: '账户健康' },
  { id: 'brand', icon: '⭐', t: '品牌' },
  { id: 'other', icon: '🧰', t: '其他官方工具与功能' }
];

/* item: [分类, 中文资料名, 英文原名, 来源, 简介, 链接, 关键词] */
AMZ.official = [
  /* ---------- 亚马逊基础 ---------- */
  ['basic', '什么是跨境电商 / 在亚马逊开店', 'What is selling on Amazon?', 'Sell on Amazon',
    '官方对"在 Amazon 商城销售"的定义与整体介绍：开店后你的商品会展示给全球买家，平台提供流量与履约能力。',
    OF.SOA, '亚马逊 是什么 开店 跨境 基础 入门 sell amazon'],
  ['basic', '亚马逊开店方式总览', 'Selling on Amazon', 'Sell on Amazon',
    '官方开店入口：介绍个人 / 专业销售计划、开店所需资料与整体流程。规则类问题以此处为准。',
    OF.SOA, '开店 注册 卖家账户 专业卖家 个人卖家 selling plan'],
  ['basic', '卖家大学（全部课程库）', 'Seller University', 'Amazon Seller University',
    '官方免费培训库：涵盖商品发布、定价、配送、广告、账户状况等 100+ 主题的视频与可下载指南。新人系统性补课的第一站。',
    OF.SU, '卖家大学 seller university 学习 课程 官方培训'],
  ['basic', '卖家大学 · 中文版', '卖家大学', 'Amazon Seller University',
    '中文版卖家大学入口。现在无需销售账户也能访问部分培训资源。',
    OF.SU_CN, '卖家大学 中文 学习 培训'],
  ['basic', '亚马逊商城销售流程概览', 'How selling on Amazon works', 'Amazon Seller University',
    '官方视频课：账户创建 → 商品发布 → 订单配送 → 收款，5 分钟看完整个生意闭环。',
    OF.SU, '销售流程 流程 overview 怎么卖 how selling works 视频'],
  ['basic', '商品编码与商品 ID', 'Understand product IDs', 'Amazon Seller University',
    '官方说明商品标识符（ASIN / UPC / EAN / GTIN）的作用与要求。ASIN 的权威定义来源。',
    OF.SU, 'asin 商品编码 product id upc ean gtin 条码'],

  /* ---------- Seller Central 后台 ---------- */
  ['sc', '卖家后台总览', 'Seller Central: Your digital portal for selling with Amazon', 'Sell on Amazon',
    '官方对 Seller Central 各工作区（Orders / Supply chain / Marketing / Finance 等）的官方介绍。',
    'https://sell.amazon.com/tools/seller-central', '卖家后台 seller central 后台 工作区 在哪里 菜单'],
  ['sc', 'Seller Central 后台（登录入口）', 'Seller Central', 'Amazon Seller Central',
    '你每天干活的地方。所有官方操作入口都从这里进入。',
    OF.SC, '后台 seller central 登录 卖家中心'],
  ['sc', '卖家大学 · Seller Central 介绍', 'Seller Central Info', 'Amazon Seller University',
    '官方视频：带你认识 Seller Central 的整体结构和常用功能。',
    OF.SU, 'seller central 后台介绍 视频 结构 菜单'],
  ['sc', '卖家支持 / 开 Case', 'Seller Support / Contact Us', 'Amazon Seller Central',
    '后台遇到解决不了的问题，通过官方 Seller Support 开 Case 求助，是处理后台问题的正规渠道。',
    OF.SC, '卖家支持 case 开case 客服 申诉 联系官方 support'],
  ['sc', '亚马逊卖家 App', 'Amazon Seller mobile app', 'Sell on Amazon',
    '官方手机端 App：随时看销量、回复消息、处理订单。运营出差/周末也能盯店。',
    'https://sell.amazon.com/tools/seller-central', '卖家app 手机 app 移动端 seller app'],

  /* ---------- Listing / 商品 ---------- */
  ['listing', '商品发布简介', 'Intro to listing products', 'Amazon Seller University',
    '官方视频：发布商品前要准备什么、如何匹配已有商品、如何逐个或批量创建商品详情页。',
    OF.SU, 'listing 商品发布 上架 创建商品 详情页 视频'],
  ['listing', '商品详情页介绍', 'Product detail page intro', 'Amazon Seller University',
    '官方讲解商品详情页的构成与最佳实践（标题、图片、五点、A+）。Listing 怎么写，以官方为准。',
    OF.SU, '商品详情页 listing 页面 标题 主图 五点 最佳实践'],
  ['listing', '管理所有库存（官方说明）', 'Manage All Inventory', 'Amazon Seller Central',
    '官方对"管理所有库存"工具的说明：搜索商品、更新 Listing 信息、修复非在售问题、提升 Listing 质量。',
    OF.SC_INV, '库存 管理所有库存 manage all inventory 改listing 官方说明'],
  ['listing', '创建与管理商品变体', 'Create and manage product variations', 'Amazon Seller Central',
    '官方说明变体（父子 ASIN）的创建与管理规则，多规格商品必看。',
    OF.SC_INV, '变体 父子asin variation 多规格 官方'],
  ['listing', '逐个管理报价信息', 'Manage your offers one at a time', 'Amazon Seller Central',
    '官方说明如何逐个修改价格、数量、图片等报价信息。',
    OF.SC_INV, '改价格 改数量 报价 offer 官方 edit'],

  /* ---------- FBA / FBM ---------- */
  ['fba', '亚马逊物流 FBA 简介', 'Intro to Fulfillment by Amazon (FBA)', 'Amazon Seller University',
    '官方视频：FBA 的特性、优势以及如何开始使用。FBA 的权威定义与流程来源。',
    OF.SU, 'fba 是什么 亚马逊物流 官方 视频 定义 fulfillment by amazon'],
  ['fba', 'FBA 服务总览', 'Overview of Amazon FBA services', 'Amazon Seller University',
    '官方深度讲解：如何把物流外包给 Amazon（入库、存储、拣货、配送、售后）。',
    OF.SU, 'fba 服务 流程 入仓 配送 履约 overview'],
  ['fba', 'FBA 与 FBM 的区别', 'FBA vs. FBM (MFN)', 'Amazon Seller University',
    '官方对比：把配送交给 Amazon（FBA）还是自己发货（FBM / Merchant Fulfilled Network）。',
    OF.SU, 'fba fbm 区别 对比 自发货 官方'],
  ['fba', '多渠道配送 MCF', 'Multi-Channel Fulfillment', 'Amazon Seller University',
    '官方说明：用 Amazon 的仓配能力去履约其他销售渠道的订单。',
    OF.SU, '多渠道配送 mcf 官方'],
  ['fba', 'FBA 费用与利润计算器', 'FBA Revenue Calculator', 'Amazon Seller Central',
    '官方工具：输入售价、重量尺寸即可算出 FBA 费用与净利。选品定价前必用，数据以官方为准。',
    OF.CALC, 'fba 费用 利润计算器 官方 算利润 calculator'],
  ['fba', '将商品转为亚马逊配送', 'List products for Fulfillment by Amazon', 'Amazon Seller Central',
    '官方说明：如何把已有自发货商品转换成 FBA 配送。',
    OF.SC_INV, '转fba 转换 配送 官方 convert fba'],

  /* ---------- 库存与物流 ---------- */
  ['inv', '库存管理', 'Inventory management', 'Amazon Seller University',
    '官方课程：库存管理的小改动会对业务产生大影响，讲补货节奏与库存健康。',
    OF.SU, '库存 管理 补货 inventory management 官方'],
  ['inv', '补货与库存报告', 'Restock inventory / Inventory reports', 'Amazon Seller Central',
    '后台"补货"与库存状态（可售 / 在途 / 预留 / 搁置）的官方入口与说明。',
    OF.SC_INV, '补货 restock 在途 预留 搁置 库存状态 官方'],
  ['inv', '停止销售某商品', 'Stop selling a product', 'Amazon Seller Central',
    '官方说明如何下架 / 停售商品，避免误操作造成不可售库存。',
    OF.SC_INV, '停售 下架 删除 商品 stop selling'],
  ['inv', '匹配最低价', 'Match low price', 'Amazon Seller Central',
    '官方的改价功能说明，价格竞争力管理会用到。',
    OF.SC_INV, '改价 匹配最低价 match low price 价格'],

  /* ---------- 广告 ---------- */
  ['ads', '亚马逊广告官方平台', 'Amazon Ads', 'Amazon Ads',
    '官方广告学习平台：Sponsored Products / Brands / Display 的产品说明、投放策略与最新功能。',
    OF.ADS, '广告 ads 官方 投放 sponsored products 广告平台'],
  ['ads', '商品推广 Sponsored Products', 'Sponsored Products', 'Amazon Ads',
    '官方对商品推广（按点击付费、出现在搜索结果与商品页）的说明。',
    OF.ADS, 'sp 商品推广 sponsored products 官方 广告类型'],
  ['ads', '品牌推广 Sponsored Brands', 'Sponsored Brands', 'Amazon Ads',
    '官方对品牌推广（搜索结果顶部横幅、可带品牌旗舰店）的说明。',
    OF.ADS, 'sb 品牌推广 sponsored brands 官方'],
  ['ads', '展示型推广 Sponsored Display', 'Sponsored Display', 'Amazon Ads',
    '官方对展示型推广（站内外位置、再营销）的说明。',
    OF.ADS, 'sd 展示型推广 sponsored display 官方'],
  ['ads', '广告指标：ACOS / ROAS 定义', 'Advertising metrics and definitions', 'Amazon Ads',
    '官方对广告指标（Impressions / Clicks / CTR / CPC / ACOS / ROAS）的口径定义。指标口径以官方为准。',
    OF.ADS, 'acos roas ctr cpc 指标 定义 官方 广告数据'],

  /* ---------- 促销 ---------- */
  ['promo', '优惠券 Coupons', 'Coupons', 'Amazon Seller Central',
    '官方促销入口：创建和管理 Coupon（前台显示绿色标签）。日常最常用促销。',
    OF.SC, 'coupon 优惠券 促销 官方 折扣'],
  ['promo', '促销活动与秒杀 Deals', 'Deals', 'Amazon Seller Central',
    '官方 Deals 入口：Prime Day、黑五等大促活动的报名与管理。',
    OF.SC, 'deal 秒杀 活动 prime day 黑五 报名 官方'],
  ['promo', 'Prime 专属折扣', 'Prime Exclusive Discount', 'Amazon Seller Central',
    '面向 Prime 会员的专属折扣，官方说明与创建入口。',
    OF.SC, 'prime 折扣 专属 促销 官方'],
  ['promo', '管理促销与优惠', 'Manage promotions and deals', 'Amazon Seller Central',
    '后台 Marketing 工作区里的促销总入口：百分比折扣、买一送一等。',
    OF.SC, '促销 管理 promotions 营销 官方 折扣活动'],

  /* ---------- 数据与报告 ---------- */
  ['data', '业务报告 Business Reports', 'Business Reports', 'Amazon Seller Central',
    '官方数据报表入口：按 ASIN 看 Sessions（访客）、Page Views、转化率等流量与销售数据。',
    'https://sellercentral.amazon.com/help/hub/reference/external/G41', '业务报告 business reports session 流量 转化率 官方 数据'],
  ['data', '付款与财务报告', 'Payments / Finance reports', 'Amazon Seller Central',
    '官方财务工作区：下载销售报表、看费用明细与净收入，结算对账用。',
    OF.SC, '付款 财务 报表 结算 payment 对账 官方'],
  ['data', '品牌分析 Brand Analytics', 'Brand Analytics', 'Amazon Seller Central',
    '品牌备案后可用的官方数据：关键词搜索量、竞品对比、购物车分析。ABA 数据权威来源。',
    OF.SC, 'aba 品牌分析 brand analytics 关键词 官方 数据'],
  ['data', '增长建议 / 商机探测器', 'Product Opportunity Explorer', 'Sell on Amazon',
    '官方选品数据工具：基于 Amazon 自有购买洞察发现未被满足的需求。',
    'https://sell.amazon.com/tools/seller-central', '商机探测器 opportunity explorer 选品 官方 数据'],

  /* ---------- 账户健康 ---------- */
  ['health', '监控账户健康状况', 'Monitor your account health', 'Amazon Seller Central',
    '官方说明：在 Seller Central → Performance → Account Health 查看账户是否达到销售所需的绩效目标与政策要求。',
    OF.SC, '账户健康 account health 绩效 官方 在哪里 看'],
  ['health', '账户状况评级 AHR', 'Account Health Rating', 'Amazon Seller Central',
    '官方对账户状况评分机制与违规处理的说明，涉及到停售 / 封店风险，务必以官方为准。',
    OF.SC, 'ahr 账户状况 评级 违规 封店 停售 官方'],
  ['health', '订单缺陷率 ODR 等绩效指标', 'Seller performance metrics', 'Amazon Seller Central',
    '官方对 ODR、取消率、迟发率等绩效目标的说明。新人必须知道的几条红线在这里核对。',
    OF.SC, 'odr 缺陷率 取消率 迟发率 绩效指标 官方 红线'],
  ['health', '买家之声 NCX', 'Voice of the Customer', 'Amazon Seller Central',
    '官方说明买家之声（NCX）评分逻辑，太差会被停售。',
    OF.SC, 'ncx 买家之声 voice of customer 官方 停售'],

  /* ---------- 品牌 ---------- */
  ['brand', '品牌注册 Brand Registry', 'Amazon Brand Registry', 'Amazon Brand Registry',
    '官方品牌备案入口：备案后解锁 A+、品牌旗舰店、品牌分析、Vine、侵权投诉等工具。',
    OF.BR, '品牌备案 brand registry 商标 官方 备案'],
  ['brand', 'A+ 商品描述', 'A+ Content', 'Amazon Seller University',
    '官方视频课：A+ 内容的类型、使用要求与管理工具使用方法。',
    OF.SU, 'a+ 图文 品牌描述 a plus content 官方'],
  ['brand', '品牌旗舰店 Stores', 'Amazon Stores', 'Amazon Seller Central',
    '官方品牌旗舰店搭建工具说明，品牌备案后可用。',
    OF.SC, '旗舰店 store 品牌店铺 官方'],
  ['brand', 'Vine 计划', 'Amazon Vine', 'Amazon Seller Central',
    '官方合规索评计划：通过 Vine 评论者获得真实评价，禁止任何形式的刷评。',
    OF.SC, 'vine 索评 评论 官方 合规'],
  ['brand', 'Transparency 透明计划', 'Introduction to Transparency', 'Amazon Seller University',
    '官方防跟卖 / 防伪计划说明，配合条码验证保护商品。',
    OF.SU, 'transparency 透明计划 防跟卖 官方'],
  ['brand', '侵权投诉入口', 'Report Infringement', 'Amazon',
    '官方侵权投诉表单：品牌备案后投诉跟卖、抄袭、假货的入口。',
    OF.INFR, '侵权 投诉 跟卖 report infringement 官方'],

  /* ---------- 其他官方工具与功能 ---------- */
  ['other', 'GS1 条码官方组织', 'GS1', 'GS1',
    '正规 UPC / EAN 条码的官方组织。上架需要 GTIN 时从这里申请。',
    OF.GS1, 'gs1 条码 upc ean 官方 申请'],
  ['other', '亚马逊物流新品入仓优惠等计划', 'New Seller Guide', 'Amazon Seller University',
    '官方新卖家指南介绍：帮助新卖家第一年成长的一组品牌、物流、定价与促销服务。',
    OF.SU, '新卖家指南 new seller guide 官方 扶持 计划'],
  ['other', '产品合规：检测、检验与认证 TIC', 'Testing, Inspection and Certification (TIC)', 'Amazon Seller University',
    '官方合规课程：如何处理合规通知、选择检测机构、提交样品与跟踪验证。做欧洲/美国站必看。',
    OF.SU, '合规 tic 检测 认证 官方 compliance'],
  ['other', '亚马逊商城 Webinar 直播培训', 'Seller University Webinars', 'Amazon Seller University',
    '官方每周直播培训，可直接向 Amazon 专家提问，支持回看。',
    OF.SU, 'webinar 直播 培训 官方 在线课程'],
  ['other', '亚马逊卖家博客 Selling Partner Blog', 'Selling Partner Blog', 'Amazon',
    '发布平台政策更新与运营技巧的官方博客，新规第一时间看这里。',
    'https://sell.amazon.com/blog', '博客 blog 政策 更新 官方 资讯']
];

/* 官方知识库检索（关键词命中） */
AMZ.officialSearch = function (q) {
  q = String(q || '').toLowerCase();
  if (!q) return [];
  var toks = q.match(/[a-z][a-z0-9]{1,}/g) || [];
  var cjk = q.replace(/[^一-龥]/g, '').split('');
  var out = [];
  AMZ.official.forEach(function (it) {
    var hay = (it[1] + ' ' + it[2] + ' ' + it[3] + ' ' + it[4] + ' ' + (it[6] || '')).toLowerCase();
    var s = 0;
    toks.forEach(function (t) { if (hay.indexOf(t) >= 0) s += 6; });
    cjk.forEach(function (c) { if (hay.indexOf(c) >= 0) s += 1; });
    if (q.length >= 2 && hay.indexOf(q) >= 0) s += 10;
    if (s > 0) out.push({ item: it, s: s });
  });
  out.sort(function (a, b) { return b.s - a.s; });
  return out.slice(0, 3).map(function (x) {
    var it = x.item;
    return {
      cat: it[0], t: it[1], en: it[2], src: it[3], d: it[4], url: it[5]
    };
  });
};
