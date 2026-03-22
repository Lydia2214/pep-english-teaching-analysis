const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: Graduation & New Beginnings — 毕业·新出发",
  subtitle: "人教版（PEP）小学英语六年级下册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "小学英语最终单元：毕业与新出发；这是六年英语学习的终点，也是初中英语学习的起点；感恩、希望与承诺是本单元的情感主线",
  overviewItems: [
    "核心话题：毕业典礼与新的出发（Graduation & New Beginnings）",
    "核心句型：Thank you for___. Looking back___, looking ahead___. My promise to myself is___. English will always be my window to the world. Six years ago, I could only say 'Hello'. Now I can say almost anything.",
    "核心词汇：graduation, ceremony, achievement, gratitude, promise, memory, beginning + milestone, journey, transformation",
    "语法重点：综合复习所有已学语法；感谢与承诺的语言表达；时间对比（Six years ago___Now I can___）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Today we graduate from primary school. Thank you, my teachers, for helping me find my voice in English. Looking back, I remember the first English word I ever learned. Looking ahead, I can't wait to see what's next.", "能用感恩和期待的语言表达毕业感受"],
    ["Let's learn", "毕业词汇：graduation/achievement/gratitude/promise/milestone/transformation + farewell/gratitude", "能认读毕业主题词汇，理解其情感内涵"],
    ["Graduation Speech准备", "准备1-2分钟毕业英语演讲", "能用英语发表有结构、有情感的毕业演讲"],
    ["语法综合", "综合复习：时间对比/感谢句型/承诺句型/情感词汇", "能综合运用所有已学语言为小学英语画上圆满句号"],
    ["Letter to My Primary School Self写作", "写一封给小学一年级自己的信", "能写有时间对比和情感深度的毕业信"]
  ],
  keyPoints: [
    "毕业演讲的语言仪式：「Looking back___Looking ahead___Thank you for___My promise is___」——毕业演讲的结构本身就是生命阶段转换的语言仪式；这个结构让学生有框架地表达人生的重要时刻",
    "时间对比的成长叙事：Six years ago, I was so nervous. I couldn't even say 'My name is___'. Now I can write essays, give speeches, and discuss the future of the world in English.——时间对比不需要语法讲解，在毕业语境中自然且有力地出现",
    "感谢的具体化：Thank you for teaching me that mistakes are part of learning. Thank you for believing in me when I didn't believe in myself.——感谢要具体，不要「Thank you for everything」——具体的感谢更有力量，也更真实",
    "英语作为终身伙伴：English is not just a school subject. It's a key. It's a window. It's a bridge.——帮助学生建立「英语是终身伴随我的工具」而非「英语是要通过考试的科目」的语言关系"
  ],
  difficulties: [
    "难点一：毕业演讲的真实情感——学生可能「背稿」而不是「真说」；通过个人化的细节要求（必须包含一个真实的英语课回忆）让演讲有真实感",
    "难点二：gratitude /ˈɡrætɪtjuːd/、transformation /ˌtrænsfəˈmeɪʃn/的发音——收官单元词汇复杂度仍然高；这是最后一次发音练习的机会，要充分",
    "难点三：给过去自己写信的时态——需要一直用「当年的视角」（过去时）和「现在的视角」（现在时/现在完成时）两种时态；通过「时间机器」的比喻帮助学生理解视角的切换"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["毕业课流于热闹", "最后一课变成班级活动和游戏，英语学习完全退场", "毕业仪式本身就是英语学习的一部分；演讲/信件/感恩圈——所有活动都是英语的深度运用，而不是英语的放假"],
    ["演讲模板化", "所有学生的毕业演讲几乎相同（Thank you teacher. I learned a lot. Goodbye.）", "要求每篇演讲必须包含：一个具体的英语课记忆 + 一个对英语的个人承诺；个性化比标准化更有价值"],
    ["不正视分离情感", "只强调快乐的期待，不给悲伤和依恋留空间", "允许学生表达对小学时光的不舍：「It's OK to be a little sad. Missing something means it was valuable. And you can carry these memories with you always.」——完整的情感比单一的快乐更真实", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["毕业感谢卡制作", "用具体感谢语言表达对老师/同学的感恩", "每人写2张感谢卡：一张给老师（Thank you for___. You made me feel___）；一张给同学（I will always remember the time when___）；感谢要具体——具体的感谢是语言的最高情感运用", "15分钟"],
    ["我的毕业演讲", "综合运用所有语言能力发表毕业演讲", "演讲结构：Opening（六年前 vs 今天）→Thank you（具体感谢）→Looking ahead（承诺）→Closing（英语对我意味着什么）；真实发言，不只是朗读——演讲是语言能力的综合展示", "25分钟"],
    ["时光胶囊信件", "写给小学一年级自己的信，综合运用所有时态和语法", "亲爱的Grade 1 Me: When you first walked into English class, you were so small and so nervous. Now___.写3段：过去的你/现在的你/给你的建议；装入信封，「时光胶囊」收藏——信件是小学英语的最高写作形式", "25分钟"]
  ],
  demoScriptTitle: "Unit 6 毕业演讲+时光胶囊收官教学示范",
  demoScriptSteps: [
    "收官导入（5分钟）：「今天，我想用英语对你们说一件事。Six years ago, I stood in front of a class of Grade 1 students. You couldn't say much more than Hello. Today, you are giving GRADUATION SPEECHES. That is not nothing. That is everything.」——教师的真实感受作为收官导入。",
    "毕业词汇（5分钟）：graduation/achievement/gratitude/promise；每个词配一个收官时刻：「ACHIEVEMENT = six years of learning. GRATITUDE = all the people who helped you. PROMISE = what you'll carry forward.」",
    "演讲结构教学（8分钟）：板书演讲框架：Opening（时间对比）→Gratitude（具体感谢）→Looking Ahead（承诺）→Closing（英语的意义）；给出两个例句展示每个部分——结构解放表达，不限制表达。",
    "演讲排练（10分钟）：学生根据框架准备1-2分钟演讲；小组互听提意见；选出愿意向全班发言的学生——真实的观众让演讲有了真实的力量。",
    "时光胶囊（7分钟）：「Your last English task: write a letter to the Grade 1 you. Tell them what's waiting for them at the end of this journey. Tell them it's worth it.」——给过去自己的信，是对六年英语学习最深情的回应。"
  ],
  storyHooks: [
    "「第一个英语单词」：「Do you remember the very first English word you ever learned? How does it feel to say it now, after six years?」——第一个词和最后一课的时间拱门。",
    "「英语给了你什么？」：「Not a grade. Not a certificate. What has learning English GIVEN you that you wouldn't have otherwise?」——语言的真实馈赠。",
    "「给未来的承诺」：「In 10 years, when you're an adult, will you still use English? What will you use it for? What does that future person look like?」——承诺让语言学习有了时间上的延伸。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Thank you for___（具体感谢）", "感谢卡制作", "能用具体内容表达真实感谢"],
    ["Six years ago___Now I can___（时间对比）", "毕业演讲", "能用时间对比表达语言成长"],
    ["My promise to myself is___", "演讲+时光胶囊", "能用英语做出对语言学习的承诺"],
    ["毕业感情词汇8个", "词汇建立+情感表达", "能用情感词汇表达毕业的复杂感受", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["演讲结构", "能完成1-2分钟演讲，结构完整，四个部分齐全", "能完成演讲，三个部分", "能完成基本演讲（60秒）", "演讲困难"],
    ["情感真实性", "演讲/信件有具体细节，情感真实，不模板化", "有一定具体内容，基本真实", "能完成任务，内容一般", "缺乏真实情感"],
    ["综合语法", "演讲/信件综合使用5种以上语法结构，准确流畅", "能使用3-4种语法结构", "能使用2种主要结构", "语法运用单一"],
    ["时光胶囊信件", "能写100字以上，时态正确，有深度和个人情感", "能写5-6句，基本完整", "能写3-4句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "毕业词汇+六年英语旅程回顾+情感导入", "能认读词汇，感受六年英语学习的重量"],
    ["第2课时", "毕业演讲结构+时间对比句型+感谢表达", "能准备有结构的毕业演讲"],
    ["第3课时", "演讲排练+感谢卡制作", "能用具体语言表达感谢"],
    ["第4课时", "时光胶囊信件写作+综合语法运用", "能综合运用所有时态写毕业信件"],
    ["第5课时", "综合复习+毕业演讲正式排练", "完整准备毕业演讲和信件"],
    ["第6课时", "毕业演讲发表+时光胶囊收藏+小学英语圆满收官", "以毕业演讲和时光胶囊为小学六年英语学习画上圆满句号"]
  ],
  transitionNote: "初中英语（Junior Middle School English）：进入初中后，英语学习在以下维度全面深化：（1）语法：虚拟语气/非谓语动词/倒装句/省略句；（2）词汇：从1000词扩展到3000词以上；（3）阅读：篇幅从段落扩展到完整短文（300-500字）；（4）写作：从段落扩展到完整作文（150-250字）；（5）文化：从跨文化描述到批判性跨文化分析。小学六年积累的语音基础、语感积累、文化意识和学习信心，是初中英语腾飞的真正起点。六年的终点，只是另一段旅程的开始。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册六年级英语_Unit6_毕业新出发收官_教材解析.docx", buf); console.log("Done: 英语六下Unit6"); });
