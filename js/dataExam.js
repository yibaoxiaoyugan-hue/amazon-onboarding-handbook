/* ============================================================
 * 新人考试：基础知识 20 + 后台操作 10 + 数据判断 5 + 运营场景 5
 * dim = 能力维度：base / backend / listing / ads / data / judge
 * ============================================================ */
window.EXAM = {
  title: '🎓 新人考试',
  desc: '40 道题，检验你能否独立上手。考完会生成「你的运营能力地图」，直接告诉你该补哪一块。',
  dims: [
    { id: 'base', t: '亚马逊基础', icon: '🌱', mods: ['mx', 'mb'], tip: '先把「平台是什么、有哪些特别的机制」搞扎实，否则后面所有操作都只是记按钮。' },
    { id: 'backend', t: '后台操作', icon: '🗺️', mods: ['MSC'], tip: '后台导航是每天都要用的肌肉记忆，建议照着后台地图逐个点一遍。' },
    { id: 'listing', t: 'Listing', icon: '📝', mods: ['mlisting'], tip: '买家看到的一切都在 Listing 上，它直接决定转化率。' },
    { id: 'ads', t: '广告', icon: '📣', mods: ['mads', 'madtune'], tip: '广告是花钱的活：先懂指标口径，再学每周怎么调。' },
    { id: 'data', t: '数据分析', icon: '📊', mods: ['mdata', 'mdaily'], tip: '看数据不是为了存档，是为了发现异常并验证动作有没有效。' },
    { id: 'judge', t: '运营判断', icon: '🧩', mods: ['msim', 'mdata'], tip: '真实工作里没有标准答案，只有「先查什么、为什么」的推理能力。建议去做运营场景训练。' }
  ],
  sections: [
    {
      id: 's1', t: '一、基础知识', n: '20 题', icon: '📚',
      d: '考察：亚马逊基础概念、ASIN、SKU、FBA、FBM、Listing、Buy Box、Sessions、CVR、ACOS、ROAS、CTR 等。',
      qs: [
        { k: 'single', dim: 'base', q: 'ASIN 是什么？', opts: ['你自己给商品编的内部货号', 'Amazon 给商品自动生成的 10 位身份证号', 'FBA 仓库的条码 FNSKU', '订单编号'], a: 1, why: 'ASIN 由平台生成、前台网址 /dp/ 后可见；自己编的叫 SKU / MSKU，仓库条码叫 FNSKU。' },
        { k: 'single', dim: 'base', q: 'SKU（MSKU）和 ASIN 的区别是？', opts: ['ASIN 是平台的，SKU 是卖家自己编的', 'SKU 是平台的，ASIN 是自己的', '两者完全一样', 'ASIN 只用于广告'], a: 0, why: 'ASIN 平台生成；SKU（MSKU）是卖家自定义的内部编号，用来在自己的系统里认货。' },
        { k: 'single', dim: 'base', q: '下面关于 FBA 的描述，正确的是？', opts: ['自己打包自己发货', '把货放到 Amazon 仓库，由 Amazon 负责拣货、包装、配送与售后', '只在欧洲站点可用', '不需要付任何费用'], a: 1, why: 'FBA = Fulfillment by Amazon，平台替你履约，但要收配送费和仓储费。' },
        { k: 'single', dim: 'base', q: 'FBM 指的是什么？', opts: ['亚马逊配送', '卖家自发货', '品牌推广广告', '仓库间调拨'], a: 1, why: 'FBM = Fulfillment by Merchant（也叫 MFN），卖家自己打包发货。' },
        { k: 'single', dim: 'base', q: 'Buy Box（黄金购物车）是什么？', opts: ['商品页右侧「加入购物车」那一块，综合表现最好的卖家才能拿到', '一个广告位', '后台的一个菜单', '买家收藏夹'], a: 0, why: 'Buy Box 由价格、配送、绩效等综合决定，只能有一个赢家；丢了它销量往往断崖式下跌。' },
        { k: 'single', dim: 'base', q: '「跟卖」是什么？国内淘宝有对应概念吗？', opts: ['别人可以在同一个 ASIN 链接上挂售自己的货；淘宝没有', '就是开广告', '把商品下架', '和买家私下交易'], a: 0, why: 'Amazon 的链接属于平台，谁都能来卖；淘宝是一店一链接，没有这回事。' },
        { k: 'single', dim: 'base', q: 'Review 和 Feedback 的区别是？', opts: ['Review 针对商品，Feedback 针对卖家服务', '两者完全一样', 'Review 后台可见，Feedback 前台可见', 'Feedback 是广告数据'], a: 0, why: 'Review 影响转化率，Feedback 影响账户健康，两者都会影响生意但作用点不同。' },
        { k: 'single', dim: 'base', q: 'Sessions 指的是什么？', opts: ['广告曝光次数', '24 小时内同一买家算 1 次的访客数', '订单数', '页面总浏览量'], a: 1, why: 'Sessions ≈ 进店人数，Page Views 才是页面浏览量。' },
        { k: 'single', dim: 'base', q: '转化率（CVR）怎么算？', opts: ['订单数 ÷ 访客数（Sessions）', '点击数 ÷ 曝光数', '广告花费 ÷ 销售额', '访客数 ÷ 曝光数'], a: 0, why: 'CVR = 订单 ÷ Sessions，官方报表里叫 Unit Session Percentage；点击÷曝光是 CTR。' },
        { k: 'single', dim: 'base', q: 'CTR 指的是什么？', opts: ['点击率 = 点击数 ÷ 曝光数', '转化率', '广告花费占比', '复购率'], a: 0, why: 'CTR 看的是"看到的人有多少愿意点"，主要受主图、价格、星级影响。' },

        { k: 'single', dim: 'ads', q: 'ACOS 是什么？', opts: ['广告花费 ÷ 广告销售额', '广告花费 ÷ 总销售额', '广告销售额 ÷ 广告花费', '点击数 ÷ 曝光数'], a: 0, why: 'ACOS = 广告花费 ÷ 广告销售额，30% 表示花 30 元带来 100 元广告销售额。' },
        { k: 'single', dim: 'ads', q: 'ROAS 与 ACOS 的关系是？', opts: ['ROAS 是 ACOS 的倒数（销售额 ÷ 花费）', '两者完全一样', 'ROAS 只算自然单', 'ROAS 越高花费越高'], a: 0, why: 'ROAS = 广告销售额 ÷ 广告花费，ACOS 25% 相当于 ROAS 4。' },
        { k: 'single', dim: 'ads', q: 'TACOS 是什么？', opts: ['广告花费 ÷ 总销售额（看整个盘子对广告的依赖）', '广告花费 ÷ 广告销售额', '单个关键词的花费', '广告订单占比'], a: 0, why: 'TACOS 衡量整体，ACOS 只衡量广告带来的那部分销售。' },
        { k: 'single', dim: 'ads', q: 'CPC 指的是什么？', opts: ['买家点一次你要付的钱（单次点击成本）', '每单的广告成本', '每天的广告预算', '千次曝光成本'], a: 0, why: 'CPC = 花费 ÷ 点击次数；每个订单的广告成本叫 CPA。' },
        { k: 'single', dim: 'ads', q: 'Auto（自动投放）最大的用途是？', opts: ['让 Amazon 自己匹配流量，用来收集搜索词', '精准投放某个关键词', '否定无效词', '控制预算'], a: 0, why: 'Auto 用来"捡词"：跑一段时间后把出单词搬到 Manual 精准投放。' },
        { k: 'single', dim: 'ads', q: '广告里否定关键词（Negative Keyword）的作用是？', opts: ['屏蔽不想要且烧钱的搜索词，省钱', '提高曝光', '提高竞价', '增加关键词数量'], a: 0, why: '否定词是降 ACOS 最快的一招，把花钱不出单的词永久屏蔽。' },

        { k: 'single', dim: 'listing', q: '一个完整 Listing（商品页）通常不包含下面哪一项？', opts: ['标题', '主图与辅图', '五点描述', '工厂的生产排期表'], a: 3, why: 'Listing 是买家看到的一切：标题、图片、五点、A+、评价；生产排期属于供应链内部资料。' },
        { k: 'single', dim: 'listing', q: '父 ASIN 与子 ASIN 的关系是？', opts: ['父 ASIN 是"壳"不单独卖，子 ASIN 是具体规格', '父 ASIN 卖得更好', '两者没有区别', '子 ASIN 只用于广告'], a: 0, why: '变体关系：父体统领，子体才真正可售、有库存和评价。' },
        { k: 'single', dim: 'listing', q: 'A+ 页面（A+ Content）需要什么前提才能做？', opts: ['完成品牌备案（Brand Registry）', '开过广告', '使用 FBM', '有 10 条以上 Review'], a: 0, why: 'A+、品牌旗舰店、品牌分析、Vine 都是品牌备案后才解锁的工具。' },
        { k: 'single', dim: 'data', q: '后台业务报告里，官方对「转化率」的字段名叫什么？', opts: ['Unit Session Percentage', 'Click Through Rate', 'Buy Box Percentage', 'Impression Share'], a: 0, why: '官方叫 Unit Session Percentage = 订单数 ÷ Sessions，就是大家口头说的转化率。' }
      ]
    },
    {
      id: 's2', t: '二、后台操作', n: '10 题', icon: '🗺️',
      d: '考察：Seller Central 后台导航 —— 商品、库存、广告、业务报告、订单、账户健康分别在哪里看。',
      qs: [
        { k: 'find', view: 'sc', dim: 'backend', q: '想查看商品库存还够不够卖，应该点哪个菜单？', hit: ['nav.catalog', 'nav.reports', 'nav.inventory', 'nav.promo'], target: 'nav.inventory', why: 'Inventory（库存）看可售数量、在途、补货，是每天必看的区域。' },
        { k: 'find', view: 'sc', dim: 'backend', q: '买家发消息询问发货时间，你去哪里回复？', hit: ['nav.orders', 'nav.advertising', 'nav.brands', 'nav.settings'], target: 'nav.orders', why: 'Orders → Buyer-Seller Messages，必须在 24 小时内回复。' },
        { k: 'find', view: 'sc', dim: 'backend', q: '要查看广告花费和 ACOS，应该去哪个菜单？', hit: ['nav.reports', 'nav.advertising', 'nav.inventory', 'nav.performance'], target: 'nav.advertising', why: 'Advertising → Campaign Manager 看花费、销售额、ACOS 与搜索词报告。' },
        { k: 'find', view: 'sc', dim: 'backend', q: '要下载「按 ASIN 看访客和转化率」的数据，去哪里？', hit: ['nav.catalog', 'nav.orders', 'nav.reports', 'nav.promo'], target: 'nav.reports', why: 'Reports → Business Reports（Detail Page Sales and Traffic）是数据分析的起点。' },
        { k: 'find', view: 'sc', dim: 'backend', q: '检查账号有没有被处罚的风险，应该看哪里？', hit: ['nav.home', 'nav.performance', 'nav.payments', 'nav.catalog'], target: 'nav.performance', why: 'Performance → Account Health 看账户健康分、ODR、违规通知。' },
        { k: 'single', dim: 'backend', q: '「改 Listing 的标题和五点」和「改价格 / 库存数量」分别在哪？', opts: ['标题五点在 Catalog，价格库存在 Inventory', '都在 Orders', '都在 Advertising', '都在 Payments'], a: 0, why: 'Catalog 管商品信息，Inventory 管报价与货。新人最容易混这两个。' },
        { k: 'single', dim: 'backend', q: '创建优惠券 Coupon 应该在哪个区域？', opts: ['Promotions（促销）', 'Orders（订单）', 'Performance（绩效）', 'Settings（设置）'], a: 0, why: '促销、折扣、Deal、Prime 专属折扣都在 Promotions / Marketing 区域。' },
        { k: 'single', dim: 'backend', q: 'A+ 图文和品牌分析（ABA）在哪个菜单？', opts: ['Brands（品牌）', 'Reports', 'Inventory', 'Payments'], a: 0, why: 'Brands 是品牌备案后解锁的菜单，没备案时这里是灰的。' },
        { k: 'single', dim: 'backend', q: '想查「某笔钱为什么没到账」，应该看哪里？', opts: ['Payments（付款）→ Transactions', 'Advertising', 'Catalog', 'Brands'], a: 0, why: 'Payments 查看余额、14 天结算周期与每一笔交易明细。' },
        { k: 'single', dim: 'backend', q: '后台遇到自己解决不了的问题，正规做法是？', opts: ['开 Case 找 Seller Support（卖家支持）', '在论坛发帖子骂平台', '让买家自己去投诉', '放着不管'], a: 0, why: 'Seller Support / Case Log 是官方处理后台问题的渠道，也是申诉的正规入口。' }
      ]
    },
    {
      id: 's3', t: '三、数据判断', n: '5 题', icon: '📊',
      d: '给出一组简单数据，判断可能出了什么问题。重点看「先拆哪个指标」。',
      qs: [
        { k: 'single', dim: 'data', q: '销量 138 → 62；Sessions 1,204 → 1,180；CVR 11.4% → 5.3%。问题最可能在？', opts: ['流量端（没人来）', '转化端（来了不买），优先查 Buy Box / 价格 / 评价', '广告停投了', '账号被封了'], a: 1, why: 'Sessions 基本没变而 CVR 腰斩 → 锁定转化端，购物车丢失是头号嫌疑。' },
        { k: 'single', dim: 'data', q: 'Sessions 1,600（持平）；CVR 12% → 6.8%；新增 2 条 1 星 Review。先查什么？', opts: ['差评内容 + 竞品页面对比', '关键词排名', '广告预算', '汇率'], a: 0, why: '流量正常、转化掉 → 页面与评价端优先；差评和竞品动作是最常见诱因。' },
        { k: 'single', dim: 'data', q: 'ACOS 24% → 41%；花费 $86 → $142；CPC $0.62 → $0.95；广告订单减少。第一动作是？', opts: ['下搜索词报告，找出烧钱不出单的词并加否定词', '把所有竞价降 30%', '关掉所有广告', '把预算翻倍'], a: 0, why: 'ACOS 异常先看搜索词报告止血，再针对性调竞价，不能一刀切。' },
        { k: 'single', dim: 'data', q: '可售 320 件，日均 45 件，备货周期 57 天，在途 0。结论是？', opts: ['必然断货，立刻补货 + 提价控速 + 控制广告', '库存很健康', '应该降价清仓', '应该下架'], a: 0, why: '可售天数 7 天 < 备货周期 57 天，缺口 50 天，必须立刻补货并给库存"续命"。' },
        { k: 'single', dim: 'data', q: '曝光高、CTR 低、CVR 正常。最该优化的是？', opts: ['主图 / 价格 / 星级（影响点击）', '否定关键词', '库存数量', '付款方式'], a: 0, why: 'CTR 低说明"看到的人不想点"，主要看主图、价格、星级与标题相关性。' }
      ]
    },
    {
      id: 's4', t: '四、运营场景', n: '5 题', icon: '🧩',
      d: '模拟真实工作：遇到这些情况，你的第一反应应该是什么？',
      qs: [
        { k: 'single', dim: 'judge', q: '销量突然下降 55%，你的第一步是？', opts: ['拆公式：先看 Sessions 有没有下降，再看 CVR', '立刻降价', '立刻加广告预算', '立刻改主图'], a: 0, why: '所有销量问题都从"销量 = Sessions × CVR"开始拆，先定位再动手。' },
        { k: 'single', dim: 'judge', q: '广告 ACOS 突然升高，最不该先做的是？', opts: ['不看报告直接把所有竞价砍一半', '下搜索词报告找烧钱词', '加否定关键词', '核对目标 ACOS 与盈亏平衡'], a: 0, why: '一刀切降竞价会连赚钱的精准词一起打死，正确做法是先定位再精准调整。' },
        { k: 'single', dim: 'judge', q: '库存只剩 7 天，备货要 57 天，你的组合动作是？', opts: ['立刻补货 + 适度提价降速 + 控制广告力度', '等卖完再说', '全部下架', '只加广告冲销量'], a: 0, why: '补货解决长期问题，提价和控广告是给现有库存续命，撑到新货入仓。' },
        { k: 'single', dim: 'judge', q: '主要竞品长期降价到 $19.99，你的售价 $22.99，盈亏平衡价 $18.5。怎么判断？', opts: ['先确认是否长期降价，再算能否跟价，不能跟就用 Coupon / 页面 / 差异化保转化', '必须跟到比他低', '完全不用管', '投诉他低价倾销'], a: 0, why: '先判断性质、再算盈亏平衡，价格战永远不是第一选择。' },
        { k: 'single', dim: 'judge', q: 'Sessions 正常但 CVR 下降，改完页面之后最重要的一步是？', opts: ['记录修改日期与内容，3~7 天后回看 CVR', '马上再改三处', '改完就不管了', '把价格降到最低'], a: 0, why: '没有记录就无法归因，没有跟踪就无法验证 —— 这是运营能不能进步的分水岭。' }
      ]
    }
  ]
};
