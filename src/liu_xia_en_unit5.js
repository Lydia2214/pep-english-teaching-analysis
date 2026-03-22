const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: Languages & Communication — 语言与沟通",
  subtitle: "人教版（PEP）小学英语六年级下册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级下册第五单元：用英语思考语言本身；这是小学英语的元认知高峰；综合复习所有语法点，语言即思维的深层认识在本单元达到顶点",
  overviewItems: [
    "核心话题：语言、沟通与理解（Language, Communication & Understanding）",
    "核心句型：Language is more than just words. The way we communicate shows who we are. Being able to speak a language means___. Learning English has taught me___.",
    "核心词汇：dialect, bilingual, translation, body language, tone, multilingual, nuance, context + communicate, express, understand",
    "语法重点：综合复习所有主要语法点；动名词（-ing）作主语（Learning English is___）；Being able to___表达能力的意义"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "There are over 7000 languages in the world. Language is not just words — it carries culture, history, and emotion. Learning English has opened a new world for me.", "能用反思性语言表达语言学习的意义"],
    ["Let's learn", "语言词汇：dialect/bilingual/translation/body language/tone/nuance/context", "能认读语言学习词汇，理解语言多维度"],
    ["Language Reflection活动", "反思个人英语学习旅程，总结语言学习的意义", "能用英语深度反思语言学习体验"],
    ["语法综合", "所有主要语法点综合复习：时态/情态动词/从句/被动语态/连接词", "能综合运用所有已学语法表达复杂观点"],
    ["My Language Story写作", "写一篇「我与英语的故事」反思短文", "能写有深度的英语学习反思文章"]
  ],
  keyPoints: [
    "元语言意识（metalinguistic awareness）的培养：「Why do we learn language? What can ONE language do that another cannot? What is lost in translation?」——用英语思考语言本身，是认知发展的最高层次；这个单元让六年级学生有机会成为语言的思考者",
    "动名词作主语的哲学力量：Learning English is more than passing exams. Speaking a foreign language is a superpower. Being bilingual gives you two worlds.——-ing结构作主语让表达更抽象、更有深度",
    "语言即文化的理解：Different languages have different words for things other languages don't have. 中文有「缘分」——a perfect English translation doesn't exist. Japanese has「木漏れ日」——sunlight through leaves.——语言独特词汇的存在说明每种语言对现实有独特的感知",
    "英语学习的个人意义：「Not just for exams. What has learning English given YOU? A friend from another country? Access to books? The ability to understand different perspectives?」——让学生建构自己与英语语言的个人关系"
  ],
  difficulties: [
    "难点一：动名词作主语的自然使用——学生熟悉It is important to learn（形式主语），不熟悉Learning is important（动名词主语）；通过示范句让学生感知两种结构的力量差异",
    "难点二：nuance /ˈnjuːɑːns/、multilingual /ˌmʌltɪˈlɪŋɡwəl/的发音和理解——nuance是法语借词，表示细微差别；multilingual = multi（多）+ lingual（语言）；词根帮助理解",
    "难点三：语言反思的深度——「说说你学英语的感受」学生可能只说「好玩」或「困难」；需要引导性问题帮助学生挖掘更深的感受：「When did English feel most real to you? When did you feel it was worth learning?」"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["语言课最后变成语法总复习", "Unit 5作为毕业前的语法复习课，失去了元语言思考的深度", "保留语法复习的同时，保持元语言讨论：「You've learned all these grammar structures. But do you know WHEN to use them? Language is about CHOICE.」——语法服务于表达，而非独立存在"],
    ["语言反思停留在「英语有用」", "所有学生都说「English is useful for my future」，缺乏个人化", "引导具体的个人时刻：「Tell me about ONE TIME when English felt truly useful or meaningful to you — not in an exam, but in real life」——具体时刻比抽象价值更有意义"],
    ["忽视中文/方言对英语学习的影响", "把中文当作「干扰」，不讨论双语者的优势", "讨论双语/多语的认知优势：「Speaking Chinese AND English gives you DIFFERENT WAYS of thinking about the world.」——把中英双语当作资产，不当作负担", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["语言侦探：翻译的边界", "理解语言与文化的不可分割性", "展示5个「无法翻译」的词（缘分/Schadenfreude/Hygge/木漏れ日）；学生尝试用英语解释；讨论：「What does it mean that some feelings only exist in certain languages?」——翻译的边界即文化的边界", "15分钟"],
    ["我的英语学习回顾", "综合运用所有语法点写语言学习反思", "学生写「My English Learning Story」：使用至少5种已学语法（过去时/现在完成时/条件句/被动语态/定语从句）；用Learning English has___/Being able to___结构——综合语法在真实写作中自然出现", "25分钟"],
    ["语言节庆典", "分享个人英语学习最难忘的时刻，向六年英语学习致敬", "每人分享：「The most memorable English moment of my school life was___. Language has taught me that___.」；全班围坐，像故事会一样分享——仪式感让语言有了最终的意义", "20分钟"]
  ],
  demoScriptTitle: "Unit 5 翻译的边界+英语学习反思教学示范",
  demoScriptSteps: [
    "语言导入（5分钟）：「How many languages do you speak? Just one? Two? Did you know that knowing Chinese means you already understand how 1.4 billion people think and communicate? You're NOT just a Chinese student learning English. You're a BILINGUAL person in the making.」——重新定义学生的语言身份。",
    "词汇建立（7分钟）：词汇网络图：dialect（方言）/bilingual（双语）/nuance（细微差别）/context（语境）；每个词配一个语言现象——词汇在语言思考中建立。",
    "翻译边界活动（8分钟）：「Can you translate 缘分 into English? Not really — it means something like 'fate that brings people together', but it also carries a whole cultural belief system.」展示无法完美翻译的词；讨论：「What does this tell us about language?」",
    "语言学习回顾（10分钟）：「Let's use ALL our grammar today. Write about your English journey:「I was/When I was in Grade 1___; I have learned___; I used to be afraid of___but now I can___; I believe learning English has changed___」——所有时态在反思写作中自然综合。",
    "语言节预告（2分钟）：「Next class: our Language Celebration. Bring your most memorable English story. No exam. Just sharing.」——收官仪式的期待感。"
  ],
  storyHooks: [
    "「7000种看世界的方式」：「There are 7000 languages in the world. Each one sees the world slightly differently. When a language dies, a way of seeing the world disappears forever. Does that matter?」——语言多样性的价值。",
    "「你最难忘的英语时刻」：「Not in an exam. Not in class. When did you USE English in real life and it WORKED? That feeling — what was it?」——真实的语言使用时刻。",
    "「给未来中国英语学习者的一句话」：「If a Grade 1 student asked you: 'Why should I learn English?' — what would YOU say? You have six years of experience now.」——经验传递与语言意义的终极表达。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Learning English/Being bilingual is/has___（-ing主语）", "英语学习反思写作", "能用动名词作主语表达语言学习的意义"],
    ["综合时态（过去/现在完成/将来/条件）", "My Language Story写作", "能在同一篇文章中综合使用多种时态"],
    ["Language is more than___", "翻译边界活动", "能用比较结构表达语言的深层意义"],
    ["语言词汇8个", "语言侦探+反思活动", "能认读并使用8个语言学习相关词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["-ing作主语", "能准确使用动名词作主语，表达抽象观点", "能使用-ing主语，基本正确", "能理解-ing主语结构", "结构使用困难"],
    ["综合语法", "能在写作中流畅使用5种以上语法结构", "能使用3-4种语法结构", "能使用2种主要结构", "语法运用单一"],
    ["语言反思", "能深度反思语言学习经历，有具体时刻和个人感受", "能反思学习经历，有一定深度", "能说出英语学习的基本感受", "反思表达困难"],
    ["写作质量", "能写100字以上的反思短文，语法准确，内容丰富", "能写5-6句，基本完整", "能写3-4句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "语言词汇+翻译的边界活动+元语言意识", "能认读词汇，建立对语言本身的思考"],
    ["第2课时", "-ing作主语+语言学习的意义表达", "能用动名词主语表达语言学习的深层意义"],
    ["第3课时", "综合语法复习+在反思写作中应用", "能在写作中综合运用所有主要语法"],
    ["第4课时", "语言与文化的关系+双语认知优势", "能用英语讨论语言与文化的关系"],
    ["第5课时", "综合复习+My Language Story写作", "写出有深度的英语学习反思文章"],
    ["第6课时", "单元检测+语言节庆典+第五单元展示", "检测听说读写，以语言节庆典致敬六年英语学习"]
  ],
  transitionNote: "Unit 6（Graduation & New Beginnings）：话题转向毕业与新出发（Graduation & New Beginnings）；这是小学英语的最后一个单元；语法：综合所有已学知识的综合运用；话题：告别/感谢/期待/承诺；核心句型：Thank you for___. Looking back___, looking ahead___. My promise to myself is___. English will always be___；小学英语在感恩、希望与承诺中圆满收官。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册六年级英语_Unit5_语言沟通元认知_教材解析.docx", buf); console.log("Done: 英语六下Unit5"); });
