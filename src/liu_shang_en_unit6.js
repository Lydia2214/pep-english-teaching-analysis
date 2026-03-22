const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: Looking Back, Moving Forward — 回望·前行",
  subtitle: "人教版（PEP）小学英语六年级上册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级上册收官单元：回顾小学英语学习旅程，展望初中；所有时态的综合运用；情感与语言的双重收官",
  overviewItems: [
    "核心话题：小学英语学习回顾与初中展望（Reflection & Looking Ahead）",
    "核心句型：I used to___but now I can___. Looking back,___. Looking ahead,___. The most important thing I've learned is___. I'm grateful for___.",
    "核心词汇：comprehensive review + reflection, progress, achievement, challenge, grateful, confident, growth + transition, opportunity",
    "语法重点：used to + 动词原形（过去习惯/状态）；综合复习所有时态；I'm grateful for___/I'm proud of___情感表达"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "I used to be afraid of speaking English. But now I can give a speech! Looking back, the hardest part was___. Looking ahead, I want to___.", "能用used to___但now表达英语学习的成长"],
    ["Let's learn", "综合复习Grade 1-6核心词汇主题：家庭/动物/食物/学校/健康/环境/科技", "能综合回忆并运用六年英语词汇"],
    ["My English Journey展示", "制作小学英语学习旅程展示", "能用英语回顾和展示6年的英语学习历程"],
    ["语法综合", "used to（过去习惯）；综合时态复习（一般现在/过去/将来/现在完成）", "能综合运用所有时态表达不同时间维度"],
    ["Letter to My Future Self写作", "写一封给未来中学自己的英语信", "能写有情感深度的英语收官书信"]
  ],
  keyPoints: [
    "Used to的记忆价值：I used to think English was just about memorizing words. Now I know it's about communication.——used to让学生用英语审视自己的成长，是最有情感意义的语法结构之一；收官单元中自然出现，而非强行讲解",
    "综合时态的自然融合：回顾过去用过去时，描述现在用现在时，展望未来用will/be going to，谈及经历用现在完成时——一封「给未来的信」自然涵盖所有时态，是最好的综合复习语境",
    "感恩表达的英语语言：I'm grateful for my teachers. I'm proud of my progress. I'm excited about my future.——情感词汇（grateful/proud/excited/nervous）在收官时有了最真实的使用语境",
    "小学英语学习的意义建构：不只是语法词汇的积累，还有文化意识、批判思维、跨语言交流能力的发展——帮助学生看到「我学了什么」而不只是「我记住了什么单词」"
  ],
  difficulties: [
    "难点一：used to的否定——I didn't use to（非正式）或I used not to（正式）；疑问句——Did you use to___?；只需掌握肯定句，否定和疑问留到初中",
    "难点二：各种时态的适当切换——在同一段话中切换多种时态需要清晰的时间意识；提供时间线框架（过去/现在/未来）帮助学生选择时态",
    "难点三：情感词汇的真实性——grateful/proud/nervous等词只有在真实情感语境中才有意义；避免让学生「假装感恩」，而要创造真实的感恩时刻"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["收官变成应试复习", "最后一个单元变成语法词汇的密集复习，充满焦虑感", "收官单元首先是情感收官：「Let's celebrate what you've learned. Let's remember why you started learning English.」——仪式感比题目数量更有价值"],
    ["回顾流于表面", "只说「I learned many words」，没有真实的学习反思", "引导具体回顾：「What English moment are you most proud of? When did you feel that English was truly useful?」——具体记忆比笼统总结更有意义"],
    ["忽视学生对初中的担忧", "只强调「英语学习继续」，不正视学生对初中难度的焦虑", "诚实面对：「Yes, middle school English will be harder. But you have a foundation. What have you learned that will help you?」——承认挑战比回避更有力量", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["英语成长时间轴", "用used to___but now___回顾英语学习成长", "画时间轴：Grade 1→Grade 6；每个年级写一件英语学习的里程碑事件（第一首英语歌/第一次英语演讲/最难忘的英语课）；用used to描述当年状态，现在时描述现在——成长可视化", "18分钟"],
    ["给未来自己的信", "综合运用所有时态，写有情感深度的收官信", "信的结构：过去回顾（used to/I was）→现在成就（I can/I've learned）→未来展望（I will/I'm going to）→鼓励（I believe you will）；真实的情感驱动语言表达", "22分钟"],
    ["英语感恩分享圈", "用英语表达对小学英语学习旅程的感恩", "围坐一圈，每人分享：「I'm grateful for___ because___. I'm proud of___. I'm excited to___in middle school.」——感恩圈让收官有了仪式感和情感重量", "15分钟"]
  ],
  demoScriptTitle: "Unit 6 英语成长时间轴+感恩分享圈教学示范",
  demoScriptSteps: [
    "收官导入（5分钟）：「Six years ago, you were in Grade 1. You didn't know how to say 'Hello' in English. Now look at you. You can have conversations, read stories, give speeches. How does that feel?」——用成长对比打开情感；让学生感受到六年学习的重量。",
    "Used to引入（7分钟）：「I USED TO think English was the hardest subject. But NOW I think it's the most interesting.」板书used to；让学生仿说：「I used to___ but now I can/I know___」——成长叙事自然引出语法。",
    "时间轴活动（10分钟）：学生制作「My English Journey」时间轴；选3个最重要的时刻写下来；用used to/now/will描述三个时间维度——视觉化成长激发真实的英语表达。",
    "给未来的信（8分钟）：「Dear Future Me. You are now in middle school. I hope you still love English. I used to be nervous about___. But now I___. In middle school, I will___.」——三段式时间结构综合所有时态。",
    "感恩圈收官（5分钟）：围坐一圈；教师先分享：「I'm grateful for your curiosity. Every time you asked 'why', it made me a better teacher.」；学生轮流分享——真实的情感让语言有了最终的意义。"
  ],
  storyHooks: [
    "「你记得第一个英语单词吗？」：「What was the very first English word you ever learned? Can you still remember how it felt to say it for the first time?」——第一个词承载了最初的学习动机。",
    "「六年后的你」：「The Grade 1 you is looking at the Grade 6 you. What would that little kid think? Would they be surprised? Proud? Scared?」——自我对话激发深层的成长反思。",
    "「英语能给你什么？」：「Not grades. Not exams. What can speaking English give you in LIFE? What doors can it open?」——语言的工具性价值超越课堂。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["I used to___but now I___", "成长时间轴+感恩圈", "能用used to表达过去状态与现在的对比"],
    ["综合时态（过去/现在/将来/现在完成）", "给未来的信写作", "能在同一段话中自然切换多种时态"],
    ["I'm grateful/proud/excited for/of/about___", "感恩分享圈", "能用情感词汇表达真实感受"],
    ["Looking back/Looking ahead___", "反思写作", "能用回望/展望结构组织英语叙述", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["Used to使用", "能准确使用used to表达过去习惯/状态，与现在对比清晰", "能使用used to，对比基本清晰", "能完成I used to___but now___", "used to使用困难"],
    ["时态综合", "能在写作中自然切换4种时态，时间逻辑清晰", "能使用3种时态，逻辑基本正确", "能使用2种时态", "时态混乱"],
    ["情感表达", "能用grateful/proud/excited等词表达真实情感，内容具体", "能使用情感词汇，内容一般", "能用简单情感词表达", "情感表达单一"],
    ["收官写作", "能写5句以上，时态正确，情感真实，结构完整", "能写3-4句，基本完整", "能写2-3句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "六年英语词汇主题回顾+成长感知导入", "能综合回忆六年英语学习内容"],
    ["第2课时", "Used to引入+英语成长时间轴制作", "能用used to描述英语学习成长"],
    ["第3课时", "综合时态复习+给未来的信框架", "能在写作中综合使用多种时态"],
    ["第4课时", "情感词汇（grateful/proud/excited）+感恩分享", "能用英语表达对学习旅程的真实感受"],
    ["第5课时", "综合复习+My English Journey展示", "综合展示六年英语学习成果"],
    ["第6课时", "单元检测+给未来的信展示+小学英语收官典礼", "检测听说读写，以仪式感收官小学英语学习"]
  ],
  transitionNote: "六年级下册（Grade 6 Semester 2）：小学英语最后一学期；话题进入文学/哲学/社会服务等更抽象的领域；语法：综合所有已学语法点的灵活运用；阅读理解篇幅和词汇量达到小学顶峰；写作要求能完成150字以上的段落；这一学期的目标是确保学生以充足的信心和能力过渡到初中英语。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册六年级英语_Unit6_回望成长收官_教材解析.docx", buf); console.log("Done: 英语六上Unit6"); });
