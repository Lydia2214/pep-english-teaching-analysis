const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: My Body — 身体部位（进阶）",
  subtitle: "人教版（PEP）小学英语二年级上册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "一年级已有head/face等基础，二年级进入四肢和细节部位；TPR天然契合这个话题，活动量大、趣味高；是全册能量最充沛的单元",
  overviewItems: [
    "核心话题：身体部位（Body Parts）的进阶认识与能力描述",
    "核心句型：I have two ___. My ___ is/are ___. I can ___ with my ___. Touch your ___!",
    "核心词汇：shoulder, arm, elbow, wrist, hand, finger, leg, knee, ankle, foot, toe, neck, back",
    "语音重点：Phonics Jj /dʒ/：jump, jar, jelly, jacket；Kk /k/：kite, king, kick, key"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：shoulder/arm/elbow/wrist/hand/finger/leg/knee/foot/toe", "能听说认读10个进阶身体部位词汇"],
    ["Let's talk", "I can kick with my leg. I can write with my hand.", "能用I can___with my___描述肢体功能"],
    ["Body Robot活动", "机器人动作指令游戏", "通过TPR内化身体部位词汇"],
    ["Phonics: Jj/Kk", "jump/jar/jelly；kite/king/kick的拼读", "建立j→/dʒ/，k→/k/ 的音形对应"],
    ["Head Shoulders Knees进阶版", "加入更多身体部位的歌曲", "在歌曲中综合运用所有身体部位词汇"]
  ],
  keyPoints: [
    "身体部位词汇的「连接」记忆：不孤立记每个词，而是建立连接链——shoulder → arm → elbow → wrist → hand → finger；让学生从上到下摸一遍自己的手臂，边摸边说词汇；位置连接比单独记忆效率高得多",
    "I can___with my___的功能意识：这个句型连接了「能力」和「身体部位」的关系；先让学生做动作（kick/write/run/hold），再引出with my leg/hand/arm——从功能到语言，比从语言到功能更自然",
    "数字词汇的复现：I have two eyes. I have ten fingers. 二年级学生已认识数字1-10，在这里复现；数的真实意义（我的手指数量）比计数游戏更能激活数词的语义",
    "Jj /dʒ/ 的特殊性：j在英语中总是发/dʒ/，是少数「规则绝对」的字母之一；jump/jar/jelly都遵守这个规则；这是让学生有安全感的拼读规则——「j从不撒谎」"
  ],
  difficulties: [
    "难点一：elbow /ˈelbəʊ/ 和 ankle /ˈæŋkl/ 是本单元最难读的词；用「肘→elbow」「踝→ankle」帮助记忆，搭配指实物；ankle中的/k/在l后面容易漏读",
    "难点二：finger复数fingers——f结尾单词加s：finger→fingers；与toe/toes、arm/arms一起建立规则感知；不讲语法，只通过数数（one finger, two fingers）自然获得",
    "难点三：/dʒ/ 发音——这个辅音组合对中文母语学生有挑战（中文没有对应音）；用「挤」的感觉：舌头抵上牙龈，用力「挤」出来；或用「抓」来模拟"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["身体部位单元变成解剖课", "花大量时间讲解身体结构，忽视语言运用", "核心是语言功能：I can kick with my leg. 用动作驱动语言，不是讲解"],
    ["TPR只做不说", "学生做了很多动作，但只是跟着做，没有说出英语", "TPR时明确要求：听到指令→说出单词→做动作；同时激活听觉和运动记忆"],
    ["忽视数词复现机会", "只教身体部位，没有利用I have two___复现数词", "在每个身体部位出现时问「How many?」I have two eyes. Ten fingers. Five toes——数词在真实情境中复现", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Body Chain（身体连接链）", "通过连续触摸建立词汇的位置连接记忆", "从neck开始，边说边往下摸：neck→shoulder→arm→elbow→wrist→hand→finger；全班一起做，像一个连续的链条；然后反向做", "10分钟"],
    ["机器人指令游戏", "通过TPR指令内化身体部位词汇", "一人当机器人，一人当操控者；操控者发指令「Raise your right arm! Bend your knee!」机器人执行；全程英语指令——游戏化TPR", "12分钟"],
    ["I can___展示", "用I can___with my___描述肢体功能", "每人做一个特长动作（踢腿/写字/举手）并说句子；全班评选「最酷的I can句子」——真实展示驱动句型使用", "10分钟"]
  ],
  demoScriptTitle: "Unit 2 Body Chain + 机器人指令教学示范",
  demoScriptSteps: [
    "复习热身（3分钟）：快速复习一年级的身体部位：Point to your head! Eyes! Nose! Mouth!——建立和一年级的连接，给学生信心。",
    "新词引入——身体连接法（8分钟）：「Now let's explore NEW body parts.」从neck开始，用手触摸介绍，往下走到finger；全程「摸到哪里，说哪里」——Touch your shoulder. Now touch your arm. Now elbow.……",
    "I can句型引入（5分钟）：踢腿：「Watch me! I can kick with my leg.」写字：「I can write with my hand.」让几个学生做不同动作，教师帮助说句子；然后学生自己说。",
    "机器人游戏（10分钟）：教师先示范当机器人，学生发指令；确保学生理解游戏规则后，两人组开始自己玩——游戏中自然使用身体部位词汇。",
    "Phonics Jj/Kk（4分钟）：用jump（跳）和kick（踢）引入——这两个词正好和本节课的动作连接；j-u-m-p → /dʒʌmp/；k-i-c-k → /kɪk/。"
  ],
  storyHooks: [
    "「超级英雄的身体」：「蜘蛛侠用什么身体部位来爬墙？超人用什么飞？」学生说出对应的英语身体部位——角色扮演激活词汇。",
    "「动物的身体部位」类比：「A bird has wings instead of arms. A fish has fins instead of legs. What would happen if you had wings?」——对比引发思考，巩固人体词汇。",
    "「艺术家画人体」活动：让学生用英语「指挥」同伴画人——「Draw a head. Now two eyes. A neck. Two shoulders.」——语言指挥绘画，创造性运用词汇。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["身体部位10个新词", "Body Chain触摸记忆", "能听说认读10个进阶身体部位词汇"],
    ["I have two/ten___", "数身体部位活动", "能用I have+数词描述身体部位数量"],
    ["I can___with my___", "动作展示+句子表达", "能用I can句型描述肢体功能"],
    ["Phonics Jj /dʒ/ Kk /k/", "jump/kick动作拼读", "建立j→/dʒ/，k→/k/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读10个进阶身体词汇", "能掌握8-9个", "能掌握6个核心词汇", "掌握少于6个"],
    ["功能描述", "能流利说I can___with my___，动作和语言同步", "能使用句型，基本准确", "在引导下能使用", "句型使用困难"],
    ["TPR响应", "能快速准确响应Touch your___!指令", "能响应大部分指令", "能响应基本指令", "响应困难"],
    ["拼读能力", "能拼读含/dʒ/和/k/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "上肢词汇导入（shoulder/arm/elbow/wrist/hand/finger）+Body Chain", "能听说认读6个上肢词汇"],
    ["第2课时", "下肢词汇（leg/knee/ankle/foot/toe）+I have___数词复现", "扩展下肢词汇，复现数词"],
    ["第3课时", "I can___with my___句型+机器人游戏", "能用I can句型描述肢体功能"],
    ["第4课时", "Phonics Jj/Kk + 拼读练习", "建立j→/dʒ/ k→/k/的音形对应"],
    ["第5课时", "综合复习+Head Shoulders Knees进阶版歌曲", "综合运用所有身体部位词汇"],
    ["第6课时", "单元检测+超级英雄身体部位展示", "检测听说，创意展示身体词汇"]
  ],
  transitionNote: "Unit 3（My Food）：话题转向食物（Foods）；词汇：rice/noodles/bread/milk/egg/fish/chicken/beef/vegetable/fruit；句型：I like/don't like___. Do you like___? What's your favourite food?；Phonics推进至Ll /l/ 和 Mm /m/；从身体感知转向食物喜好，学生开始用英语聊自己的饮食偏好。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册二年级英语_Unit2_身体部位进阶TPR_教材解析.docx", buf); console.log("Done: 英语二上Unit2"); });
