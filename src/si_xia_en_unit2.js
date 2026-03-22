const { buildDocument, Packer, fs } = require("../docx_template");
const unit = {
  title: "Unit 2: Historical Stories — 历史故事与叙事",
  subtitle: "人教版（PEP）小学英语四年级下册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "历史故事话题将过去时带入叙事语境；中国历史故事是语言学习和文化认同的双重载体；Long ago/Once upon a time的故事开篇让学生感受英语叙事传统",
  overviewItems: [
    "核心话题：历史故事（Historical Stories）的英语叙述",
    "核心句型：Long ago, there was ___. One day, ___. In the end, ___. The story teaches us that ___.",
    "核心词汇：emperor, dynasty, legend, hero, invention, ancient, kingdom, warrior, treasure, wisdom",
    "语法重点：一般过去时在叙事中的连贯运用；叙事连接词（first/then/after that/finally/in the end）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Have you heard the story of Mulan? Long ago, there was a brave girl named Mulan.", "能用叙事句型讲述历史故事的开头"],
    ["Let's learn", "历史词汇：emperor/dynasty/legend/hero/invention/ancient/kingdom", "能听说认读7个历史相关词汇"],
    ["Let's read", "中国历史故事短文：The Legend of Mulan", "能理解历史叙事短文，感受过去时在故事中的运用"],
    ["语法重点", "叙事连接词：first/then/after that/finally/in the end", "能用叙事连接词组织故事情节"],
    ["Story Retelling活动", "用英语复述一个中国历史故事", "能用英语完整讲述一个简单的历史故事"]
  ],
  keyPoints: [
    "叙事连接词是故事的骨架：first/then/after that/finally——这四个连接词让故事有了时间顺序和逻辑结构；先教连接词，再让学生用连接词组织自己的故事——结构意识比单个词汇更重要",
    "中国故事的英语叙述价值：花木兰/女娲补天/精卫填海/嫦娥奔月——这些故事用英语讲，既练习了英语叙事，又传播了中国文化；学生同时是语言学习者和文化传播者",
    "once upon a time vs long ago：英语故事传统用「Once upon a time」（西方）；中文故事传统用「很久很久以前」对应「Long long ago」；文化对比中感受叙事传统的异同",
    "历史词汇的「权力感」：emperor/kingdom/warrior——这些词汇有历史和权力的重量感；通过生动的历史图片和故事情境，让词汇有形象和情感的支撑"
  ],
  difficulties: [
    "难点一：dynasty /ˈdaɪnəsti/ 三音节，且dy-nas-ty的节奏感比较特殊；联系中国朝代（Tang Dynasty/Ming Dynasty）帮助记忆",
    "难点二：叙事连接词的位置——First, he went to war. After that, she returned home.——注意连接词后用逗号；这是写作格式的重要规范",
    "难点三：故事中时态的一致性——全程使用过去时，不要突然换成现在时；通过重读和检查建立时态一致意识"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["故事复述变成机械背诵", "学生把英语故事当课文背，不是真正的讲故事", "要求学生用自己的话说（不能看书）；允许不完美——重要的是连贯性，不是精确度"],
    ["只教西方故事文化", "Only讲Cinderella/Snow White等西方故事", "中国故事优先：Mulan/Chang'e/Nüwa——中国故事的英语讲述是语言教育的重要目标"],
    ["叙事连接词机械使用", "学生每句话都强行加First/Then，显得刻板", "叙事连接词是工具，不是装饰；只在需要表达顺序时使用——语言的自然度比规则更重要", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["中国故事英语接龙", "在趣味活动中练习叙事过去时和连接词", "教师说故事开头「Long ago, there was a brave girl named Mulan.」；第一个学生接「First, her father received a letter from the emperor.」；每人加一句——合作构建故事", "15分钟"],
    ["故事图卡排序讲述", "用图卡支持完整故事讲述", "提供打乱顺序的故事图卡（4-6张）；学生排序后用英语讲述完整故事；使用叙事连接词——从视觉到语言的转换", "18分钟"],
    ["我最喜欢的中国故事", "用英语讲述个人喜爱的中国历史故事", "每人选一个中国故事；用3句话讲核心情节；加一句「The story teaches us that___」——语言+道德思考", "15分钟"]
  ],
  demoScriptTitle: "Unit 2 花木兰故事叙事+连接词教学示范",
  demoScriptSteps: [
    "故事情感导入（5分钟）：「Do you know the story of Mulan? What do you know?」学生中文说；「Today we'll tell it in English!」——从已知文化记忆出发。",
    "叙事连接词教学（7分钟）：在黑板写：First / Then / After that / Finally / In the end；用一个简单的今天上学经历示范：「First I woke up. Then I had breakfast. After that I came to school.」——用日常经历建立连接词意识。",
    "花木兰故事分段讲（10分钟）：配图讲述花木兰：「Long ago in ancient China, there was a brave girl named Mulan. First, her father was called to war. Then, Mulan decided to take his place...」——完整示范叙事结构。",
    "学生接力（5分钟）：教师说开头，学生接后续；每人用一个连接词组织下一句——感受故事的连贯性。",
    "独立讲述（3分钟）：「Now YOU tell me the story of Mulan in 3 sentences!」——短小的独立输出任务，有成就感。"
  ],
  storyHooks: [
    "「迪士尼花木兰vs真实花木兰」：「Have you seen the Disney Mulan movie? Is it different from the Chinese legend? What's missing or changed?」——跨媒体文化比较。",
    "「英雄是什么？」：「Mulan was a hero. What makes someone a hero? Strength? Courage? Sacrifice?」——品格教育通过语言探讨。",
    "「故事的力量」：「Why do humans tell stories? For 10,000 years, people have passed down stories. What story would you want to pass to your grandchildren?」"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["历史词汇7个", "故事语境学习", "能听说认读7个历史相关词汇"],
    ["叙事连接词（first/then/after that/finally）", "故事接龙+图卡排序", "能用连接词组织叙事顺序"],
    ["Long ago, there was___故事开篇", "中国故事英语讲述", "能用英语讲述历史故事"],
    ["The story teaches us that___道德总结", "故事内涵分享", "能用英语总结故事的道德启示", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确使用7个历史词汇于故事叙述中", "能掌握5-6个", "能掌握4个核心词汇", "少于4个"],
    ["叙事连贯性", "能用连接词组织连贯故事，时态一致", "故事基本连贯，时态基本一致", "能讲简单故事，时态有错误", "叙述困难"],
    ["故事内容", "能完整讲述故事，有开始、发展、结果", "能讲故事主要情节", "能讲故事开头和结尾", "内容不完整"],
    ["道德思考", "能用英语表达故事的道德启示，有个人感悟", "能说出简单的道德启示", "能理解道德启示", "道德表达困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "历史词汇导入+叙事连接词+Once upon a time/Long ago", "能理解和使用叙事开篇和连接词"],
    ["第2课时", "花木兰故事分段讲述+过去时叙事运用", "能用过去时连贯叙述历史故事"],
    ["第3课时", "中国历史故事图卡排序+复述", "能用连接词完整复述故事"],
    ["第4课时", "Let's read历史故事短文+关键信息提取", "能理解历史叙事短文"],
    ["第5课时", "综合复习+故事接龙活动", "综合运用叙事语言"],
    ["第6课时", "单元检测+我最爱的中国故事展示", "检测听说读写，展示故事叙述能力"]
  ],
  transitionNote: "Unit 3（Our Environment）：话题转向环境保护（Environment）；词汇：环境问题（pollution/deforestation/plastic waste/global warming/endangered species）+环保行动（recycle/reduce/reuse/protect/plant trees）；句型：We should___to protect the environment. If we don't___,___will happen. What can we do to help?；语法：条件句初步感知（If___,___）；从历史的过去转向未来的可持续发展，环保意识贯穿本单元。"
};
const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册四年级英语_Unit2_历史故事叙事_教材解析.docx", buf); console.log("Done: 英语四下Unit2"); });
