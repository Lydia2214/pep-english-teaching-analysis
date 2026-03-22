const { buildDocument, Packer, fs } = require("../docx_template");
const unit = {
  title: "Unit 6: Cultures Around the World — 世界文化巡礼",
  subtitle: "人教版（PEP）小学英语四年级下册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "四年级下册收官单元；世界文化话题是英语国际交流功能的最高体现；以全球视野收官四年级，为五年级更复杂的跨文化学习做好铺垫",
  overviewItems: [
    "核心话题：世界各地文化（Cultures Around the World）的认识与比较",
    "核心句型：In ___, people usually ___. One famous landmark is ___. The typical food is ___. Different cultures are all ___.",
    "核心词汇：continent, culture, custom, tradition, monument, landmark, typical, diverse, unique, universal",
    "文化主题：七大洲文化特色；中国文化在世界的位置；文化多样性与共同人性"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What do you know about Japanese culture? In Japan, people bow to greet. Mt. Fuji is a famous landmark.", "能介绍一个国家的文化特色和著名地标"],
    ["Let's learn", "文化词汇：continent/culture/custom/tradition/monument/landmark/diverse", "能听说认读7个文化词汇"],
    ["Let's read", "世界文化多样性短文：One World, Many Cultures", "能理解世界文化介绍短文，建立多元文化意识"],
    ["文化主题", "七大洲文化特色与中国文化对比", "能用英语介绍一个洲的文化特点"],
    ["World Culture Fair", "模拟世界文化博览会，展示各国文化", "能用英语完整介绍一个国家或地区的文化"]
  ],
  keyPoints: [
    "七大洲的英语地理知识：Asia/Europe/Africa/North America/South America/Oceania/Antarctica——七大洲的英语名称是地理和语言的双重学习；每个大洲配代表性文化符号（金字塔/埃菲尔铁塔/长城）",
    "In___,people usually___的文化描述框架：「In Japan, people bow. In France, people kiss cheeks. In China, people shake hands.」——这个框架让学生可以描述任何文化习俗；是文化介绍的万能模板",
    "diverse/unique/universal三个形容词的文化哲学：diverse（多样的）——文化各不相同；unique（独特的）——每种文化都有其独特价值；universal（普遍的）——有些东西超越文化——love/friendship/music；三个词共同构成对文化多样性的完整理解",
    "中国文化在世界的位置：不是「东方奇异文化」，而是「世界文化的重要组成部分」；用英语介绍中国文化时，教师要帮助学生建立自信而非自卑的文化立场"
  ],
  difficulties: [
    "难点一：continent /ˈkɒntɪnənt/ 三音节；与country（国家）的区分——continent > country；「Asia is a continent. China is a country in Asia.」",
    "难点二：Oceania vs Australia——Oceania是大洲名，Australia是国家名；很多学生混淆；地图可视化帮助区分",
    "难点三：diverse /daɪˈvɜːs/ 和 unique /juːˈniːk/ 的发音；diverse重音在第二音节；unique的/juː/音"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["世界文化只是西方文化", "介绍Paris/New York/Tokyo，忽视非洲/南美洲文化", "确保覆盖7大洲文化；非洲/南美的文化同样精彩——Maasai beads/Carnival/Amazon forest"],
    ["文化介绍变成tourist brochure", "只介绍旅游景点，没有文化内涵", "深入文化习俗和价值观：「Why do Japanese people bow? What does it mean?」——文化背后的意义比表面现象更重要"],
    ["中国文化过于神秘化/异化", "「Chinese people eat with chopsticks and do kung fu」——刻板印象", "真实多元的中国文化介绍：传统+现代；城市+农村；科技+艺术——立体真实的文化形象", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["世界文化博览会", "综合运用文化描述框架，展示各国文化", "每组负责一个国家/地区；制作文化展示海报（地图/食物/习俗/地标）；用英语导览介绍；其他学生「参观」并提问——最高级的综合语言任务", "25分钟"],
    ["文化相同点大发现", "在文化多样性中发现共同人性", "让学生列举：「What do ALL cultures have in common?」——music/family/food/celebration/stories；「We're different AND the same.」——文化共通性的发现", "12分钟"],
    ["我是中国文化大使（四年级版）", "综合展示四年级学到的中国文化内容", "回顾四年级学过的中国文化话题（传统工艺/节日/食物/故事/科技）；每人选一个最想介绍的方面——四年级文化学习的综合收官", "10分钟"]
  ],
  demoScriptTitle: "Unit 6 世界文化博览会导入+文化描述框架教学示范",
  demoScriptSteps: [
    "文化冲击导入（5分钟）：快速展示世界各地问候方式的图片（握手/鞠躬/碰鼻/吻面颊/合十）；「All these people are greeting — but so differently! Why?」——多样性的即刻感受。",
    "七大洲速览（5分钟）：世界地图上快速定位七大洲；Asia/Europe/Africa...每个大洲配一个代表性图标；「China is in ASIA — the largest continent!」",
    "文化描述框架教学（8分钟）：示范In Japan框架：「In Japan, people usually BOW to greet. The typical food is sushi. One famous landmark is Mount Fuji.」让学生用同样框架描述China：「In China, people usually___. The typical food is___. One famous landmark is___.」",
    "文化多样性讨论（7分钟）：「Is one culture better than another?」讨论；引出diverse/unique/universal三个词；「Different is not worse — it's just DIFFERENT. And that's beautiful.」",
    "博览会布置（5分钟）：分组，每组选一个国家；「Research, prepare, and present at our World Culture Fair!」——最终任务布置。"
  ],
  storyHooks: [
    "「全球村」：「If the world were a village of 100 people: 60 would be Asian, 15 African, 11 European. What would this village be like?」——全球视野的数字化呈现。",
    "「文化借用」：「English has borrowed thousands of words from other languages: sofa (Arabic), jungle (Hindi), karate (Japanese), tofu (Chinese)!」——语言中的文化交流。",
    "「一个地球，共同家园」：「We have different languages, foods, and customs. But we all share one Earth. What responsibilities come with that?」——全球公民意识的收官。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["文化词汇7个", "七大洲文化速览", "能听说认读7个文化词汇"],
    ["In___,people usually___文化描述框架", "世界文化博览会", "能用框架句型描述文化特色"],
    ["diverse/unique/universal文化哲学词汇", "文化相同点发现", "能用这三个词描述文化多样性"],
    ["中国文化英语介绍（综合）", "中国文化大使收官", "能综合运用英语介绍中国文化", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确使用7个文化词汇描述不同文化", "能掌握5-6个", "能掌握4个核心词汇", "少于4个"],
    ["文化描述", "能用框架句型流利介绍不同文化，细节丰富", "能用框架介绍，细节一般", "能用框架介绍基本文化特色", "描述困难"],
    ["文化博览会表现", "展示内容丰富，语言流畅，文化理解深刻", "展示基本完整", "完成基本展示", "展示困难"],
    ["四年级整体能力", "能综合运用四年级所学词汇和语法进行跨文化交流", "能运用主要内容", "能完成基本任务", "综合运用困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "七大洲文化速览+文化词汇（continent/culture/custom/tradition）", "能认识七大洲，听说认读文化词汇"],
    ["第2课时", "In___,people usually___框架+典型文化习俗描述", "能用框架句型描述文化习俗"],
    ["第3课时", "One famous landmark is___+典型食物+文化特色综合介绍", "能完整介绍一个国家的文化特色"],
    ["第4课时", "Let's read世界文化短文+多元文化意识建立", "能理解世界文化多样性短文"],
    ["第5课时", "综合复习+世界文化博览会准备", "综合运用四年级所学文化词汇和句型"],
    ["第6课时", "世界文化博览会展示+四年级英语学习收官", "检测听说读写，以全球文化视野完美收官"]
  ],
  transitionNote: "五年级上册（Grade 5 Semester 1）：英语学习进入高年级阶段；语法重点：现在完成时（have/has + 过去分词）的系统学习；阅读材料进入更长的议论文和说明文；写作开始有多段落结构；话题：传记/环球旅行/历史人物/科学发现/全球挑战；五年级是小学英语的成熟阶段，语言能力的综合运用和独立思考能力的培养是核心目标。"
};
const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册四年级英语_Unit6_世界文化巡礼_教材解析.docx", buf); console.log("Done: 英语四下Unit6"); });
