const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: My Dream — 我的梦想",
  subtitle: "人教版（PEP）小学英语六年级上册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级上册开篇聚焦梦想与志向；六年级是小学英语的最高年级，语言要求全面提升；从个人梦想出发，连接价值观表达与社会意识",
  overviewItems: [
    "核心话题：梦想与志向（Dreams & Aspirations）",
    "核心句型：What do you want to be in the future? I want to be a ___ because ___. My dream is to ___. I believe I can achieve my dream if ___.",
    "核心词汇：dream, aspiration, achieve, goal, effort, passion, talent, determination + persist, succeed, challenge",
    "语法重点：want to / would like to / hope to + 动词原形；if条件句（真实条件）；because引导原因从句"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What's your dream? I want to be a doctor because I want to help people. My dream is to work in a hospital abroad one day.", "能用多种句式表达梦想和志向"],
    ["Let's learn", "梦想相关词汇：dream/aspiration/goal/effort/passion/determination + 高阶职业词汇", "能认读梦想主题词汇，理解其内涵"],
    ["Dream Interview", "采访同伴的梦想，追问理由和计划", "能进行深度梦想话题的英语对话"],
    ["语法重点", "want to/would like to/hope to对比；if真实条件句；because从句", "能使用多种句式完整表达梦想及其理由"],
    ["My Dream Essay写作", "写一篇「我的梦想」正式短文", "能写3-5句话结构完整的梦想短文"]
  ],
  keyPoints: [
    "梦想表达的语言丰富性：I want to be/I would like to be/My dream is to/I hope to——这四种表达都在讲梦想，但语气和正式程度不同；让学生感知语言的层次，不只是背一个句型",
    "because vs because of的区分：I want to be a nurse because I care about sick people（因为+完整从句）vs I want to be a nurse because of my sick grandmother（因为+名词）——六年级开始关注语言精准性",
    "if真实条件句（vs五年级的虚拟条件句）：If I work hard, I will achieve my dream.（真实条件，用will）——与五年级If___would___（虚拟）形成对比；通过语境区分两种条件句",
    "梦想的深层探讨：「Why do you have this dream?」「Who inspired you?」「What challenges will you face?」——追问让学生的英语表达有了真实的情感深度，超越「I want to be a doctor. Doctors help people.」的浅层表达"
  ],
  difficulties: [
    "难点一：would like to vs want to的正式程度差异——对话中两者可互换，但正式写作中would like to更礼貌；通过语境对比（日常对话 vs 演讲/作文）帮助学生感知",
    "难点二：because引导从句的结构——I want to be a teacher because (I think) education is the most important thing.——because后接完整句子（主语+谓语），学生容易只写名词；专项强调from sentence",
    "难点三：achieve /əˈtʃiːv/、determination /dɪˌtɜːmɪˈneɪʃən/的发音和拼写——六年级词汇多音节化；分音节法+联系词根（determine→determination）帮助拼写"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["梦想讨论流于形式", "所有学生说「I want to be a doctor/teacher/astronaut」，没有个性化内容", "追问改变深度：「WHY that dream? WHEN did you first dream about it? WHO inspired you?」——个性化问题产生个性化语言"],
    ["写作模板化", "学生套用固定模板写作，几乎雷同", "提供多个句式选项而非固定模板；奖励「最独特的梦想」——创意表达比正确模板更有价值"],
    ["忽视梦想的现实性讨论", "只鼓励「伟大的梦想」，不讨论实现路径", "加入「How can you achieve your dream?」：「What do you need to learn? What habits do you need to build?」——让梦想有了行动框架", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Dream Auction梦想拍卖", "探索梦想的价值和优先顺序", "每人获得100「梦想币」，拍卖清单包括：world peace/cure a disease/invent a time machine/be famous等；学生用英语说明为何要拍这个——价值观讨论激活深度英语表达", "15分钟"],
    ["Dream Interview采访", "在真实对话中深入探讨梦想话题", "记者采访格式：What's your dream? Why? When did you first have this dream? What will you do to achieve it?——链式追问训练完整的英语对话能力", "18分钟"],
    ["My Dream Board制作", "综合运用梦想词汇和句式", "制作梦想版：剪贴图片+英语标注；每张图片写一句I want to___because___；最终向小组介绍——视觉化让语言表达更具体", "18分钟"]
  ],
  demoScriptTitle: "Unit 1 梦想拍卖+Dream Interview教学示范",
  demoScriptSteps: [
    "梦想导入（5分钟）：「Six years of English learning — and now you're in Grade 6! What are YOU going to do with this English? Let's talk about your DREAMS.」引出话题；「What do you dream about at night? What do you dream about for your FUTURE?」——区分两种梦想，激发思考。",
    "词汇建立（7分钟）：梦想词汇图卡：dream/goal/passion/determination；每个词配一个名人故事：「Yao Ming had a dream. His passion was basketball. His determination made him the first Chinese NBA star.」——词汇在真实故事中习得。",
    "句型输入（6分钟）：「I have a dream. I want to___ because___. If I___, I will___.」教师示范；板书三种梦想表达句式；学生仿说——从输入到输出的引导。",
    "Dream Interview（10分钟）：学生两两采访；要求追问3次（Why? When? How?）；最后向全班分享最有趣的同伴梦想——采访让语言有了真实的交流目的。",
    "写作预告（2分钟）：「Tonight, think about your dream. Tomorrow, we'll write it as a proper essay. Three sentences minimum: what your dream is, why you have it, and how you'll achieve it.」"
  ],
  storyHooks: [
    "「梦想的价格」：「If dreams cost money, how much would YOUR dream cost? Health? Time? Sacrifice?」——梦想的代价比梦想本身更有思考价值。",
    "「你的榜样」：「Who in your life has shown you that dreams can come true? A parent? A teacher? A historical figure?」——榜样的故事让梦想有了真实的重量。",
    "「六年后的你」：「You're in Grade 6. In 6 more years, you'll be in college or working. What do you want people to say about you?」——时间线的延展让梦想更真实。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["want to/would like to/hope to/My dream is to", "Dream Interview采访", "能用4种句式表达梦想"],
    ["because___（完整从句）", "追问原因训练", "能用because引导完整原因从句"],
    ["If I___I will___（真实条件句）", "Dream Board制作", "能用if真实条件句表达实现路径"],
    ["梦想词汇8个", "拍卖游戏+图卡", "能认读并使用8个梦想相关词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["梦想表达句式", "能流利使用4种句式，语言丰富有个性", "能使用2-3种句式", "能使用I want to be___because___", "表达困难"],
    ["because从句", "能用because引导完整从句，理由具体", "能用because，从句基本完整", "能说出because+名词", "because使用困难"],
    ["词汇掌握", "能使用8个梦想词汇，语义准确", "能使用6-7个词汇", "能使用5个核心词汇", "词汇掌握少于5个"],
    ["写作", "能写5句以上，结构完整，有梦想+理由+计划", "能写3-4句，基本结构", "能写2-3句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "梦想词汇导入+want to/would like to引入", "能听说认读梦想词汇，使用want to表达"],
    ["第2课时", "because从句+if真实条件句+追问练习", "能用从句表达梦想理由和实现路径"],
    ["第3课时", "Dream Interview活动+深度对话训练", "能进行深度梦想话题英语对话"],
    ["第4课时", "梦想拍卖活动+价值观英语表达", "能用英语讨论梦想的价值和代价"],
    ["第5课时", "综合复习+My Dream Board制作", "综合运用所有本单元句式"],
    ["第6课时", "单元检测+My Dream Essay写作展示", "检测听说读写，展示梦想主题写作"]
  ],
  transitionNote: "Unit 2（Protecting the Environment）：话题转向环境保护（Protecting the Environment）深化；词汇：ecosystem/biodiversity/carbon footprint/renewable energy + endangered/sustainable/recycle；句型：We should___to protect___. If we don't___, ___will___. It's our responsibility to___；语法：情态动词should/must/ought to的辨析；从个人梦想延伸到对地球环境的责任，内在的关怀精神在更大的语境中延续。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册六年级英语_Unit1_梦想志向表达_教材解析.docx", buf); console.log("Done: 英语六上Unit1"); });
