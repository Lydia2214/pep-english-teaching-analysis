const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: My Day — 每日作息与时间",
  subtitle: "人教版（PEP）小学英语二年级上册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "二年级上册收官单元；时间和日常作息是最稳定的语言需求场景；句型组合（时间+动作）是二年级语言能力的重要跃升；Phonics完成二年级上册字母阶段",
  overviewItems: [
    "核心话题：每日作息（Daily Routine）与时间表达",
    "核心句型：What time is it? It's ___ o'clock. When do you ___? I ___ at ___ o'clock.",
    "核心词汇：get up, have breakfast, go to school, have lunch, do homework, have dinner, go to bed, o'clock",
    "语音重点：Phonics Nn /n/：nose, nest, night, number；Oo /ɒ/：ox, octopus, orange, olive"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：get up/have breakfast/go to school/have lunch/do homework/have dinner/go to bed", "能听说认读7个日常作息词汇"],
    ["Let's talk", "What time is it? It's 7 o'clock. When do you get up? At 7.", "能用What time is it?问时间，When do you___?问作息时间"],
    ["My Day Timeline活动", "制作个人一天作息时间轴", "在时间轴中综合运用所有作息词汇"],
    ["Phonics: Nn/Oo", "nose/nest/night；ox/octopus/orange的拼读", "建立n→/n/，o→/ɒ/ 的音形对应"],
    ["Time Song歌曲", "What Time Is It?时间歌", "在歌曲中感受时间和作息的节奏"]
  ],
  keyPoints: [
    "时间词汇的真实连接：o'clock对二年级学生是全新的，但「几点了」是日常真实需求；教师把真实的时钟带入课堂，拨到学生上学时间、吃饭时间；真实的钟面比图片更有教学力量",
    "作息词汇的短语整体性：get up / have breakfast / go to school不是单词，是动词短语（verb phrase）；需要作为整体记忆，而不是「get + up」或「have + breakfast」分开记；通过模拟动作（做起床动作说get up）整体习得",
    "When do you___?的时态感知：这是学生第一次接触「一般现在时表示习惯」的功能；When do you go to bed?问的是习惯性的时间；不解释语法，只通过问答大量操练——语感优先于语法",
    "时间顺序的逻辑性：get up → have breakfast → go to school → have lunch → do homework → have dinner → go to bed是有内在逻辑顺序的；这个顺序本身就是记忆支架——利用学生对自己日常的先验知识"
  ],
  difficulties: [
    "难点一：o'clock的读法和写法——'clock中的撇号对二年级学生陌生；只教口语发音/əˈklɒk/，写法可以暂缓；多次说「It's 7 o'clock」形成语音记忆",
    "难点二：When do you___?中助动词do的出现——这是do的第三种功能（前面已有do your homework的实义，Don't的否定）；不讲解，只操练问答",
    "难点三：区分have breakfast / have lunch / have dinner——同一个have搭配不同餐食；中文「吃早饭/午饭/晚饭」对应的是同一个英语结构have + meal；利用中英文的这种对应"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["时间词汇只在纸面上练", "用工作纸填写时间，但没有让钟面真正转起来", "带真实时钟（或大号教具钟）：教师拨时间，学生说；学生拨时间，教师猜——让时钟活起来"],
    ["作息词汇逐词孤立教学", "get/up/have/breakfast分开教，割裂了短语的整体感", "永远以整体短语教：做起床动作→说get up；做吃饭动作→说have breakfast——动作和短语捆绑"],
    ["忽视与学生真实作息的连接", "教书上标准的7点起床，但班里的学生可能6:30或8:00起床", "先问学生自己的作息时间：「When do YOU get up?」使用真实时间练习——真实信息提升语言真实感", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["我的一天时间轴", "综合运用作息词汇和时间表达", "每人画一条时间轴（6am到10pm），在对应时间点填入作息词汇和时间；完成后说给同桌听：「I get up at 7. I have breakfast at 7:30.」", "20分钟"],
    ["时钟大师竞赛", "巩固What time is it?的问答", "教师用教具钟随机拨时间，学生抢答It's___o'clock；升级：学生拨时间，另一个学生回答——竞争激发专注", "10分钟"],
    ["一天作息接力描述", "串联所有作息词汇，形成完整叙述", "全班站成圆圈，第一个人说「I get up at 7.」第二个人接着说「I have breakfast at 7:30.」……直到go to bed；每人接一个作息——合作建构完整的一天", "12分钟"]
  ],
  demoScriptTitle: "Unit 4 一天作息时间轴教学示范",
  demoScriptSteps: [
    "真实作息导入（5分钟）：「What time did you get up this morning? Raise your hand if you got up before 7!」用真实数据导入；「Let's see what a typical day looks like in English!」",
    "作息短语教学（8分钟）：教师模拟一天：做起床动作→「get up」；做吃早饭动作→「have breakfast」；做走路动作→「go to school」……每个动作配短语，学生跟说跟做。",
    "时间引入（5分钟）：出示教具钟，拨到7：「What time is it? It's 7 o'clock.」把get up和7 o'clock连在一起：「I get up at 7 o'clock.」——时间+作息的自然连接。",
    "问答练习（7分钟）：教师问「When do you go to school?」学生回答「At___o'clock.」；然后两人互问——关键是使用真实的个人时间，不是统一答案。",
    "时间轴制作（5分钟）：分发时间轴模板，学生填写自己的真实作息时间；展示并说给同桌听——用成果物收官。"
  ],
  storyHooks: [
    "「早起的鸟」vs「夜猫子」：「Some people get up at 5am. Some people sleep until noon. What kind of person are you?」引发真实的自我表达——Who gets up earliest in our class?",
    "「不同时区的一天」：「When you eat breakfast, children in London are sleeping. When you go to bed, children in New York are having lunch.」时区概念激发地理好奇心，深化时间意义。",
    "「机器人的一天」：「If a robot had a daily routine, what would it be? Robot gets up at 6:00. Robot charges battery at 7:00.」——用创意让学生玩转作息词汇。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["作息词汇7个短语", "动作模拟+时间轴填写", "能听说认读7个日常作息短语"],
    ["What time is it? It's___o'clock.", "教具钟竞赛", "能问答基本时间"],
    ["When do you___? At___.", "真实作息问答", "能用When do you___?询问作息时间"],
    ["Phonics Nn /n/ Oo /ɒ/", "图卡拼读+单词接龙", "建立n→/n/，o→/ɒ/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读7个作息短语", "能掌握6个", "能掌握5个核心短语", "掌握少于5个"],
    ["时间询问", "能流利用What time is it?和When do you___?进行问答", "能使用句型，基本准确", "在引导下能使用", "句型使用困难"],
    ["时间轴完成度", "时间轴完整，时间准确，能完整叙述一天作息", "时间轴基本完整，能叙述主要作息", "完成时间轴，叙述不完整", "时间轴完成困难"],
    ["拼读能力", "能拼读含/n/和/ɒ/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "作息词汇导入（get up/have breakfast/go to school）+动作模拟", "能听说认读3个基础作息短语"],
    ["第2课时", "扩展作息词汇（have lunch/do homework/have dinner/go to bed）+时间轴", "扩展作息词汇，制作初步时间轴"],
    ["第3课时", "What time is it? + When do you___?+真实问答", "掌握时间询问句型"],
    ["第4课时", "Phonics Nn/Oo + 拼读练习", "建立n→/n/ o→/ɒ/的音形对应"],
    ["第5课时", "综合复习+一天作息接力描述", "综合运用作息词汇和时间表达"],
    ["第6课时", "单元检测+我的时间轴展示收官", "检测听说，展示个人时间轴"]
  ],
  transitionNote: "二年级下册（Grade 2 Semester 2）：进入Semester 2，话题拓展到季节与天气（Seasons & Weather）/家庭空间（My House）/服装（My Clothes）/运动爱好（Sports & Hobbies）；句型进入更复杂的问答形式；Phonics完成所有基础字母，开始接触简单的CVC组合词；从二年级上册的「人与物」转向「世界与时间」，英语表达的空间进一步扩大。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册二年级英语_Unit4_每日作息时间_教材解析.docx", buf); console.log("Done: 英语二上Unit4"); });
