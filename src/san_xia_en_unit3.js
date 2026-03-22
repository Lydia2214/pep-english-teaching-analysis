const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: My Community — 社区环境与方位",
  subtitle: "人教版（PEP）小学英语三年级下册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "社区话题将方位语言从教室扩展到整个社区；next to/between/in front of等方位介词短语大大丰富了位置描述能力；这是日常生活中最实用的英语功能之一",
  overviewItems: [
    "核心话题：社区（Community）设施的认识与方位描述",
    "核心句型：Where is the ___? It's next to/between/in front of/behind the ___. Go straight. Turn left/right.",
    "核心词汇：post office, bank, supermarket, cinema, hospital, park, police station, bus stop, restaurant",
    "自然拼读：辅音组合 gr/pr/tr/str — grass/grape/pray/print/tree/train/street/strong"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Excuse me, where is the supermarket? It's between the bank and the cinema.", "能用方位介词短语描述社区设施位置"],
    ["Let's learn", "社区词汇：post office/bank/supermarket/cinema/hospital/park/police station", "能听说认读7个社区设施词汇"],
    ["Let's read", "社区地图导览短文", "能读懂简单的社区地图描述"],
    ["自然拼读辅音组合", "gr/pr/tr/str的辅音组合拼读", "能拼读以gr/pr/tr/str开头的单词"],
    ["My Community Map制作", "制作英语社区地图并用英语介绍", "能用方位语言介绍社区布局"]
  ],
  keyPoints: [
    "方位介词短语的系统化：next to（紧挨着）/ between（在两者之间）/ in front of（在……前面）/ behind（在……后面）——这是三年级方位语言的重要升级；从on/in/under（一维）进入更复杂的空间关系描述",
    "社区词汇的功能理解：每个社区设施都有独特功能——post office（寄信）/ hospital（看病）/ police station（报警）；用功能定义词义比死记硬背效率高；「Where would you go if you're sick? Hospital!」",
    "地图是语言的绝佳载体：地图把抽象的方位关系变成可见的空间；在地图上指认位置、描述方位，是方位介词最自然的语言环境；让每个学生都画一张自己社区的地图",
    "Excuse me!的礼貌功能：在陌生人面前问路时使用Excuse me!是英语礼貌的核心表达；这比直接问「Where is___?」更符合英语文化习惯；三年级开始建立这个礼貌意识"
  ],
  difficulties: [
    "难点一：between___and___的双宾语结构——It's between the bank AND the cinema.（两者都要说）；学生常常省略and后面的部分；通过「between需要两个朋友」来帮助记忆",
    "难点二：in front of是三个词的介词短语——比on/in/under复杂；注意与in the front of（在……的前方，内部位置）的区别；三年级只教in front of",
    "难点三：辅音组合tr/str——train/street中/tr/是爆破音+卷舌的组合；特别是/str/有三个辅音连在一起；用分解练习：st + r = str"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["方位介词短语只在纸面练", "学生在工作纸上填in front of/behind，但不能说出完整句子", "从图到说：先在地图上指出位置，再让学生说完整句子——口语表达是目标，书写是辅助"],
    ["社区地图完全脱离真实生活", "让学生画一个虚构社区，与真实生活毫无联系", "先用学校周边真实地图：「Where is the hospital near our school?」——真实社区地图比虚构地图更有价值"],
    ["忽视Excuse me的教学", "直接教Where is___?没有铺垫问路的礼貌开场白", "模拟真实问路：带学生在校园里问路游戏，每次必须从Excuse me开始——礼貌问路作为完整语言行为", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["社区地图制作", "综合运用社区词汇和方位语言", "每人画社区地图（可基于真实社区）；在设施旁写英语名称；完成后向同桌介绍「The supermarket is next to the bank.」", "20分钟"],
    ["问路游戏（走廊版）", "在真实场景中使用问路和方位语言", "在走廊用卡片标注各「场所」；一人扮问路者（Excuse me, where is the___?），另一人扮路人给方向；按指令走到目的地——身体移动强化方位感", "15分钟"],
    ["Between the two places", "专项练习between___and___介词短语", "在黑板地图上，教师指向一个位置；学生描述「It's between___and___」；速度游戏：看谁先说出正确的between句子", "10分钟"]
  ],
  demoScriptTitle: "Unit 3 社区地图+问路游戏教学示范",
  demoScriptSteps: [
    "真实问路导入（5分钟）：「Imagine you're in an English-speaking country. Someone asks you: Excuse me, where is the hospital?」模拟场景；「Can you help them? Today we'll learn how!」",
    "社区词汇教学（7分钟）：出示社区建筑图卡；用功能定义词义：「You go here to save money: bank. You go here to get medicine: hospital.」每个词对应功能——意义驱动记忆。",
    "方位介词引入（8分钟）：在黑板画简单地图；「The bank is HERE. The cinema is HERE. The restaurant is between them—in the MIDDLE.」直观演示between；类似演示next to/in front of/behind。",
    "问路对话（5分钟）：教师扮演迷路的外国人：「Excuse me, where is the supermarket?」一个学生用地图回答「It's next to the bank.」——真实场景角色扮演。",
    "gr/pr/tr/str拼读（5分钟）：「Tree = tr + ee. Street = str + eet.」辅音组合快速感知；grass/grape/print/strong——每个辅音组合2-3个例词。"
  ],
  storyHooks: [
    "「如果迷路了怎么办」：「Imagine you're in London. You're lost. How do you ask for help in English?」——真实的迷路焦虑激发问路语言的学习动机。",
    "「社区是我们共同的家」：「The library is for everyone. The park is for everyone. Who takes care of our community?」——社区意识和公民精神的渗透。",
    "「虚拟城市设计」：「If you could design the PERFECT community, what places would you include?」——创意城市设计激发学生对社区设施词汇的个性化运用。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["社区词汇7个", "功能定义法+图卡识别", "能听说认读7个社区设施词汇"],
    ["next to/between/in front of/behind", "地图指认+完整句子", "能用方位介词短语描述位置"],
    ["Excuse me/Where is___?问路", "走廊问路游戏", "能礼貌问路并给出方位描述"],
    ["自然拼读gr/pr/tr/str辅音组合", "grass/tree/street练习", "能拼读以gr/pr/tr/str开头的单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读7个社区设施词汇", "能掌握5-6个", "能掌握4个核心词汇", "少于4个"],
    ["方位描述", "能流利使用4种方位介词短语描述位置", "能使用2-3种方位介词短语", "能使用next to", "方位描述困难"],
    ["问路交际", "能完整礼貌地问路和回答，语言流畅自然", "能问路和基本回答", "在引导下能使用", "交际困难"],
    ["辅音组合拼读", "能准确拼读gr/pr/tr/str组合的单词", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "社区词汇导入（post office/bank/supermarket/cinema/hospital）", "能听说认读5个核心社区词汇"],
    ["第2课时", "扩展词汇（park/police station/restaurant）+方位介词短语引入", "扩展词汇，引入next to/between/in front of/behind"],
    ["第3课时", "Excuse me! Where is___?问路对话+走廊实践", "能礼貌问路并用方位介词回答"],
    ["第4课时", "辅音组合gr/pr/tr/str自然拼读", "能拼读以多辅音组合开头的单词"],
    ["第5课时", "综合复习+社区地图制作", "综合运用社区词汇和方位语言"],
    ["第6课时", "单元检测+社区地图导览展示", "检测听说读，展示方位描述能力"]
  ],
  transitionNote: "Unit 4（Weather & Seasons）：话题深化季节和天气（Seasons & Weather进阶）；词汇：更丰富的天气描述（thunderstorm/fog/hail/breeze）+季节活动（skiing/surfing/harvesting）；句型：What's the weather like in___in___? In spring/autumn, I like to___. Which season do you prefer?；自然拼读：双元音和元音组合（ai/ay: rain/day；ee/ea: tree/sea）；从社区的空间扩展到自然的时间，天气和季节的联合运用是三年级语言能力的综合体现。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册三年级英语_Unit3_社区环境方位介词_教材解析.docx", buf); console.log("Done: 英语三下Unit3"); });
