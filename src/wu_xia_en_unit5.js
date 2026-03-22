const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: Chinese History & Culture — 中华历史与文化",
  subtitle: "人教版（PEP）小学英语五年级下册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级下册第五单元：用英语讲中国故事；过去时与现在完成时在历史叙述中综合运用；文化自信与英语表达能力在本单元高度融合",
  overviewItems: [
    "核心话题：中华历史与文化（Chinese History & Culture）",
    "核心句型：___ played an important role in___. According to Chinese tradition___. ___ believed that___. China has a history of more than ___ years.",
    "核心词汇：Silk Road, dynasty, emperor, philosopher, Confucius, invention, civilization, tradition + ancient, modern, valuable",
    "语法重点：过去时（历史叙述）与现在完成时（对现在的影响）的综合运用；___ believed that + 从句"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Confucius was a great thinker. He believed that education was important for everyone. His ideas have influenced China for 2500 years.", "能用过去时和现在完成时综合描述历史人物"],
    ["Let's learn", "中国历史词汇：Silk Road/dynasty/emperor/philosopher + Confucius/the Great Wall/the Grand Canal", "能认读中国历史文化词汇"],
    ["History Story讲述", "选择一个历史人物或事件，准备英语故事", "能用英语叙述中国历史故事"],
    ["语法综合", "过去时（叙述历史）+ 现在完成时（影响延续至今）的对比使用", "能综合使用过去时和现在完成时描述历史"],
    ["Cultural Ambassador写作", "写一篇「中国文化大使」介绍文", "能用英语介绍中国历史文化名片"]
  ],
  keyPoints: [
    "用英语讲中国故事的文化自信：Confucius/Silk Road/the Great Wall——这些是中国贡献给世界的文化遗产；学生用英语讲述这些故事，不是在讲「外国的事」，而是在用国际语言传播中国文化——这个定位让学习有了使命感",
    "过去时和现在完成时的时间逻辑：「Confucius WAS born in 551 BC」（过去时，强调历史事件）vs「His ideas HAVE influenced China for 2500 years」（现在完成时，强调影响延续至今）——两个时态的对比让历史感更立体",
    "Believed that的引述结构：Confucius believed that education was important. Sun Tzu believed that knowing yourself was the key to victory.——believed that引导间接引语，是叙述思想家的高频句型",
    "丝绸之路的多元叙述：The Silk Road connected China to Europe. It was used for trading silk, spices, and ideas.——丝绸之路不只是「卖丝绸」的路，而是文明交流的通道；帮助学生建立更大的历史观"
  ],
  difficulties: [
    "难点一：过去时与现在完成时在同一段落中的切换——叙述历史事实用过去时，说到现在的影响用现在完成时；通过分析范文段落，让学生感知两种时态如何在历史叙述中配合使用",
    "难点二：中国历史词汇的发音：Confucius /kənˈfjuːʃəs/；dynasty /ˈdɪnəsti/；philosopher /fɪˈlɒsəfər/——音节复杂；分音节练习+词卡反复认读",
    "难点三：「他认为」的翻译陷阱——学生容易说He thought that而不是He believed that；两者都有，但believed that在哲学/思想语境中更正式更地道"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["历史课代替英语课", "花大量时间讲历史知识，英语语言训练减少", "历史是背景，语言是目标；每个历史事实都转化为英语句型：「The Great Wall was built to___」——历史知识服务于语言学习"],
    ["中国历史的英语表达缺乏情感", "只有客观描述，没有学生的感受和思考", "引导学生加入personal reaction：「I think Confucius was right about education. Even today, Chinese people believe in___」——连接历史与个人感受"],
    ["忽视英语中的文化翻译难题", "直接用中文概念对应英语（朝代=dynasty），不解释文化差异", "帮助学生理解文化差异：「Dynasty in English means 'a series of rulers from the same family'. China had more than 20 dynasties in its history!」", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["中国历史名人配对", "认识和描述中国历史重要人物", "人物图片卡与功绩卡配对（Confucius↔taught about kindness; Zheng He↔sailed to Africa）；配对后用He believed/He___说完整句子——词汇在人物故事中习得", "12分钟"],
    ["我是文化大使", "用英语介绍中国历史文化名片", "每人选一个中国文化名片（长城/丝绸之路/孔子/茶文化）准备90秒介绍；引入：「Why is this important? What has it given to the world?」——真实的文化传播使命感", "20分钟"],
    ["历史侦探问答", "综合运用历史词汇和时态", "教师描述历史线索，学生猜人物/事件：「He lived 2500 years ago. He believed that kindness was the most important virtue. He started a school.」——逻辑推理+语言综合", "13分钟"]
  ],
  demoScriptTitle: "Unit 5 中国历史人物介绍+文化大使教学示范",
  demoScriptSteps: [
    "文化导入（5分钟）：展示一张丝绸之路地图；「This is the Silk Road. More than 2000 years ago, merchants traveled from China to Rome. What did they carry? Silk, spices, and___ideas.」——用地图故事打开历史视野。",
    "历史词汇建立（7分钟）：图卡教学：dynasty/emperor/philosopher/civilization；每个词配一个「wow fact」：「China has had more than 20 dynasties! The longest was 800 years!」——惊奇感帮助记忆词汇。",
    "时态对比教学（8分钟）：板书两列：过去时（历史事实）vs 现在完成时（今日影响）；「Confucius WAS born in 551 BC——that's past. His ideas HAVE influenced China for 2500 years——that's the connection to NOW.」",
    "文化大使活动（10分钟）：每组选一个中国文化名片；15分钟准备介绍；轮流展示；听众可以追问：「Why is this important to China?」——真实的传播任务激活语言",
    "反思（1分钟）：「What did you learn today that you'd want to tell someone from another country?」——学习迁移到现实。"
  ],
  storyHooks: [
    "「如果你是古代中国的一个外国旅行者」：「You are a merchant from Rome, traveling the Silk Road to China. What do you see? What surprises you most?」——角色扮演打开对中国历史的好奇。",
    "「孔子的哲学，今天还有用吗？」：「Confucius said: 'Learning without thinking is wasted effort.' Do you agree? How does this apply to learning English?」——哲学命题的现实应用。",
    "「如果长城会说话」：「If the Great Wall could speak, what stories would it tell? What would it say about the people who built it?」——拟人化历史激发创意表达。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["___played an important role in___", "文化大使介绍", "能用该句式描述历史人物或事件的重要性"],
    ["过去时+现在完成时综合叙述", "历史人物配对+写作", "能在历史叙述中正确切换两种时态"],
    ["___believed that___", "历史名人讲述", "能用believed that引述历史人物的思想"],
    ["中国历史文化词汇10个", "侦探问答+图卡配对", "能认读并使用10个中国历史文化词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["时态综合运用", "能在历史叙述中准确切换过去时和现在完成时", "能基本正确使用，偶有混淆", "能使用单一时态描述历史", "时态使用困难"],
    ["文化词汇", "能认读10个历史文化词汇并解释其含义", "能认读7-8个词汇", "能认读5个核心词汇", "词汇掌握少于5个"],
    ["文化介绍", "能流利介绍一个中国文化名片，有细节和观点", "能完成基本介绍，有一定细节", "能说出核心内容", "介绍困难"],
    ["写作表达", "能写段落，时态正确，内容具体有深度", "能写3句，时态基本正确", "能完成2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "中国历史词汇+丝绸之路故事导入", "能认读中国历史词汇，建立文化背景"],
    ["第2课时", "Confucius/孔子+believed that从句+过去时叙述", "能用过去时描述历史人物"],
    ["第3课时", "现在完成时（影响延续）+时态对比", "能区分并使用两种时态叙述历史"],
    ["第4课时", "文化大使活动+中国文化名片英语介绍", "能用英语介绍中国文化名片"],
    ["第5课时", "综合复习+历史侦探问答", "综合运用历史词汇和时态"],
    ["第6课时", "单元检测+文化大使展示", "检测听说读写，展示中华文化英语表达"]
  ],
  transitionNote: "Unit 6（Arts & Music）：话题转向艺术与音乐（Arts & Music）；词汇：symphony/opera/folk music/abstract art + composer/conductor/performance；句型：___ composed___ in___. Music/Art can make people feel___. I think art is important because___；语法：make/let + sb + 动词原形使役结构；从历史人文走向艺术感知，情感表达和审美语言得到发展。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册五年级英语_Unit5_中华历史文化_教材解析.docx", buf); console.log("Done: 英语五下Unit5"); });
