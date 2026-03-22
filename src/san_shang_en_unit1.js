const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: Hello! — 问候与自我介绍（进阶）",
  subtitle: "人教版（PEP）小学英语三年级上册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "三年级正式开篇；学生带着两年英语基础进入新阶段；从简单问候进入完整自我介绍，建立三年级英语学习的自信心基础",
  overviewItems: [
    "核心话题：问候与自我介绍的进阶（Extended Greetings & Self-Introduction）",
    "核心句型：What's your name? My name is ___. How old are you? I'm ___ years old. Where are you from? I'm from ___.",
    "核心词汇：name, age, country, China, England, America, Canada, Australia, classmate, friend",
    "自然拼读：CVC短元音复习 — hat/cat/bat/rat (short /æ/)；hit/sit/bit/kit (short /ɪ/)"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What's your name? My name is Sarah. How old are you? I'm 8.", "能完整进行自我介绍，包括姓名和年龄"],
    ["Let's learn", "国家词汇：China/England/America/Canada/Australia", "能说出5个英语国家名称，建立国际视野"],
    ["Let's read", "Peter和Li Ming的新学期对话", "能理解并朗读简单的对话短文"],
    ["自然拼读CVC", "hat/cat/bat；hit/sit/bit的短元音拼读", "能拼读短元音/æ/和/ɪ/的CVC单词"],
    ["Pen Pal Letter活动", "写英语自我介绍", "能用英语写3-5句完整的自我介绍"]
  ],
  keyPoints: [
    "从「说」到「读写」的关键转变：三年级是小学英语从口语为主转向读写开始发展的转折点；Let's read板块的出现标志着这个转变；教师要帮学生建立对「英语阅读」的信心——不是每个词都要懂，先读大意",
    "完整自我介绍的架构建立：姓名+年龄+来自哪里的组合是自我介绍的基本框架；这个框架可以延伸（爱好/学校/家庭）——三年级建立框架，高年级往里填内容",
    "国际视野的第一次开启：Where are you from? I'm from China.——这是学生第一次用英语「定位」自己在世界上的位置；配合世界地图，让学生感受英语作为国际语言的意义",
    "自然拼读CVC的系统化开始：三年级开始系统的CVC（辅音-元音-辅音）拼读；hat/cat/bat建立短元音/æ/的家族感——这是phonics教学从字母对应过渡到单词家族的重要节点"
  ],
  difficulties: [
    "难点一：How old are you?中years old的整体表达——学生容易漏掉years或old；通过大量示范「I'm 8 years old.」让学生形成整体语感，不省略",
    "难点二：国家名称的发音——Australia /ɒˈstreɪliə/ 四音节是最难读的；分步：Aus-tra-li-a；告诉学生澳大利亚有著名的袋鼠，建立记忆联结",
    "难点三：CVC规则的内化——hat中/æ/和hate中/eɪ/的区别（后者是CVCe）；三年级先专注CVC短元音，长元音等到三下或四年级"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["自我介绍变成背课文", "学生把自我介绍当作固定答案背诵，换了名字/年龄就说不出来", "要求学生用自己真实的信息做自我介绍；不允许背别人的——真实信息让语言有意义"],
    ["忽视阅读板块", "三年级开始有Let's read，教师仍以口语为主，阅读一带而过", "每节课保留5分钟阅读时间；先整体理解，再逐句朗读；培养阅读习惯比读懂每个词更重要"],
    ["CVC拼读成了机械操练", "大量重复拼读cat/hat/bat，没有意义感", "把CVC词汇放在语境中：「The cat wears a hat! 」——有趣的语境让拼读有意义", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["全班自我介绍接力", "在真实交际中运用完整自我介绍句型", "第一人自我介绍「I'm___, I'm___years old.」第二人先重复「This is___, she is___」再介绍自己；形成接力链——每人都听到所有人的信息", "15分钟"],
    ["世界地图找朋友", "建立国际视野，用英语表达地理位置", "展示世界地图，教师指向不同国家，学生说出英语国家名；然后模拟「国际笔友」：「My pen pal is from Australia!」——地理与语言结合", "12分钟"],
    ["英语名片制作", "综合运用自我介绍信息，建立英语身份感", "每人制作英语名片（Name/Age/From/I like___）；交换名片，用英语介绍交换到的名片主人——实物成果强化语言记忆", "15分钟"]
  ],
  demoScriptTitle: "Unit 1 三年级开学第一课自我介绍教学示范",
  demoScriptSteps: [
    "教师自我介绍示范（5分钟）：「Hello, everyone! I'm your English teacher. My name is Ms/Mr___. I'm from___. I'm___ years old. Nice to meet you!」清晰、自然、完整地示范；然后问「Now, what's YOUR name?」",
    "信息提问练习（7分钟）：走向学生，逐一问What's your name? / How old are you? / Where are you from?；学生只需回答；用几个学生的信息示范；逐步引导学生自己提问。",
    "国家词汇地图教学（5分钟）：展示世界地图，用手指向中国：「We're from China. Wǒmen lái zì Zhōngguó. 」用中英文比较；指向英国/美国/加拿大/澳大利亚，教国家英语名。",
    "CVC拼读引入（5分钟）：「Can you read these words? cat / hat / bat」逐步示范CVC拼读：c-a-t → /kæt/；hat是cat换了第一个字母——单词家族的概念出现。",
    "名片制作（8分钟）：分发名片模板，学生填写个人信息；完成后两人交换，用英语介绍对方——输出+交际，双重巩固。"
  ],
  storyHooks: [
    "「英语名字」体验：「In English-speaking countries, people often have an English first name. What English name would you choose?」——让学生选自己的英语名，增加身份感和投入度。",
    "「Hello in Different Languages」：「Do you know how to say hello in other languages? Bonjour! Hola! Konnichiwa! But we're learning ENGLISH Hello.」——多语言对比强化英语意识。",
    "「第一天上学」跨文化对比：「In America, kids start school in September. In Australia, January! When do WE start?」——学制差异激发文化好奇心。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["完整自我介绍框架", "全班接力介绍+名片制作", "能完整说出姓名、年龄、来自哪里"],
    ["国家词汇5个", "世界地图指认+笔友模拟", "能说出5个英语国家名称"],
    ["What's your name? How old?", "真实信息问答", "能用问句询问他人基本信息"],
    ["自然拼读CVC /æ/ /ɪ/", "cat/hat/bit/sit单词家族", "能拼读含短元音/æ/和/ɪ/的CVC单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["自我介绍完整性", "能流利完整地介绍姓名、年龄、来源，发音自然", "能介绍三项信息，偶有停顿", "能介绍姓名和年龄", "自我介绍困难"],
    ["信息询问", "能主动用What's your name?等问句询问他人", "能使用问句，偶有错误", "在引导下能使用问句", "问句使用困难"],
    ["国家词汇", "能准确说出5个国家名称并在地图上定位", "能说出4个国家", "能说出3个核心国家", "少于3个"],
    ["拼读能力", "能准确拼读CVC短元音单词，能举一反三", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "完整自我介绍（姓名+年龄）+Let's talk对话", "能用英语完整进行基本自我介绍"],
    ["第2课时", "国家词汇+Where are you from?+世界地图", "能说出5个国家，用英语表达来源"],
    ["第3课时", "Let's read阅读+朗读训练", "能理解并朗读简单的对话短文"],
    ["第4课时", "CVC自然拼读（/æ/ /ɪ/）+单词家族", "能拼读短元音CVC单词"],
    ["第5课时", "综合复习+名片制作与交换", "综合运用自我介绍句型"],
    ["第6课时", "单元检测+全班自我介绍展示", "检测听说读，展示自我介绍能力"]
  ],
  transitionNote: "Unit 2（My Family）：话题转向家庭成员的深度介绍；词汇：father/mother/brother/sister/grandparents + 职业词汇（doctor/teacher/driver/farmer）；句型：This is my___. He/She is a___. What does your father do?；自然拼读：短元音/ɒ/ /ʌ/ 的CVC单词（hot/dot/cot；cup/cut/bug）；从自我介绍延伸到家庭成员介绍，人称从I扩展到He/She，语言表达的人称视角拓宽。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册三年级英语_Unit1_问候自我介绍进阶_教材解析.docx", buf); console.log("Done: 英语三上Unit1"); });
