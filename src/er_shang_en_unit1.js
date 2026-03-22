const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: My School — 我的学校",
  subtitle: "人教版（PEP）小学英语二年级上册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "二年级开篇；学生带着一年级的语言基础重新出发；从教室扩展到整个学校，视野拉大；语言进入真正的「问路与引导」功能",
  overviewItems: [
    "核心话题：学校各功能区（School）的认识与引路表达",
    "核心句型：Where is the ___? It's ___. Go straight / Turn left / Turn right / Go upstairs.",
    "核心词汇：library, gym, canteen, playground, teacher's office, art room, music room, computer room",
    "语音重点：Phonics Hh /h/：hat, hand, horse, house；Ii /ɪ/：ink, insect, igloo, ill"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：library/gym/canteen/playground/teacher's office/art room/music room", "能听说认读学校功能区词汇"],
    ["Let's talk", "Where is the library? It's on the first floor. Turn left.", "能用Where is___?问路并给出方向指引"],
    ["School Map活动", "绘制学校地图并用英语介绍", "能用方位语言描述学校布局"],
    ["Phonics: Hh/Ii", "hat/hand/house；ink/insect/ill的拼读", "建立h→/h/，i→/ɪ/ 的音形对应"],
    ["School Tour歌曲", "跟唱学校参观歌曲", "在歌曲中综合运用学校功能区词汇"]
  ],
  keyPoints: [
    "功能区词汇的语义理解：library不只是图书馆，是you go there to read books的地方；gym是you go there to do sports的地方；通过功能定义词义比死记单词深刻得多——「这个地方干什么用？」是最好的词汇引入方式",
    "方向指引的实操化：Go straight / Turn left / Turn right不能只停留在口头——必须走起来；在教室里或走廊里真实走一遍，按英语指令移动身体；语言与行动的同步是方向词汇内化的关键",
    "compound words（复合词）的丰收：art room / music room / computer room / teacher's office都是两个词的组合；引导学生拆解：「art room = 艺术 + 房间 = 美术室」——帮助学生形成英语的构词意识",
    "Where is___? 与一年级Is this your___?的对比：两个问句都以W开头或用is，但功能完全不同；用意义区分：前者问位置，后者问所有权；通过对比巩固两个句型"
  ],
  difficulties: [
    "难点一：canteen /kænˈtiːn/ 是本单元最不透明的词（中文「食堂」与英语没有形态联系）；用「吃饭的地方」功能定义帮助记忆，搭配吃饭的动作",
    "难点二：Turn left / Turn right——左右方向对二年级学生仍有挑战（很多学生仍会混淆）；用学生写字的手（右手）帮助区分：write hand = right hand",
    "难点三：teacher's office——所有格形式teacher's对二年级是新语法点；不讲所有格规则，只作为一个整体词汇记忆：「teacher's office = 老师的工作室」"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["功能区词汇只教词不教用", "学生认识library/gym但不知道如何在交流中使用这些词", "设计情境：「新同学来了，你带他参观学校」——每个词汇都在引路功能中出现"],
    ["方向指令停留在口头", "只在PPT上学Turn left/right，没有真实移动", "至少有一次走廊或操场上的真实寻路活动——用身体记住方向词汇"],
    ["School Map画成中文地图", "让学生画学校地图，但标注全是中文", "提供英语标签（图贴/拼音），引导学生贴英语标注——让地图变成英语学习成果", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["School Tour（真实参观）", "在真实场景中认识和运用学校功能区词汇", "带学生在学校走一圈，到每个功能区门口说This is the library. Go in and look around. 回到教室后学生能说出各功能区名称", "20分钟"],
    ["盲人向导（方位指令）", "通过TPR内化Turn left/right/Go straight", "两人一组：一人蒙眼，一人用英语指令「Go straight! Turn left! Stop!」引导到目的地；角色互换——真实的方向感需求驱动语言使用", "15分钟"],
    ["我的学校地图", "综合运用学校词汇，建立空间认知", "每人画学校简图，在各区域贴英语标签；完成后向小组介绍「The library is here. The gym is there.」", "15分钟"]
  ],
  demoScriptTitle: "Unit 1 School Tour导入教学示范",
  demoScriptSteps: [
    "学校功能猜谜（5分钟）：「I'll describe a place. You guess what it is. You can read books there. It's very quiet.」学生猜library；逐一介绍各功能区，用功能描述引出词汇——意义先于形式。",
    "词汇图卡建立（5分钟）：出示各功能区图卡，学生说词汇；然后反向：说词汇，学生找图——建立词图连接。",
    "方位词引入（5分钟）：在教室里实际走一走：Go straight 2 steps → Turn left → Turn right → Stop. Here we are!——用身体感受方位词。",
    "问路对话（8分钟）：教师扮演新同学：「Excuse me, where is the library?」一个学生给出方向（Go straight / Turn left）；教师按指令走，走错了说No, no! 走对了说Thank you! Here it is!——错误和成功都是学习机会。",
    "小组地图展示（7分钟）：小组展示学校地图，一人介绍，其他人补充——综合运用所有本单元词汇与句型。"
  ],
  storyHooks: [
    "「新同学的第一天」情境：班里来了一位新同学（教师扮演或用玩偶），完全不认识学校；学生成为向导——真实的帮助动机驱动语言表达。",
    "「世界各地的学校」文化对比：展示英国有操场和食堂的小学/美国有体育馆的学校/日本有专门餐厅的学校——「我们学校有什么？」引发对比和思考。",
    "「如果你能设计学校」想象：「If you could add one room to our school, what would it be? A游泳池? A电影院? What would you call it in English?」激发创造性思维和词汇想象。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["学校功能区词汇8个", "功能猜谜+图卡认读", "能听说认读8个学校功能区词汇"],
    ["Where is the___? It's on/in...", "问路对话+地图介绍", "能用Where is___?问路并简单回答"],
    ["Turn left/right, Go straight", "盲人向导TPR活动", "能理解并执行基本方向指令"],
    ["Phonics Hh /h/ Ii /ɪ/", "图卡拼读+单词接龙", "建立h→/h/，i→/ɪ/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读8个功能区词汇", "能掌握6-7个", "能掌握5个核心词汇", "掌握少于5个"],
    ["问路与指路", "能流利用Where is___?问路并给出方向指引", "能使用句型，方向基本正确", "在引导下能问路和回答", "句型使用困难"],
    ["方向感知", "能准确执行Turn left/right/Go straight指令", "能执行大部分方向指令", "能理解方向词含义", "方向词混淆"],
    ["拼读能力", "能拼读含/h/和/ɪ/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "学校功能区词汇导入+School Tour参观", "能听说认读6个核心功能区词汇"],
    ["第2课时", "扩展词汇+Where is___?句型引入", "扩展词汇，引入问路句型"],
    ["第3课时", "方位指令Turn left/right/Go straight+盲人向导", "能理解并使用方向指令"],
    ["第4课时", "Phonics Hh/Ii + 拼读练习", "建立h→/h/ i→/ɪ/的音形对应"],
    ["第5课时", "综合复习+学校地图制作", "综合运用学校词汇和问路句型"],
    ["第6课时", "单元检测+我的学校地图展示", "检测听说，展示地图成果"]
  ],
  transitionNote: "Unit 2（My Body）：话题转向身体部位的进阶学习（head/shoulder/arm/leg/knee/foot/hand/finger/toe）；句型：I have___. My___is/are___. Touch your___!；Phonics推进至Jj /dʒ/ 和 Kk /k/；从学校的空间认知回到自身的身体认知，由外部世界转向自我感知。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册二年级英语_Unit1_学校功能区问路_教材解析.docx", buf); console.log("Done: 英语二上Unit1"); });
