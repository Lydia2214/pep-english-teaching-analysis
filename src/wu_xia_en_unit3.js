const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: Science & Technology — 科学与技术",
  subtitle: "人教版（PEP）小学英语五年级下册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级下册第三单元：被动语态初步接触；从科学发现和技术发明的叙述自然引入被动语态；学生的科学好奇心是最好的语言动机",
  overviewItems: [
    "核心话题：科学发现与技术发明（Scientific Discoveries & Inventions）",
    "核心句型：___was invented by___. ___was discovered by___. Without___, we couldn't___. I wonder how/why___.",
    "核心词汇：gravity, electricity, microscope, telescope, printing press, compass, gunpowder, paper + scientist, experiment, discovery",
    "语法重点：被动语态过去时（was/were + 过去分词）；Without___we couldn't___虚拟条件"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "The telephone was invented by Alexander Graham Bell. Without electricity, we couldn't use computers.", "能用被动语态描述发明和发现"],
    ["Let's learn", "四大发明：paper/printing press/compass/gunpowder + 西方科学词汇：gravity/electricity", "能认读科技词汇，了解中外重要发明"],
    ["Invention Timeline", "历史发明时间轴：从指南针到互联网", "能按时间顺序描述重要发明"],
    ["语法重点", "was/were + pp被动语态；动词过去分词的规则与不规则变化", "能理解并使用被动语态描述发明"],
    ["科学发现写作", "写一篇「我最喜欢的发明」短文", "能用被动语态写关于发明的文章"]
  ],
  keyPoints: [
    "被动语态的意义逻辑：主动句「Newton discovered gravity」vs被动句「Gravity was discovered by Newton」——两种表达的重点不同：主动强调牛顿，被动强调重力；教学生「当你想强调的是事物而不是人时，用被动语态」",
    "中国四大发明的英语叙述：Paper was invented in China about 2000 years ago. The compass was invented by ancient Chinese scientists.——这些句子让学生用英语讲述中国故事，是文化自信与语言能力的双重培养",
    "Without___we couldn't___的条件句力量：Without the compass, sailors couldn't navigate the ocean.——这个句式让学生思考科技对人类生活的影响，语言与思维深度同步提升",
    "I wonder的探究表达：I wonder how telescopes work. I wonder why Newton was curious about a falling apple.——I wonder表达好奇和探究，是科学精神的语言体现，也是高阶思维的英语表达"
  ],
  difficulties: [
    "难点一：过去分词的形成——规则（invent→invented, discover→discovered）vs不规则（make→made, write→written）；制作「发明动词卡」：原形、过去式、过去分词三列，通过游戏记忆",
    "难点二：was/were的选择——单数发明用was（The telephone was invented），复数用were（Computers were invented）；通过主语单复数判断be动词",
    "难点三：by短语的省略——有时不说by whom（The printing press was invented in Germany.）；英语被动语态经常省略施事者，让学生感知这个习惯"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["被动语态语法讲解过于复杂", "花大量时间分析主动变被动的转化步骤，学生负担重", "先给大量正确的被动语态例句输入；让学生先感知，再归纳规则——归纳法比演绎法更适合小学"],
    ["科技词汇脱离真实科学背景", "只背单词，不了解发明背后的故事", "每个发明词汇配一个30秒小故事：「Newton saw an apple fall. He asked WHY? That became the theory of gravity.」——故事让词汇有了记忆钩"],
    ["中国四大发明变成背诵任务", "让学生死记四大发明的英语名称，失去了文化自豪感", "引导学生自豪地介绍：「Did you know paper was invented in China? Without Chinese paper, there would be no books!」——让文化自信驱动语言表达", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["发明猜谜游戏", "在语境中使用被动语态描述发明", "描述发明：「It was invented in China. It shows directions. Sailors used it.」学生猜是什么——猜中后说出完整被动句：「The compass was invented in China!」", "12分钟"],
    ["Invention Timeline制作", "按时间顺序使用被动语态描述发明", "小组合作：把10个发明卡片按时间排序；每张卡片写被动句「___ was invented in ___」；完成后向全班展示——时间轴让历史脉络可视化", "18分钟"],
    ["没有它我们不能___辩论", "用Without___we couldn't___表达科技价值", "每组选一个发明，论证它的重要性：「Without the printing press, books would be too expensive. Without books, education would be impossible.」——逻辑链表达训练", "15分钟"]
  ],
  demoScriptTitle: "Unit 3 发明猜谜+四大发明故事教学示范",
  demoScriptSteps: [
    "科学导入（5分钟）：「I have something in my bag. It was invented in China. It can show you which way is north. What is it?」学生猜；拿出指南针；「This is the compass. It was invented in China more than 1000 years ago.」——谜语引出被动语态。",
    "四大发明展示（7分钟）：展示四张图：paper/printing press/compass/gunpowder；「These four inventions changed the world. They were ALL invented in China. YOU should be proud!」学生跟读被动句——文化自豪感驱动学习动力。",
    "被动语态分析（6分钟）：板书对比：「Edison invented the light bulb」vs「The light bulb was invented by Edison」；「Same information, different focus. The SECOND sentence emphasizes the INVENTION, not the inventor.」——意义解释语法。",
    "发明猜谜活动（8分钟）：学生小组轮流描述发明（用被动语态提示），其他组猜；猜对的组得分；奖励：准确使用被动语态的同学额外加分——游戏化让语法练习不枯燥。",
    "Without___讨论（4分钟）：「Without paper, we couldn't___. Without the compass, sailors couldn't___.」引导学生补全句子——开放性结尾激发创意思考。"
  ],
  storyHooks: [
    "「最重要的发明是什么？」：「What do you think is the MOST important invention in human history? The wheel? Fire? The internet? Why?」——没有标准答案的辩题激发最真实的英语表达。",
    "「被遗忘的发明者」：讲一个被历史遗忘的发明者的故事（如中国古代造纸术的蔡伦）；「Many important inventions were created by people history forgot. Is that fair?」——公平与历史的讨论。",
    "「你会发明什么」：「If you could invent ANYTHING, what would it be? What problem would it solve?」——把未来发明纳入本单元语言框架，was invented变成will be invented。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["was/were invented/discovered by___", "发明猜谜+时间轴", "能用被动语态描述发明和发现"],
    ["Without___we couldn't___", "价值辩论活动", "能用Without条件句表达科技重要性"],
    ["四大发明+科技词汇10个", "故事输入+猜谜游戏", "能认读并使用四大发明和科技词汇"],
    ["I wonder how/why___", "科学探究讨论", "能用I wonder表达好奇和探究", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["被动语态", "能准确使用was/were + pp，by短语正确", "能基本正确，was/were偶有错误", "能理解被动句，在引导下使用", "被动语态使用困难"],
    ["科技词汇", "能认读10个科技词汇并描述其发明背景", "能认读7-8个词汇", "能认读5个核心词汇", "词汇掌握少于5个"],
    ["Without句式", "能流利用Without___we couldn't___表达逻辑", "能使用句式，逻辑基本合理", "能完成句子填空", "句式使用困难"],
    ["写作表达", "能写3句被动语态，内容具体准确", "能写2-3句，时态基本正确", "能完成1-2句被动句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "科技词汇+四大发明故事+被动语态引入", "能认读词汇，感知被动语态"],
    ["第2课时", "was/were + pp规则+发明猜谜游戏", "能使用被动语态描述发明"],
    ["第3课时", "Without___we couldn't___+科技价值讨论", "能用条件句表达科技重要性"],
    ["第4课时", "Invention Timeline制作+被动语态综合运用", "能按时间顺序描述发明历史"],
    ["第5课时", "综合复习+科学家故事阅读", "综合运用被动语态和科技词汇"],
    ["第6课时", "单元检测+我的发明设计展示", "检测听说读写，展示科技创新思维"]
  ],
  transitionNote: "Unit 4（Global Challenges）：话题进入全球挑战（Global Challenges）；词汇：climate change/poverty/disease/inequality + solution/challenge/cooperation；句型：One of the biggest problems is___. If we all___the world would be better. We should___to___；语法：条件句（If + simple present + would/could）在全球问题的语境中深化；从科学发现走向全球责任，批判性思维和社会参与意识进一步培养。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册五年级英语_Unit3_科学发现发明_教材解析.docx", buf); console.log("Done: 英语五下Unit3"); });
