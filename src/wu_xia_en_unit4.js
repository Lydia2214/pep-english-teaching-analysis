const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: Global Challenges — 全球挑战",
  subtitle: "人教版（PEP）小学英语五年级下册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级下册第四单元：全球视野与社会责任；条件句（If___would___）在全球问题语境中深化；这是小学英语中批判性思维含量最高的一个单元",
  overviewItems: [
    "核心话题：全球挑战与解决方案（Global Challenges & Solutions）",
    "核心句型：One of the biggest challenges is___. If everyone___the world would be___. We could solve___ by ___ing. Every person can make a difference.",
    "核心词汇：climate change, poverty, disease, inequality, pollution, hunger, deforestation + cooperation, solution, responsibility",
    "语法重点：条件句（If + 一般现在时 + would/could + 动词原形）；by +-ing表达解决方式"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Climate change is one of the biggest challenges. If we use less plastic, the oceans would be cleaner. We can make a difference!", "能用条件句表达解决全球问题的方案"],
    ["Let's learn", "全球挑战词汇：climate change/poverty/disease/deforestation/hunger", "能认读全球挑战词汇，理解其含义"],
    ["Solution Workshop", "小组讨论：针对一个全球问题提出具体解决方案", "能用If___would___提出有逻辑的解决方案"],
    ["语法重点", "条件句：If + 一般现在时 + would/could（非真实条件句）", "能理解并使用条件句表达可能的解决方案"],
    ["Change the World演讲", "准备1分钟「改变世界」英语演讲", "能用英语清晰表达对全球问题的看法和行动计划"]
  ],
  keyPoints: [
    "全球问题词汇的情感连接：climate change/poverty/hunger不只是词汇，是真实存在的世界问题；用真实图片（北极熊/饥饿儿童/污染河流）建立情感连接——情感驱动语言学习；但同时保持希望：「Problems exist, but solutions exist too」",
    "条件句的逻辑训练：If we plant more trees, the air would be cleaner.——这个句式训练的是「如果X，那么Y」的因果逻辑；先用中文帮学生建立逻辑结构，再用英语表达——逻辑先于语言",
    "by +-ing解决方案的多功能：We can save the Earth by recycling. We can help the poor by donating money.——by +-ing简洁地表达「通过什么方式」，是高频实用结构",
    "Make a difference的力量感：「Every person can make a difference」——这句话既是励志的，也是真实的；让学生相信自己的小行动（关灯/少用塑料袋）能产生影响，是责任感培养的语言起点"
  ],
  difficulties: [
    "难点一：条件句的时态搭配——If + 一般现在时（而不是过去时），主句+ would/could（而不是will）；这个虚拟/非真实条件的时态搭配是难点；不需要讲语法理论，只需大量正确例句输入",
    "难点二：全球问题词汇的发音：deforestation /diːˌfɒrɪˈsteɪʃən/；inequality /ˌɪnɪˈkwɒlɪti/——多音节词；分音节练习：de-for-est-a-tion；用节奏感帮助发音",
    "难点三：演讲的组织结构——The problem is___. The cause is___. The solution is___.——三段式逻辑对五年级是新挑战；提供模板，让语言结构可见"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["全球问题话题过于沉重", "让学生谈气候变化、贫困，有些学生感到无力和焦虑", "保持「问题+解决方案」的平衡；每个问题都配一个具体的小行动：「You can't stop climate change alone, but YOU can ride a bike instead of a car」"],
    ["条件句纯语法操练", "反复做If___would___的填空练习，缺乏真实意义", "在真实全球问题语境中使用：「If China stopped using coal, how many tons of CO2 would be saved?」——真实数据让条件句有了意义"],
    ["演讲只是背稿", "学生背出演讲稿，但无法回答任何追问", "演讲后设「记者采访」环节：同伴问「Why do you think that?」「What can YOU do personally?」——问答比背稿更有价值", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["全球问题卡片配对", "理解全球挑战词汇和对应的解决方案", "问题卡（climate change/poverty/pollution）与解决方案卡（plant trees/donate/recycle）配对；配对后说出If___we could___——词汇与逻辑同步训练", "12分钟"],
    ["Solution Workshop小组", "用条件句提出有逻辑的解决方案", "每组选一个全球问题，提出3个解决方案，用If___would___表达；呈现时展示「问题→原因→解决方案」三段结构——合作学习培养逻辑表达", "20分钟"],
    ["Change the World 1分钟演讲", "用英语清晰表达对全球问题的看法", "每人准备1分钟演讲：「The problem I care most about is___. If we all___the world would be___. I will___to make a difference.」——真实的发声机会", "18分钟"]
  ],
  demoScriptTitle: "Unit 4 全球问题情感导入+Solution Workshop教学示范",
  demoScriptSteps: [
    "情感导入（5分钟）：展示三张图片：北极熊站在融化的冰块上/垃圾污染的海洋/非洲儿童（饥饿但有希望的眼睛）；「How do these pictures make you feel? What do you see?」先建立情感连接——情感是语言的燃料。",
    "问题词汇建立（7分钟）：「These are called Global Challenges — problems that affect EVERYONE on Earth.」介绍词汇；每个词配一个关键事实：「Climate change has already melted 28 trillion tons of ice.」——真实数据让词汇有重量。",
    "条件句引入（8分钟）：「Here's the good news: WE can help. If we recycle more plastic...」停顿，让学生猜后半句；学生补全；教师示范：「...the oceans would be cleaner.」板书条件句结构——从意义到形式。",
    "Solution Workshop（10分钟）：分组选题；给每组一张「Solution Worksheet」：Problem / Cause / Solution (If___would___) / My Action；小组讨论后展示——合作产出真实的语言成果。",
    "演讲预告（1分钟）：「Next class, you'll each give a 1-minute speech about the challenge YOU care most about. Prepare your If___would___statement.」——设悬念，课外思考延续学习。"
  ],
  storyHooks: [
    "「你能改变世界吗？」：「Greta Thunberg was 15 when she started the global climate movement. She was just a student, like you. What did SHE do that you could do too?」——真实榜样激发行动感。",
    "「最小的改变，最大的影响」：「What is ONE thing that 7 billion people could all do differently, that would change the world?」——小行动大影响的逻辑激发创意。",
    "「哪个问题最重要？」：「If you could only solve ONE global problem, which would you choose: climate change, poverty, or disease? Why?」——优先级思考训练批判性判断力。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["If___would/could___条件句", "Solution Workshop", "能用条件句表达解决方案"],
    ["One of the biggest challenges is___", "演讲框架训练", "能用One of结构介绍全球问题"],
    ["We can___by +-ing", "问题卡片配对", "能用by +-ing表达解决方式"],
    ["全球挑战词汇8个", "图片情感导入+配对游戏", "能认读并使用8个全球挑战词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["条件句使用", "能准确使用If + 现在时 + would/could，逻辑清晰", "能基本正确，偶有时态错误", "能理解并填写条件句", "条件句使用困难"],
    ["全球词汇", "能认读8个词汇并描述对应问题", "能认读6-7个词汇", "能认读4-5个核心词汇", "词汇掌握少于4个"],
    ["演讲表达", "1分钟演讲流利，结构清晰，有观点支撑", "演讲基本完整，有结构", "能说出问题和一个解决方案", "演讲困难"],
    ["参与合作", "积极参与Solution Workshop，贡献实质性想法", "参与讨论，能提出方案", "在引导下参与", "参与度低"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "全球挑战词汇+情感导入+词汇理解", "能认读全球挑战词汇，建立情感连接"],
    ["第2课时", "If___would/could___条件句引入+填空练习", "能理解并使用条件句表达解决方案"],
    ["第3课时", "by +-ing解决方式+Solution Workshop", "能用多种句式表达解决全球问题的方案"],
    ["第4课时", "演讲准备+逻辑结构训练（问题→原因→方案→行动）", "能组织英语演讲的基本结构"],
    ["第5课时", "综合复习+Change the World演讲", "综合运用所有本单元句型"],
    ["第6课时", "单元检测+全球问题解决方案展示", "检测听说读写，展示社会责任感"]
  ],
  transitionNote: "Unit 5（Chinese History & Culture II）：话题回归中国历史文化（Chinese History & Culture）深化；词汇：Silk Road/dynasty/emperor/philosophy + Confucius/Laozi/Sun Tzu；句型：___ played an important role in___. According to Chinese tradition___. ___ believed that___；语法：过去时与现在完成时的综合对比运用；从全球挑战回到中华文明的智慧，历史视角与全球视野交汇。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册五年级英语_Unit4_全球挑战责任_教材解析.docx", buf); console.log("Done: 英语五下Unit4"); });
