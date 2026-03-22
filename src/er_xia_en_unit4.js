const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: Sports & Hobbies — 运动与爱好",
  subtitle: "人教版（PEP）小学英语二年级下册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "二年级下册收官单元；运动话题能量高、动作多，是低年级最受欢迎的话题之一；Can you___?让学生真正开始交流个人能力，语言的社交功能初步确立",
  overviewItems: [
    "核心话题：运动与爱好（Sports & Hobbies）的能力与喜好表达",
    "核心句型：Can you ___? Yes, I can. / No, I can't. I like ___ing. What's your hobby?",
    "核心词汇：run, jump, swim, play football, ride a bike, fly a kite, read books, draw pictures, sing, dance",
    "语音重点：Phonics Vv /v/：van, vest, violin, vegetable；Ww /w/：wind, water, wolf, window"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：run/jump/swim/play football/ride a bike/fly a kite/read books/draw pictures", "能听说认读8个运动爱好词汇"],
    ["Let's talk", "Can you swim? Yes, I can! What's your hobby? I like swimming.", "能用Can you___?询问能力，用I like___ing表达爱好"],
    ["Talent Show活动", "班级才艺展示", "在真实展示中运用Can you___?和能力描述"],
    ["Phonics: Vv/Ww", "van/vest/violin；wind/water/wolf的拼读", "建立v→/v/，w→/w/ 的音形对应"],
    ["二年级英语学习收官", "回顾全年学习成果", "建立二年级英语学习成就感"]
  ],
  keyPoints: [
    "Can you___?是第一个真正意义上的交际句型：前面学的Where is___? Do you like___?都是问信息；Can you___?问的是能力——这涉及每个人对自己的了解和评估；Yes, I can!/No, I can't回答时能感受到真实的骄傲感或遗憾感",
    "I like___ing（动名词）的感性引入：I like swimming. I like reading.——动词加ing作名词是新语法点；不解释语法，只通过「我喜欢做的事」让学生感受动词的名词化；对比I like fish（名词）和I like swimming（动名词）的意义差异",
    "运动词汇的TPR属性：run/jump/swim/ride a bike——这些词天然适合TPR；说词汇时做动作，做动作时说词汇；在操场上教这个单元效果最好",
    "体育精神的语言渗透：「It's ok to say I can't. We're all learning!」——通过No, I can't的使用，培养学生对自身局限的坦然接纳；这是语言教学中的品格教育机会"
  ],
  difficulties: [
    "难点一：I like swimming中的-ing结尾——swim→swimming（双写m后加ing）；ride→riding（去e加ing）；这两个变化对二年级有挑战；先只输入正确形式，不讲规则",
    "难点二：play football / ride a bike / fly a kite是多词短语，而swim/run/jump是单词；两类词汇的记忆难度不同；动作帮助记忆多词短语",
    "难点三：/v/ 和 /w/ 的区分——/v/需要上牙咬下唇（有震动），/w/嘴唇撮圆（无摩擦）；用镜子对比嘴型练习；van vs wan，violin vs window"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["Can you___?变成游戏不是交际", "学生把Can you swim?当游戏口令，没有真实的信息交换", "设计真实的能力调查：「Who in our class can ride a bike?」统计真实数据——真实信息让问答有意义"],
    ["爱好表达停留在词汇层面", "学生说I like football但不能说I like playing football", "在二年级就引入-ing形式：I like swimming/singing/drawing——即使不理解语法，也能建立正确的语言形式印象"],
    ["收官课没有成就感设计", "最后一课只是复习考试，没有庆祝两年学习的仪式", "设计「二年级英语才艺秀」：每人展示一项可以用英语描述的技能；用英语结束两年的学习——有仪式感的收官", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Can You? 真实能力调查", "用Can you___?进行真实的能力调查", "每人发问卷（列8项运动）走动问10位同学；统计「8 students can swim. Only 1 can ride a horse.」——真实调查结果汇报", "18分钟"],
    ["班级才艺展示", "在真实表演中运用能力和爱好描述", "每人展示一项特长（唱歌/画画/体操动作/魔术）；展示前说「I can___! I like___ing.」；全班用英语鼓掌评价——表演+语言同步", "20分钟"],
    ["二年级英语护照升级版", "回顾两年英语学习，建立成就感", "每人制作「二年级英语护照」：记录全年学过的话题（Family/Body/Food/House/Clothes/Hobbies/Seasons）和每个话题的代表句型；展示并互相欣赏", "12分钟"]
  ],
  demoScriptTitle: "Unit 4 真实能力调查+才艺展示教学示范",
  demoScriptSteps: [
    "热身活动（5分钟）：「Let's do some actions! When I say it, you do it: Run! Jump! Swim! Fly a kite!」全班做动作；先做，再教词汇——TPR热身激活运动词汇。",
    "Can you___?引入（5分钟）：「Can I swim? Yes, I can! Can I fly?」做飞翔动作然后摇头：「No, I can't.」引导学生感受can/can't的含义；走向一个学生：「Can you swim?」",
    "词汇和句型整合（7分钟）：用图卡逐一展示运动项目，问全班「Can you___?」学生举手回答；「7 students can swim! Wow!」——用真实数据让交际有意义。",
    "才艺展示准备（8分钟）：「Now let's prepare your talent show! Think: what can you do? Choose ONE talent. Practice saying: I can___! I like___ing.」给学生2分钟准备；然后3-4人展示。",
    "收官（5分钟）：「This is our last English unit in Grade 2. You've learned SO much! Let's count what you can say in English now.」带学生快速回顾全册话题——用成就感结束。"
  ],
  storyHooks: [
    "「如果你有超能力」：「If you could have ONE superpower, what would it be? Can you fly? Can you be invisible?」——把Can you___?和超能力想象连接，激发无限创意。",
    "「奥运冠军的秘密」：「Every Olympic champion started with 'I can't'. But they kept trying. What can YOU learn to do?」——can't到can的转变，激励持续学习。",
    "「动物的特殊技能」：「A bird can fly. A fish can swim. A cheetah can run very fast. What can YOU do that animals can't?」——人与动物能力对比，从新角度思考human abilities。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["运动爱好词汇8个", "TPR动作+真实能力调查", "能听说认读8个运动爱好词汇"],
    ["Can you___? Yes/No回答", "能力调查+才艺展示", "能用Can you___?询问能力并回答"],
    ["I like___ing（爱好表达）", "爱好分享+护照记录", "能用I like___ing表达爱好"],
    ["Phonics Vv /v/ Ww /w/", "van/wind拼读练习", "建立v→/v/，w→/w/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读8个运动爱好词汇", "能掌握6-7个", "能掌握5个核心词汇", "掌握少于5个"],
    ["能力询问", "能流利用Can you___?询问并自然回答Yes/No", "能使用句型，基本自然", "在引导下能使用", "句型使用困难"],
    ["爱好表达", "能用I like___ing流利表达爱好", "能表达爱好，形式基本正确", "能表达爱好，-ing形式不稳定", "表达困难"],
    ["两年学习回顾", "能说出两年学过的主要话题和句型，有学习自信", "能回顾主要内容", "能回忆部分内容", "学习印象模糊"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "运动词汇导入（run/jump/swim/play football/ride a bike）+TPR活动", "能听说认读5个运动词汇"],
    ["第2课时", "扩展词汇（fly a kite/read books/draw/sing/dance）+爱好表达", "扩展爱好词汇，引入I like___ing"],
    ["第3课时", "Can you___?句型+真实能力调查", "掌握能力询问句型，进行真实交流"],
    ["第4课时", "Phonics Vv/Ww + 拼读练习", "建立v→/v/ w→/w/的音形对应"],
    ["第5课时", "综合复习+班级才艺展示", "综合运用运动爱好词汇和句型"],
    ["第6课时", "单元检测+二年级英语护照收官", "检测听说，建立两年英语学习成就感"]
  ],
  transitionNote: "三年级上册（Grade 3 Semester 1）：英语学习进入新阶段——从话题词汇积累转向系统语言学习；正式引入自然拼读（Natural Phonics/Phonics）CVC三字母组合；话题：新朋友/家庭/颜色形状/食物/动物/玩具；句型更复杂，开始有完整的对话和短文；从「说单词和短句」向「说完整句子和小对话」过渡，是小学英语的重要转折点。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册二年级英语_Unit4_运动爱好能力表达_教材解析.docx", buf); console.log("Done: 英语二下Unit4"); });
