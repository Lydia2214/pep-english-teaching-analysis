const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: Nature & Science — 自然现象与科学探究",
  subtitle: "人教版（PEP）小学英语四年级上册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "自然科学话题激发天然的好奇心；用英语描述自然现象让STEM思维进入英语课堂；因果关系句型（because/when）让语言表达有了逻辑深度",
  overviewItems: [
    "核心话题：自然现象（Natural Phenomena）与科学探究过程",
    "核心句型：What causes ___? It happens when ___. Because of ___, ___. I wonder why ___.",
    "核心词汇：rainbow, earthquake, volcano, tornado, thunder, lightning, tides, gravity + observe, experiment, result, record",
    "语法重点：because/because of引导原因；when引导时间条件；I wonder why___好奇心表达"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Why is the sky blue? I wonder why! Because sunlight scatters in the atmosphere.", "能用I wonder why表达好奇，用because解释原因"],
    ["Let's learn", "自然现象词汇：rainbow/earthquake/volcano/tornado/thunder/lightning", "能听说认读6个自然现象词汇"],
    ["Let's read", "自然科学探究短文：How Does a Rainbow Form?", "能理解科学解释短文，提取因果信息"],
    ["语法重点", "because + 原因子句；because of + 名词短语", "能用because/because of解释原因"],
    ["科学实验汇报", "用英语描述简单实验过程和结果", "能用英语描述观察、实验和结论"]
  ],
  keyPoints: [
    "I wonder why___的认知功能：wonder表达「好奇/想知道」——这是科学思维的起点；培养学生用英语表达好奇心，是STEM语言教育的核心；「Scientists always wonder why. So do we!」",
    "because vs because of的区分：I was late because it rained.（because+句子）vs I was late because of the rain.（because of+名词/名词短语）；通过大量例子感知区别，不急于总结规则",
    "自然现象词汇的文化连接：中国有很多自然奇观（黄河/长江/泰山/喀斯特地貌）；用英语描述中国自然奇观，让学生成为自然文化的英语传播者",
    "科学英语的规范性：observe/experiment/result/record是科学方法的四个关键词；用英语学科学，是跨语言的科学思维训练；这些词在中英文的科学语境中功能对应"
  ],
  difficulties: [
    "难点一：volcano /vɒlˈkeɪnəʊ/ 三音节，且结尾/keɪnəʊ/是CVCe结构的变体；联系「火山」的壮观形象帮助记忆；或联系Vulcan（罗马火神）的词源",
    "难点二：tornado /tɔːˈneɪdəʊ/ 来自西班牙语；注意重音在第二音节；与thunder（雷）/lightning（闪电）一起教——天气系统的词汇群",
    "难点三：because vs because of的边界——有时很难区分是用句子还是名词短语；给学生一个简单测试：「After because of, can you put just a noun? Yes → use because of. No → use because」"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["自然现象词汇孤立记忆", "只教rainbow/earthquake词汇，没有科学解释", "每个自然现象配一句简单的科学解释：「A rainbow forms when sunlight hits water droplets.」——词汇+解释一起教"],
    ["科学探究变成照本宣科", "学生读教材里的科学解释，没有真实的探究过程", "设计简单课堂实验（彩虹瓶/地震模型）；学生观察并用英语描述What I see / What I think happens——真实探究"],
    ["因果表达停留在句型层面", "学生能说because句型，但因果关系不清晰", "专门练习因果逻辑：给出两个事实，学生判断哪个是原因哪个是结果，再用because连接——逻辑先于语法", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["自然现象Why Book", "用因果句型解释自然现象", "每人选一个自然现象，写「Why___?」和解答；制作成小书；「Why does it rain? Because water evaporates and forms clouds, then falls as rain.」——简单科学写作", "20分钟"],
    ["课堂彩虹实验", "通过真实实验体验科学探究语言", "用水和手电筒制造简单彩虹；学生用英语描述：「I observe___. I think___because___. The result is___.」——语言服务于科学探究", "15分钟"],
    ["自然奇观英语介绍", "用英语介绍中国自然奇观", "小组选一个中国自然奇观（黄山/桂林山水/壶口瀑布）；用英语介绍：名称/位置/特征/成因——文化+科学+语言的综合输出", "15分钟"]
  ],
  demoScriptTitle: "Unit 5 I wonder why+因果表达教学示范",
  demoScriptSteps: [
    "好奇心激活（5分钟）：展示自然奇观图片（彩虹/闪电/火山）；「I wonder WHY a rainbow has so many colours!」表达真实好奇；「What do YOU wonder about?」收集学生好奇问题。",
    "自然现象词汇（7分钟）：逐一教rainbow/earthquake/volcano/tornado/thunder/lightning；配壮观图片；配情感词：「Wow! Scary! Amazing!」——情感投入帮助记忆。",
    "because句型引入（8分钟）：「Why does thunder follow lightning? BECAUSE sound travels slower than light!」用已知的物理知识引出because；「Because + the reason.」对比because of + 名词。",
    "学生解释自然现象（5分钟）：给出提示「Why is the sky blue? Give me a simple answer using BECAUSE.」学生尝试——即使不科学也没关系，关键是用英语表达原因。",
    "Why Book布置（5分钟）：「Choose ONE natural phenomenon. Write: What is it? Why does it happen? Use BECAUSE!」——作业延伸学习。"
  ],
  storyHooks: [
    "「中国四大自然奇观」：「China has some amazing natural wonders! The Huangshan Mountains, Guilin's karst landscape, the Yangtze River, the Gobi Desert.」——在英语中为中国自然骄傲。",
    "「古人怎么解释自然现象」：「Ancient people thought lightning was thrown by gods. Now we know it's electricity!」——科学进步的历史，理性思维的价值。",
    "「你是小小科学家」：「Every scientist started with 'I wonder why'. Newton wondered why apples fall. Einstein wondered about light. What do YOU wonder?」——科学探究精神的种子。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["自然现象词汇6个", "图片情感激活+词汇教学", "能听说认读6个自然现象词汇"],
    ["I wonder why___好奇表达", "好奇问题收集", "能用I wonder why表达好奇心"],
    ["because/because of因果表达", "自然现象解释+Why Book", "能用because/because of解释原因"],
    ["科学探究语言（observe/result）", "课堂实验描述", "能用英语描述简单的科学探究过程", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读6个自然现象词汇，并简单解释", "能掌握5个", "能掌握4个核心词汇", "少于4个"],
    ["因果表达", "能用because/because of正确表达因果关系", "because使用基本正确，because of偶有混用", "能用because表达原因", "因果表达困难"],
    ["科学探究描述", "能完整描述观察、过程、结果，语言准确", "能描述基本的科学过程", "能描述观察结果", "描述困难"],
    ["Why Book质量", "内容科学正确，语言流畅，有个人思考", "内容基本正确，语言基本流畅", "内容简单，语言基本正确", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "自然现象词汇（rainbow/earthquake/volcano/tornado）+好奇心激活", "能听说认读4个自然现象词汇"],
    ["第2课时", "扩展词汇（thunder/lightning/tides）+I wonder why___好奇表达", "扩展词汇，引入好奇心表达"],
    ["第3课时", "because/because of因果表达+自然现象解释", "能用because/because of解释原因"],
    ["第4课时", "科学探究语言+课堂实验描述", "能用英语描述实验观察和结果"],
    ["第5课时", "综合复习+Why Book制作", "综合运用自然科学词汇和因果表达"],
    ["第6课时", "单元检测+中国自然奇观英语介绍", "检测听说读写，展示自然现象描述能力"]
  ],
  transitionNote: "Unit 6（Traditional Crafts）：话题转向中国传统手工艺（Traditional Crafts）；词汇：paper cutting/calligraphy/pottery/silk weaving/kite making/embroidery；句型：This is made of/from___. It's used for___. People have been making this for___ years.；文化主题：中国传统工艺的英语介绍；以文化自豪感收官四年级上册，强化学生作为中华文化英语传播者的身份认同。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册四年级英语_Unit5_自然现象科学探究_教材解析.docx", buf); console.log("Done: 英语四上Unit5"); });
