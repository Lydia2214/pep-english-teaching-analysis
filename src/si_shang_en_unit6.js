const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: Traditional Crafts — 中国传统手工艺",
  subtitle: "人教版（PEP）小学英语四年级上册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "四年级上册收官单元；以中国传统文化为主题，让学生成为中华文化的英语大使；被动语态的感性接触（is made of/from）为五年级正式学习做铺垫",
  overviewItems: [
    "核心话题：中国传统手工艺（Traditional Crafts）的英语介绍",
    "核心句型：This is made of/from ___. It's used for ___. People have been making this for ___ years. It's a symbol of ___.",
    "核心词汇：paper cutting, calligraphy, pottery, silk weaving, kite making, embroidery, jade carving, lacquerware",
    "文化主题：中国传统工艺的历史、材料、用途和文化意义"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What is this? It's paper cutting! It's made of red paper. People make it during festivals.", "能介绍传统手工艺品的材料和用途"],
    ["Let's learn", "手工艺词汇：paper cutting/calligraphy/pottery/silk weaving/kite making/embroidery", "能听说认读6个传统手工艺词汇"],
    ["Let's read", "中国传统工艺文化短文：China's Living Heritage", "能理解传统工艺介绍短文，感受文化内涵"],
    ["语法感知", "is made of/from___（被动语态）感性接触", "能理解和使用made of/from描述材料"],
    ["文化大使展示", "用英语向世界介绍一种中国传统工艺", "能用英语完整介绍一种中国传统工艺"]
  ],
  keyPoints: [
    "made of vs made from的区分：made of（材料可见）vs made from（材料已改变/不可见）——pottery is made FROM clay（泥土烧制后看不出原材料）；silk is made FROM silkworm cocoons；paper is made FROM wood pulp；但直接用木头做的东西可以说made of wood",
    "传统工艺词汇的文化深度：每种工艺都有千年历史；calligraphy（书法）——中国文字艺术的最高形式；pottery（陶瓷）——让China成为「瓷器」代名词；这些文化事实让词汇有了情感重量",
    "It's used for___的功能描述：calligraphy is used for writing and decoration.——used for + 动名词描述用途；这个结构在物品介绍中极为常用，是practical English的核心表达",
    "文化身份与语言的连接：当学生能用英语介绍中国传统工艺，他们同时完成了「语言表达」和「文化传播」两件事；这是最有意义的英语教育——语言成为文化的翅膀"
  ],
  difficulties: [
    "难点一：embroidery /ɪmˈbrɔɪdəri/ 五音节，是本单元最难读的词；em-broi-de-ry；联系「绣花」的精细图案帮助记忆；可以作为扩展词汇，不要求所有学生掌握",
    "难点二：made of vs made from——学生容易混淆；用视觉测试：「Can you still see the original material?」Yes→made of；No（已转化）→made from",
    "难点三：传统工艺长名词的处理——paper cutting/kite making是两个词；calligraphy/embroidery是一个词；处理方式不同；统一作为名词短语记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["传统工艺只做文化展示不做语言操练", "展示漂亮的工艺品但没有足够的英语输出", "每件工艺品配三句话介绍：名称+材料+用途；学生对每件工艺品都要说三句——语言输出量要保证"],
    ["made of/from混用不纠正", "学生说pottery is made of clay（不够准确）但教师不纠正", "明确区分：pottery is made FROM clay（泥土烧制后看不出原材料）；这个区分体现语言的精确性"],
    ["文化大使展示变成背诵课文", "学生把教材介绍句背下来，没有个人的文化感悟", "要求学生加入个人体验：「I tried paper cutting once. It was hard but fun!」——个人经历使文化介绍更真实", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["中国工艺博物馆模拟", "在参观情境中运用工艺词汇和介绍句型", "设置「博物馆」：每组负责一件工艺品（图片+说明）；其他学生「参观」，对应小组介绍；「Guide」用英语介绍：This is___. It's made___. It's used for___", "20分钟"],
    ["传统工艺连连看", "巩固工艺名称和特征的配对", "配对活动：工艺名称↔特征描述（made of paper/used for writing/300 years old）——深化词汇理解", "10分钟"],
    ["我的工艺品介绍卡", "综合运用所有工艺介绍语言，制作介绍成果", "每人选一种传统工艺，制作介绍卡（图片+3-5句英语介绍）；展示给全班——成果展示强化语言输出", "17分钟"]
  ],
  demoScriptTitle: "Unit 6 传统工艺文化+made of/from教学示范",
  demoScriptSteps: [
    "文化情感导入（5分钟）：展示中国传统工艺图片（剪纸/书法/陶瓷）；「Have you ever tried any of these? Do your parents or grandparents do any?」——连接家庭文化记忆，建立情感联结。",
    "工艺词汇教学（8分钟）：逐一介绍工艺，每件配特征：「Paper cutting — red paper — for festivals. Calligraphy — brush and ink — for writing beautifully.」——功能和特征同步教学。",
    "made of/from区分（7分钟）：「Look at this cup. It's made FROM clay — you can't see the clay anymore, it's become pottery!」「This wooden box — made OF wood — you can still see the wood.」",
    "It's used for教学（5分钟）：「Calligraphy is used for writing and decoration. Paper cutting is used for celebrations and door decorations.」——用途介绍完整句子。",
    "文化大使准备（5分钟）：「Choose ONE craft. You'll introduce it to the class as a Cultural Ambassador. Use: name / material / used for / history / how you feel about it.」——有框架的介绍准备。"
  ],
  storyHooks: [
    "「中国制造到中国创造」：「China was famous for silk for 2000 years. Now China is famous for technology. Traditional crafts and modern innovation — both part of China.」——传统与现代的辩证。",
    "「工艺的失传危机」：「Many traditional crafts are disappearing because young people don't learn them. Some craftspeople are the last ones who know the skill.」——文化传承的紧迫感，激发学生的责任感。",
    "「走向世界的中国工艺」：「Chinese calligraphy and pottery are in museums worldwide. Beijing 2022 Winter Olympics used traditional crafts in the design.」——中国文化的全球影响力。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["传统工艺词汇6个", "博物馆模拟+连连看", "能听说认读6个传统手工艺词汇"],
    ["made of/from___材料描述", "工艺材料辨析", "能正确使用made of/from描述材料"],
    ["It's used for___用途描述", "工艺介绍卡制作", "能描述传统工艺的用途"],
    ["文化大使完整介绍", "传统工艺展示", "能用英语完整介绍一种中国传统工艺", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读6个传统工艺词汇，并描述特征", "能掌握5个", "能掌握4个核心词汇", "少于4个"],
    ["材料描述", "能正确区分和使用made of/from", "made of/from基本正确，偶有混用", "能使用made of", "材料描述困难"],
    ["文化大使表现", "能自信流利地介绍传统工艺，文化内涵丰富", "能介绍，基本流利", "能介绍名称和基本特征", "介绍困难"],
    ["四年级上册整体", "综合运用四上所学词汇和句型，有跨单元联结", "能运用主要内容", "能完成基本任务", "综合运用困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "传统工艺词汇（paper cutting/calligraphy/pottery）+文化背景", "能听说认读3个核心工艺词汇"],
    ["第2课时", "扩展词汇（silk weaving/kite making/embroidery）+made of/from", "扩展词汇，掌握材料描述"],
    ["第3课时", "It's used for___+工艺完整介绍结构", "能用英语介绍工艺的用途和历史"],
    ["第4课时", "Let's read文化短文+文化内涵讨论", "能理解传统工艺文化短文"],
    ["第5课时", "综合复习+中国工艺博物馆模拟", "综合运用工艺词汇和介绍句型"],
    ["第6课时", "文化大使展示+四年级上册英语学习收官", "检测听说读写，以文化自豪感收官"]
  ],
  transitionNote: "四年级下册（Grade 4 Semester 2）：进入下半学期；语言重点：一般过去时（What did you do? I went___）的系统学习；阅读文本进一步变长；写作开始有简单段落结构；话题：假期活动/历史故事/地球环境/社区服务/科技变迁；四年级下册是小学英语语法学习的重要阶段，过去时的掌握让学生可以讲述「过去发生的事」，叙事能力大幅提升。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册四年级英语_Unit6_传统工艺文化大使_教材解析.docx", buf); console.log("Done: 英语四上Unit6"); });
