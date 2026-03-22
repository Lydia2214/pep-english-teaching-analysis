const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: My Toys — 我的玩具",
  subtitle: "人教版（PEP）小学英语一年级上册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "以真实玩具为教具，让学生带玩具来上课；真实物品降低抽象感，极大提升参与热情",
  overviewItems: [
    "核心话题：玩具（Toys）的认识与所有权表达",
    "核心句型：I have a ___. Do you have a ___? Yes, I do. / No, I don't.",
    "核心词汇：toy car, ball, doll, kite, train, bike, boat, plane",
    "语音目标：字母Ss-Xx认读与书写；一年级上册字母学习收官（Yy/Zz穿插）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Mike展示玩具：I have a toy car! Do you have a ball?", "能用I have a___展示所有物，用Do you have问他人"],
    ["Let's learn", "词汇：toy car, ball, doll, kite, train, bike", "能听说认读6个玩具词汇"],
    ["Let's do", "Show and tell：带玩具来课堂展示", "在真实展示中运用I have a___"],
    ["Let's sing", "Toy Song / I Have a Little", "用歌曲巩固玩具词汇和I have句型"],
    ["字母教学", "Ss-Xx + Yy/Zz收官", "完成26个字母认读学习"]
  ],
  keyPoints: [
    "I have a___的所有格意义：这是学生第一次用英语表达「我拥有什么」；用真实玩具让所有权感知具体化——举起自己的玩具说I have a___，自豪感驱动开口动机",
    "Do you have?的问句模式：一年级不讲助动词语法，只建立「Do you have?=你有吗?」的功能认知；通过Turn and ask游戏让问答在真实对话中发生",
    "Yes/No答案的完整形式：Yes, I do. / No, I don't. 是英语回答的礼貌完整形式；先教Yes/No，再教完整形式；每次练习都用完整形式，不接受单字回答",
    "26个字母学习收官：一年级上册末尾完成全部字母认读；设计字母回顾活动（字母接龙/字母歌完整版），建立字母全貌感"
  ],
  difficulties: [
    "难点一：a 和 an 的选择——bike前用a，但这是发音规则问题；一年级暂不讲规则，只用I have a大量练习带辅音开头的词汇",
    "难点二：Don't的发音——/dəʊnt/ 对一年级有难度；先接受说No再逐渐过渡到No, I don't；不强求第一遍完整",
    "难点三：Show and Tell的组织——学生带来各种玩具，课堂可能失控；设计清晰的展示规则（举手+站起+说完整句子），让活动有序进行"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["只操练I have, 不练Do you have", "课堂单向输出，没有真实的问答交流", "设计Find someone who has a___活动，每人必须问至少3个同学"],
    ["让学生回答单字Yes/No", "接受单字回答会固化不完整的语言习惯", "每次必须说Yes, I do / No, I don't；教师先示范完整形式，不接受简答"],
    ["忽视26字母的完整回顾", "字母学习是贯穿一上的主线，末尾应有完整回顾", "用字母接龙游戏、字母顺序排列等活动做上册字母学习的收官", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Toy Show（玩具秀）", "在真实展示中运用I have a___", "每人拿出自己的玩具站起来说I have a___，补充颜色：It's___（颜色复用）", "15分钟"],
    ["玩具调查表", "全班调查Do you have a___?", "每人在调查表上写名字，问到有的打勾，报告：Mike has a ball. Amy has a kite.", "12分钟"],
    ["字母大回顾", "完成26字母认读收官", "字母接龙（A-B-C-D...每人说一个）；字母歌完整版；找字母（报出字母，找到对应的磁贴字母）", "10分钟"]
  ],
  demoScriptTitle: "Unit 4 Show and Tell玩具展示示范",
  demoScriptSteps: [
    "玩具导入（3分钟）：教师拿出一个玩具车，藏在背后：Guess! What do I have? Is it a ball? No... Is it a kite? No... Is it a toy car? Yes! 揭晓：I have a toy car!",
    "词汇快速引入（5分钟）：展示6个玩具图卡，每个先听音→举卡→说出词汇；强调toy car（两个词合在一起），区别于car。",
    "I have___句型（5分钟）：每人把自己带来的玩具放在桌上，教师走动指着每个玩具问：What's this? 学生回答。然后引导：So you have a ___. Say: I have a ___!",
    "Do you have?问答（8分钟）：教师示范：（指向学生甲）Do you have a ball? — Yes, I do. / No, I don't.（指向学生乙）Do you have a kite?然后两两练习。",
    "玩具Show全班展示（9分钟）：自愿学生上台，展示玩具：I have a ___. It's ___（颜色）. I like my ___!全班鼓掌。"
  ],
  storyHooks: [
    "「圣诞愿望清单」情境：圣诞节前，学生写自己想要的玩具——用I want a___引出I have a___（拥有vs想要的对比），文化教学顺带完成。",
    "「玩具店」角色扮演：一人当店主，其他人当顾客——Do you have a ___? 在角色扮演中，语言功能完全真实化。",
    "「最老的玩具」文化故事：展示木马/陀螺/风筝等传统玩具图片，说这些是很久以前的玩具——kite是中国发明的！引发文化自豪感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["玩具词汇8个", "真实玩具展示+闪卡认读", "能听说认读8个玩具词汇"],
    ["I have a___", "Show and Tell真实展示", "能用I have表达个人所有物"],
    ["Do you have a___? Yes/No", "玩具调查问卷", "能进行简单的有无问答交流"],
    ["26字母收官", "字母接龙+字母歌完整版", "能按顺序认读并歌唱26个字母", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能听说认读8个玩具词汇，发音准确", "能掌握6-7个", "能掌握5个核心词汇", "掌握少于5个"],
    ["I have表达", "能自然流利说I have a___，补充颜色修饰", "能说I have a___", "在引导下能说出", "表达困难"],
    ["问答交流", "能主动发起Do you have?问答，回答完整", "能参与问答，基本完整", "能在引导下参与", "问答困难"],
    ["字母认读", "能完整认读26个字母，顺序正确", "基本认读，个别混淆", "认读20个以上", "认读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "玩具词汇导入（toy car/ball/doll/kite）+I have a___", "能说出4个玩具词汇，用I have介绍玩具"],
    ["第2课时", "玩具词汇扩展（train/bike/boat/plane）+颜色复用", "掌握全部玩具词汇，能加颜色描述"],
    ["第3课时", "Do you have?问答+玩具调查活动", "掌握Do you have问答句型"],
    ["第4课时", "字母Ss-Zz+26字母完整回顾", "完成26字母认读，建立字母全貌"],
    ["第5课时", "Toy Show展示+单元综合复习", "综合运用本单元语言，展示学习成果"],
    ["第6课时", "单元检测+一年级上册英语学习总结", "检测听说目标，回顾一上学习历程"]
  ],
  transitionNote: "一年级下册Unit 1（My Family）：话题转向家庭成员（father/mother/brother/sister/grandpa/grandma）；句型：This is my ___. He/She is ___；字母学习转入拼读（phonics）阶段：自然拼读Aa /æ/ 开始。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册一年级英语_Unit4_玩具所有格_教材解析.docx", buf); console.log("Done: 英语一上Unit4"); });
