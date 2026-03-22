const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: My School Things — 学习用品",
  subtitle: "人教版（PEP）小学英语一年级下册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "学习用品是学生每天接触的真实物品；桌面实物触手可及，操练天然真实，学生极易产生语言的真实感",
  overviewItems: [
    "核心话题：学习用品（School Things）的认识与所有权表达",
    "核心句型：I have a/an ___. Is this your ___? Yes, it is. / No, it isn't.",
    "核心词汇：pencil, pen, ruler, eraser, book, bag, pencil case, crayon",
    "语音重点：Phonics Dd /d/：dog, desk, door, duck；Ee /e/：egg, elephant, eraser, elbow"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：pencil/pen/ruler/eraser/book/bag/pencil case/crayon", "能听说认读8个学习用品词汇"],
    ["Let's talk", "Is this your pencil? Yes, it is. / No, it isn't.", "能用Is this your___?询问物品归属"],
    ["Lost and Found活动", "失物招领：认领学习用品", "在真实场景中综合运用句型"],
    ["Phonics: Dd/Ee", "dog/desk/door；egg/elephant/eraser的拼读", "建立d→/d/，e→/e/ 的音形对应"],
    ["文具整理歌曲", "Pack Up Your Bag歌曲", "在歌曲律动中综合学习用品词汇"]
  ],
  keyPoints: [
    "真实物品是最好的教具：学习用品就在每个学生的文具盒里；开始上课时让学生把铅笔、橡皮、尺子全部放在桌上，词汇教学直接指向真实物品——语言与现实的连接是一年级学生词汇习得最有力的支撑",
    "a/an的自然感知：pencil/pen/ruler/eraser/book/bag中，eraser以元音开头，用an eraser；这是学生第一次接触a/an的用法区别；不需要讲语法规则，只需让学生反复听和说正确形式，形成语感",
    "Is this your___?的情感驱动：失物招领是这个句型最自然的使用场景；教师故意拿起学生的文具「Is this your pencil, Tom?」——真实的焦虑感和认领的愉悦感驱动句型的习得",
    "pencil case的扩展：pencil case（铅笔盒）是compound word（复合词）的第一个例子；引导学生发现pencil+case=铅笔的盒子，鼓励学生用已知词汇推断新词义"
  ],
  difficulties: [
    "难点一：eraser /ɪˈreɪzər/ 对一年级发音有挑战，尤其是中间的/z/音；用「擦、擦、eraser」的节奏练习，配合擦橡皮的动作强化记忆",
    "难点二：Yes, it is / No, it isn't 中 it isn't 的发音收缩——isn't对一年级学生读起来费力；单独练读 is-n't，多次重复短语后自然习得缩读",
    "难点三：Phonics /e/ 和 /æ/ 的区分——egg的/e/和bag的/æ/容易混淆；用嘴型对比：/e/嘴张小，/æ/嘴张大——配合镜子练习"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["词汇脱离实物教学", "用PPT图片教pencil/eraser，学生停留在图→词的联结，不够牢固", "强制规定：每节课每个学生桌上摆好文具，指实物说单词——建立实物→词的直接联结"],
    ["a/an讲解过早", "看到eraser就讲「元音前用an」的规则，一年级认知负担太重", "只用正确形式输入：多说「an eraser」，让学生形成语感，规则留到三年级"],
    ["句型操练缺乏真实感", "反复问「Is this your pencil?」但物品明明在学生手里，问题失去真实性", "制造真实场景：失物招领盒、蒙眼摸文具、故意混淆文具——让问题有真实的信息缺口", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Lost and Found失物招领", "在真实场景中运用Is this your___?", "收集全班部分文具放入盒中，教师随机取出一件，问全班「Is this your___?」直到找到主人；每个主人认领时说Yes, it is", "15分钟"],
    ["桌面词汇锦标赛", "快速巩固8个学习用品词汇", "教师说单词，学生在桌上快速找到并举起对应文具；速度最快的学生得分——竞争激发专注力", "10分钟"],
    ["My Pencil Case介绍", "用I have a/an___综合运用所有词汇", "每人把文具盒里的东西一件件取出，用I have a pencil. I have an eraser...向同桌介绍；统计谁文具最多", "12分钟"]
  ],
  demoScriptTitle: "Unit 3 Lost and Found失物招领教学示范",
  demoScriptSteps: [
    "课前准备（课前完成）：请学生把一件文具放入教师准备的「Lost and Found Box」（失物招领盒），教师不让学生看彼此放的是什么，制造悬念。",
    "词汇导入（5分钟）：打开文具盒，逐一拿出文具，说单词，贴图卡；学生齐读；逐一指图卡让学生说——建立基本词汇。",
    "句型引入（5分钟）：拿起一支铅笔，做出疑问表情：「Hmm, whose pencil is this? 」走向一个学生：「Is this your pencil?」学生如果是就说Yes, it is!，不是就摇头；教学生这两个回答。",
    "失物招领游戏（10分钟）：从Lost and Found Box取出文具，问Is this your ___?，先问明显不是主人的学生（练习No, it isn't）；最终找到主人（Yes, it is!）；主人得回物品——真实的结果强化语言动机。",
    "Phonics Dd/Ee（5分钟）：用desk和eraser引入今天的两个拼读字母；看图卡练习d开头的单词：dog/door/duck；e开头的单词：egg/elephant/eraser。"
  ],
  storyHooks: [
    "「我的文具盒里有什么」神秘时刻：让学生把文具盒藏在桌子下面（不给同桌看），然后一件件拿出来说给同桌听「I have a...」——神秘感和分享欲驱动语言表达。",
    "「文具的秘密生活」绘本连接：结合《The Pencil》或类似绘本，文具们有自己的世界；引导学生用英语说出文具的名字，想象文具「会说什么」。",
    "「全世界的文具」文化比较：展示不同国家的文具（日本的精致文具盒/德国的木质铅笔）；这是学生第一次意识到日常用品有文化差异。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["学习用品8个词汇", "实物指认+竞速举物", "能听说认读8个学习用品词汇"],
    ["I have a/an ___", "文具盒介绍+搭档分享", "能用I have a/an___描述拥有的文具"],
    ["Is this your___? Yes/No回答", "失物招领游戏", "能用Is this your___?询问并回答"],
    ["Phonics Dd /d/ Ee /e/", "图卡拼读+单词接龙", "建立d→/d/，e→/e/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读8个学习用品词汇", "能掌握6-7个", "能掌握5个核心词汇", "掌握少于5个"],
    ["所有权句型", "能流利用Is this your___?询问并正确回答", "能使用句型，偶有停顿", "在引导下能使用", "句型使用困难"],
    ["拼读能力", "能拼读含/d/和/e/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"],
    ["课堂参与", "积极参与失物招领等活动，主动发言", "参与活动，能完成任务", "参与基本活动", "参与度低"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "学习用品词汇导入（pencil/pen/ruler/eraser/book/bag）+桌面实物认知", "能听说认读6个基础学习用品"],
    ["第2课时", "扩展词汇（pencil case/crayon）+I have a/an___引入", "扩展词汇，引入所有格表达"],
    ["第3课时", "Is this your___? 句型+失物招领活动", "掌握询问物品归属的句型"],
    ["第4课时", "Phonics Dd/Ee + 拼读练习", "建立d→/d/ e→/e/的音形对应"],
    ["第5课时", "综合复习+My Pencil Case发布会", "综合运用词汇和句型"],
    ["第6课时", "单元检测+Pack Up Your Bag歌曲", "检测听说，用歌曲收官"]
  ],
  transitionNote: "Unit 4（My Classroom）：话题扩展到教室环境（classroom/desk/chair/blackboard/window/door/floor）；句型：What's in the classroom? There is/are ___. Where is the ___?；Phonics推进至Ff /f/ 和 Gg /g/；从文具盒里的个人物品走向整个教室的公共空间，视野从小到大扩展。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册一年级英语_Unit3_学习用品所有格_教材解析.docx", buf); console.log("Done: 英语一下Unit3"); });
