const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: Science Discoveries — 科学发现",
  subtitle: "人教版（PEP）小学英语五年级上册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级上册第三单元：科学发现的叙述；现在完成时与被动语态初步结合；科学好奇心是最强的语言学习动力",
  overviewItems: [
    "核心话题：科学发现与人类进步（Scientific Discoveries & Human Progress）",
    "核心句型：Scientists have discovered that___. ___ has changed the way we___. Without___, we couldn't___. I wonder how/why___.",
    "核心词汇：gravity, electricity, DNA, microscope, experiment, hypothesis, evidence + discovery, breakthrough, observation",
    "语法重点：现在完成时表已发生的发现（have discovered/found）；Without___we couldn't___条件结构"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Scientists have discovered that DNA carries genetic information. This breakthrough has changed medicine forever. Without this discovery, we couldn't treat many diseases.", "能用现在完成时描述科学发现的影响"],
    ["Let's learn", "科学词汇：gravity/electricity/DNA/microscope/experiment/hypothesis + discovery/breakthrough", "能认读科学发现词汇"],
    ["Science Discovery Timeline", "制作重要科学发现的时间轴", "能用现在完成时按时间顺序描述科学发现"],
    ["语法重点", "Scientists have discovered/found that___；现在完成时与过去时在科学叙述中的对比", "能使用现在完成时描述科学发现对现在的影响"],
    ["Science Report写作", "写一篇关于重要科学发现的报告", "能用英语写简短的科学发现报告"]
  ],
  keyPoints: [
    "Science has changed的力量：Scientists have discovered / Researchers have found / We have learned——现在完成时在科学叙述中非常自然，因为科学发现的影响延续至今；让学生感受现在完成时的「relevant to now」功能",
    "Without___we couldn't___的思维深度：Without electricity, we couldn't use computers. Without DNA research, we couldn't understand inheritance.——这个条件句让学生思考科学的价值，语言训练与思维训练同步",
    "中国科学的英语表达：Chinese scientists have made important contributions to___. Yuan Longping has developed high-yield rice that has fed hundreds of millions——让学生用英语叙述中国科学成就",
    "I wonder的探究精神：I wonder how gravity works. I wonder why some chemicals glow.——I wonder句型体现科学精神的语言化；五年级学生开始用英语表达「我想知道」的探究冲动"
  ],
  difficulties: [
    "难点一：discover vs invent的区别——discover是「发现本来就存在的事物」（gravity/DNA），invent是「创造原来不存在的东西」（telephone/computer）；这个词义区分是科学语言的基础",
    "难点二：现在完成时have + pp在科学报告中的固定表达——Scientists have found/discovered/shown/proven——通过阅读真实（改编后的）科学报告段落感知这些固定搭配",
    "难点三：hypothesis /haɪˈpɒθɪsɪs/ 发音复杂——三音节：hy-poth-e-sis；联系词根：hypo（在下）+ thesis（命题）= 初步命题；词根帮助理解和记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["科学课取代英语课", "花大量时间讲科学知识，英语语言目标被忽视", "科学知识是背景，每节课保证英语语言输出量：用科学词汇造完整句子，写简短报告"],
    ["只介绍西方科学家", "只有牛顿/达尔文/爱因斯坦，没有中国科学家", "明确要求：每个学生介绍的科学发现中，至少有一个来自中国（屠呦呦/袁隆平/钱学森）"],
    ["科学报告流于格式", "学生写报告只填格式，没有个人思考", "要求加入个人思考：「I think this discovery is important because___」——个人思考让科学报告有灵魂", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["科学发现猜谜", "在语境中使用现在完成时描述科学发现", "描述发现：「Scientists have discovered that it controls how our bodies grow. It contains a double helix structure. What is it?」学生猜DNA——现在完成时在叙事中自然出现", "12分钟"],
    ["科学发现时间轴", "按时间顺序使用现在完成时描述重要发现", "小组制作时间轴：gravity/electricity/DNA/internet/CRISPR；每个节点写「Scientists discovered___ in___. This discovery has changed___」——时间轴让历史脉络可视化", "20分钟"],
    ["Without___世界会怎样", "用Without条件句表达科学价值", "每组选一个科学发现；论证：「Without___, we couldn't___. Without___, the world would be___」——逻辑链训练", "15分钟"]
  ],
  demoScriptTitle: "Unit 3 科学发现猜谜+时间轴教学示范",
  demoScriptSteps: [
    "科学导入（5分钟）：「Every day you use things that came from science discoveries. Your phone. Your medicine. Your food. Today, let's learn about some of the GREATEST discoveries in history.」——日常连接激发科学学习动力。",
    "词汇建立（7分钟）：词汇卡：gravity/DNA/electricity/hypothesis/evidence；每个词配一个发现故事的关键句——词汇在科学叙事中建立。",
    "现在完成时在科学语境中的使用（8分钟）：「Newton discovered gravity in 1687.」(过去时)vs「Newton's discovery has influenced physics for 300 years.」(现在完成时)——什么情况下用哪种时态：发现本身是过去时，影响延续是现在完成时。",
    "科学发现猜谜（10分钟）：各组准备一个科学发现的描述（用现在完成时）；其他组猜；猜对后说出完整句——游戏化让语法练习不枯燥。",
    "Without讨论（5分钟）：「Without which scientific discovery would your life be MOST different? Why?」——价值判断激活深度语言表达。"
  ],
  storyHooks: [
    "「没有它，我们不会存在」：「Without antibiotics, a small cut could kill you. Without vaccines, most children died before age 5. Science has saved billions of lives. Which discovery do YOU think is most important?」——科学的生命价值。",
    "「下一个大发现」：「Scientists are now working on: cancer cure, anti-aging treatment, fusion energy. What discovery do YOU hope happens in your lifetime?」——未来科学的期待。",
    "「失败是发现的路」：「Edison tried 10,000 times before inventing the light bulb. Fleming discovered penicillin by accident. Science is messy and imperfect — and that's what makes it exciting.」——科学精神的真实面貌。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Scientists have discovered/found that___", "科学猜谜+时间轴", "能用现在完成时描述科学发现"],
    ["Without___, we couldn't___", "科学价值讨论", "能用Without条件句表达科学重要性"],
    ["I wonder how/why___", "探究表达训练", "能用I wonder表达科学好奇心"],
    ["科学词汇8个", "词卡+猜谜", "能认读并使用8个科学发现词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["现在完成时科学叙述", "能准确用have/has discovered/found描述科学发现", "能基本正确，偶有have/has错误", "能使用have discovered___", "时态使用困难"],
    ["科学词汇", "能认读8个词汇，在报告中正确使用", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["Without条件句", "能流利使用Without条件句表达科学价值，逻辑清晰", "能使用句式，逻辑基本合理", "能完成句子填空", "句式困难"],
    ["科学报告写作", "能写3句以上，时态正确，有个人思考", "能写3句，基本完整", "能写2句科学事实", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "科学词汇导入+重要发现故事+时态感知", "能认读词汇，感知现在完成时在科学叙述中的作用"],
    ["第2课时", "have discovered/found引入+科学发现猜谜", "能用现在完成时描述科学发现"],
    ["第3课时", "Without条件句+科学价值讨论", "能用条件句表达科学的重要性"],
    ["第4课时", "科学发现时间轴+中国科学成就", "能按时间描述科学发现历史"],
    ["第5课时", "综合复习+Science Report写作", "综合运用科学词汇和现在完成时"],
    ["第6课时", "单元检测+Science Discovery展示", "检测听说读写，展示科学探究思维"]
  ],
  transitionNote: "Unit 4（Global Challenges）：话题转向全球挑战（Global Challenges）；词汇：climate change/poverty/disease/inequality/pollution + cooperation/solution/responsibility；句型：One of the biggest challenges is___. If we all___the world would be___. We should___to___；语法：条件句（If + 一般现在时 + would/could）；从科学发现走向全球责任，批判性思维和社会参与意识进一步培养。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册五年级英语_Unit3_科学发现探究_教材解析.docx", buf); console.log("Done: 英语五上Unit3"); });
