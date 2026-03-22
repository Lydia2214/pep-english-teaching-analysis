const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: Community Service & Citizenship — 社区服务与公民意识",
  subtitle: "人教版（PEP）小学英语六年级下册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级下册第二单元：公民意识与社区参与；定语从句是语法核心；从语言学习延伸到社会行动，英语成为参与公民生活的工具",
  overviewItems: [
    "核心话题：社区服务与公民意识（Community Service & Active Citizenship）",
    "核心句型：___has made a difference by___ing. As a citizen, we have the responsibility to___. The people who___ deserve our respect. I believe that everyone deserves___.",
    "核心词汇：volunteer, donation, empathy, solidarity, citizenship, community, responsibility + deserve, contribute, participate",
    "语法重点：定语从句（who/which/that + 谓语）；deserve to/deserve + 名词；As a + 身份，we/I___"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "There are people in our community who need help. As a citizen, I have the responsibility to contribute. Volunteering has made a difference in my life too.", "能用定语从句描述社区成员，用As a citizen表达责任"],
    ["Let's learn", "公民词汇：volunteer/donation/empathy/solidarity/citizenship/responsibility", "能认读公民社区词汇，理解公民意识内涵"],
    ["Community Hero采访", "采访社区英雄，用定语从句介绍他们的贡献", "能用定语从句介绍对社区有贡献的人"],
    ["语法重点", "关系代词who（人）/which（物）/that（人或物）引导定语从句", "能使用定语从句描述人物和事物"],
    ["My Service Plan写作", "制定一个社区服务计划", "能用英语写有逻辑的社区服务计划"]
  ],
  keyPoints: [
    "定语从句的信息整合功能：「The doctor who worked in the mountain village for 30 years is Dr. Zhang」比「There is a doctor. He worked in the mountain village for 30 years. His name is Dr. Zhang.」更有力量——定语从句让信息更紧凑，表达更成熟",
    "As a citizen的身份意识：As a student, I can___. As a citizen, I should___.——用As a + 身份引出责任，帮助学生建立「身份→责任」的逻辑链，是公民教育与语言教育的交汇点",
    "deserve的语义力量：Everyone deserves clean water. Children who live in poverty deserve better opportunities.——deserve表达「应得的权利」，背后是公正和平等的价值观；这个词让学生的英语表达有了道德重量",
    "社区英雄的真实存在：不只是政治家或名人，普通的社区工作者（医生/清洁工/志愿者）也是英雄——拓展英雄的定义，让学生用英语表达对身边普通人的尊重"
  ],
  difficulties: [
    "难点一：who vs which vs that的选择——who用于人（The woman who___），which用于物（The book which___），that可用于人或物；简化规则：先学who（人）和which（物），that可以两者替代",
    "难点二：定语从句的位置——修饰语要紧跟被修饰词：「The doctor who___is my hero」（不能把who从句放到句末）；通过高亮文本图示让学生看到定语从句的位置",
    "难点三：citizenship /ˈsɪtɪzənʃɪp/、solidarity /ˌsɒlɪˈdærɪti/的发音和记忆——词根分析（citizen + ship；solid + arity）帮助理解词义和拼写"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["公民教育变成政治口号", "社区服务话题变成空洞的「爱国」宣言，缺乏真实的行动讨论", "聚焦具体的社区行动：「What is ONE thing you can do this week to help someone in your community?」——具体比口号更有力量"],
    ["定语从句只练语法题", "反复做who/which/that填空，缺乏真实使用", "在真实的Community Hero介绍中使用：「Tell me about someone in your community who___」——真实人物让语法有了情感"],
    ["志愿服务经历的真实性不足", "班里学生可能没有真实的志愿经历，讨论流于想象", "从小事切入：「Have you ever helped a classmate who was struggling? Have you ever helped an elderly person?」——小的善意行为也是公民行动", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["社区英雄名人堂", "用定语从句介绍对社区有贡献的人", "学生提名一位「社区英雄」（可以是父母/邻居/老师/公众人物）；用定语从句介绍：「___ is a person who___ . He/She has made a difference by___」；投票选出最感人的故事——真实人物让定语从句有了情感", "20分钟"],
    ["公民权利大讨论", "用deserve表达公正和权利观点", "展示「公民权利」清单：教育/医疗/住房/环境……；学生用I believe everyone deserves___because___讨论——价值观讨论激活语言表达", "15分钟"],
    ["我的社区服务计划", "综合运用公民词汇和句型制定服务计划", "每人制定「My 30-Day Community Service Plan」：选择对象（老人/儿童/环境）；描述计划：I will___for people who___because___；小组分享——将语言变为行动框架", "20分钟"]
  ],
  demoScriptTitle: "Unit 2 社区英雄名人堂+公民权利讨论教学示范",
  demoScriptSteps: [
    "社区导入（5分钟）：「Close your eyes. Think about your neighbourhood. Who are the people who make it work? The person who cleans the street every morning. The person who delivers packages in the rain. Who are THEY?」让学生描述这些被忽视的人——公民意识从看见他人开始。",
    "词汇建立（7分钟）：公民词汇图卡；empathy（同理心）——用游戏引入：「If you were homeless for one night, what would you need most?」——感同身受建立empathy的理解。",
    "定语从句引入（8分钟）：「How do I describe the cleaner who works every morning? I could say: There is a cleaner. She works every morning. OR I can say: The cleaner who works every morning is amazing.」——比较两种表达的力量感；板书who定语从句结构。",
    "社区英雄名人堂（10分钟）：学生提名英雄；用「___is a person who___. He/She has made a difference by___」介绍；全班投票——真实提名让定语从句有了情感重量。",
    "服务计划（5分钟）：「Now YOU can be a community hero. What will YOU do? For whom? Why?」——行动导向收官。"
  ],
  storyHooks: [
    "「看不见的劳动者」：「Every morning you come to school, the building is clean. The food is ready. Who did all that work? Do we ever say thank you?」——看见被忽视的贡献者。",
    "「12岁能做什么？」：「Craig Kielburger was 12 when he started an organization that has helped millions of children. At 12, he thought 'I'm just a kid. But I can do something.' What can YOU do?」——青少年行动者的真实榜样。",
    "「如果你能改变一件事」：「If you could change ONE thing about your community, what would it be? What would it look like? What would people feel?」——改变的想象是行动的起点。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["___who/which___（定语从句）", "社区英雄名人堂", "能使用who/which引导定语从句描述人物"],
    ["As a citizen/student/person, I___", "公民责任讨论", "能用As a结构表达身份与责任"],
    ["Everyone deserves___because___", "权利大讨论", "能用deserve表达公正和权利观点"],
    ["公民社区词汇8个", "图卡+服务计划", "能认读并使用8个公民社区词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["定语从句", "能准确使用who/which/that定语从句，修饰语位置正确", "能使用who定语从句，基本正确", "能理解定语从句，填写练习", "定语从句困难"],
    ["公民词汇", "能认读8个词汇，理解公民行动内涵", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["As a___结构", "能用As a___表达不同身份的责任，逻辑清晰", "能使用As a，责任基本合理", "能完成As a___I should___", "结构使用困难"],
    ["写作计划", "能写服务计划，有对象/内容/理由，定语从句正确使用", "能写3句，基本完整", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "公民词汇+社区成员导入+同理心培养", "能认读词汇，建立公民社区意识"],
    ["第2课时", "who/which定语从句引入+社区英雄介绍", "能使用定语从句描述人物"],
    ["第3课时", "As a citizen___结构+公民责任讨论", "能用As a表达身份和责任"],
    ["第4课时", "deserve+公民权利讨论+服务计划制定", "能用deserve表达公正观点"],
    ["第5课时", "综合复习+社区英雄名人堂活动", "综合运用所有本单元句型"],
    ["第6课时", "单元检测+社区服务计划展示", "检测听说读写，展示公民行动意识"]
  ],
  transitionNote: "Unit 3（Philosophy & Life Questions）：话题进入哲学与人生问题（Philosophy & Life Questions）；词汇：wisdom/justice/freedom/equality/compassion + philosopher/ethics/value/principle；句型：The question is whether___. According to___, ___. I believe that the purpose of life is___；语法：Whether引导的宾语从句；从社区行动回到思想探索，六年级学生用英语思考人生的根本问题。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册六年级英语_Unit2_社区服务公民意识_教材解析.docx", buf); console.log("Done: 英语六下Unit2"); });
