const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: Healthy Lifestyles — 健康生活方式",
  subtitle: "人教版（PEP）小学英语六年级上册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级上册第四单元：健康生活方式的综合讨论；Not only___but also___是语法核心；身心健康的全面理解是六年级学生的重要发展任务",
  overviewItems: [
    "核心话题：身心健康与积极生活方式（Physical & Mental Health）",
    "核心句型：Not only___ but also___. The key to good health is___. Research shows that___. It's essential to balance___ and___.",
    "核心词汇：physical health, mental health, nutrition, stress, relaxation, balanced diet, moderate exercise + well-being, lifestyle, beneficial",
    "语法重点：Not only___but also___（递进连接）；Research shows that___（引用佐证）；It's essential/vital/crucial to___"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Sleep is not only important for your body, but also for your brain. Research shows that teenagers need 8-10 hours of sleep. The key to good health is balance.", "能用Not only___but also___构建递进论述"],
    ["Let's learn", "健康词汇：physical/mental health/nutrition/stress/relaxation/balanced diet/moderate exercise", "能认读身心健康词汇，理解其含义"],
    ["Health Myths vs Facts", "辨别健康误区和科学事实", "能用Research shows that___引用科学事实"],
    ["语法重点", "Not only A but also B（A和B的递进关系）；情态动词综合运用（should/must/ought to）", "能使用Not only___but also___构建递进观点"],
    ["Healthy Lifestyle Plan写作", "写一篇「我的健康生活计划」短文", "能写结构完整的健康主题论述短文"]
  ],
  keyPoints: [
    "Not only___but also___的递进逻辑：Exercise is not only good for your body, but also for your mind.——这个结构把两个方面连接起来，表达「不只是X，还有Y」的递进关系；比「Exercise is good for your body and mind」更有力量感",
    "身心健康的整体观：六年级学生处于青春期前期，身心健康的整体认知尤其重要；「Physical health includes nutrition, exercise, and sleep. Mental health includes managing stress, having friends, and doing things you love.」——打破「健康只是不生病」的片面理解",
    "Research shows that___的学术语言初步：Research shows that exercising 30 minutes a day reduces stress by 40%.——引用科学事实让论述更有说服力；六年级开始接触「用证据支持观点」的逻辑能力",
    "压力（stress）的中学过渡讨论：六年级学生面临小升中的压力；「What stresses you out? How do you deal with stress?」——将健康话题与学生真实生活连接，英语课变成自我认知的空间"
  ],
  difficulties: [
    "难点一：Not only___but also___的语序——当not only在句首时，主语和助动词需要倒装（Not only is exercise good for your body, but it is also good for your mind.）；六年级只需掌握基本结构，倒装留到初中",
    "难点二：physical vs mental的区分——中文「身体健康」和「心理健康」有清晰界限，但英语physical/mental的语义范围需要通过例子感知；physical（身体的/物理的）vs mental（精神的/心理的）",
    "难点三：beneficial /ˌbenɪˈfɪʃl/、nutrition /njuːˈtrɪʃn/的发音——六年级词汇的发音挑战持续增加；结合词根记忆（nutr=营养，benefit=好处）帮助拼写"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["健康话题变成背知识", "花大量时间讲营养学/睡眠科学，忽视英语表达", "健康知识是背景，英语句型是目标；每个健康事实都转化为英语表达：「Research shows that___. This means we should___」——知识服务于语言"],
    ["Not only___but also___只做句型练习", "反复替换练习Not only A but also B，缺乏真实表达", "在真实的健康话题讨论中使用：「Why is sleep important? Not only does it help your body recover, but it also helps your brain process memories.」——真实论述让句型有了意义"],
    ["忽视心理健康话题", "只讨论营养和运动，不讨论压力和情绪管理", "专门讨论：「What do YOU do when you feel stressed?」「Is it OK to feel sad sometimes?」——心理健康的语言空间对六年级学生尤为重要", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["健康误区vs事实辩证", "用Research shows that___引用事实纠正误区", "展示10个健康说法（「喝水越多越好」/「运动后不能吃东西」），学生判断对错，用Research shows that___说出正确观点——真假信息的辨别激发批判思维", "15分钟"],
    ["我的健康报告卡", "综合评估个人生活方式，用英语描述", "学生填写「My Health Report Card」：睡眠/饮食/运动/压力管理各打分；用Not only___but also___描述自己的健康状况；制定改进目标——个人化让写作有了真实意义", "18分钟"],
    ["班级健康宣言", "综合运用所有本单元句型，形成集体共识", "全班讨论：「What are the most important things for a healthy life at our age?」；用Not only___but also___构建宣言条款；全班签名——集体行动让语言有了社会价值", "15分钟"]
  ],
  demoScriptTitle: "Unit 4 健康误区辩证+身心健康报告教学示范",
  demoScriptSteps: [
    "健康导入（5分钟）：「Quick quiz: How many hours did you sleep last night? How many hours of screen time did you have yesterday? How many times did you eat vegetables?」学生举手回答——真实数据打开健康讨论。",
    "词汇建立（7分钟）：身心健康概念图：physical health（营养/运动/睡眠）vs mental health（压力管理/社交/兴趣）；每个词配一个生活场景——词汇在健康语境中建立。",
    "Not only___but also___引入（8分钟）：「Let me tell you something important about sleep. It's NOT ONLY good for your body. It's ALSO good for your brain. Not only does sleep help your muscles recover, but it also helps you remember what you learned in school.」——从具体例子引出句型。",
    "健康误区活动（10分钟）：展示健康误区；学生先说自己的想法；然后展示「Research shows that___」——真相揭示后，学生复述：「I used to think___, but research shows that___」；连接旧观念与新知识。",
    "健康报告卡（2分钟）：「Fill in your health report card. Then write one sentence using Not only___but also___about your health.」——自评与语法训练结合。"
  ],
  storyHooks: [
    "「你最后一次真正休息是什么时候？」：「When was the last time you felt COMPLETELY relaxed? Not looking at a screen, not thinking about school — just peaceful?」——真实的自我审视打开心理健康话题。",
    "「手机的健康代价」：「Research shows that each hour of social media per day increases anxiety by 13% in teenagers. What do you think about this data?」——科学数据与学生现实生活的碰撞。",
    "「健康的定义」：「The World Health Organization says health is not just the absence of disease, but a state of complete physical, mental, and social well-being. What does THAT mean to you personally?」——权威定义的个人化解读。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Not only___but also___", "健康话题论述+宣言制定", "能用递进连接词构建健康论述"],
    ["Research shows that___", "健康误区辩证", "能用引用结构支持健康观点"],
    ["The key to health is___", "健康报告卡", "能用关键词结构总结健康要素"],
    ["身心健康词汇8个", "概念图+误区活动", "能认读并使用8个健康词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["Not only___but also___", "能准确使用递进结构，论述有深度", "能基本正确使用", "能理解并填写句型", "结构使用困难"],
    ["Research引用", "能用Research shows that___引用事实，选择恰当", "能使用该结构，事实基本准确", "能说出一个健康事实", "引用使用困难"],
    ["健康词汇", "能认读8个词汇，区分physical/mental", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["写作", "能写4-5句，Not only___but also___正确使用，内容具体", "能写3句，有递进结构", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "身心健康词汇+概念图建立+导入", "能认读词汇，区分physical和mental health"],
    ["第2课时", "Not only___but also___引入+健康话题论述", "能使用递进连接词"],
    ["第3课时", "Research shows that___+健康误区辩证", "能用引用结构支持健康论点"],
    ["第4课时", "压力管理讨论+心理健康语言表达", "能用英语讨论压力和心理健康"],
    ["第5课时", "综合复习+健康报告卡制作", "综合运用所有本单元句型"],
    ["第6课时", "单元检测+健康生活计划展示", "检测听说读写，展示健康主题写作"]
  ],
  transitionNote: "Unit 5（Technology & Society）：话题转向科技与社会（Technology & Society）；词汇：artificial intelligence/social media/digital divide/automation + privacy/cybersecurity/algorithm；句型：Technology has changed the way we___. On the one hand,___. On the other hand,___. I wonder whether___；语法：On the one hand___On the other hand___的辩证结构；从身心健康延伸到科技社会，批判性思维在更广阔的社会议题中得到锻炼。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册六年级英语_Unit4_健康生活方式_教材解析.docx", buf); console.log("Done: 英语六上Unit4"); });
