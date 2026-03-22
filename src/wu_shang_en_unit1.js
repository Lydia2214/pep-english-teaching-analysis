const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: Great People — 伟大的人物",
  subtitle: "人教版（PEP）小学英语五年级上册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级上册开篇聚焦伟大人物；现在完成时表经历是核心语法；人物传记的叙述激发学生的英语表达动力",
  overviewItems: [
    "核心话题：伟大人物的成就与精神（Great People & Their Achievements）",
    "核心句型：___ has___ for ___ years. ___ has changed ___. What has ___ done for ___? I admire ___ because ___.",
    "核心词汇：achievement, contribution, inspire, persevere, overcome, biography + scientist, inventor, leader, pioneer",
    "语法重点：现在完成时（have/has + 过去分词）表示持续状态；How long has___?的疑问句"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Tu Youyou has worked on malaria research for over 40 years. Her discovery has saved millions of lives. She has inspired scientists around the world.", "能用现在完成时描述伟大人物的持续成就"],
    ["Let's learn", "人物词汇：achievement/contribution/inspire/persevere/overcome + biography", "能认读人物评价词汇"],
    ["Biography Project", "选择一位伟大人物写简短传记", "能用现在完成时写简短人物传记"],
    ["语法重点", "现在完成时have/has + pp表示持续影响；for + 时间段；since + 时间点", "能正确使用现在完成时描述持续的成就和影响"],
    ["My Hero短文写作", "写一篇「我心中的英雄」短文", "能用现在完成时写人物传记短文"]
  ],
  keyPoints: [
    "现在完成时的「联系现在」功能：Tu Youyou has saved millions of lives（现在完成时）vs Tu Youyou saved millions of lives（过去时）——前者强调成就对今天仍有意义，后者只是历史陈述；这个区别让学生感知时态的意义",
    "for vs since的时间表达：has worked for 40 years（for+时长）vs has worked since 1969（since+时间点）——两种表达都说明持续时间；通过时间轴对比帮助学生选择",
    "伟大人物的中国代表：屠呦呦（Tu Youyou）/袁隆平（Yuan Longping）/钱学森（Qian Xuesen）——用英语讲述中国科学家的故事，文化自豪感与语言能力同步培养",
    "admire的语言力量：I admire___ because___——这个句型让学生表达真实的敬仰，超越「He is great」的笼统表达；具体化是语言成熟的标志"
  ],
  difficulties: [
    "难点一：现在完成时has/have的区分——第三人称单数用has（She has saved），其他人称用have（They have worked）；通过大量例句输入建立语感，不做过度语法分析",
    "难点二：不规则动词的过去分词——save→saved（规则），write→written，make→made，give→given；制作不规则动词过去分词卡帮助记忆",
    "难点三：achievement /əˈtʃiːvmənt/ 的发音——四音节词；分音节：a-chieve-ment；联系动词achieve（达成）帮助拼写"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["人物传记只讲成就不讲精神", "只介绍科学家做了什么（发现了什么/发明了什么），没有讲他们为什么值得崇敬", "加入精神维度：「Why did Tu Youyou keep working for 40 years? What kept her going?」——成就背后的精神比成就本身更有教育价值"],
    ["现在完成时语法讲解过度", "花大量时间分析have/has + pp的结构，学生厌倦", "先大量输入有现在完成时的人物故事；让学生感受时态的意义；再归纳规则——从意义到形式"],
    ["只讲外国伟人", "只提牛顿/爱因斯坦/居里夫人，没有中国科学家", "确保每课至少有一位中国科学家；让学生用英语讲述中国故事——语言能力与文化认同同步培养", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["伟大人物猜猜我是谁", "在语境中感知现在完成时的使用", "描述一位伟人：「She has worked in medicine for 50 years. She has saved millions of lives. She has won the Nobel Prize.」学生猜人物——现在完成时在叙事中自然出现", "12分钟"],
    ["My Hero Biography项目", "综合运用现在完成时写人物传记", "每人选一位英雄；用三个has ___句子介绍成就；再用I admire___ because___表达崇敬——有结构有情感的写作任务", "22分钟"],
    ["伟人精神接力", "从伟人精神到个人连接", "每人分享一个伟人故事，然后说：「This person inspires me to___because___」——把他人故事与个人成长连接", "15分钟"]
  ],
  demoScriptTitle: "Unit 1 伟大人物猜谜+现在完成时引入教学示范",
  demoScriptSteps: [
    "人物谜语导入（5分钟）：「I'm thinking of a person. She was born in China. She has studied medicine for more than 40 years. She has discovered a medicine that has saved millions of lives in Africa. Who is she?」学生猜屠呦呦——谜语引出现在完成时的自然使用。",
    "时态对比引入（8分钟）：板书两列：「Tu Youyou SAVED lives（过去时——历史事件）」vs「Tu Youyou HAS SAVED lives（现在完成时——影响延续至今）」；「Which is more powerful? Why?」——意义比较引出语法选择。",
    "词汇建立（7分钟）：achievement/contribution/inspire/persevere——每个词配一个伟人故事片段；学生听后用词汇描述：「This shows her perseverance」——词汇在故事语境中习得。",
    "Biography项目（10分钟）：给出传记模板：「___has___for___years. He/She has___. I admire___ because___」；学生选一位英雄写传记；小组分享——有结构的写作任务。",
    "精神连接（5分钟）：「The people we admire show us who we could become. What quality from your hero do YOU want to develop?」——从他人故事到个人成长目标。"
  ],
  storyHooks: [
    "「最难忘的成就是什么？」：「If you could have achieved ONE thing in history, what would it be? Cure a disease? Invent a machine? Write a great book?」——成就的价值判断激发思考。",
    "「等了40年的奖」：「Tu Youyou started her research in 1969. She won the Nobel Prize in 2015. She waited 46 years. Was it worth it? What kept her going?」——坚持的价值。",
    "「你想成为谁」：「Which person's life do you find most inspiring? Why? What ONE thing from their life would you apply to YOUR own life?」——从他人故事反思自身。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["has/have + pp（现在完成时持续）", "人物传记写作", "能用现在完成时描述持续的成就"],
    ["for + 时长 / since + 时间点", "时间轴练习", "能正确使用for/since表达持续时间"],
    ["I admire___ because___", "伟人精神接力", "能用具体理由表达对伟人的敬仰"],
    ["人物评价词汇8个", "猜谜游戏+词卡", "能认读并使用8个人物评价词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["现在完成时", "能准确使用has/have + pp，for/since正确", "能基本正确使用，偶有has/have混淆", "能使用has___结构", "时态使用困难"],
    ["人物词汇", "能认读8个词汇，在传记中准确使用", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["传记写作", "能写3句以上现在完成时，人物形象丰富", "能写3句，时态基本正确", "能完成2句传记句", "写作困难"],
    ["I admire表达", "能用具体理由表达崇敬，内容有深度", "能使用I admire___because___", "能说出I admire___", "表达困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "人物词汇导入+伟大人物故事+现在完成时感知", "能认读人物词汇，感知现在完成时的意义"],
    ["第2课时", "has/have + pp规则+for/since引入", "能使用现在完成时描述持续成就"],
    ["第3课时", "中国科学家故事+I admire表达", "能用英语介绍中国伟大人物"],
    ["第4课时", "Biography项目+写作结构", "能写有结构的人物传记"],
    ["第5课时", "综合复习+伟人精神接力活动", "综合运用现在完成时和人物词汇"],
    ["第6课时", "单元检测+My Hero展示", "检测听说读写，展示人物传记写作"]
  ],
  transitionNote: "Unit 2（Around the World）：话题转向世界地理与文化（World Geography & Culture）；词汇：continent/ocean/capital/landmark/culture + diverse/unique/heritage；句型：Have you ever been to___? What is___ famous for? In___, people usually___；语法：现在完成时的旅行经历用法（Have you ever been to___? I've been to___）；从伟大人物的全球影响延伸到世界地理，现在完成时在旅行经历的语境中进一步巩固。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册五年级英语_Unit1_伟大人物传记_教材解析.docx", buf); console.log("Done: 英语五上Unit1"); });
