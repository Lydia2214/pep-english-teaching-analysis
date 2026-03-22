const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: Around the World — 环游世界",
  subtitle: "人教版（PEP）小学英语五年级下册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级下册第二单元：世界地理与文化跨越；现在完成时的旅行经历是核心语法，也是学生语言能力的一次质的飞跃",
  overviewItems: [
    "核心话题：世界地理与旅行经历（World Geography & Travel Experience）",
    "核心句型：Have you ever been to___? Yes, I have./No, I haven't. I've been to___. It's famous for___.",
    "核心词汇：continent, ocean, capital, landmark, Eiffel Tower, Great Barrier Reef, Amazon, Sahara + famous, unique, breathtaking",
    "语法重点：现在完成时表旅行经历（Have you ever been to___?）；It's famous for___"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Have you ever been to Paris? No, but I'd love to. It's famous for the Eiffel Tower and great food!", "能用现在完成时问答旅行经历"],
    ["Let's learn", "七大洲四大洋+著名地标：Eiffel Tower/Great Wall/Niagara Falls/Sahara Desert", "能认读世界地理词汇和著名地标"],
    ["World Quiz", "地理问答：Which continent is Australia in? What is Egypt famous for?", "能用地理词汇描述世界各地"],
    ["语法重点", "Have you ever___?现在完成时表经历；It's famous for___表特征", "能正确使用现在完成时询问和描述经历"],
    ["Travel Postcard写作", "写一张「想去的地方」明信片", "能用英语描述一个想去的地方及原因"]
  ],
  keyPoints: [
    "现在完成时的「经历」语义：Have you ever been to London?问的不是「你什么时候去的」，而是「你有没有去过」——这个时态强调经历本身，不强调时间；用「人生清单」比喻：「Things you've done in your life」",
    "ever的强化作用：Have you EVER been to...中ever加强了「在你的人生中任何时候」的语义；have you been vs have you ever been——ever让问题更有深度感，也是地道英语的表达习惯",
    "It's famous for的多功能使用：Paris is famous for fashion. Egypt is famous for pyramids.——这个句型适用于任何话题（人/地方/食物），是五年级学生描述世界的万能结构",
    "七大洲的发音挑战：Antarctica /æntˈɑːktɪkə/、Europe/ˈjʊərəp/——地理词汇对五年级有发音挑战；用歌谣「Seven continents, Seven wonders」帮助记忆和发音"
  ],
  difficulties: [
    "难点一：现在完成时构成——have/has + 过去分词；been是be的过去分词；学生容易用go（have you ever gone）；专项练习：be→been，go→been（to表目的地时用been not gone）",
    "难点二：I've been to vs I went to的语义区分——I've been to Paris（经历，不强调时间）vs I went to Paris last year（过去的具体事件）；通过对比句子让学生感知区别",
    "难点三：回答的缩略——Yes, I have（不能Yes, I've）；No, I haven't（注意缩写haven't）；专项口头操练避免错误固化"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["现在完成时和过去时混淆教学", "教师把Have you been to和Did you go to混用，学生无法建立时态区分", "坚持用have been to问经历，went to说具体事件；每次使用时强调语义差异"],
    ["世界地理变成地理课", "花大量时间讲七大洲地理知识，英语教学时间减少", "地理知识是背景，英语句型是目标；用地理图片激发兴趣，但每个活动都以语言表达为核心"],
    ["旅行经历讨论忽视真实性", "班里大多数学生没出过国，Have you ever been to France?对他们缺乏真实感", "调整问题：Have you ever been to Beijing/Shanghai?；I haven't been to Paris but I'd love to go because___——想象性表达也是真实的语言使用", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["世界旅行者采访", "在真实情境中使用现在完成时问答旅行经历", "学生扮演「世界旅行者」，同伴采访Have you ever been to___? 旅行者用I've been to___. It's famous for___回答；未去过的地方说I haven't been there but I'd love to", "15分钟"],
    ["World Quiz地理问答", "巩固地理词汇和It's famous for结构", "教师出题：What is Japan famous for? Which is the largest ocean?——学生抢答；团队计分；问题包含课内词汇——竞争激活词汇记忆", "12分钟"],
    ["Dream Destination明信片", "用英语写想去的地方及原因", "每人选一个梦想旅行地，写明信片：Dear___. I want to go to___ because it's famous for___. I hope to go there someday! 展示设计精美的明信片", "18分钟"]
  ],
  demoScriptTitle: "Unit 2 世界旅行者采访+地理问答教学示范",
  demoScriptSteps: [
    "旅行导入（5分钟）：展示7张不同国家的地标照片，学生猜「Which country is this?」；介绍：「Today, we're going on a world tour in English!」——图片旅行激发地理兴趣。",
    "词汇建立（5分钟）：七大洲地图：点击每个大洲说名称，学生重复；重点训练发音：Europe/Asia/Antarctica；然后展示地标：Eiffel Tower/Great Wall/Sahara——词汇在地图语境中出现。",
    "现在完成时引入（8分钟）：「I have a question about your LIFE EXPERIENCE. Have you EVER been to Shanghai?」等学生回答；教师示范：「I've been to Beijing. It's amazing.」板书：Have you ever been to___? Yes, I have./No, I haven't.——从真实经历引出时态。",
    "世界旅行者采访（8分钟）：学生两两采访，一人扮演「旅行者」（可以夸张地说去过很多地方），一人采访；扮演者用I've been to___. It's famous for___回答——角色扮演降低真实经历的门槛。",
    "Dream Destination（4分钟）：「If you could go anywhere in the world, where would you go? Write it on your postcard.」——用想象补充现实，每个学生都有话可说。"
  ],
  storyHooks: [
    "「80天环游世界」：介绍《Around the World in 80 Days》情节梗概；「If YOU had 80 days to travel the world, what 5 places would you visit?」——经典故事激发旅行想象力。",
    "「最遥远的地方」：「What is the place farthest from your home that you've been to? What did you do there?」——即使只去过邻市，也是真实的旅行经历，有话可说。",
    "「地球上消失的地方」：展示正在消失的自然奇迹（冰川/珊瑚礁/雨林）；「Some places might not exist in 20 years. If you could save ONE place, which would it be?」——环保意识与地理词汇结合。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Have you ever been to___? Yes/No回答", "世界旅行者采访", "能用现在完成时问答旅行经历"],
    ["It's famous for___", "World Quiz问答", "能用It's famous for描述地方特色"],
    ["七大洲四大洋词汇", "地图指认+问答游戏", "能认读七大洲和主要地标词汇"],
    ["I'd love to go because___", "Dream Destination写作", "能表达想去某地的愿望和理由", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["现在完成时", "能准确使用Have you ever been to? 和I've been to___", "能基本正确使用，have/has偶有混淆", "能理解句型，在引导下使用", "时态使用困难"],
    ["地理词汇", "能认读七大洲和5个以上地标词汇", "能认读5-6个地理词汇", "能认读4个核心词汇", "词汇掌握少于4个"],
    ["It's famous for", "能流利描述3个以上地方的特色", "能使用句型，描述2个地方", "能使用I's famous for___", "句型使用困难"],
    ["明信片写作", "3句以上，内容具体，时态正确", "3句，基本完整", "能完成2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "世界地理词汇+七大洲地图+著名地标", "能认读七大洲和主要地标词汇"],
    ["第2课时", "Have you ever been to___?引入+Yes/No回答", "能用现在完成时问答旅行经历"],
    ["第3课时", "It's famous for___+World Quiz", "能描述各地特色，综合地理词汇"],
    ["第4课时", "I've been to vs I went to对比+旅行者采访", "能区分现在完成时和过去时的经历用法"],
    ["第5课时", "综合复习+Dream Destination明信片制作", "综合运用地理词汇和现在完成时"],
    ["第6课时", "单元检测+旅行经历分享展示", "检测听说读写，展示地理文化认知"]
  ],
  transitionNote: "Unit 3（Science & Technology）：话题深化为科学与技术（Science & Technology）；词汇：gravity/electricity/microscope/telescope + scientific method；句型：___was invented by___. Scientists discovered that___. Without___, we couldn't___；语法：被动语态引入（was/were + 过去分词）；从旅行世界到探索科学，现在完成时在发现与发明的叙述中进一步巩固。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册五年级英语_Unit2_世界地理旅行_教材解析.docx", buf); console.log("Done: 英语五下Unit2"); });
