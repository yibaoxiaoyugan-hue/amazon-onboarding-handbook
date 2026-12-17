/* ============================================================
 * 新人课程知识库 · 教练卡片
 * 作用：AI 教练回答时的「第一层」内容源 —— 把课程知识讲成
 *      【简单理解】【举个例子】【运营怎么用】【检查一下】
 * 原则：涉及官方规则/政策/流程时，一律附官方资料入口，不自行编造
 * ============================================================ */
window.AMZ = window.AMZ || {};

var OFU = (AMZ.ofLinks && AMZ.ofLinks.SU) || 'https://sell.amazon.com/learn';
var OFSC = (AMZ.ofLinks && AMZ.ofLinks.SC) || 'https://sellercentral.amazon.com/';
var OFAD = (AMZ.ofLinks && AMZ.ofLinks.ADS) || 'https://advertising.amazon.com/';

AMZ.coach = [
  {
    id: 'fba', t: 'FBA', keys: ['fba', '亚马逊物流', '物流', '配送', '履约', '发货', 'fulfillment', 'prime'],
    simple: 'FBA 是亚马逊提供的物流履约服务。卖家把商品送到亚马逊运营中心，订单产生后由亚马逊负责拣货、包装和配送等履约环节。',
    example: '你可以把 FBA 理解成：「我把货放进亚马逊仓库，客户下单后，亚马逊帮我发货。」—— 就像你把货托管给了一个自带快递的仓库。',
    use: 'FBA 主要涉及库存、配送和履约，因此运营日常需要关注 FBA 库存、在途库存、可售库存和补货等问题。带 Prime 标志通常也意味着更高的转化。',
    check: { q: '如果你是一个亚马逊运营，你觉得 FBA 库存不足会带来什么问题？', ok: ['断货', '没货', '缺货', '排名', '购物车', 'buy box', '补货', '转化', '广告白烧', '权重'], hint: '往「没货卖之后会发生什么连锁反应」去想：排名、购物车、广告、权重。' },
    course: { id: 'mfba', t: '⑧ 上架与 FBA' },
    official: { src: 'Amazon Seller University', t: 'Intro to Fulfillment by Amazon (FBA)', url: OFU }
  },
  {
    id: 'asin', t: 'ASIN', keys: ['asin', '商品身份证', 'asin是什么', 'sku', 'msku', 'fnsku', '父子', '变体'],
    simple: 'ASIN 是亚马逊识别一个商品的身份证，由平台自动生成（10 位）；你自己给货编的内部编号叫 SKU / MSKU，FBA 仓内条码叫 FNSKU。',
    example: '前台网址里 /dp/ 后面那串就是 ASIN。同一个 ASIN 上可以挂多个卖家的报价（这就是跟卖），而你仓库里那批货的编号是你自己起的 SKU。',
    use: '上架、改 Listing、开广告、查数据都靠 ASIN 定位商品；多规格商品用父 ASIN 统领多个子 ASIN。',
    check: { q: '一款产品有黑色和白色两个规格，后台会怎么组织？', ok: ['父', '子', '变体', 'variation', '父asin', '子asin', '父体'], hint: '想想那个"只是个壳、不单独卖"的东西叫什么。' },
    course: { id: 'MSC', t: '③ 认识卖家后台' },
    official: { src: 'Amazon Seller University', t: 'Understand product IDs（商品编码与商品 ID）', url: OFU }
  },
  {
    id: 'buybox', t: 'Buy Box 购物车', keys: ['buy box', '购物车', '黄金购物车', 'buybox', '购物车丢失'],
    simple: 'Buy Box 就是商品页右侧「加入购物车」那一块，同一时间通常只有一个卖家能拿到，由价格、配送方式、绩效等综合决定。',
    example: '买家点「Add to Cart」买的是拿到购物车的那个卖家。你价格贵 0.5 美元，购物车可能就到了别人手上 —— 你的销量就会断崖式下跌。',
    use: '每天看 Buy Box 占有率；销量突然掉了，购物车丢失是最优先排查的项之一。丢了的常见原因：被跟卖压价、断货、绩效变差。',
    check: { q: '销量一天掉了 55%，但访客数没变，你第一个怀疑什么？', ok: ['购物车', 'buy box', '跟卖', '价格', '评价', '差评', '转化'], hint: '人照常来但买的人少了 —— 问题在"能不能买到你"。' },
    course: { id: 'mx', t: '① 跨境电商与 Amazon' },
    official: { src: 'Amazon Seller Central', t: 'Buy Box / 购物车相关官方说明', url: OFSC }
  },
  {
    id: 'acos', t: 'ACOS', keys: ['acos', '广告花费占比', 'acos高', 'acos太高', 'roas', 'tacos'],
    simple: 'ACOS = 广告花费 ÷ 广告销售额。30% 就是花 30 元带来 100 元广告销售额；ROAS 是它的倒数（销售额 ÷ 花费）。TACOS 则是广告花费 ÷ 总销售额。',
    example: '花 $86 卖出 $312 → ACOS ≈ 27.7%。判断好不好，看的不是"越低越好"，而是有没有低于你的盈亏平衡 ACOS。',
    use: 'ACOS 高了先下搜索词报告找烧钱不出单的词加否定词，再对高 ACOS 词单独降竞价；赚钱的精准词不要动。',
    check: { q: 'ACOS 突然升高，你第一个动作应该是什么？', ok: ['搜索词', '报告', '否定', '找词', '看报告', '查词'], hint: '想想"钱到底被哪些词花掉了"，要从哪份报告里看。' },
    course: { id: 'madtune', t: '⑩ 广告调控实战' },
    official: { src: 'Amazon Ads', t: 'Advertising metrics and definitions（广告指标定义）', url: OFAD }
  },
  {
    id: 'cvr', t: '转化率 CVR', keys: ['cvr', '转化率', '转化', 'unit session', '转化下降'],
    simple: '转化率 CVR = 订单数 ÷ 访客数（Sessions），官方报表里叫 Unit Session Percentage，多数类目在 10%~15%。',
    example: '1,600 个人来看，成交 110 单 → 转化率约 6.9%。人照常来但转化掉了，问题就不在流量，而在页面 / 价格 / 评价。',
    use: '把「销量掉了」拆成「流量掉了」还是「转化掉了」，是所有销量问题的第一步。转化端优先查：购物车 → 价格 → 差评 → 主图 A+ → 竞品变化。',
    check: { q: '访客数正常但转化率下降，你会先查哪一类因素？', ok: ['评价', '差评', '价格', '主图', '页面', 'a+', '竞品', '购物车', 'buy box'], hint: '人已经进来了，所以问题出在"看到了什么被劝退"。' },
    course: { id: 'mdata', t: '⑪ 数据分析' },
    official: { src: 'Amazon Seller Central', t: 'Business Reports（业务报告字段说明）', url: OFSC }
  },
  {
    id: 'session', t: 'Sessions 访客', keys: ['session', 'sessions', '访客', '流量', '曝光', 'impression'],
    simple: 'Sessions 是 24 小时内同一买家只算 1 次的访客数，可以理解为"进店人数"；曝光 Impression 是展示次数，点击率是 CTR。',
    example: '同一个人一天内看了你 5 个页面，Sessions 算 1，Page Views 算 5。',
    use: '销量 = Sessions × 转化率。看数据永远先拆这两个：流量掉了查关键词 / 广告 / 排名，转化掉了查页面端。',
    check: { q: '销量下降时，你为什么必须先看 Sessions？', ok: ['拆', '定位', '流量', '转化', '判断', '哪里', '原因'], hint: '因为它可以帮你把问题一分为二：是人没来，还是来了没买。' },
    course: { id: 'mdata', t: '⑪ 数据分析' },
    official: { src: 'Amazon Seller Central', t: 'Business Reports（按 ASIN 看流量与转化）', url: OFSC }
  },
  {
    id: 'listing', t: 'Listing 商品页', keys: ['listing', '标题', '主图', '五点', 'a+', '详情页', '商品页'],
    simple: 'Listing 就是一个商品在亚马逊上的完整展示页：标题、主图与辅图、五点描述、A+ 图文、价格、评价区。',
    example: '买家搜索 → 看到主图和标题（决定点不点）→ 进来看五点和 A+（决定买不买）。主图管点击，五点和 A+ 管转化。',
    use: 'CTR 低先改主图 / 价格 / 星级；CVR 低先改五点、A+、补视频，并对比头部竞品找差距。一次只改一处并记录日期，3~7 天后回看数据。',
    check: { q: '曝光高但点击率低，最该优化哪一处？', ok: ['主图', '图片', '价格', '星级', '标题'], hint: '买家在搜索结果里只看到了什么？那是决定"点不点"的东西。' },
    course: { id: 'mlisting', t: '⑦ Listing（商品页）' },
    official: { src: 'Amazon Seller University', t: 'Product detail page intro（商品详情页介绍）', url: OFU }
  },
  {
    id: 'resell', t: '跟卖', keys: ['跟卖', '被跟卖', '跟卖怎么办', 'sell on amazon'],
    simple: '亚马逊的商品链接属于平台，别的卖家也能在同一个 ASIN 上挂售自己的货，这叫跟卖。国内淘宝是一店一链接，没有这个机制。',
    example: '你辛苦做起来的链接，别人以更低价格挂上去抢走购物车 —— 你的销量可能一夜掉一半。',
    use: '应对：有品牌备案就走侵权投诉 / Transparency 透明计划；没有备案就要评估能否跟价，先算盈亏平衡再决定。每天监控购物车占有率。',
    check: { q: '发现被跟卖且购物车丢了，第一件事该做什么？', ok: ['品牌', '备案', '投诉', '算', '盈亏', '价格', '跟卖者', '调研', '确认'], hint: '先确认事实和有没有"武器"，再决定是打还是跟。' },
    course: { id: 'mx', t: '① 跨境电商与 Amazon' },
    official: { src: 'Amazon', t: 'Report Infringement（侵权投诉）', url: (AMZ.ofLinks && AMZ.ofLinks.INFR) || 'https://www.amazon.com/report/infringement' }
  },
  {
    id: 'ads', t: '广告结构与投放', keys: ['广告', 'campaign', '广告活动', 'auto', 'manual', '自动', '手动', 'ad group', '竞价', 'bid'],
    simple: '广告是三层结构：Campaign（预算和类型）→ Ad Group（挂关键词）→ Ad（具体商品）。投放方式分 Auto（让亚马逊自己匹配）和 Manual（自己指定关键词 / ASIN）。',
    example: '新品期常见打法：先开 Auto 跑 2 周收集出单词，再把出单词搬到 Manual 精准投放，同时把不相关的词否定掉。',
    use: '每天看花费和 ACOS，每周做一次调控：下搜索词报告 → 加否定词 → 调竞价 → 挪预算。不要频繁大改，给数据 3~7 天反应时间。',
    check: { q: 'Auto 广告跑了两周，你接下来最该做什么？', ok: ['搜索词', '报告', '搬', '精准', 'manual', '否定', '出单词'], hint: 'Auto 的价值是"捡词"，捡到之后呢？' },
    course: { id: 'mads', t: '⑨ 广告推广基础' },
    official: { src: 'Amazon Ads', t: 'Sponsored Products（商品推广官方说明）', url: OFAD }
  },
  {
    id: 'srt', t: '搜索词报告', keys: ['搜索词', 'search term', '否定词', 'negative', '搜索词报告'],
    simple: '搜索词报告记录买家实际搜了什么词触发你的广告，是广告优化最核心的一份报表。',
    example: '你投了 "coffee dripper"，报告显示 "paper filter" 花了 $40 却 0 单 —— 这个词就要加为否定关键词。',
    use: '每周固定看一次：花钱多不出单 → 加否定词；出单好的词 → 单独开 Manual 精准并适当加价。这是降 ACOS 最快的动作。',
    check: { q: 'ACOS 升高时，否定关键词为什么是最快见效的一招？', ok: ['止血', '省钱', '屏蔽', '不出单', '减少浪费', '花费'], hint: '想想那些"花了钱但一单没出"的词，继续放着会怎样。' },
    course: { id: 'madtune', t: '⑩ 广告调控实战' },
    official: { src: 'Amazon Ads', t: 'Search Term Report（搜索词报告）', url: OFAD }
  },
  {
    id: 'restock', t: '库存与补货', keys: ['库存', '补货', '断货', '可售天数', '在途', 'restock', 'ip'],
    simple: '可售天数 = 可售库存 ÷ 日均销量。把它和备货周期（生产 + 头程 + 入仓）比较，就能判断会不会断货。',
    example: '可售 320 件、日均 45 件 → 还能卖 7 天；而补一次货要 57 天 —— 说明必然断货，缺口 50 天。',
    use: '建立补货警戒线（备货周期 × 1.5），每周看一次；出现缺口就立刻补货，同时提价 + 控广告给库存续命，必要时空运小批救急。',
    check: { q: '为什么说断货是最严重的事故之一？', ok: ['排名', '权重', '购物车', '广告', '恢复', '掉'], hint: '断货不只是"少赚几天"，真正的代价在货回来之后。' },
    course: { id: 'mfba', t: '⑧ 上架与 FBA' },
    official: { src: 'Amazon Seller University', t: 'Inventory management（库存管理）', url: OFU }
  },
  {
    id: 'health', t: '账户健康与绩效', keys: ['绩效', '账户健康', 'account health', 'odr', '违规', '封店', '停售', '差评', 'ncx'],
    simple: 'Performance → Account Health 是账号的"体检中心"，展示账户健康分、ODR（订单缺陷率）、违规通知等；常见红线：ODR < 1%、取消率 < 2.5%、迟发率 < 4%。',
    example: '账户健康像红绿灯：绿 = 正常，黄 = 有风险要处理，红 = 可能被停售甚至封店。',
    use: '每天上班第一眼看这里；有红色项当天必须处理，需要申诉就通过 Case Log 提交材料。',
    check: { q: '早上有绩效红色警告，同时又有一堆其他工作，你怎么排？', ok: ['先处理', '优先', '立刻', '马上', '最高', '当天'], hint: '红色警告拖一天的代价，和其他任务拖一天的代价，哪个更大？' },
    course: { id: 'MSC', t: '③ 认识卖家后台' },
    official: { src: 'Amazon Seller Central', t: 'Monitor your account health（监控账户健康状况）', url: OFSC }
  },
  {
    id: 'review', t: 'Review 与评价', keys: ['review', '评价', '好评', '差评', 'feedback', 'vine', '索评', '星级'],
    simple: 'Review 是针对商品的评价（带星级，影响转化），Feedback 是针对卖家服务的评分（影响账户健康）。两者不能混为一谈。',
    example: '同一天掉了 2 条 1 星，星级从 4.5 掉到 4.2，转化率跟着掉 —— 这就是 Review 直接影响生意的例子。',
    use: '差评不能删也不能刷（严重违规）。合规做法：用 Vine、售后卡索评；差评先看内容，属于描述不符就改五点，避免下一批。',
    check: { q: '新增差评导致转化下降，合规的处理方式是什么？', ok: ['改', '页面', '五点', '描述', '联系', '买家', 'vine', '申诉', '合规'], hint: '记住：删和刷都不行，那还能从哪两个方向入手？' },
    course: { id: 'mafter', t: '⑫ 出单以后' },
    official: { src: 'Amazon Seller Central', t: 'Amazon Vine（官方合规索评计划）', url: OFSC }
  },
  {
    id: 'keyword', t: '关键词', keys: ['关键词', 'keyword', '埋词', '选词', '找词', '西柚', '反查'],
    simple: '关键词就是买家会搜的词。它决定你的商品能被谁搜到，是 Listing 和广告的共同基础。',
    example: '"coffee dripper" 是大词流量大但竞争大；"collapsible silicone coffee dripper" 是长尾词流量小但转化高。新品通常先打长尾。',
    use: '上架前做关键词调研 → 埋进标题、五点、后台 Search Terms → 用工具跟踪排名变化 → 广告里把出单词单独投放。',
    check: { q: '新品刚上架，应该优先打哪类关键词？', ok: ['长尾', '精准', '细分', '竞争小', '转化高'], hint: '大词你现在打得过吗？先从哪类词容易出单？' },
    course: { id: 'mmarket', t: '⑤ 市场调研' },
    official: { src: 'Amazon Seller Central', t: 'Brand Analytics（品牌分析 · 关键词数据）', url: OFSC }
  },
  {
    id: 'variation', t: '变体 / 父子 ASIN', keys: ['变体', '父asin', '子asin', 'variation', '多规格', '父子'],
    simple: '同一款商品的不同规格（颜色、尺寸）通过变体挂在一起：父 ASIN 是"壳"不单独卖，子 ASIN 才是真正可售、有库存和评价的具体规格。',
    example: '滤杯黑、白两色：一个父 ASIN + 两个子 ASIN。变体的好处是评价可以共享、买家不用跳出页面。',
    use: '在 Catalog → Manage Variations 里创建；做广告时通常按子 ASIN 投放；看数据时注意父 / 子维度别搞混。',
    check: { q: '做变体最大的好处之一是什么？', ok: ['评价', '共享', 'review', '不跳出', '转化', '聚合'], hint: '买家在页面里切换颜色时，下面那些评价会怎样？' },
    course: { id: 'mlisting', t: '⑦ Listing（商品页）' },
    official: { src: 'Amazon Seller Central', t: 'Create and manage product variations（创建与管理变体）', url: (AMZ.ofLinks && AMZ.ofLinks.SC_INV) || OFSC }
  },
  {
    id: 'promo', t: '促销 Coupon / Deal', keys: ['coupon', '优惠券', '促销', 'deal', '秒杀', 'prime day', '黑五', '折扣'],
    simple: '促销是后台 Promotions / Marketing 区域的功能：Coupon（前台显示绿色标签的小额折扣）、Deal（秒杀）、Prime 专属折扣等。',
    example: '转化掉了又不想直接改售价（会打乱价格体系），挂一个 10% Coupon 是更灵活的做法。',
    use: '日常用 Coupon 提转化；大促（Prime Day / 黑五网一）提前报名 Deal；每次促销前后记录 CVR 变化，验证有没有效果。',
    check: { q: '竞品长期降价，你不想硬拼价格，可以用什么方式保转化？', ok: ['coupon', '优惠券', 'a+', '视频', '卖点', '差异化', '价值', '促销'], hint: '除了直接改售价，还有什么能让买家觉得"更值"？' },
    course: { id: 'mafter', t: '⑫ 出单以后' },
    official: { src: 'Amazon Seller Central', t: 'Coupons / Deals（官方促销入口）', url: OFSC }
  },
  {
    id: 'msg', t: '回复买家消息', keys: ['买家消息', '回复客人', '怎么回复', 'buyer seller messages', '站内信', '客服', '24小时', '回复买家'],
    simple: '买家消息在后台 Orders → Buyer-Seller Messages（买家-卖家消息）。这是平台认可的官方沟通渠道，必须在 24 小时内回复。',
    example: '买家问"我的货什么时候到？"—— 你在 Buyer-Seller Messages 里查订单配送状态后回复，同时在订单里留档。注意：不能引导买家到站外交易或留联系方式。',
    use: '每天上班第一件事之一：先看有没有未回复消息。回复速度直接计入账户绩效；涉及退货、差评的消息要同步给主管再回。',
    check: { q: '买家消息超过多久不回复会影响绩效？', ok: ['24', '24小时', '一天', '24 小时'], hint: '平台对回复时效有硬性要求，单位是"小时"。' },
    course: { id: 'MSC', t: '③ 认识卖家后台' },
    official: { src: 'Amazon Seller Central', t: 'Buyer-Seller Messages（买家与卖家消息服务）', url: OFSC }
  },
  {
    id: 'report', t: '业务报告 Business Reports', keys: ['业务报告', 'business reports', '数据报告', '下载数据', '报表', '看数据', '报告在哪'],
    simple: '业务报告在后台 Reports → Business Reports，最常用的是 Detail Page Sales and Traffic（详情页销售与流量），可以按 ASIN 看 Sessions、转化率、销量。',
    example: '想知道"这个链接到底有没有人看、看了买不买"，就下这份报告：Sessions 是人数，Unit Session Percentage 是转化率。',
    use: '每天/每周拉一次做对比：先看总量是否异常，再按 ASIN 拆到具体是哪个品出问题 —— 这是数据分析的起点。',
    check: { q: '官方报表里"转化率"的字段名叫什么？', ok: ['unit session', 'unit session percentage', '会话百分比', '转化'], hint: '它是"订单 ÷ 访客"，官方名字里带 Unit 和 Session。' },
    course: { id: 'mdata', t: '⑪ 数据分析' },
    official: { src: 'Amazon Seller Central', t: 'Business Reports（业务报告）', url: OFSC }
  },
  {
    id: 'daily', t: '每天要看什么', keys: ['每天', '每日', '日常', '上班第一件事', '每天看什么', '每天做什么', '日常运营'],
    simple: '运营日常不是一直做新事，而是循环：看数据 → 找异常 → 分析原因 → 做处理 → 记录 → 跟踪结果。每天固定要看的：账户绩效、未回消息、销量、库存、广告。',
    example: '早上 9 点：先看 Performance（有没有警告）和买家消息（有没有未回）→ 再看销量、库存、广告 → 发现异常才开始排查处理。',
    use: '把"每天固定动作"做成清单，逐项打勾；发现异常先拆指标（销量 = Sessions × 转化率），定位后再动手，改完一定记录日期。',
    check: { q: '销量掉了，第一个该拆的公式是什么？', ok: ['sessions', '访客', '转化', 'cvr', '销量 =', '流量'], hint: '销量由"多少人来看"乘以"多少人买"决定。' },
    course: { id: 'mdaily', t: '⑬ 日常运营与异常处理' }
  }
];
