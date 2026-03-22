const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: Chinese History & Culture — 中华历史与文化",
  subtitle: "人教版（PEP）小学英语五年级上册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级上册第五单元：用英语讲中华故事；过去时与现在完成时在历史叙述中综合运用；文化自信与英语表达能力在本单元高度融合",
  overviewItems: [
    "核心话题：中华历史文化与四大发明（Chinese History, Culture & Four Great Inventions）",
    "核心句型：___ was invented during the ___ Dynasty. The Silk Road connected ___ to___. Chinese culture has influenced___for___ years. I'm proud that___.",
    "核心词汇：dynasty, Silk Road, emperor, philosophy, heritage, porcelain, invention + ancient, civilization, contribution",
    "语法重点：过去时（历史事件）与现在完成时（影响延续至今）的对比运用；was invented被动语态初步接触"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Paper was invented during the Han Dynasty. This invention has influenced the whole world for over 2000 years. Without paper, there would be no books!", "能用过去时和现在完成时综合描述中国历史发明"],
    ["Let's learn", "历史词汇：dynasty/Silk Road/porcelain/philosophy/heritage + Four Great Inventions（paper/printing/compass/gunpowder）", "能认读中华历史文化词汇"],
    ["Cultural Ambassador活动", "选择一个中国文化代表，用英语介绍", "能用英语介绍中国历史文化名片"],
    ["语法重点", "过去时（历史事件）vs 现在完成时（今日影响）；was invented（被动语态初步感知）", "能在历史叙述中正确切换两种时态"],
    ["My Cultural Heritage写作", "写一篇关于中国文化遗产的介绍", "能用英语写中国文化遗产介绍短文"]
  ],
  keyPoints: [
    "四大发明的英语叙述：Paper was invented in China during the Han Dynasty. The compass was invented by ancient Chinese scientists.——这些句子让学生用英语讲述中国故事，是文化自信与语言能力的双重培养",
    "过去时与现在完成时的时间逻辑：Paper WAS invented 2000 years ago（过去时，强调历史事件）vs Paper HAS changed human civilization（现在完成时，影响延续至今）——两个时态让历史叙述更立体",
    "被动语态的自然感知：was invented/was built/was created——在历史叙述中，被动语态非常自然；五年级通过大量听读感知，不做语法分析",
    "丝绸之路的文化桥梁：The Silk Road was not just for trade——it was a bridge for ideas, religions, and cultures between East and West.——让学生理解丝绸之路的文化深度，培养大历史观"
  ],
  difficulties: [
    "难点一：dynasty /ˈdɪnəsti/ 三音节——已在四年级历史故事单元接触；这里深化各朝代名称（Qin/Han/Tang/Song/Ming/Qing）；用统一音节帮助记忆",
    "难点二：porcelain /ˈpɔːsəlɪn/ 三音节——发音复杂；联系china（小写）这个英语词的来源：china = 瓷器——英语中china就是瓷器的意思，因为中国是瓷器的发源地",
    "难点三：was invented（被动语态）——四大发明的介绍自然涉及被动语态；五年级可以将was invented as整体记忆，感性接触被动语态，规则分析留到六年级"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["历史课代替英语课", "花大量时间讲历史知识，英语语言训练时间减少", "历史知识是背景，语言是目标；每个历史事实都转化为英语句型：「Paper WAS invented in China. This HAS changed human civilization.」"],
    ["中国历史的英语表达缺乏情感", "只有客观描述，没有学生的感受和自豪", "加入个人情感：「I'm proud that China invented paper. Without this invention, education would look completely different.」——自豪感驱动语言表达"],
    ["忽视英语中的文化翻译难题", "直接用中文概念对应英语，不解释文化差异", "帮助学生理解文化语境：「Dynasty in English means a series of rulers from the same family. China had more than 20 dynasties!」——文化解读让词汇有了深度", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["四大发明猜谜", "认识四大发明，感知被动语态的历史叙述", "描述发明特征：「It was invented in China. Sailors use it to find direction. Without it, long-distance ocean travel would be impossible.」学生猜compass——猜谜激活历史词汇", "12分钟"],
    ["文化大使介绍", "用英语介绍中国文化代表", "每人选一个文化代表（长城/丝绸之路/京剧/茶文化）；介绍：「___ was___. It represents___. It has influenced___. I'm proud of___ because___」——文化传播使命感驱动语言输出", "22分钟"],
    ["Silk Road故事地图", "理解丝绸之路的文化交流意义", "地图展示丝绸之路线路；标注交流内容（丝绸/香料/文化/宗教）；学生描述：「The Silk Road connected China to___. Merchants traded___.」——地理可视化让历史更立体", "15分钟"]
  ],
  demoScriptTitle: "Unit 5 四大发明猜谜+文化大使活动教学示范",
  demoScriptSteps: [
    "文化导入（5分钟）：展示一个指南针；「This is one of China's Four Great Inventions. It was invented in China more than 2000 years ago. Sailors used it to cross oceans. Without it, Christopher Columbus might never have reached America.」——文化自豪感与世界历史连接。",
    "词汇建立（7分钟）：四大发明图卡：paper/printing/compass/gunpowder + dynasty/Silk Road/porcelain；每个词配历史图片——词汇在历史背景中建立。",
    "时态教学（8分钟）：「How do we talk about history in English?」板书：Paper WAS invented in China.（过去时——历史事件）/ Paper HAS changed human civilization.（现在完成时——影响今日）——时态选择有意义。",
    "四大发明猜谜（8分钟）：各组轮流描述一个发明（用was invented/is used for）；其他组猜——被动语态在游戏中自然出现。",
    "文化大使（7分钟）：「You are China's Cultural Ambassador. Choose ONE thing to introduce to the world. What would you say?」——身份扮演激发文化表达热情。"
  ],
  storyHooks: [
    "「如果没有纸」：「Before paper was invented, people wrote on bamboo, silk, and stone. Imagine carrying a bamboo book to school every day! How has paper changed education?」——对比历史与现代激发想象。",
    "「最重要的发明是什么？」：「Of all China's inventions, which do you think has had the BIGGEST impact on the world? Paper? The compass? Gunpowder? Printing? Why?」——价值判断激发深度思考。",
    "「中国文化影响了什么」：「Chinese food, Chinese medicine, Chinese philosophy — these have spread to every corner of the world. What part of Chinese culture are you most proud to share with the world?」——文化传播的自豪感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["was invented/was built（被动语态感知）", "四大发明猜谜", "能感知并使用was invented描述发明"],
    ["过去时+现在完成时综合历史叙述", "文化大使活动", "能在历史叙述中正确切换两种时态"],
    ["I'm proud that___because___", "文化表达讨论", "能用英语表达文化自豪感"],
    ["中国历史文化词汇8个", "猜谜+图卡", "能认读并使用8个中华历史文化词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["时态综合运用", "能准确切换过去时和现在完成时，时间逻辑清晰", "能使用两种时态，偶有混淆", "能使用一种时态描述历史", "时态使用困难"],
    ["文化词汇", "能认读8个词汇并解释文化含义", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["文化介绍", "能流利介绍一个中国文化名片，有细节和自豪感", "能完成基本介绍，有一定细节", "能说出核心内容", "介绍困难"],
    ["写作表达", "能写3句以上，时态正确，内容具体有深度", "能写3句，时态基本正确", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "中国历史词汇+四大发明故事导入", "能认读词汇，建立文化背景"],
    ["第2课时", "was invented被动语态感知+四大发明猜谜", "能感知并使用被动语态描述发明"],
    ["第3课时", "时态对比（过去时vs现在完成时）+历史叙述", "能区分两种时态在历史叙述中的用法"],
    ["第4课时", "文化大使活动+中国文化英语介绍", "能用英语介绍中国文化名片"],
    ["第5课时", "综合复习+Silk Road故事地图", "综合运用历史词汇和时态"],
    ["第6课时", "单元检测+文化遗产介绍展示", "检测听说读写，展示中华文化英语表达"]
  ],
  transitionNote: "Unit 6（Arts & Expression）：话题转向艺术与表达（Arts & Expression）；词汇：masterpiece/symphony/folk art/calligraphy + composer/conductor/performance/emotion；句型：___ composed___ in___. Art makes people feel___. I think art is important because___；语法：make/let + sb + feel（使役动词）；从历史文明走向艺术表达，情感词汇和审美语言在本单元得到充分发展。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册五年级英语_Unit5_中华历史文化_教材解析.docx", buf); console.log("Done: 英语五上Unit5"); });
