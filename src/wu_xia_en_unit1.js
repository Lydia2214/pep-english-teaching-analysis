const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: Into the Future — 走向未来",
  subtitle: "人教版（PEP）小学英语五年级下册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级下册开篇聚焦「未来」；will/be going to的对比是本单元语法核心；从个人未来计划到社会想象，思维层次有明显提升",
  overviewItems: [
    "核心话题：未来计划与预测（Future Plans & Predictions）",
    "核心句型：What are you going to do? I'm going to___. Do you think robots will___? I think/don't think___will___.",
    "核心词汇：astronaut, scientist, engineer, architect, politician, inventor + prediction, technology, artificial intelligence",
    "语法重点：be going to（个人计划）vs will（预测/承诺）；I think___will___表达观点"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What are you going to be when you grow up? I'm going to be a scientist. I want to invent new medicines.", "能用be going to描述未来职业计划"],
    ["Let's learn", "职业词汇：astronaut/scientist/engineer/architect/inventor + 科技词汇", "能认读未来职业与科技词汇"],
    ["Future World讨论", "Do you think robots will replace teachers? I think they will/won't because...", "能用I think___will表达对未来的预测"],
    ["语法对比", "be going to（计划）vs will（预测）的用法区别", "能区分并正确使用两种表达未来的方式"],
    ["My Future Plan写作", "写一篇「我的未来计划」短文", "能用be going to和will写完整的未来规划"]
  ],
  keyPoints: [
    "be going to vs will的意义区分：be going to表示已有打算的计划（明天我打算去图书馆），will表示即兴决定或预测（我猜未来会有flying cars）；用真实情境对比：「I'm going to study hard next year」vs「I think robots will help us in the future」——意义决定形式",
    "职业词汇的扩展策略：从学生已知的doctor/teacher/farmer扩展到astronaut/engineer/inventor；引导学生用「What do they do?」理解职业功能——「An astronaut travels to space」；功能定义让词汇有了生命",
    "I think的观点表达：I think/I don't think是英语中最常用的观点句式；先教学生「I think robots will help us」，再引导反驳「But I don't think they will replace teachers」——辩论意识从五年级开始萌芽",
    "未来思维的想象力培养：「What do you think the world will be like in 2050?」这样的问题没有标准答案；英语课是激发想象力的空间，不是只有对错的考场"
  ],
  difficulties: [
    "难点一：be going to的缩略形式——I'm going to/He's going to/They're going to；每种人称缩略不同；通过角色扮演让各种人称都出现在真实对话里",
    "难点二：will的否定——won't（will not的缩略）；发音/wəʊnt/对学生有挑战；通过I think AI will/won't的辩论让won't在真实语境中反复出现",
    "难点三：because引导的原因从句——I don't think robots will replace teachers because teaching needs human feelings；因果逻辑的表达是五年级语言思维的重要进步"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["be going to与will混用不加区分", "教师自己也把两者当同义词使用，学生无法形成区分意识", "每次用will或be going to时说明理由：「I say WILL because this is a prediction, not a plan」"],
    ["未来职业讨论流于表面", "只问「What do you want to be?」得到「I want to be a doctor」，无实质交流", "追问：「Why? What will you do as a doctor? What skills will you need?」——让职业有了深度"],
    ["写作缺乏真实性", "学生写「I'm going to be an astronaut」但毫无支撑细节", "要求学生写「为什么」和「怎么做」：「I'm going to study hard because an astronaut needs to know science」", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["未来职业发布会", "在真实情境中使用be going to表达职业计划", "每人准备30秒「未来职业宣言」：I'm going to be a___. I'm going to___because___. 同伴追问细节——真实的发布感激发认真准备", "15分钟"],
    ["2050世界大辩论", "用I think___will表达和辩护预测观点", "分正反两组：「Robots WILL replace teachers」vs「Robots WON'T replace teachers」；用英语陈述理由——辩论激活will/won't的真实使用", "18分钟"],
    ["My Future Timeline", "综合使用be going to描述分阶段的未来计划", "画5年、10年、20年时间轴，每个节点写be going to计划；小组分享——时间轴让计划更真实具体", "15分钟"]
  ],
  demoScriptTitle: "Unit 1 未来职业发布会+2050辩论教学示范",
  demoScriptSteps: [
    "未来导入（5分钟）：「Close your eyes. It's 2050. You wake up. What do you see? Flying cars? Robot assistants? Where are YOU?」让学生用英语或中英混说描述想象；打开眼睛：「Let's talk about YOUR future in English!」",
    "职业词汇建立（7分钟）：图片猜职业：展示astronaut/engineer/inventor的工作场景图，学生猜「Is he a doctor? No! What does he do?」引出词汇——推理引出比直接告知更有效。",
    "be going to引入（8分钟）：「What are you going to do this weekend?」学生回答；教师示范：「I'm going to teach English next year. Why? Because I have a plan.」对比：「I think it will rain tomorrow.」——计划 vs 预测。",
    "2050辩论（8分钟）：「Will robots replace teachers?」展示辩题；分两组；给2分钟准备理由；用I think/I don't think because开始辩论——真实的争议激活英语表达。",
    "Future Plan写作（2分钟）：「Write your Future Plan: be going to for things you've decided, will for your predictions about the world.」——写作整合两个语法点。"
  ],
  storyHooks: [
    "「你的职业测试结果」：用一个简单的英语选择题（5道）给出「你最适合的未来职业」；结果出来后学生用英语讨论「Do you agree with your result?」——个性化结果驱动讨论动机。",
    "「给未来的信」：「Let's write a letter to yourself in 2030. What will the world be like? What will YOU be like?」——时间胶囊的概念让写作有了情感意义。",
    "「哪个未来更好」：展示两种未来愿景图（高科技城市 vs 生态自然村落），学生选择「Which future world do you prefer? Why?」——价值观比较比词汇记忆更能激发思考。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["be going to（计划）8个核心句", "未来职业发布会", "能用be going to描述个人未来计划"],
    ["will/won't（预测）", "2050辩论活动", "能用will/won't表达对未来的预测"],
    ["I think___because___", "辩论+写作", "能用I think结构表达有理由的观点"],
    ["未来职业词汇8个", "职业猜测游戏+时间轴", "能听说认读8个未来职业词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["be going to使用", "能准确使用各人称的be going to，表达具体计划", "能基本正确使用，偶有人称错误", "能使用I'm going to___", "be going to使用困难"],
    ["will预测表达", "能流利用will/won't表达预测，加上because理由", "能使用will/won't，理由简单", "能说I think___will___", "will表达困难"],
    ["未来职业词汇", "能准确使用8个职业词汇并解释其工作内容", "能认读并使用6-7个", "能认读5个核心词汇", "词汇掌握少于5个"],
    ["写作表达", "能写3句以上，be going to和will都使用，有because支撑", "能写3句，时态基本正确", "能完成2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "未来职业词汇+be going to引入", "能听说认读职业词汇，使用be going to表达计划"],
    ["第2课时", "will预测用法+I think___because结构", "能用will表达预测，加上理由"],
    ["第3课时", "be going to vs will对比+职业发布会", "能区分并正确使用两种未来表达"],
    ["第4课时", "2050辩论+复杂观点表达", "能用英语进行简单辩论"],
    ["第5课时", "综合复习+My Future Timeline制作", "综合运用be going to和will"],
    ["第6课时", "单元检测+Future Plan写作展示", "检测听说读写，展示未来计划写作"]
  ],
  transitionNote: "Unit 2（Around the World）：话题转向地理与文化（Geography & Culture）；词汇：continent/ocean/capital/landmark + cultural customs；句型：Have you ever been to___? No, but I'd love to. What is___famous for?；语法：现在完成时的旅行经历用法（Have you ever___? I've been to___）；从个人未来延伸到世界地理，视野持续扩大。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册五年级英语_Unit1_未来计划预测_教材解析.docx", buf); console.log("Done: 英语五下Unit1"); });
