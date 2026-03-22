const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: My Body — 身体部位",
  subtitle: "人教版（PEP）小学英语一年级上册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "肢体参与度最高的单元；TPR活动为主，充分调动学生的身体动觉学习通道",
  overviewItems: [
    "核心话题：身体部位（Body Parts）的认识与描述",
    "核心句型：Touch your ___. Point to your ___. This is my ___.",
    "核心词汇：head, face, eye, ear, nose, mouth, hand, finger, body",
    "语音目标：字母Gg-Ll认读与书写，/g/ /h/ /ɪ/ /dʒ/ /k/ /l/ 音感建立"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Zip指身体部位：Touch your head/nose/eye...", "能听懂并执行Touch your___指令"],
    ["Let's learn", "词汇：head, face, eye, ear, nose, mouth, hand", "能听说认读7个身体部位词汇"],
    ["Let's do", "TPR活动：Touch your nose. Point to your eye.", "通过动作习得词汇，建立词义与肢体的直接对应"],
    ["Let's sing", "歌曲：Head, Shoulders, Knees and Toes", "用经典英文儿歌强化身体词汇，节奏记忆"],
    ["字母教学", "Gg-Ll 认读与书写", "掌握第7-12个字母的形音"]
  ],
  keyPoints: [
    "TPR教学法的核心价值：身体部位是TPR最佳应用场景——说head就摸头，说eye就指眼；词义通过动作直接习得，无需翻译；课堂节奏快、参与度高、记忆效果好",
    "Head Shoulders Knees and Toes的教学策略：第一遍慢速听+做动作；第二遍正常速度跟唱；第三遍加速挑战；逐渐删除歌词中的词，只用动作替代——学生在游戏中深度记忆",
    "Touch vs Point to的区分：Touch是触碰（碰到身体）；Point to是指向（不一定碰）；先教Touch（更直觉），再教Point to；两者都是高频指令，需要熟练区分",
    "This is my___的引入：从Touch your到This is my是视角转换（命令→陈述）；用照镜子场景引入：「看镜子，说This is my face」，让学生感受从第二人称到第一人称的变化"
  ],
  difficulties: [
    "难点一：eye/ear 发音易混——eye /aɪ/ 与ear /ɪər/ 发音相近但不同；用「眼睛睁大看AI」记eye，用「耳朵听音乐」记ear；配合指向动作反复区分",
    "难点二：复数形式——eyes/ears/hands 一年级暂不深讲复数规则，但歌曲中会出现；让学生感受「两个用s」的语感即可",
    "难点三：字母Gg-Ll书写——Gg的小写g容易写成9；Ll的大小写容易混淆；每字母用形象记忆（G像C加一横/L像L形尺子）辅助"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["TPR活动太快，学生跟不上", "速度过快导致学生摸错部位后尴尬，丧失参与信心", "先慢速单个练习，再组合，最后加速；允许2秒的反应时间"],
    ["只教Head Shoulders, 不扩展", "仅教歌曲里的词汇，eye/ear/nose/mouth等未被充分操练", "歌曲之外设计Look and say, Touch and say等专项词汇活动"],
    ["过早要求拼写身体词汇", "head/shoulder等单词对一年级是高难度拼写", "本单元只要求听说认读，不要求拼写；认读即止", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Simon Says（西蒙说）", "趣味强化Touch your___指令", "说Simon says, touch your___才能动；只说touch your___不能动；做错的坐下——保持全员专注", "10分钟"],
    ["Head Shoulders加速版", "用节奏记忆强化身体词汇", "从慢速→正常→2倍速，每次加速前预告；做错了一起大笑，减少紧张", "8分钟"],
    ["Body Map（身体地图）", "复习巩固所有身体词汇", "学生两人合作，一人描述一人在空白人形图上写词汇标签", "12分钟"]
  ],
  demoScriptTitle: "Unit 2 Head Shoulders歌曲教学示范",
  demoScriptSteps: [
    "引入（3分钟）：播放Head Shoulders Knees and Toes音频，教师跟着做动作，不解释、不翻译，让学生观察——大多数孩子会自然跟着动。",
    "动作示范（5分钟）：逐词教动作：head→摸头，shoulders→摸肩膀，knees→摸膝盖，toes→弯腰摸脚趾；eyes and ears and mouth and nose逐一指认。",
    "慢速跟唱（5分钟）：播放慢速版，全班跟唱+做动作；允许唱错，专注做对动作。",
    "加速挑战（5分钟）：逐渐加快播放速度，学生挑战能不能跟上——速度越快，笑声越多，记忆越深。",
    "消词游戏（5分钟）：重新播放，但逐次删除一个词（只做动作不唱这个词）——students must remember which word is missing. 这个环节检验词汇内化程度。"
  ],
  storyHooks: [
    "「Zoom受伤了」情境：Zoom玩偶说自己受伤了，让学生问：Where does it hurt? Zoom指身体部位——创造真实关心他人的交际动机。",
    "「机器人组装」游戏：展示缺少身体部位的机器人图片，学生指出「It needs an eye! It needs a nose!」——在「发现缺失」中强化词汇。",
    "「猜猜我在摸哪里」：教师背对学生悄悄摸一个身体部位，学生猜：Nose? Hand? — Yes! / No!——游戏中反复使用词汇。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["身体部位词汇", "TPR：听指令→做动作，做动作→说词汇", "建立词汇与肢体动作的直接联结"],
    ["Touch your___指令", "Simon Says游戏", "理解并执行英语指令，感受英语的功能性"],
    ["This is my___陈述句", "看图说话：指着图片说This is my___", "从听指令到自主陈述的表达进阶"],
    ["字母Gg-Ll", "字母歌+书空+描红", "掌握第7-12个字母形音", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇理解", "能准确快速响应7个以上身体部位指令", "能响应5-6个，偶有延迟", "能响应3-4个核心词汇", "响应困难"],
    ["口语表达", "能自然说出This is my___，发音准确", "能说出句型，发音基本正确", "能在引导下说出词汇", "开口困难"],
    ["歌谣表演", "能完整跟唱Head Shoulders并做动作", "基本能跟唱跟做", "能做部分动作", "需要持续引导"],
    ["字母认读", "准确认读Gg-Ll", "基本认读，个别混淆", "认读一半以上", "认读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "身体部位词汇引入+TPR活动+Simon Says", "能听懂并执行Touch your___指令"],
    ["第2课时", "Head Shoulders歌曲教学+词汇强化", "通过歌曲习得并巩固身体词汇"],
    ["第3课时", "This is my___句型+Let's talk+This is my face对话", "能用This is my___陈述身体部位"],
    ["第4课时", "字母Gg-Ll+综合运用活动", "掌握字母，综合运用本单元语言"],
    ["第5课时", "复习巩固+Body Map制作", "巩固所有词汇，产出学习成果"],
    ["第6课时", "单元检测+Head Shoulders表演", "检测听说，展示歌谣表演"]
  ],
  transitionNote: "Unit 3（Colours）：核心话题转向颜色（red/blue/yellow/green/black/white/purple/orange）；句型：What colour is it? It's ___；颜色是视觉最直观的英语话题，将使用大量实物/画作激活兴趣。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册一年级英语_Unit2_身体部位TPR_教材解析.docx", buf); console.log("Done: 英语一上Unit2"); });
