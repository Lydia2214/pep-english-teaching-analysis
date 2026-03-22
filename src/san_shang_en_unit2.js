const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: My Family — 家庭成员与职业",
  subtitle: "人教版（PEP）小学英语三年级上册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "家庭话题承载最深厚的情感；职业词汇的引入让家庭介绍有了更丰富的内容；He/She的人称视角拓宽是三年级语言能力的重要发展",
  overviewItems: [
    "核心话题：家庭成员（Family Members）及其职业介绍",
    "核心句型：This is my ___. He/She is a ___. What does your father/mother do? He/She works at ___.",
    "核心词汇：father, mother, brother, sister, grandpa, grandma + 职业：doctor, teacher, driver, farmer, cook, nurse",
    "自然拼读：CVC短元音 /ɒ/ — hot/dot/cot/lot；/ʌ/ — cup/cut/bug/sun"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "This is my father. He's a doctor. What does your mum do? She's a teacher.", "能用This is my___介绍家人，用职业词汇描述家人工作"],
    ["Let's learn", "职业词汇：doctor/teacher/driver/farmer/cook/nurse", "能听说认读6个职业词汇"],
    ["Let's read", "Li Ming的家庭相册介绍", "能理解家庭介绍短文并朗读"],
    ["自然拼读CVC", "hot/dot/cot；cup/cut/bug的短元音拼读", "能拼读短元音/ɒ/和/ʌ/的CVC单词"],
    ["Family Tree活动", "制作英语家庭树", "能用英语完整介绍自己的家庭成员"]
  ],
  keyPoints: [
    "He/She的人称切换：从I扩展到He/She是三年级语言能力的重要发展；I'm a student → He's a doctor / She's a nurse；这个人称切换让学生可以介绍他人，语言的社交维度显著扩大",
    "职业词汇的尊严教育：所有职业都值得尊重——doctor/farmer/driver/cook同等重要；教学时不要流露对某些职业的偏见；「What does your dad do?」的回答没有好坏之分",
    "What does___do?的时态内涵：这是一般现在时表示职业/习惯的典型句型；一般现在时用于描述稳定状态；不讲语法，只通过语境理解：爸爸的工作是稳定的、每天都做的事",
    "家庭树的视觉化作用：Family Tree把抽象的家庭关系变成可视化图表；在树上标注每个人的英语名称和职业，是语言输出和整理的极好工具"
  ],
  difficulties: [
    "难点一：What does your father do?中助动词does的使用——does在问句中第一次出现；不讲does的语法规则，只通过反复听和说问句形成固定模式",
    "难点二：职业词汇的泛化——doctor/nurse都在医院工作，farmer/cook都做食物相关工作；通过具体场所（works at a hospital / works on a farm）区分",
    "难点三：grandpa/grandma是口语非正式形式（正式是grandfather/grandmother）；三年级教口语常用形式，提及正式形式作为文化注释"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["职业词汇孤立教学", "只教doctor/teacher等词，没有连接到真实家庭成员", "直接问学生「What does your mum do?」用真实家庭信息教职业——感情连接让词汇更牢固"],
    ["家庭树只是画图不说话", "学生画了家庭树，但不能用英语介绍", "家庭树的完成标准：能用3-5句话向同桌介绍自己的家庭树——口语输出才是检验"],
    ["He/She人称混淆", "介绍父亲说She，介绍母亲说He——人称混淆很普遍", "用颜色区分：蓝色=He，粉色=She（尊重非性别刻板印象地讲）；或用「男→He，女→She」的简单规则", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["家庭树展示会", "综合运用家庭成员词汇和职业表达", "每人展示家庭树，用英语介绍：「This is my father. He's a ___. This is my mother. She's a___.」小组互相介绍——真实家庭信息激发真实表达", "20分钟"],
    ["职业猜谜游戏", "巩固职业词汇，增加趣味性", "教师或学生描述职业特征：「He works in a hospital. He helps sick people. What does he do?」其他学生猜——从功能推断词汇", "12分钟"],
    ["职业角色扮演", "在情境中使用职业词汇和句型", "学生分组扮演不同职业家庭成员：「Hello, I'm Tim's dad. I'm a doctor. I work at the City Hospital.」——角色扮演内化职业词汇", "15分钟"]
  ],
  demoScriptTitle: "Unit 2 家庭树展示+职业猜谜教学示范",
  demoScriptSteps: [
    "情感导入（5分钟）：「Close your eyes. Think about your family. Who do you love most?」学生睁眼；「Today, let's talk about our families in English!」展示一张示例家庭树，引发兴趣。",
    "家庭成员词汇复习（3分钟）：快速复习father/mother/brother/sister/grandpa/grandma——学生应该从二年级就认识；这里是快速确认。",
    "职业词汇引入（8分钟）：出示职业图卡；每张图先不说词汇，问「What does this person do?」学生猜（中文可以）；教师揭示英语词汇；配合地点（hospital/school/farm）记忆。",
    "He/She + 职业句型（7分钟）：「This is my mum. She's a teacher.」指着家庭树示范；走向学生「Is your mum a teacher?」引发真实对话；引出What does your mum do?",
    "家庭树制作（7分钟）：分发家庭树模板，学生填写家庭成员名字和职业；完成后两人互相介绍——真实信息输出收官。"
  ],
  storyHooks: [
    "「所有工作都重要」：「Who would we miss more: all the doctors or all the farmers? What if there were no teachers?」——职业平等的思辨激发深层思考。",
    "「我的家人是英雄」：「Every job helps the world in some way. Your mum the nurse saves lives. Your dad the driver moves the world.」——提升对家人职业的自豪感。",
    "「未来你想做什么」：「We introduced our families' jobs. Now, what job do YOU want when you grow up?」——从描述他人到表达自我，语言的个人化表达。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["家庭成员词汇", "家庭树制作+展示", "能介绍主要家庭成员"],
    ["职业词汇6个", "猜谜游戏+角色扮演", "能听说认读6个职业词汇"],
    ["He/She is a___职业描述", "真实家庭信息介绍", "能用He/She is a___描述家人职业"],
    ["自然拼读CVC /ɒ/ /ʌ/", "hot/cup单词家族", "能拼读含短元音/ɒ/和/ʌ/的CVC单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["家庭成员介绍", "能流利介绍所有家庭成员，人称He/She使用正确", "能介绍主要家庭成员，人称基本正确", "能介绍2-3位家庭成员", "介绍困难"],
    ["职业词汇", "能准确听说认读6个职业词汇，并用句型描述", "能掌握4-5个职业词汇", "能掌握3个核心职业词汇", "少于3个"],
    ["问答交流", "能主动用What does your___do?询问并回答", "能使用句型进行问答", "在引导下能问答", "问答困难"],
    ["拼读能力", "能准确拼读CVC短元音/ɒ/和/ʌ/单词", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "家庭成员词汇复习+职业词汇导入（doctor/teacher/driver）", "能听说认读3个基础职业词汇"],
    ["第2课时", "扩展职业（farmer/cook/nurse）+This is my___He/She is a___", "扩展职业词汇，引入家庭成员职业描述"],
    ["第3课时", "What does your___do?句型+家庭树制作", "掌握职业询问句型，制作家庭树"],
    ["第4课时", "CVC自然拼读（/ɒ/ /ʌ/）+单词家族", "能拼读短元音CVC单词"],
    ["第5课时", "综合复习+家庭树展示", "综合运用家庭成员和职业词汇"],
    ["第6课时", "单元检测+职业角色扮演展示", "检测听说读，展示职业交际能力"]
  ],
  transitionNote: "Unit 3（Let's Paint）：话题转向颜色与形状（Colours & Shapes）的进阶学习；词汇：颜色扩展（brown/grey/purple）+ 形状（circle/square/triangle/rectangle）；句型：What shape is it? It's a___. What colour is the___? Let's paint it___!；自然拼读：CVCe长元音（a_e: cake/lake/make）；从人物介绍转向物体描述，描述的对象从人扩展到形状和颜色，为美术创意课提供语言支撑。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册三年级英语_Unit2_家庭成员职业_教材解析.docx", buf); console.log("Done: 英语三上Unit2"); });
