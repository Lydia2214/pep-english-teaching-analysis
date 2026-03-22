const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: My Food — 食物与饮食喜好",
  subtitle: "人教版（PEP）小学英语二年级上册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "食物话题最接近学生的日常生活，每个人都有真实的食物喜好；I like / I don't like在这里得到最充分的语义充实；课堂容易产生真实的交流",
  overviewItems: [
    "核心话题：食物（Food）的认识与饮食喜好表达",
    "核心句型：I like ___. I don't like ___. Do you like ___? What's your favourite food?",
    "核心词汇：rice, noodles, bread, milk, egg, fish, chicken, beef, vegetable, fruit, soup, dumpling",
    "语音重点：Phonics Ll /l/：lemon, leg, lion, lamp；Mm /m/：milk, moon, map, monkey"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：rice/noodles/bread/milk/egg/fish/chicken/beef/vegetable/fruit", "能听说认读10个食物词汇"],
    ["Let's talk", "Do you like noodles? Yes, I do. / No, I don't. What's your favourite?", "能用Do you like___?询问饮食喜好"],
    ["Food Survey活动", "班级食物喜好调查统计", "在真实调查中运用食物词汇和喜好句型"],
    ["Phonics: Ll/Mm", "lemon/leg/lion；milk/moon/map的拼读", "建立l→/l/，m→/m/ 的音形对应"],
    ["中国食物文化介绍", "dumpling/rice/noodles的文化内涵", "在食物中感受中国文化与英语的连接"]
  ],
  keyPoints: [
    "食物词汇的文化连接：rice/noodles/dumpling/soup是中国食物，bread/beef/milk更偏西式；这是二年级学生第一次通过食物感受中西饮食文化的差异；不是评价好坏，而是发现「不同地方的人吃不同的食物，但都很好吃」",
    "Do you like___? 与 I like___的功能差异：I like是自我表达（陈述），Do you like___?是向他人提问（交际）；这是学生从「说给自己听」转向「和别人交流」的重要语言功能发展",
    "favourite的引入时机：What's your favourite food?是二年级的进阶句型；先让学生在所有食物中挑一个「最最喜欢的」——情感驱动产生表达这个概念的需求，再引出favourite这个词",
    "可数/不可数名词的感性感知：milk/bread/rice是不可数的，egg/dumpling/noodle（在一根根意义上）是可数的；不讲语法，只通过Do you want some milk? Do you want an egg?让学生感知用法差异"
  ],
  difficulties: [
    "难点一：vegetable /ˈvedʒtəbl/ 四音节是本单元最长的词；分步记忆：veg-e-ta-ble，配合数手指记四个音节；或者简化叫「veggies」——这是英语口语中常用的非正式说法",
    "难点二：Do you like___?的回答格式：Yes, I do. / No, I don't.——do在回答中出现，对二年级学生是新语法信号；通过大量问答操练形成自动化，不需要解释do的功能",
    "难点三：favourite /ˈfeɪvərɪt/ 的发音和拼写——三音节，fa-vour-ite；可先只教口语形式，拼写可延后"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["食物词汇和学生真实饮食脱节", "教了bread/beef但这些不是学生日常吃的；对词汇的情感依附弱", "先教学生真实常吃的食物（rice/noodles/egg/dumpling）；再教西式食物并进行文化对比"],
    ["Do you like___?变成机械操练", "全班轮流问答「Do you like rice? Yes, I do.」没有真实的信息缺口", "设计真实调查：学生拿着调查表，问班里5位同学，统计结果后汇报——真实的信息缺口让问答有意义"],
    ["忽视中国食物文化自豪感", "只把中国食物当词汇，没有文化情感", "设计「我最喜欢的中国食物」：dumpling/hot pot/rice/noodles——让学生用英语介绍中国食物，提升文化认同感", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Food Survey（班级调查）", "在真实调查中运用Do you like___?", "每人发一张调查表（列出8种食物），走动问5位同学；统计后汇报「3 students like rice. Only 1 student likes beef.」", "20分钟"],
    ["我的午餐菜单设计", "综合运用食物词汇和喜好表达", "每人设计一份「理想午餐菜单」（选4-5种食物），写上英语名称；展示菜单并说「My favourite lunch is...I like...but I don't like...」", "15分钟"],
    ["「中国食物大使」文化活动", "用英语介绍中国食物，提升文化认同", "小组选择一种中国特色食物（饺子/包子/炒饭/麻婆豆腐），用英语介绍：It's called___. It's made of___. I love it!——鼓励学生成为中国食物的英语代言人", "15分钟"]
  ],
  demoScriptTitle: "Unit 3 Food Survey食物调查教学示范",
  demoScriptSteps: [
    "真实导入（5分钟）：「What did you have for breakfast this morning? Rice? Noodles? Bread? Milk?」让学生说出自己的早餐——真实的早餐比任何图片都更能激活食物词汇。",
    "词汇图卡教学（5分钟）：逐一出示食物图卡，教师说「I like___!」配合表情；「I don't like this! 」配合皱鼻子——情绪的真实感让词汇有了温度。",
    "Do you like___?引入（5分钟）：走到一个学生面前：「Do you like dumplings?」等待回答；告诉学生正确回答形式：Yes, I do. / No, I don't.；然后让学生互相问答。",
    "调查活动（10分钟）：发放调查表，学生走动询问5人；完成后回到座位统计；每人用一句话汇报最有趣的发现：「Everyone likes rice! Nobody likes...」",
    "最爱食物分享（5分钟）：「What's your favourite food?」每人用一句话回答；收集成「我们班最爱食物排行榜」——用真实数据结束本课。"
  ],
  storyHooks: [
    "「如果你只能吃一种食物」思维实验：「If you could only eat ONE food for the rest of your life, what would it be? Why?」用英语说出选择的食物——最真实的最爱表达。",
    "「饺子的英语之旅」：饺子（dumpling）在英语中直接用dumpling，这是Chinese food直接影响英语词汇的例子；还有tofu/dim sum/wonton——感受中文饮食文化的全球影响力。",
    "「厨师英语」角色扮演：「You are a chef in a restaurant. A customer comes in.」学生扮演厨师和顾客，用Do you like___? I recommend___!进行对话——角色扮演激活食物词汇。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["食物词汇10个", "图卡情感反应+词图连接", "能听说认读10个食物词汇"],
    ["Do you like___? Yes/No回答", "班级调查活动", "能用Do you like___?询问并正确回答"],
    ["What's your favourite food?", "最爱食物分享", "能用favourite句型表达饮食偏好"],
    ["Phonics Ll /l/ Mm /m/", "lemon/milk拼读", "建立l→/l/，m→/m/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读10个食物词汇", "能掌握8-9个", "能掌握6个核心词汇", "掌握少于6个"],
    ["喜好询问", "能流利用Do you like___?询问并自然回答", "能使用句型，基本自然", "在引导下能使用", "句型使用困难"],
    ["最爱表达", "能用What's your favourite food?和I like best句型", "能表达最爱食物", "能在引导下说出", "表达困难"],
    ["调查参与", "积极完成调查，能汇报统计结果", "完成调查，能简单汇报", "完成调查，不能汇报", "调查参与困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "食物词汇导入（rice/noodles/bread/milk/egg/fish）+情感词汇连接", "能听说认读6个基础食物词汇"],
    ["第2课时", "扩展词汇（chicken/beef/vegetable/fruit）+Do you like___?引入", "扩展词汇，引入饮食喜好问答"],
    ["第3课时", "What's your favourite food?+班级调查活动", "能用favourite表达最喜爱的食物"],
    ["第4课时", "Phonics Ll/Mm + 拼读练习", "建立l→/l/ m→/m/的音形对应"],
    ["第5课时", "综合复习+午餐菜单设计活动", "综合运用食物词汇和喜好表达"],
    ["第6课时", "单元检测+中国食物大使活动", "检测听说，用英语介绍中国食物"]
  ],
  transitionNote: "Unit 4（My Day）：话题转向每日作息（Daily Routine）；词汇：get up/have breakfast/go to school/have lunch/do homework/have dinner/go to bed；句型：What time is it? It's ___. When do you___? I___at___.；Phonics推进至Nn /n/ 和 Oo /ɒ/；从食物话题自然过渡到「什么时候吃」——时间词汇和日常作息的整合。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册二年级英语_Unit3_食物饮食喜好_教材解析.docx", buf); console.log("Done: 英语二上Unit3"); });
