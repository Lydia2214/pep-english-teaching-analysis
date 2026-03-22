const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: The Human Body — 身体健康与医疗",
  subtitle: "人教版（PEP）小学英语四年级上册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "身体健康是最贴近生活的功能话题；四年级学生已开始独立就医；What's wrong?和You should rest是英语健康交流的核心表达；现在完成时的初步感知是语法里程碑",
  overviewItems: [
    "核心话题：身体健康问题（Health Problems）与就医建议",
    "核心句型：What's wrong with you? I have a ___. You should ___. Have you seen a doctor?",
    "核心词汇：headache, stomachache, toothache, cold, fever, cough, sore throat, rest, medicine, doctor",
    "语法重点：have + 健康问题；have been to（现在完成时初步感知）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What's wrong? I have a stomachache. You should rest and drink more water.", "能描述健康问题，给出就医建议"],
    ["Let's learn", "健康词汇：headache/stomachache/toothache/cold/fever/cough/sore throat", "能听说认读7个健康问题词汇"],
    ["Let's read", "医院就诊对话短文：At the Doctor's", "能理解就医场景对话，提取关键信息"],
    ["语法重点", "I have a/an___（健康问题）；have been to the doctor", "能用have描述健康状况"],
    ["Medical Role Play活动", "模拟医院就诊场景，综合运用健康语言", "能在就医情境中完整交流健康问题和建议"]
  ],
  keyPoints: [
    "健康词汇的构词规律：headache/stomachache/toothache——ache后缀表示「（某部位的）疼痛」；head+ache=头痛；stomach+ache=胃痛；这个构词规律让学生可以举一反三（earache/backache/heartache）",
    "What's wrong?的语用功能：这是英语中询问「怎么了」的核心表达；比What happened?更具体指向健康问题；学生掌握这个句型，在真实生活中遇到同学不舒服时就有了语言工具",
    "You should的健康语境：上一单元在饮食场景中学了should；这里在健康建议场景中复现；相同语法点在不同话题中的复现，是语法螺旋式上升的典型体现",
    "Have you seen a doctor?的现在完成时感知：这是学生第一次接触现在完成时；不讲语法规则，只作为功能表达记忆——「你看过医生了吗？」；为五年级系统学习现在完成时做感性铺垫"
  ],
  difficulties: [
    "难点一：ache的发音——/eɪk/；head-ACHE（重音在ache）；学生容易将ache读成/æʧ/（正确的ache是/eɪk/）；反复示范正确发音",
    "难点二：sore throat——sore /sɔː/ 是「酸痛的」；throat /θrəʊt/ 中/θr/是辅音组合；这是本单元发音难度最高的词；分步练习：sore + throat",
    "难点三：medicine /ˈmedsɪn/ 三音节，但说话中常简化为两音节/ˈmedsn/；英语口语中的音节省略是真实语言现象"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["健康话题只在教室虚构练习", "模拟看病但语言太假，学生不投入", "设计真实场景：「You feel sick. I'm the school doctor. Come in!」——学校医务室的真实角色扮演比课本对话更有效"],
    ["给建议只用You should rest", "所有健康问题都建议「rest and drink water」，建议太单一", "针对不同问题给不同建议：headache→take some medicine; toothache→see a dentist; cold→rest and keep warm——建议的针对性"],
    ["忽视情感支持语言", "只教医疗建议，没有安慰语言", "加入关心语言：「Are you OK? Poor you! I hope you feel better soon.」——英语的情感支持表达", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["诊所角色扮演", "在真实就医情境中运用健康词汇和建议句型", "设置「班级诊所」：一个学生当医生，一个当病人；病人用症状描述（I have a___and my___ hurts）；医生问诊和给建议；全班轮流——真实角色扮演激活功能语言", "20分钟"],
    ["健康词汇猜谜", "在趣味活动中巩固健康问题词汇", "描述身体感受：「My head hurts a lot. I can't think clearly.」学生猜：headache！；升级：学生出谜——从被动到主动", "12分钟"],
    ["健康建议卡制作", "综合运用should给出健康建议", "给出3种常见健康问题；学生为每种问题制作「健康建议卡」：图片+You should___/You shouldn't___；展示互评", "15分钟"]
  ],
  demoScriptTitle: "Unit 4 诊所情境+健康词汇教学示范",
  demoScriptSteps: [
    "情境设置（5分钟）：「Today I don't feel well.」教师表演不舒服的样子；「Can you tell? What's wrong with me?」让学生猜；用表演导入What's wrong?句型。",
    "健康词汇教学（8分钟）：逐一教健康问题词汇，每个词配身体动作（捂头=headache；捂肚子=stomachache）；ache后缀专项：「head+ache, stomach+ache, tooth+ache — you can make MORE!」",
    "建议句型引入（7分钟）：「If someone has a headache, what should they do?」先让学生用中文说；帮助转化成英语You should___；对比不同健康问题需要不同建议。",
    "角色扮演示范（5分钟）：教师当病人，一个学生当医生；示范完整就诊对话：What's wrong? → I have a___. → You should___→ Thank you, doctor!",
    "诊所开业（5分钟）：分组建立「诊所」；开始角色扮演——就医语言在真实场景中运行。"
  ],
  storyHooks: [
    "「古代中医vs现代医学」：「Chinese medicine uses herbs and acupuncture for thousands of years. Modern medicine uses X-rays and medicines. Both try to help people heal.」——中西医文化对比。",
    "「护士和医生的英雄时刻」：在疫情/自然灾害等背景下，医护人员的重要性；「What do you say to a doctor in English?」——职业尊重和实用语言结合。",
    "「预防胜于治疗」：「Washing hands prevents 80% of diseases! It's the simplest health advice.」——用科学数据激发健康意识。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["健康问题词汇7个", "身体动作配词+猜谜", "能听说认读7个健康问题词汇"],
    ["What's wrong? I have a___", "诊所角色扮演", "能描述健康问题"],
    ["You should/shouldn't___（健康建议）", "健康建议卡制作", "能针对健康问题给出恰当建议"],
    ["Have you seen a doctor?（现完感知）", "就医对话", "能理解和初步使用Have you___?", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读7个健康词汇，并描述症状", "能掌握5-6个", "能掌握4个核心词汇", "少于4个"],
    ["健康问题描述", "能完整描述健康状况（症状+感受）", "能描述基本症状", "能说出健康问题名称", "描述困难"],
    ["健康建议", "能针对不同问题给出不同的恰当建议", "能给出建议，针对性一般", "能给基本建议", "建议表达困难"],
    ["角色扮演", "能完整自然地进行就医对话", "能完成基本就医对话", "在引导下能对话", "角色扮演困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "健康词汇导入（headache/stomachache/toothache/cold/fever）+动作配词", "能听说认读5个核心健康词汇"],
    ["第2课时", "扩展词汇（cough/sore throat）+What's wrong?句型", "扩展健康词汇，引入问诊句型"],
    ["第3课时", "You should___健康建议+诊所角色扮演", "能用should给出健康建议"],
    ["第4课时", "Let's read就医短文+Have you seen a doctor?感知", "能理解就医对话短文"],
    ["第5课时", "综合复习+健康建议卡制作", "综合运用健康词汇和建议句型"],
    ["第6课时", "单元检测+诊所开业展示", "检测听说读写，展示就医交际能力"]
  ],
  transitionNote: "Unit 5（Nature & Science）：话题转向自然科学（Nature & Science）；词汇：自然现象（rainbow/earthquake/volcano/tornado）+科学词汇（experiment/hypothesis/result/observation）；句型：What causes___? It happens when___. Scientists think that___；语法：被动语态初步感知（The rainbow is caused by...）；从身体健康扩展到宏观的自然现象，科学探究的思维方式在英语中初步建立。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册四年级英语_Unit4_身体健康医疗_教材解析.docx", buf); console.log("Done: 英语四上Unit4"); });
