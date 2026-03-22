const { buildDocument, Packer, fs } = require("../docx_template");
const unit = {
  title: "Unit 3: Our Environment — 环境保护与可持续发展",
  subtitle: "人教版（PEP）小学英语四年级下册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "环保话题是最有现实意义的话题；学生作为未来地球的守护者，从四年级开始用英语讨论环境问题；条件句If___,___的感知让逻辑表达更成熟",
  overviewItems: [
    "核心话题：环境保护（Environment）与可持续发展行动",
    "核心句型：We should ___ to protect the environment. If we don't ___, ___ will happen. What can we do to help?",
    "核心词汇：pollution, deforestation, plastic waste, global warming, endangered species + recycle, reduce, reuse, protect, plant trees",
    "语法重点：should再现（环保建议）；条件句If___,___will___的初步感知"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What can we do to protect the environment? We should recycle and reduce plastic.", "能用should提出环保建议，用If句型描述后果"],
    ["Let's learn", "环境词汇：pollution/deforestation/plastic waste/global warming/endangered species", "能听说认读5个环境问题词汇"],
    ["Let's read", "环保行动短文：What We Can Do for Earth", "能理解环保主题短文，提取行动建议"],
    ["语法重点", "If we don't recycle, there will be more waste.——条件句感性接触", "能初步理解和使用条件句表达环境后果"],
    ["Green Action Plan制定", "用英语制定班级环保行动计划", "能用英语提出具体可行的环保建议"]
  ],
  keyPoints: [
    "3R环保原则的英语表达：Reduce（减少使用）/Reuse（重复使用）/Recycle（回收利用）——这三个词的发音相似，但意义不同；用R字母的共同性帮助记忆；3R是全球环保的核心框架",
    "条件句If___,___的逻辑感知：「If we don't protect trees, forests will disappear.」——if引导的条件，will引导的结果；这是因果逻辑的高级表达；先从意义理解，再学形式",
    "endangered species的情感联结：endangered（濒危的）species（物种）——giant panda/snow leopard/sea turtle都是濒危动物；从学生熟悉的动物（熊猫）出发，建立「语言与情感」的联结",
    "local action的重要性：全球环境问题看起来太大太远；教学要聚焦「我能做什么」——turn off lights/use less plastic/plant a tree；让环保行动从生活细节开始"
  ],
  difficulties: [
    "难点一：deforestation /diːˌfɒrɪˈsteɪʃn/ 六音节——de（反）+forest（森林）+ation（名词化）；用构词法分析：「De-forest-ation = 去掉森林的过程」——拆解记忆长词",
    "难点二：endangered /ɪnˈdeɪndʒəd/ ——en+danger+ed；danger学生已认识；加ed变成形容词「处于危险中的」——构词意识",
    "难点三：条件句will的时态——If we don't recycle, there WILL be more waste.（不是there is）；中文思维容易用现在时；通过大量示范建立「If+现在，will+结果」的时态感知"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["环保话题只是口号", "学生说We should protect the environment但没有具体行动", "要求具体行动：「What EXACTLY can you do this week?」「Turn off lights when leaving. Bring a reusable bag.」——行动的具体性比口号更有意义"],
    ["环境词汇太难，一带而过", "pollution/deforestation对四年级来说确实难，所以教师只教简单的", "分层教学：pollution/plastic waste是核心词（精讲）；deforestation/global warming是认识词（了解）；不要因难而回避"],
    ["环保课变成说教", "只讲环境问题，没有积极的解决方案视角", "50%聚焦问题，50%聚焦解决方案；以行动计划收官——「Here's what WE can do!」——积极赋权而不是消极说教", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["环境问题辩论会", "综合运用环境词汇和条件句", "分组代表不同立场：工厂代表/环保人士/政府官员/普通市民；辩论「Should we stop building factories to protect the environment?」——批判性思维+英语表达", "20分钟"],
    ["班级Green Action Plan", "用英语制定具体环保行动计划", "全班讨论并投票选出3个最可行的环保行动；写成「Our Class Green Pledge」：「We will___ every day.」——集体承诺增强执行力", "15分钟"],
    ["如果地球会说话", "用创意写作探讨环境问题", "「If the Earth could speak, what would it say?」每人写3句地球的「独白」：「Please stop polluting my rivers. I need your help.」——情感性环保表达", "12分钟"]
  ],
  demoScriptTitle: "Unit 3 环境问题+3R环保行动教学示范",
  demoScriptSteps: [
    "环境冲击导入（5分钟）：展示对比图（干净海洋vs塑料垃圾/茂密森林vs砍伐后的山地）；「How does this make you feel?」不需要英语表达，先感受情感冲击。",
    "环境词汇教学（8分钟）：pollution（污染）——展示空气/水/土地污染；plastic waste——展示海洋塑料；endangered species——展示濒危动物清单；每个词配震撼图片。",
    "3R环保原则（7分钟）：「Reduce — use LESS. Reuse — use AGAIN. Recycle — transform into new.」三个R配不同颜色和动作；「Which R do YOU do every day?」",
    "条件句引入（5分钟）：「If we don't stop pollution, our air will be dangerous to breathe. If we keep cutting forests...?」让学生完成条件句——从示范到参与。",
    "行动计划（5分钟）：「What can OUR CLASS do? Vote for 3 actions!」收集学生建议，投票——行动计划让语言有真实结果。"
  ],
  storyHooks: [
    "「中国的绿色革命」：「China planted 66 billion trees in recent years—the world's largest reforestation project! 」——中国环保成就激发自豪感。",
    "「消失的动物」：「The last dodo died in 1681. The passenger pigeon—once billions, now zero. What animals might disappear in YOUR lifetime?」——生物灭绝的紧迫感。",
    "「你是什么排放量」：「Every year, the average Chinese person's activities create about 7 tons of CO2. What creates the most?」——个人碳足迹的数字化思考。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["环境问题词汇5个", "震撼图片情感教学", "能听说认读5个环境问题词汇"],
    ["3R环保行动（reduce/reuse/recycle）", "3R行动分类练习", "能用3R框架描述环保行动"],
    ["We should___to protect___", "班级Green Action Plan", "能用should提出具体环保建议"],
    ["If we don't___,___will___条件句", "环境后果描述", "能初步理解和使用条件句描述环境后果", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确使用5个环境词汇并解释含义", "能掌握4个", "能掌握3个核心词汇", "少于3个"],
    ["环保建议", "能用should提出具体可行的建议，不止空话", "能提出建议，具体性一般", "能给基本建议", "建议表达困难"],
    ["条件句感知", "能理解和使用If___,___will___表达后果", "能理解条件句，使用偶有错误", "能理解条件句含义", "条件句难以理解"],
    ["Green Action Plan", "行动计划具体可行，英语准确，有承诺感", "行动计划基本可行", "完成基本计划", "计划完成困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "环境问题词汇（pollution/plastic waste/deforestation）+图片感知", "能理解和描述主要环境问题"],
    ["第2课时", "endangered species+3R环保原则", "能用3R框架描述环保行动"],
    ["第3课时", "We should___建议+If___will___条件句", "能提出环保建议并描述后果"],
    ["第4课时", "Let's read环保短文+关键信息提取", "能理解环保主题阅读材料"],
    ["第5课时", "综合复习+班级Green Action Plan制定", "综合运用环境词汇和建议句型"],
    ["第6课时", "单元检测+Green Action展示", "检测听说读写，展示环保意识和行动能力"]
  ],
  transitionNote: "Unit 4（Community Service）：话题转向社区服务（Community Service）；词汇：volunteer/help/donate/organize/participate + 社区服务类型（cleaning/visiting elderly/tutoring/fundraising）；句型：I volunteered to___. We helped___ by___ing. It made me feel___；语法：过去时在服务描述中的运用；从环境保护的社会责任，延伸到社区服务的个人行动，公民意识的培养贯穿本单元。"
};
const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册四年级英语_Unit3_环境保护可持续_教材解析.docx", buf); console.log("Done: 英语四下Unit3"); });
