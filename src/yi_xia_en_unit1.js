const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: My Family — 我的家人",
  subtitle: "人教版（PEP）小学英语一年级下册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "亲情话题，学生有强烈的真实经验；善用家庭照片作为教具，让语言与真实情感连接",
  overviewItems: [
    "核心话题：家庭成员（Family Members）的介绍与描述",
    "核心句型：This is my ___. He/She is my ___. I love my family.",
    "核心词汇：father/dad, mother/mum, brother, sister, grandpa, grandma, family",
    "语音重点：自然拼读（Phonics）启蒙——字母a的短元音/æ/：apple, ant, cat, hat"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Amy展示家庭照片：This is my father/mother/...", "能用This is my___介绍家庭成员"],
    ["Let's learn", "词汇：father/dad, mother/mum, grandpa, grandma, brother, sister", "能听说认读6个家庭成员词汇"],
    ["He is/She is引入", "区分He和She——男性/女性", "能用He/She区分性别描述家人"],
    ["Phonics: Aa /æ/", "apple, ant, cat, hat, bag的/æ/音拼读", "初步建立字母a与/æ/音的对应关系"],
    ["Family Song / I Love My Family", "歌曲巩固家庭词汇", "通过歌曲强化家庭成员词汇"]
  ],
  keyPoints: [
    "This is my___的情感温度：「这是我的爸爸/妈妈」是学生人生中最重要的介绍场景；用真实家庭照片而非课本图片教学，情感真实则语言动机真实",
    "He/She 代词的引入：这是英语区别于中文的重要特征（中文「他/她」同音）；用班里的男女同学举例，固化He=男性、She=女性的认知；指着图片问Is this he or she?",
    "Father/Dad 与Mother/Mum的并存：正式称谓与口语称谓并存是英语的现实；先教口语（Dad/Mum更常用），再引入正式形式（Father/Mother）；两者都接受",
    "Phonics启蒙的时机：从一年级下学期开始自然拼读是合适的时机——学生已认识26个字母，具备了拼读基础；Aa /æ/是最简单的短元音，从apple/cat/hat开始"
  ],
  difficulties: [
    "难点一：Grandpa/Grandma 比Dad/Mum复杂——/grænd-/ 前缀对一年级有难度；先教Grandpa/Grandma整词记忆，不强调拆分；用「爷爷是大大（grand）的爸爸（pa）」帮助记忆",
    "难点二：This is my brother/sister——只有兄弟姐妹的学生才有真实感知；没有兄弟姐妹的学生可以用「我想要一个弟弟/妹妹」作为表达动机",
    "难点三：/æ/ 音的发音——/æ/ 是嘴巴张最大的短元音，中文里没有对应音；用「啊——嘴巴张大但是短暂」来教导，配合镜子看嘴型"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["用课本图片教家庭，没有用真实照片", "脱离真实情感连接，学生感知不到「这是我的家人」的语言功能", "让学生提前带一张家庭合照，课堂上用自己的照片介绍家人"],
    ["过早讲He/She的性别语法", "一年级不需要语法讲解，需要大量真实使用", "用游戏：展示人物图→学生举He或She的牌子；反应比理解更重要"],
    ["Phonics教学脱离词汇", "单独练习/æ/音而不结合学过的词汇", "选用已学词汇中含/æ/的词（cat/bag/hat），在熟词中感受新音", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["My Family Album（家庭相册）", "用真实照片介绍家人，激活真实语言动机", "每人展示手机里（或带来的）家庭照片，说This is my___；全班小老师模式互相介绍", "20分钟"],
    ["He or She？快速判断", "巩固He/She代词", "教师快速展示人物图，学生举He/She牌子快速判断；配合说He is my father / She is my mother", "8分钟"],
    ["Phonics Cat Family", "建立Aa /æ/拼读感知", "展示cat/hat/bat/mat图片，标出字母a，集体拼读：/k/-/æ/-/t/ = cat；找规律", "10分钟"]
  ],
  demoScriptTitle: "Unit 1 家庭相册展示教学示范",
  demoScriptSteps: [
    "教师导入（3分钟）：展示自己的家庭照片（可以是手机截图放大投影），说：Look! This is my family. This is my father. This is my mother. 配合指向照片中的人物。",
    "词汇引入（5分钟）：边说边在黑板上贴家庭成员词卡，每贴一张就说一遍，学生跟说；用照片里真实的人增强词汇记忆。",
    "He/She引入（5分钟）：指着照片中的男性：He is my father. He is my brother. 指着女性：She is my mother. She is my sister. 用手势区分He（右手）和She（左手）。",
    "学生展示（12分钟）：让3-5个学生上台展示自己的照片；没有带照片的学生可以画一个stick figure家庭图，同样可以介绍。",
    "Family Song（5分钟）：学唱Family Song，边唱边指向黑板上的词卡，强化词汇与旋律的联结。"
  ],
  storyHooks: [
    "「猜猜谁是谁的家人」：展示名人或卡通角色的家庭成员图片（小猪佩奇全家）——这是Peppa's family. This is her father/mother/brother——用学生熟悉的角色引入家庭词汇。",
    "「全班家庭地图」：全班家庭成员数量统计（有多少人有弟弟/妹妹/爷爷奶奶住在一起）——真实数据让每个人都有语言参与感。",
    "「超级英雄的家人」：蜘蛛侠/超人也有家人——This is Spider-Man's grandpa! 用流行文化降低语言学习的严肃感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["家庭成员词汇6个", "真实照片+词卡认读", "能听说认读6个家庭成员词汇"],
    ["This is my___", "家庭相册展示", "能在真实情境中介绍家庭成员"],
    ["He is/She is my___", "性别判断游戏+介绍练习", "能用He/She区分性别描述家人"],
    ["Phonics: Aa /æ/", "cat/hat/bag拼读练习", "建立字母a与短元音/æ/的对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能听说认读6个家庭词汇，发音准确", "能掌握5个", "能掌握4个核心词汇", "掌握少于4个"],
    ["介绍表达", "能流利介绍家庭成员，补充He/She描述", "能用This is my___介绍", "在引导下能介绍2-3个家人", "介绍困难"],
    ["He/She使用", "能准确使用He/She区分性别", "基本准确，偶有混淆", "在提示下能使用", "混淆He/She"],
    ["拼读感知", "能拼读含/æ/的3个以上单词", "能拼读cat/hat", "能感知/æ/音", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "家庭词汇导入+This is my___+家庭照片展示", "能用This is my___介绍家庭成员"],
    ["第2课时", "He/She引入+性别区分游戏+Family Song", "能用He/She正确区分性别"],
    ["第3课时", "I love my family+情感表达+家庭小书制作", "能完整介绍家庭，表达家庭情感"],
    ["第4课时", "Phonics: Aa /æ/ + cat/hat/bat拼读", "建立字母a短元音的拼读意识"],
    ["第5课时", "复习巩固+家庭相册班级展示", "综合运用家庭语言，展示学习成果"],
    ["第6课时", "单元检测+家庭树制作展示", "检测听说，完成家庭树项目作业"]
  ],
  transitionNote: "Unit 2（Animals）：话题转向动物（dog/cat/bird/fish/rabbit/monkey）；句型：I like ___. I don't like ___. It's a ___；Phonics推进到Bb /b/：ball, book, bed；从「人」的话题延伸到「动物」，I like句型开始出现否定式。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册一年级英语_Unit1_家庭成员Phonics启蒙_教材解析.docx", buf); console.log("Done: 英语一下Unit1"); });
