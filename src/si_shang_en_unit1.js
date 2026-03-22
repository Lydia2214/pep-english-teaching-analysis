const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: My School Life — 校园生活描述",
  subtitle: "人教版（PEP）小学英语四年级上册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "四年级开篇；学生已有三年英语基础；校园生活话题在新的语言高度上回归；比较级的初步引入是四年级语法的重要开始",
  overviewItems: [
    "核心话题：校园生活（School Life）的综合描述与比较",
    "核心句型：My school is ___ than ___. Our classroom has ___. I spend ___ hours at school. Which is bigger, ___ or ___?",
    "核心词汇：subject, maths, science, art, PE, music, favourite subject, timetable, homework, classmate",
    "语法重点：比较级初步感知 — big→bigger, tall→taller, interesting→more interesting"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What's your favourite subject? Why do you like maths? It's more interesting than English.", "能描述最喜欢的科目并用比较句型表达理由"],
    ["Let's learn", "科目词汇：maths/science/art/PE/music/Chinese/English/history", "能听说认读8个学科词汇"],
    ["Let's read", "Amy的学校生活对比短文（中英学校差异）", "能理解跨文化学校生活描述短文"],
    ["语法重点", "形容词比较级：-er规则变化和more+形容词", "能初步感知和使用形容词比较级"],
    ["My School Week时间表", "用英语描述一周课程安排", "能读懂英语课程表并用英语描述科目"]
  ],
  keyPoints: [
    "比较级的自然语境引入：「Which subject is more interesting—maths or art?」——比较级在对话中自然产生；不要先讲语法规则，先在比较情境中让学生感受比较级的意义；语法规则是总结，不是起点",
    "学科词汇的文化维度：不同国家的学校有不同课程——日本有道德课（Moral Education）；芬兰学校没有统一考试；这些差异让学科词汇有了文化内涵，而不只是需要记忆的单词",
    "favourite subject的个体差异：每个学生有真实的最爱科目；问「Why do you like it?」激发beyond词汇的真实表达——I like science because I can do experiments.",
    "比较级规则的感性理解：big→bigger（短元音+双写辅音）；tall→taller（直接加-er）；interesting→more interesting（长词加more）；通过大量例子感受规律，不靠死记规则"
  ],
  difficulties: [
    "难点一：比较级双写规则——big→bigger（g双写）vs tall→taller（l不双写）；规律：短元音+单辅音才双写；三年级不要求掌握规则，只需感知常用比较级形式",
    "难点二：more interesting的使用——学生容易说「interestinger」（错误）；强调「长词用more」——用音节数量帮助：interesting有4个音节，太长，加more",
    "难点三：timetable的理解和使用——「time + table = 时间表」；利用复合词构词意识帮助记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["科目词汇孤立记忆", "只教subject词汇，没有在课程表和生活中使用", "用真实课程表教学：打开学生课程表，用英语读出每天的科目安排"],
    ["比较级太早讲语法规则", "一开始就讲-er规则和more规则，学生负担重", "先在对话中使用比较级（bigger/more interesting），让学生感受意义；规则总结放在操练之后"],
    ["favourite subject的答案统一化", "学生都回答「I like English most」讨好英语老师", "强调没有「正确答案」：「Every subject is great. What do YOU really enjoy?」——真实偏好比表演偏好更有教学价值", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["科目大辩论", "在辩论中使用比较级和科目词汇", "学生支持自己最喜欢的科目：「Science is more interesting than maths because...」——有理由的比较激活比较级的真实使用", "20分钟"],
    ["班级课程表调查", "综合运用科目词汇，建立班级语言档案", "统计班级最受欢迎的科目排名；「PE is the favourite of 12 students! Maths is the least popular.」——真实数据驱动词汇使用", "12分钟"],
    ["比较级配对游戏", "通过游戏感受比较级规律", "出示形容词卡（big/tall/interesting/hard/easy）；学生写出比较级并快速展示；互相检查——游戏化语法感知", "10分钟"]
  ],
  demoScriptTitle: "Unit 1 科目喜好+比较级自然引入教学示范",
  demoScriptSteps: [
    "真实导入（5分钟）：「You have many subjects this year. Which one do you LOVE? Which one is hard?」学生自由表达（可中文）；教师帮助转化成英语——真实偏好启动学习。",
    "科目词汇教学（7分钟）：用课程表图片逐一介绍科目；每个科目做动作：maths（做计算动作）；science（做实验手势）；PE（做运动动作）——动作记忆词汇。",
    "比较情境创设（8分钟）：「Do you think maths is harder than English? Show of hands!」用学生真实意见导出比较；「You said maths is HARDER. Let's say it properly: Maths is harder than English.」",
    "比较级形式感知（5分钟）：写big/bigger/biggest；tall/taller；interesting/more interesting——对比展示，不讲规则，让学生自己发现模式：「What do you notice?」",
    "科目对话练习（5分钟）：两人一组：「What's your favourite subject? Why?」— 「I like___ because it's more___ than___.」真实对话收官。"
  ],
  storyHooks: [
    "「世界上最好的学校」：「Finland has some of the world's best schools, but students have less homework and more free time. Why do you think that works?」——教育比较激发思考。",
    "「你的大脑最爱什么」：「Different brains love different things. People who love maths often think differently from people who love art — and that's great!」——多元智能意识的早期植入。",
    "「未来的学科」：「What subjects do you think schools will teach in 2050? Artificial Intelligence? Space Travel? Robot Design?」——未来导向激发学习动机。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["科目词汇8个", "课程表读取+科目辩论", "能听说认读8个学科词汇"],
    ["What's your favourite subject?", "真实偏好问答", "能询问和回答最喜欢的科目"],
    ["比较级（er/more）初步感知", "比较情境创设+配对游戏", "能初步理解和使用形容词比较级"],
    ["___ is more/harder/bigger than ___", "科目大辩论", "能用比较级表达事物差异", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读8个科目词汇并用于描述课程表", "能掌握6-7个", "能掌握5个核心词汇", "少于5个"],
    ["科目偏好表达", "能用有理由的比较句表达科目偏好", "能表达偏好，理由简单", "能表达偏好", "表达困难"],
    ["比较级使用", "能正确使用常见形容词比较级（-er和more）", "能使用-er比较级，more偶有错误", "能使用2-3个比较级形式", "比较级使用困难"],
    ["课程表描述", "能用英语完整描述一周课程安排", "能描述主要科目", "能说出部分科目", "描述困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "科目词汇导入（maths/science/art/PE/music）+Let's talk", "能听说认读5个核心科目词汇"],
    ["第2课时", "扩展科目词汇+favourite subject+理由表达", "能说出最喜欢的科目和简单理由"],
    ["第3课时", "比较级初步感知（-er/more）+科目比较对话", "初步理解和使用形容词比较级"],
    ["第4课时", "课程表阅读+英语课程表描述", "能用英语读懂和描述课程表"],
    ["第5课时", "综合复习+科目大辩论", "综合运用科目词汇和比较表达"],
    ["第6课时", "单元检测+My School Week展示", "检测听说读写，展示课程表描述"]
  ],
  transitionNote: "Unit 2（Transportation）：话题转向交通工具（Transportation）；词汇：bus/subway/car/bicycle/train/plane/ship + 频率和时间（go to school by___; it takes___minutes）；句型：How do you go to school? I go by___. How long does it take?；语法：一般现在时的完整运用；从学校内部扩展到上学路上，交通工具是生活英语的重要功能领域。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册四年级英语_Unit1_校园生活比较级_教材解析.docx", buf); console.log("Done: 英语四上Unit1"); });
