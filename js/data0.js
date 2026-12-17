/* 第一部分：先认识 Amazon —— ①跨境电商与 Amazon ②网站怎么逛 ③认识卖家后台 */
MODULES.push({
  id: 'mx', num: '①', part: 'know', icon: '🌍', title: '跨境电商与 Amazon', en: 'Cross-border & Amazon',
  desc: '先搞清楚：跨境电商有哪些平台、为什么选 Amazon、它和淘宝京东到底哪里不一样。',
  lessons: [
    {
      id: 'mx-1', icon: '🚢', t: '什么是跨境电商', en: 'What is Cross-border',
      one: '把中国生产的货，直接卖到其他国家的消费者手里。中间隔着：语言、货币、物流、海关、税务、平台规则。',
      what: '跨境电商 = <b>外贸零售（B2C）</b>：不再是把整柜货卖给国外批发商，而是在海外电商平台上，一个包裹一个包裹卖给当地消费者。你和买家之间隔着海关和上万公里。',
      where: '你坐在国内办公室里，通过平台后台（Seller Central）操作；货躺在海外的仓库里。',
      how: '记住一条最简单的链路：工厂生产 → 头程运输（海运 / 空运）→ 清关缴税 → 海外入仓（FBA）→ 买家下单 → 当地配送。每一环都吃掉时间和钱。',
      when: '入职第一天就要建立的认知：你做的不是「淘宝客服」，是一门跨国的「货 + 钱」生意。',
      case: '一个售价 $19.99 的滤杯：工厂 ¥30、海运 ¥6、FBA 配送费 $4.75、佣金 15%、广告 $2 —— 最后净利约 $5。中间的每一环都在切这块蛋糕。',
      viz: function () {
        return VIZ.flow([
          { icon: '🏭', t: '工厂生产', d: '中国制造 · 起订量 MOQ' },
          { icon: '🚢', t: '头程运输', d: '海运 30~40 天 / 空运 7~10 天' },
          { icon: '🛃', t: '清关缴税', d: '目的国海关 · 关税增值税' },
          { icon: '📦', t: '海外入仓', d: 'Amazon FBA 仓库' },
          { icon: '🛒', t: '买家下单', d: '当地站点 amazon.com' },
          { icon: '🚚', t: '本地配送', d: '1~2 天到达 · Prime' }
        ], { dir: 'h' }) + '<div class="viznote">注意：货一旦发到海外就是<b>沉没成本</b> —— 卖不掉很难退回。所以<b>选品和采购批量</b>是这个行业最贵的决策。</div>';
      }
    },
    {
      id: 'mx-2', icon: '🗺️', t: '全球有哪些跨境电商平台', en: 'Global Platforms',
      one: '不止 Amazon。全球平台各有脾气，先看全景，再理解公司为什么选它。',
      what: '跨境平台大致三类：<b>货架型电商</b>（Amazon / Walmart / eBay）、<b>托管型低价平台</b>（Temu / TikTok Shop）、<b>区域型平台</b>（东南亚 Shopee / Lazada、拉美 Mercado Libre、韩国 Coupang）。',
      where: '它们面向不同国家和人群，公司通常只选 1~2 个主战场。',
      how: '判断一个平台值不值得做，看 4 件事：流量大不大、客单价高不高、你有没有定价权、规则稳不稳定。',
      when: '公司决定开拓新渠道时；或你想理解「为什么我们主做 Amazon」时。',
      case: '同一个滤杯：Amazon 卖 $19.99、净利率 22%；托管型平台可能只给到 $9，量大但利润薄还要被压价。这就是渠道定位的差异。',
      viz: function () {
        return VIZ.cards([
          { icon: '📦', t: 'Amazon 亚马逊', d: '北美欧洲日本为主\n流量最大 · 客单价高 · 规则严格', badge: '多数公司主战场', bar: '#FF9900' },
          { icon: '🛒', t: 'Walmart 沃尔玛', d: '美国为主 · 审核入驻\n竞争比 Amazon 小', badge: '美国第二极' },
          { icon: '🏷️', t: 'eBay', d: '老牌拍卖起家 · 全球\n适合二手 / 汽配 / 收藏品', badge: '细分' },
          { icon: '💸', t: 'Temu / TikTok Shop', d: '托管或内容带货\n价格极低 · 节奏快 · 利润薄', badge: '低价走量', bar: '#E53935' },
          { icon: '🌏', t: 'Shopee / Lazada', d: '东南亚市场\n客单价低 · 人多量大', badge: '东南亚' },
          { icon: '🌎', t: 'Mercado Libre / Coupang', d: '拉美 / 韩国\n区域性强 · 需深度本地化', badge: '区域' },
          { icon: '🕶️', t: 'Shopify 独立站', d: '自己建站 + 自己投流\n没有平台流量 · 沉淀品牌', badge: 'DTC 品牌' },
          { icon: '🎁', t: 'Etsy / Wayfair', d: '手工艺 / 家居垂直类目', badge: '垂直' },
          { icon: '🌐', t: 'Alibaba.com 国际站', d: 'B2B 批发，和 B2C 完全不同玩法', badge: '外贸批发' }
        ], { cols: 3 });
      }
    },
    {
      id: 'mx-3', icon: '🤔', t: '为什么大家选择 Amazon', en: 'Why Amazon',
      one: '流量最大、客单价最高、物流可以外包给平台 —— 所以哪怕规则严、费用高，大家还是要做。',
      what: 'Amazon 是全球访问量最大的电商之一，Prime 会员数以亿计。对卖家最大的价值是：<b>把最难的两件事（获客 + 履约）交给平台</b>，你专心做产品和页面。',
      where: '美国站（amazon.com）是绝大多数公司的起点。',
      how: '核心逻辑：买家带着明确购买意图来搜索 → 你只要把 Listing 做好 + 关键词/广告投对，就能拿到订单，不需要自己去拉流量。',
      when: '理解公司战略时；也用来理解你的日常工作重心为什么是「Listing + 广告 + 数据」。',
      case: '同样一款 $20 的商品：独立站要你自己投广告把人拉进来（还要承担跳出）；Amazon 上买家自己来搜，你只需要出现在搜索结果里。',
      viz: function () {
        return VIZ.compare(
          [{ t: '选 Amazon 的理由', d: '收益' }, { t: '代价', d: '必须接受的现实' }],
          [
            ['流量', '✓ 自带高质量购买流量', '付费广告越来越贵'],
            ['客单价', '✓ 欧美消费力强，$20~60 是常见带', '对产品品质和合规要求高'],
            ['履约', '✓ FBA 替你仓储配送售后', '仓储费 + 配送费 + 旺季附加费'],
            ['门槛', '✓ 重商品轻店铺，一条链接也能打', '新人大概率被分到执行层岗位'],
            ['数据', '✓ 官方报表和品牌分析很全', '要学会看表，否则全是噪音'],
            ['回款', '✓ 结算稳定（约 14 天一期）', '备货周期长，资金占用重'],
            ['竞争', '✓ 平台成熟，规则公开', '✗ 跟卖、价格战、同质化严重'],
            ['风险', '✓ 只要合规就长期稳定', '✗ 违规可能直接停售甚至封店']
          ], { corner: '为什么选它' });
      }
    },
    {
      id: 'mx-4', icon: '🧬', t: 'Amazon 的特别机制', en: 'Amazon-only Mechanics',
      one: '跟卖、Buy Box、双评价体系、FBA、A9 算法 —— 这些是 Amazon 独有或特别强的机制，必须搞懂。',
      what: '直接把国内电商思维搬过来会踩很多坑。有 6 个机制是 Amazon 特有的，它们会直接决定你每天怎么干活。',
      where: '全部体现在前台商品页和后台 Seller Central。',
      how: '逐条对照下表。<b>跟卖</b>和 <b>Buy Box</b> 是国内电商完全没有的概念，优先理解。',
      when: '入职第一周必须搞懂，否则你连「销量为什么突然掉了」都判断不了。',
      case: '最常见的翻车：某天销量掉了 70%，一查发现被跟卖，对方便宜 50 美分把 Buy Box 抢走了。',
      viz: function () {
        return VIZ.compare(
          [{ t: '① 跟卖 Sell on Amazon', d: '别人也能挂你的链接卖' },
          { t: '② Buy Box 购物车', d: '只有一个赢家' },
          { t: '③ Review + Feedback 双评价', d: '两套分开算' }],
          [
            ['是什么', '多个卖家共用同一个 ASIN 卖同样的货', '商品页右侧成交框，系统自动选一个卖家', 'Review 评商品 / Feedback 评服务'],
            ['为什么这样', 'Amazon 认为一个商品只该有一条链接', '保护买家体验，只展示最优报价', '买家分别对货和服务打分'],
            ['对你的影响', '可能被压价、被抢购物车', '丢 Buy Box ≈ 销量断崖', 'Review 影响转化；Feedback 影响账户健康'],
            ['怎么应对', '品牌备案 + 投诉 / 透明计划', '保持价格竞争力、不断货、绩效好', '差评不能删；侵权违规可申诉'],
            ['国内有没有', '✗ 淘宝没有，一人一链接', '✗ 没有这个概念', '✓ 类似好评率与店铺评分合一']
          ], { corner: '特别机制' }) +
          '<div class="viznote">另外 3 个也记住：<b>④ FBA Prime</b>（平台替你送，带 Prime 才有竞争力）、<b>⑤ A9 搜索算法</b>（关键词相关性 + 转化表现决定排名，而不是单纯销量）、<b>⑥ 严格绩效体系</b>（ODR / 迟发率不达标可能被停售甚至封店）。</div>';
      }
    },
    {
      id: 'mx-5', icon: '🆚', t: '和淘宝京东有什么不一样', en: 'Amazon vs Taobao/JD',
      one: '一句话：淘宝是「逛店铺」，Amazon 是「买商品」。',
      what: '国内电商以<b>店铺</b>为中心，很多精力花在装修、直播、私域、秒回客服；Amazon 以<b>商品 Listing</b> 为中心，买家几乎不看你的店，只看这条链接好不好。',
      where: '这个差异决定了你每天的工作内容完全不同。',
      how: '对照下表，特别注意「客服」「改价」「评论」「流量来源」四行 —— 新人最容易在这里用错国内习惯。',
      when: '入职转换思维时；每次你想「按淘宝那套做法来」之前，先回来对照一遍。',
      case: '新手常犯：买家来问问题，他立刻想加微信解释 —— Amazon 只能通过后台消息回复，且严禁引导站外交易，否则可能被封号。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'Amazon', d: '重商品 / 重合规' }, { t: '淘宝天猫', d: '重店铺 / 重玩法' }, { t: '京东', d: '重自营 / 重仓配' }],
          [
            ['核心单位', '一条 Listing（ASIN）', '一个店铺', '店铺 + 自营采销'],
            ['买家习惯', '搜索 → 对比参数 → 下单（目的性强）', '逛直播 / 推荐 / 收藏（目的性弱）', '看品牌和配送速度'],
            ['流量来源', '关键词排名 + 站内广告', '直通车 + 直播 + 私域 + 达人', '京东快车 + 自营资源位'],
            ['客服', '✗ 无即时聊天，只能 24h 内回消息', '✓ 旺旺秒回是常态', '✓ 咚咚即时聊天'],
            ['物流', 'FBA 平台送 / 自发货', '卖家自己找快递', '京东物流为主'],
            ['评价', 'Review 评商品 + Feedback 评服务，删不掉', '好评率 + 店铺评分，可申诉处理', '商品评价 + 店铺评分'],
            ['链接归属', '商品属于平台，别人可以跟卖', '店铺是自己的，别人不能挂', '自营为主，POP 有规则'],
            ['回款', '约 14 天结算，可能有资金预留', '确认收货后很快到账', '账期 / 月结谈判'],
            ['违规代价', '⚠️ 极重：直接下架甚至封店', '扣分降权为主', '扣分罚款为主']
          ], { corner: '对照项' });
      }
    },
    {
      id: 'mx-6', icon: '🌐', t: '不同国家站点的差异', en: 'Marketplace Differences',
      one: '同样的货卖到不同国家，要换语言、换认证、换尺寸，连旺季都可能反过来。',
      what: 'Amazon 有多个国家站点（美国 / 加拿大 / 英国 / 德国 / 法国 / 意大利 / 西班牙 / 日本 / 澳洲 / 墨西哥等）。买家、语言、合规要求各不相同。',
      where: '同一个后台可以切换站点；北美站、欧洲站通常可以联动开通。',
      how: '记住三条最关键的差异：<b>语言本地化</b>（不是机翻，是当地人写的）、<b>税务合规</b>（欧洲 VAT / EPR 缺一样就可能被停售）、<b>产品认证</b>（欧盟 CE、德国 LFGB、美国 FCC / FDA、日本 PSE）。',
      when: '上架新品前、决定要不要进欧洲站时、做季节性备货计划时。',
      case: '同样的硅胶滤杯：美国站 OK；进欧洲站必须有 LFGB 食品接触报告 + 包装法注册 + VAT 税号，缺一样就可能被暂停销售。',
      viz: function () {
        return VIZ.compare(
          [{ t: '🇺🇸 美国站 US', d: '新人默认起点' }, { t: '🇪🇺 欧洲站 EU', d: '英德法意西' }, { t: '🇯🇵 日本站 JP', d: '需要日语' }],
          [
            ['市场特点', '体量最大 · 竞争最激烈', '多国多语言 · 需 VAT', '品质要求高 · 竞争相对小'],
            ['语言', '英语', '英 / 德 / 法 / 意 / 西 五种', '日语（翻译腔很致命）'],
            ['合规', 'FCC / FDA / CPC 等', 'CE + VAT + EPR + WEEE', 'PSE / 电安法等'],
            ['客单价', '★★★★☆', '★★★☆☆', '★★★☆☆'],
            ['退货率', '中等偏高', '德国退货率偏高', '低，但差评杀伤力强'],
            ['旺季', 'Prime Day + Q4 黑五网一', 'Q4 + 各国本土节日', '年末 + 3 月财年末'],
            ['新人建议', '✓ 从这里开始', '有税务能力再做', '有日语同事再做']
          ], { corner: '站点对比' }) +
          '<div class="viznote">补充细节：<b>加拿大 / 澳洲</b>体量小，常作为附加站点；<b>墨西哥 / 巴西</b>是新兴站但税务物流复杂；<b>季节性要反着看</b> —— 泳池用品在美国热销的夏天，也是我们的夏天（北半球同步），但澳洲站正好相反。</div>';
      }
    }
  ],
  quiz: [
    { k: 'single', q: '跨境电商（这里说的 B2C）的本质是？', opts: ['把货卖给国外批发商', '通过海外平台把商品一个包裹一个包裹卖给国外消费者', '把国外商品卖到国内', '只做代购'], a: 1, why: '跨境零售是「中国货 → 海外消费者」，中间隔着语言、货币、物流、清关、税务。' },
    { k: 'single', q: '下面哪个不是 Amazon 特有的机制？', opts: ['跟卖 Sell on Amazon', 'Buy Box 黄金购物车', 'Review + Feedback 双评价体系', '客服即时聊天工具'], a: 3, why: 'Amazon 没有即时聊天，只能通过后台消息在 24 小时内回复买家。' },
    { k: 'single', q: '很多公司把 Amazon 作为主战场，主要原因是？', opts: ['平台费用最低', '流量大、客单价高、FBA 帮我们解决配送', '规则最宽松', '完全不需要投广告'], a: 1, why: 'Amazon 费用不低、规则也严，核心优势是自带高质量流量 + 客单价高 + 履约可以外包给 FBA。' },
    { k: 'order', q: '把跨境货物流转的正确顺序拖出来：', items: ['工厂生产', '头程运输（海运/空运）', '目的国清关', 'FBA 仓库入仓', '买家下单后本地配送'], why: '生产 → 头程 → 清关 → 入仓 → 配送。每一环都占用时间和资金。' },
    { k: 'single', q: '销量突然掉了 70%，最应该先怀疑什么？', opts: ['主图不够美', '购物车 Buy Box 被抢走了', '标题写错了', '没有开广告'], a: 1, why: '销量断崖式下跌，第一嫌疑人就是 Buy Box 是否丢失（被跟卖压价、断货、绩效变差都会丢）。' },
    { k: 'single', q: '关于 Review 和 Feedback，正确的是？', opts: ['Review 评店铺服务，Feedback 评商品质量', 'Review 评商品本身，Feedback 评卖家服务', '两者是一回事', '卖家可以自己删除差评'], a: 1, why: 'Review 针对商品影响转化，Feedback 针对服务影响账户健康，两者卖家都无权删除。' },
    { k: 'single', q: '和淘宝相比，Amazon 运营的核心单位差别是？', opts: ['Amazon 以店铺为中心', 'Amazon 以商品 Listing 为中心，淘宝以店铺为中心', '两者都以店铺为中心', '两者都只看广告位'], a: 1, why: 'Amazon 买家几乎不逛店，只看这条链接；所以 Listing 质量、关键词、评价远比店铺装修重要。' },
    { k: 'single', q: '进入欧洲站最容易导致商品被暂停销售的原因是？', opts: ['主图带 logo', '缺少 VAT 税号、CE 认证或 EPR 注册等合规要求', '标题不够长', '没有开广告'], a: 1, why: '欧洲站的 VAT、EPR（生产者责任 / 包装法）等是硬门槛，缺证会被直接停售。' },
    { k: 'single', q: '影响 Amazon 商品搜索排名（A9）的核心主要是？', opts: ['店铺装修程度', '关键词相关性 + 转化表现', '客服回复速度', '上架时间早晚'], a: 1, why: 'A9 关心「这个词跟商品匹不匹配」以及「看到的人买不买」，所以关键词和转化率是两个支点。' },
    { k: 'single', q: '关于 Amazon 回款，新人应该知道的是？', opts: ['买家付款后立刻到账', '约 14 天一个结算周期，新账号还可能有资金预留', '一年结算两次', '随时可以提现且无预留'], a: 1, why: 'Amazon 通常按约 14 天结算打款，新号或异常账号会有资金预留（Reserve），直接影响现金流规划。' }
  ]
});

MODULES.push({
  id: 'mb', num: '②', part: 'know', icon: '🌐', title: 'Amazon 网站怎么逛', en: 'Know the Website',
  desc: '在谈运营之前，先像个买家一样把 Amazon 的前台逛一遍。',
  lessons: [
    {
      id: 'mb-1', icon: '🚶', t: '跟着买家逛一遍网站', en: 'Buyer Journey',
      one: '首页 → 搜索结果页 → 商品详情页 → 购物车 → 结账。这 4 屏就是全部。',
      what: '买家在 Amazon 上的行为路径非常固定。你要做的所有事，本质上都是在优化这 4 屏里的某一个环节。',
      where: '打开 amazon.com，随便搜一个词就能走完。',
      how: '对照下面的 4 屏示意记住核心要素。特别是<b>第 ② 屏（决定有没有人看到你）</b>和<b>第 ③ 屏（决定买家买不买）</b>。',
      when: '入职第一件事：自己去搜 10 个词，走 10 遍。',
      case: '搜 "coffee dripper" → 第 2 屏前两排是广告位 → 点进第 3 屏 → 加购 → 结账。你以后 90% 的工作，就在这 4 屏里。',
      viz: function () { return VIZ.sitemap(); }
    },
    {
      id: 'mb-2', icon: '🔎', t: '搜索结果页：曝光从这里开始', en: 'Search Results',
      one: '买家搜一个词，出现的这一页就是兵家必争之地。前两位通常是广告（Sponsored）。',
      what: '搜索结果页由「广告位 + 自然位」组成。买家大多只看第一页，甚至只看前几行 —— 所以<b>排名就是生命线</b>。',
      where: '前台搜索任意关键词。',
      how: '看这一页时问自己三个问题：我的商品在第几位？是在广告位还是自然位？和竞品比，主图 / 星级 / 价格哪块吃亏？',
      when: '新品期每天盯核心词排名；任何时候都要知道自己在第几页。',
      case: '排在第 3 页基本等于没流量 —— 绝大部分点击都集中在搜索结果第一页。',
      viz: function () {
        return VIZ.serp({
          highlights: [
            { region: 'row0', num: 1, label: '① 广告位 Sponsored', dir: 'right' },
            { region: 'row1', num: 2, label: '② 广告位', dir: 'left' },
            { region: 'row2', num: 3, label: '③ 自然位（第一个自然结果）', dir: 'right' },
            { region: 'row3', num: 4, label: '④ 后面的自然位，流量骤减', dir: 'left' }
          ]
        });
      }
    },
    {
      id: 'mb-3', icon: '📄', t: '商品详情页拆解（最重要一屏）', en: 'Product Page',
      one: '一张页面十几个位置，每个位置都由运营负责，每个位置都影响下单。',
      what: '商品详情页（Listing）是运营的主战场。买家看到的每一个元素，都是你可以优化的变量。',
      where: '前台点击任意商品进入。',
      how: '对照下面标号的图逐个认识：① 面包屑 / ② 标题 / ③ 图片区 / ④ 星级 / ⑤ 徽章 / ⑥ 价格 / ⑦ 购物车框 Buy Box / ⑧ 五点 / ⑨ A+ 图文 / ⑩ 评价区。',
      when: '写 Listing、查竞品、分析转化率时都要回到这一屏。',
      case: '转化率掉了先看这一屏：是不是来了差评（④）、是不是被跟卖压价（⑥）、是不是主图变差了（③）。',
      viz: function () {
        return VIZ.pp({
          highlights: [
            { region: 'title', num: 1, label: '① 标题 Title', dir: 'right' },
            { region: 'img', num: 2, label: '② 主图 + 7 张图', dir: 'below' },
            { region: 'rating', num: 3, label: '③ 星级 & Review 数', dir: 'right' },
            { region: 'badge', num: 4, label: '④ BSR 徽章', dir: 'right' },
            { region: 'bullets', num: 5, label: '⑤ 五点描述', dir: 'right' },
            { region: 'price', num: 6, label: '⑥ 价格', dir: 'left' },
            { region: 'buybox', num: 7, label: '⑦ 购物车框 Buy Box', dir: 'left' },
            { region: 'aplus', num: 8, label: '⑧ A+ 图文', dir: 'above' },
            { region: 'reviews', num: 9, label: '⑨ 评价区', dir: 'below' }
          ]
        });
      }
    },
    {
      id: 'mb-4', icon: '🪞', t: '前台 vs 后台：两个身份', en: 'Frontstage vs Backstage',
      one: '买家看的是「前台商品页」，你每天操作的是「后台 Seller Central」。',
      what: '同一个商品有两个视图：买家看到的结果，是你在后台配置出来的。新人最容易混淆这两者。',
      where: '前台 amazon.com；后台 sellercentral.amazon.com。',
      how: '记住映射关系：你在后台改的东西，会变成前台买家看到的东西。改完一定要去前台<b>亲眼确认</b>。',
      when: '任何时候。改完 Listing 必须去前台看一眼。',
      case: '后台改了主图 → 前台一般十几分钟内更新；你在后台改价格 → 前台 Buy Box 价格跟着变。',
      viz: function () {
        return VIZ.compare(
          [{ t: '前台（买家看到的）', d: 'amazon.com' }, { t: '后台（你操作的）', d: 'sellercentral' }],
          [
            ['谁在用', '买家', '你（卖家/运营）'],
            ['长什么样', '商品页、搜索结果', '菜单 + 表格'],
            ['标题', '买家看到的一行字', 'Catalog → Product Title'],
            ['价格', '前台售价', 'Inventory → Price'],
            ['库存', 'In Stock / 只剩 X 件', 'Inventory → Quantity'],
            ['评价', '星级和评论', '只能看，不能删'],
            ['新人要点', '✓ 用来检查效果', '✓ 用来干活']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'mb-5', icon: '⚡', t: 'Prime 与 FBA：为什么它这么快', en: 'Prime & FBA',
      one: '带 Prime 标志 = 用了 FBA，Amazon 仓库发货，1~2 天到货，转化率明显更高。',
      what: 'Prime 是 Amazon 的会员体系（包邮 + 快速到货）。用 FBA 的商品自动带 Prime 标志，这是转化率的巨大优势。',
      where: '前台商品页看 Prime 标志；后台 Inventory 里转成 FBA。',
      how: '你把货批量存到 Amazon 仓库 → 买家下单 → Amazon 从最近的仓库发货 → 带 Prime → 买家更愿意买。',
      when: '选品和算利润时就要决定：用不用 FBA（绝大多数情况：用）。',
      case: '同一款滤杯，FBA 带 Prime $19.99（转化 12%），自发货 $17.99 但要 8 天（转化 6%）——买家愿意为快付更多钱。',
      viz: function () {
        return VIZ.compare(
          [{ t: 'FBA（用 Amazon 仓库）', d: '带 Prime' }, { t: 'FBM（自己发货）', d: '不带 Prime' }],
          [
            ['到货速度', '1~2 天', '5~15 天'],
            ['Prime 标志', '✓ 有', '✗ 没有'],
            ['谁打包发货', 'Amazon', '你自己'],
            ['客服退货', 'Amazon 处理', '你自己处理'],
            ['成本', '仓储费 + 配送费', '国际运费 + 人工'],
            ['转化率', '✓ 明显更高', '偏低'],
            ['新人建议', '✓ 默认选这个', '特殊商品才用']
          ], { corner: '对比项' });
      }
    },
    {
      id: 'mb-6', icon: '🎯', t: '所以运营到底是干什么的', en: 'Your Role',
      one: '一句话：让合适的买家，更容易看到、并且愿意买下你的商品。',
      what: '运营不是客服、不是打包工。核心工作是<b>把商品「摆好、讲清楚、让更多人看到」，并用数据持续改进</b>。',
      where: '主要在 Seller Central 后台 + Excel 表格。',
      how: '拆成两件事：① <b>把页面做好</b>（图片/文案/价格/评价）② <b>把人带过来</b>（关键词/广告/排名）。所有日常工作都是这两条的细分。',
      when: '每一天。',
      case: '一个月后复盘：Sessions 从 800 涨到 1,500（把人带过来），CVR 从 8% 到 12%（把页面做好）→ 销量翻倍。',
      viz: function () {
        return VIZ.compare(
          [{ t: '① 把页面做好', d: '影响转化率' }, { t: '② 把人带过来', d: '影响流量' }],
          [
            ['具体做什么', '主图 / 标题 / 五点 / A+ / 价格 / 评价', '关键词 / 广告 / 排名 / 促销'],
            ['对应指标', 'CVR 转化率', 'Sessions 访客数'],
            ['常见动作', '改图、改文案、处理差评', '开广告、加词、调竞价'],
            ['结果', '✓ 进来的人更愿意买', '✓ 更多人进来']
          ], { corner: '运营的两件事' });
      }
    }
  ],
  quiz: [
    { k: 'single', q: '买家在 Amazon 上买东西的完整路径是？', opts: ['首页 → 搜索结果页 → 商品详情页 → 购物车 → 结账', '后台 → 前台 → 仓库', '搜索 → 直接付款', '广告 → 下单'], a: 0, why: '记住这 4 屏：你所有的优化动作，都落在这条路径上的某一个环节。' },
    { k: 'find', view: 'pp', q: '点击商品页上的「购物车框 / Buy Box」（价格、Add to Cart 那一块）。', hit: ['title', 'price', 'bullets', 'buybox', 'aplus'], target: 'buybox', why: 'Buy Box 是最重要的「成交区」，丢掉它销量会断崖式下跌。' },
    { k: 'find', view: 'serp', q: '点击搜索结果页里「第一个广告位 / Sponsored」的位置。', hit: ['row0', 'row2', 'row3'], target: 'row0', why: '搜索结果页前两位通常是付费广告位（带 Sponsored 标记），后面才是自然排名结果。' },
    { k: 'single', q: '搜索结果页里带 “Sponsored” 字样的意思是？', opts: ['平台随机推荐位', '卖家花钱买的广告位', '销量最好的自然结果', '即将涨价的商品'], a: 1, why: 'Sponsored = 花了钱的广告位，它和自然位混在一起展示，通常排在前排。' },
    { k: 'single', q: '为什么大部分卖家要用 FBA？', opts: ['因为免费', '因为带 Prime 标志、配送快，转化率明显更高', '因为不用交佣金', '因为可以随意定价'], a: 1, why: 'FBA 要付仓储和配送费，但换来 Prime 标志和快速到货，转化率通常显著高于自发货。' },
    { k: 'single', q: '运营工作的两件核心事情是？', opts: ['打包和发货', '把页面做好 + 把人带过来', '客服和退款', '设计和摄影'], a: 1, why: '① 把页面做好 → 提升转化率；② 把人带过来 → 提升流量。销量 = 流量 × 转化率。' },
    { k: 'order', q: '把买家从看到商品到最终下单的顺序拖出来：', items: ['在搜索结果页看到你的商品', '点击进入商品详情页', '被主图和标题说服', '加入购物车', '结账付款'], why: '曝光 → 点击 → 说服 → 加购 → 付款。每一步都有对应的运营动作。' },
    { k: 'single', q: '在后台改了价格，发现前台商品页还没变，最可能的原因是？', opts: ['改错了 SKU', '前台同步需要一点时间（通常十几分钟）', '价格不能改', '只有 Prime 会员能看到'], a: 1, why: '后台改动同步到前台不是实时的，改完建议稍等再去前台确认。' },
    { k: 'single', q: '商品页上出现 “Best Seller” 徽章意味着？', opts: ['这是平台自营商品', '它在这个类目里销量排名靠前', '它正在参加秒杀', '库存所剩不多'], a: 1, why: 'BSR 徽章代表类目销量排名靠前，是很有说服力的社会认同信号。' },
    { k: 'find', view: 'pp', q: '想提高转化率，下面哪个位置最值得优先优化？点击它。', hit: ['title', 'img', 'price', 'bullets', 'aplus'], target: 'img', why: '主图是影响点击和转化的第一要素 —— 它在搜索结果页就已经被买家看到了。' }
  ]
});

/* ③ 认识 Seller Central 后台：交互式后台地图 + 课程 */
MODULES.push({
  id: 'MSC', num: '③', part: 'know', icon: '🗺️', title: '认识卖家后台 Seller Central', en: 'Seller Central',
  type: 'map',
  desc: '后台长什么样、有哪些功能区，以及「我要做一件事，应该去哪里找」。',
  lessons: [
    {
      id: 'MSC-1', icon: '🏢', t: '后台整体结构：一栋楼的楼层图', en: 'Structure',
      one: 'Seller Central 就像一栋楼：一楼看今天，二楼管商品，三楼管发货，别的楼层各司其职。',
      what: '后台有十几个一级菜单，但新人常打开的只有五六个。先记住这张楼层图，就不会迷路。',
      where: 'sellercentral.amazon.com，登录后左侧就是菜单。',
      how: '对着下面的树看一遍：每个菜单负责哪一类事，右边的小字就是它的「一句话职责」。',
      when: '入职第一天；之后忘了某个功能在哪，也回来查这张图。',
      case: '主管让你「把 XX 商品的库存改一下」——你查地图：这是「货」的事 → 去 Inventory（库存）楼层。',
      viz: function () {
        return VIZ.listTree('Seller Central 卖家后台', [
          { icon: '🏠', en: 'Home', cn: '首页', d: '今天有什么事情需要处理？', tag: '每天先看' },
          { icon: '📚', en: 'Catalog', cn: '目录 / 商品', d: '管理 Listing、商品信息' },
          { icon: '📦', en: 'Inventory', cn: '库存', d: 'FBA 库存、补货、库存状态' },
          { icon: '🧾', en: 'Orders', cn: '订单', d: '查看订单、配送情况、回复买家消息' },
          { icon: '📣', en: 'Advertising', cn: '广告', d: '广告投放、关键词、预算、竞价' },
          { icon: '📊', en: 'Reports', cn: '数据报告', d: '下载销售、流量、业务数据' },
          { icon: '🎯', en: 'Promotions', cn: '促销', d: 'Coupon、折扣、促销活动' },
          { icon: '⭐', en: 'Brands', cn: '品牌', d: 'A+ 页面、品牌分析、Vine' },
          { icon: '🛡️', en: 'Performance', cn: '绩效', d: '账号健康、违规、绩效问题' },
          { icon: '💰', en: 'Payments', cn: '付款', d: '余额、14 天结算周期、账单明细' },
          { icon: '⚙️', en: 'Settings', cn: '设置', d: '账号信息、权限、配送与通知设置' }
        ], { rowH: 54 });
      }
    },
    {
      id: 'MSC-2', icon: '🔗', t: '商品的身份证明：ASIN / SKU / 父子 ASIN', en: 'Product Identity',
      one: 'ASIN = Amazon 给商品的身份证；SKU 是你自己给货起的内部小名。两者都要会认。',
      what: '一个商品在后台有好几个编号，新人最容易搞混。<b>ASIN 是平台的，SKU 是你的</b>，另外还有 FNSKU（FBA 仓内条码）和父 / 子 ASIN（变体关系）。',
      where: 'Inventory 和 Catalog 列表里都能看到；ASIN 在前台网址里也能看到（/dp/ 后面那串 10 位）。',
      how: '对照下图记住：<b>Listing = 一个商品页面</b>，挂在某个<b>类目</b>里，属于某个<b>Brand 品牌</b>；多规格时用<b>父 ASIN</b> 统领多个<b>子 ASIN</b>。',
      when: '上架、改 Listing、开广告、查数据时天天要用。',
      case: '滤杯有黑、白两色：父 ASIN 不单独售卖（只是个壳），黑白两个子 ASIN 各自可卖、各自有库存和评价。',
      viz: function () {
        return VIZ.listTree('一个 Listing（商品页）', [
          { icon: '🆔', en: 'ASIN', cn: '亚马逊商品身份证', d: '系统自动生成 · 前台 /dp/ 后面那串 · 10 位', tag: '平台给' },
          { icon: '🏷️', en: 'SKU / MSKU', cn: '卖家自定义编号', d: '你自己编的内部货号，用来认自己的货', tag: '你自己起' },
          { icon: '📦', en: 'FNSKU', cn: 'FBA 仓内条码', d: '做 FBA 时贴在商品或外箱上的标签码', tag: '仓库用' },
          { icon: '👨‍👦', en: 'Parent ASIN', cn: '父 ASIN', d: '多变体商品的「壳」，本身不可售、无价格', tag: '统领' },
          { icon: '👶', en: 'Child ASIN', cn: '子 ASIN', d: '具体的每个规格（黑色 / 白色 / 大号 / 小号）', tag: '真正卖的' },
          { icon: '📄', en: 'Listing', cn: '商品页面', d: '标题 + 图片 + 五点 + A+ 的完整展示页', tag: '买家看到' },
          { icon: '🗂️', en: 'Category', cn: '类目', d: '商品归类的位置，决定佣金比例和排名池', tag: '决定佣金' },
          { icon: '⭐', en: 'Brand', cn: '品牌', d: '备案后解锁 A+、旗舰店、品牌分析', tag: '需商标' }
        ], { rowH: 54 }) + '<div class="viznote">一句话记牢：<b>ASIN = 亚马逊识别一个商品的身份证</b>。别人跟卖你，就是在同一个 ASIN 上挂售。</div>';
      }
    },
    {
      id: 'MSC-3', icon: '🧭', t: '我要做什么 → 应该去后台哪里找', en: 'Where to Go',
      one: '这是后台学习最重要的能力：把「我想做的事」翻译成「去点哪个菜单」。',
      what: '新人看到十几个英文菜单会慌。其实只要记住一张「任务 → 位置」的对照表就够了。',
      where: 'Seller Central 全站。',
      how: '先想清楚自己做的是哪类事（改信息 / 管货 / 处理订单 / 看数据 / 花钱投广告 / 查风险），再去对应楼层。',
      when: '任何时候不知道点哪里，就回来查这张表。',
      case: '「客人问什么时候发货」→ 属于订单与沟通 → Orders → Buyer-Seller Messages。',
      viz: function () {
        var rows = [
          ['我想上架一个新品', 'Catalog → Add Products', '创建商品、生成 ASIN'],
          ['我想改标题 / 图片 / 五点', 'Catalog → Edit Listing', '改 Listing 信息'],
          ['我想改价格或数量', 'Inventory → Manage All Inventory', '价格 / 数量'],
          ['我想知道还剩多少货', 'Inventory → Manage FBA Inventory', '可售 / 在途 / 预留'],
          ['我要发货到 FBA 仓库', 'Inventory → Manage FBA Shipments', '创建发货计划、打箱唛'],
          ['我要回复客人消息', 'Orders → Buyer-Seller Messages', '24 小时内必须回'],
          ['我要看订单 / 处理退货', 'Orders → Manage Orders / Returns', '查订单状态、退款'],
          ['我看今天卖了多少、有没有异常', 'Home（首页）', '销量 + 待处理事项'],
          ['我要看流量和转化率', 'Reports → Business Reports', 'Sessions / CVR'],
          ['我要开广告 / 调预算', 'Advertising → Campaign Manager', 'Campaign、bid、预算'],
          ['我要做优惠券', 'Promotions → Create Coupon', '前台会带绿色标签'],
          ['我要检查账号风险', 'Performance → Account Health', '健康分、违规通知'],
          ['我要做 A+ 图文', 'Brands → A+ Content Manager', '需先品牌备案'],
          ['我要查钱到账没有', 'Payments → Transactions', '结算与余额']
        ];
        var s = '<table class="en table"><thead><tr><th>我要做什么</th><th>去哪里找（英文路径）</th><th>说明</th></tr></thead><tbody>';
        rows.forEach(function (r) { s += '<tr><td><b>' + r[0] + '</b></td><td><code>' + r[1] + '</code></td><td>' + r[2] + '</td></tr>'; });
        return s + '</tbody></table>';
      }
    },
    {
      id: 'MSC-4', icon: '📅', t: '每天都要用的后台操作（手把手）', en: 'Daily Routines',
      one: '回复买家消息、看绩效 —— 这两件事有硬性时效，是每天必须先做的。',
      what: '后台功能很多，但真正每天都可能用到的，集中在「沟通」和「风险」两类。',
      where: 'Orders → Buyer-Seller Messages；Performance → Account Health。',
      how: '回复客人：消息列表 → 打开未读 → 用英文模板礼貌回复 → 建议 24 小时内处理完毕，<b>绝不引导站外交易</b>。看绩效：Account Health 看颜色（绿 / 黄 / 红），红色项当天必须处理。',
      when: '每天上班第一时间检查。',
      case: '买家问「Is this dishwasher safe?」→ 你 24 小时内给明确答复并补充图标依据 → 避免一条差评，甚至直接换来一个订单。',
      viz: function () {
        return VIZ.flow([
          { icon: '🔔', t: '① 打开 Home', d: '先看有没有红色警告 / 未读消息' },
          { icon: '💬', t: '② 回买家消息', d: 'Orders → Buyer-Seller Messages · 24h 内' },
          { icon: '🛡️', t: '③ 看绩效', d: 'Performance → Account Health · 看颜色' },
          { icon: '📦', t: '④ 看库存', d: 'Inventory · 可售天数是否告急' },
          { icon: '📣', t: '⑤ 看广告', d: 'Advertising · 预算有没有跑超' },
          { icon: '📝', t: '⑥ 记到表格', d: '当天关键数据留一行' }
        ], { dir: 'h' });
      }
    },
    {
      id: 'MSC-5', icon: '📋', t: '后台区域 × 主要看什么 × 日常用途', en: 'Region Cheat Sheet',
      one: '一张表记住 7 个高频后台区域，每天照着扫一遍就不会漏东西。',
      what: '这张表是从「新人每天到底要盯哪几个地方」倒推出来的精简版地图。',
      where: 'Seller Central。',
      how: '每天按 ①→⑦ 的顺序扫一遍，大约 20 分钟，能挡住 80% 的事故。',
      when: '每个工作日早上。',
      case: '今天库存那格显示可售天数只剩 12 天 → 立刻提补货，而不是等断货。',
      viz: function () {
        var rows = [
          ['🏠 首页 Home', '通知、异常、当日销售', '看今天有没有事情要处理'],
          ['📦 库存 Inventory', 'FBA 可售数量、在途、预留', '判断会不会断货 / 要不要补货'],
          ['📚 商品 / Listing', '商品信息是否完整、有没有报错', '修改和检查 Listing'],
          ['🧾 订单 Orders', '订单状态、配送、退货、买家消息', '处理订单异常和客户沟通'],
          ['📣 广告 Advertising', '花费、订单数、ACOS、关键词表现', '每天做广告优化'],
          ['📊 业务报告 Business Reports', '销售额、流量 Sessions、转化率', '做数据分析和复盘'],
          ['⚠️ 绩效 Performance', '账户健康分、ODR、违规通知', '检查账号有没有被处罚的风险']
        ];
        var s = '<table class="en table"><thead><tr><th>后台区域</th><th>主要看什么</th><th>日常用途</th></tr></thead><tbody>';
        rows.forEach(function (r) { s += '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; });
        return s + '</tbody></table>';
      }
    },
    {
      id: 'MSC-6', icon: '🆘', t: '实在不知道怎么办：开 Case 找官方', en: 'Open a Case',
      one: '后台任何解决不了的问题，官方都有人工入口：Help → Get Support → 开 Case。',
      what: 'Case 就是你和 Amazon 官方之间的工单。丢件、Listing 被误判、账户被误伤，都要通过它解决。',
      where: '右上角 Help → Get support → Contact us。',
      how: '说清三件事：哪个 ASIN / 订单号、发生了什么、你希望怎么处理。附上截图和证据会有效得多。',
      when: '自己查不到原因、或需要平台介入时。',
      case: '入仓 500 个只上架 480 个 → 先查 Shipment 差异 → 超过一定天数仍缺失，就开 Case 申请调查赔偿。',
      viz: function () {
        return VIZ.flow([
          { icon: '❓', t: '① 遇到问题', d: '先自查一遍常见原因' },
          { icon: '🆘', t: '② Help → Get Support', d: '右上角帮助入口' },
          { icon: '✍️', t: '③ 描述问题', d: 'ASIN / 订单号 + 现象 + 诉求 + 截图' },
          { icon: '💬', t: '④ 与客服沟通', d: '英文沟通，要求升级要讲理由' },
          { icon: '✅', t: '⑤ 跟踪结果', d: '在 Case Log 里看回复与结案' }
        ], { dir: 'h' });
      }
    }
  ],
  quiz: [
    { k: 'single', q: 'ASIN 是什么？', opts: ['你自己给商品编的货号', 'Amazon 给商品自动生成的身份证号（10 位）', '仓库条码 FNSKU', '订单编号'], a: 1, why: 'ASIN 由平台生成、前台 /dp/ 后可见；自己编的叫 SKU/MSKU，仓库条码叫 FNSKU。' },
    { k: 'single', q: '想修改商品的标题、图片、五点描述，应该去哪个菜单？', opts: ['Inventory', 'Catalog', 'Payments', 'Performance'], a: 1, why: '改 Listing 信息在 Catalog（商品目录）；改价格和库存才去 Inventory。' },
    { k: 'find', view: 'sc', q: '买家发消息询问发货时间，你应该去哪个菜单回复？', hit: ['nav.catalog', 'nav.reports', 'nav.orders', 'nav.advertising'], target: 'nav.orders', why: '买家消息在 Orders → Buyer-Seller Messages，必须在 24 小时内回复。' },
    { k: 'single', q: '父 ASIN 与子 ASIN 的关系是？', opts: ['父 ASIN 是主推款，子 ASIN 是赠品', '父 ASIN 只是多变体的“壳”，不可售；子 ASIN 才是真正能卖的具体规格', '两者没有区别', '父 ASIN 只用在广告里'], a: 1, why: '变体父子结构中，父 ASIN 不可售无价格，真正可售的是各规格对应的子 ASIN。' },
    { k: 'single', q: '检查账号有没有被处罚的风险，应该看哪里？', opts: ['Home 的今日销量', 'Performance → Account Health', 'Reports → Business Reports', 'Catalog → Fix Product Issues'], a: 1, why: 'Account Health（账户健康）集中展示 ODR、违规、迟发率等风险指标。' },
    { k: 'find', view: 'sc', q: '想看某个 ASIN 昨天的访客数（Sessions）和转化率，去哪个菜单？', hit: ['nav.inventory', 'nav.reports', 'nav.performance', 'nav.brands'], target: 'nav.reports', why: 'Reports → Business Reports → Detail Page Sales and Traffic，可按 ASIN 看 Sessions 和 Unit Session %。' },
    { k: 'single', q: '后台里处理不了、需要 Amazon 官方介入时应该？', opts: ['发邮件给朋友问问', '开 Case 联系卖家支持（Help → Get Support）', '直接在群里抱怨', '删除商品重开'], a: 1, why: 'Case 是官方工单渠道。说清 ASIN / 订单号 + 现象 + 诉求 + 截图最有效。' },
    { k: 'single', q: '关于 SKU 和 ASIN，正确的是？', opts: ['SKU 是平台给的，ASIN 是自己的', 'ASIN 是平台给的，SKU 是自己编的', 'ASIN 用于仓库发货，SKU 用于广告', '两个都不对外公开'], a: 1, why: 'ASIN 由 Amazon 生成；SKU（MSKU）是卖家自定义的内部编号。' },
    { k: 'order', q: '把每天早上后台巡查的合理顺序拖出来：', items: ['首页看通知和异常', '查看绩效 / 账户健康', '回复买家消息', '看库存可售天数', '看广告花费和 ACOS'], why: '先处理有硬性时效和风险的事（绩效、消息），再看经营指标。' },
    { k: 'find', view: 'sc', q: '要做 Coupon 优惠券促销，应该去哪个菜单？', hit: ['nav.promo', 'nav.brands', 'nav.settings', 'nav.payments'], target: 'nav.promo', why: 'Promotions（促销）里可以创建 Coupon、折扣和 Prime 专属折扣。' }
  ]
});
