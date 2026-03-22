const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: My Clothes — 服装与穿着",
  subtitle: "人教版（PEP）小学英语二年级下册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "服装话题连接一年级颜色知识和当下穿着；「你今天穿了什么」是真实的日常话题；颜色+服装的组合大大丰富了表达的可能性",
  overviewItems: [
    "核心话题：服装（Clothing）的描述与季节性穿着",
    "核心句型：I'm wearing ___. What are you wearing? He/She is wearing ___. What colour is your ___?",
    "核心词汇：T-shirt, jacket, pants, skirt, dress, shoes, socks, hat, scarf, coat, sweater, uniform",
    "语音重点：Phonics Tt /t/：tiger, ten, toy, tomato；Uu /ʌ/：umbrella, uncle, under, up"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：T-shirt/jacket/pants/skirt/dress/shoes/socks/hat/scarf", "能听说认读9个服装词汇"],
    ["Let's talk", "What are you wearing? I'm wearing a blue T-shirt and black pants.", "能用I'm wearing___描述当前穿着，连接颜色词汇"],
    ["Fashion Show活动", "模拟时装秀，描述服装", "在角色扮演中综合运用服装词汇和颜色描述"],
    ["Phonics: Tt/Uu", "tiger/ten/toy；umbrella/uncle/under的拼读", "建立t→/t/，u→/ʌ/ 的音形对应"],
    ["季节穿衣搭配", "In winter, wear a coat and scarf的季节搭配", "能根据季节推荐合适的服装"]
  ],
  keyPoints: [
    "颜色+服装的组合爆发：一年级学了颜色，这里与服装词汇结合，表达能力「爆发式」增长——I'm wearing a RED T-shirt and BLUE pants；两个已学知识的组合产生全新的表达能力；这种「组合」是语言学习中最有成就感的时刻",
    "I'm wearing（现在进行时）的自然引入：I'm wearing是学生在小学英语中第一次接触进行时；不讲语法，只通过「现在正在发生」的真实情境大量输入——「Look! I'm wearing a red jacket RIGHT NOW!」",
    "服装的性别和文化敏感性：skirt/dress通常与女生联系，pants/jacket男女通用；教学时要避免性别固化；在描述skirt时，可以指向教材图片而不是特定学生",
    "季节与服装的联结：这个单元和上一单元季节话题自然衔接——In winter, people wear coats and scarves. In summer, people wear T-shirts.；已学的季节词汇在新语境中复现，形成语义网络"
  ],
  difficulties: [
    "难点一：pants是复数形式（a pair of pants），英语的「一条裤子」需要pair；二年级只需教pants的整体使用，不讲pair of的语法；等到高年级再处理",
    "难点二：I'm wearing（现在进行时）vs I like（一般现在时）——学生可能混淆两个时态；通过现在进行时的「此刻」感来区分：「RIGHT NOW, I'm wearing___. Every day, I like___」",
    "难点三：uniform /ˈjuːnɪfɔːm/ 三音节，且uni-开头对学生陌生；联系上下文：「At school, we all wear the same clothes — that's our uniform.」功能定义词义"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["服装词汇脱离真实穿着", "用教材图片教服装词汇，学生对图片中的衣服没有感情", "先用学生今天实际穿的衣服教：「You're wearing a white shirt! Let's say it: white shirt!」——现实即教材"],
    ["颜色+服装组合太晚引入", "词汇教完了才加颜色，错过了组合表达的最佳时机", "从第一天起就颜色+服装组合输入：「a blue jacket, a red skirt」——让组合成为默认的表达方式"],
    ["Fashion Show变成展示不用语言", "时装秀只是走台步，没有语言输出", "时装秀的规则：每位「模特」走台步时，旁白要用英语完整描述「She is wearing a yellow dress and white shoes!」——展示和描述同步", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["What Am I Wearing？（今天的真实穿着）", "用I'm wearing___描述当前真实穿着", "每人说两句描述自己今天穿着：「I'm wearing a___and___.」；同桌互相描述对方；速度快的额外挑战：描述三件以上", "10分钟"],
    ["班级时装秀", "综合运用服装词汇和颜色表达", "5-6人一组，一人走台步，其他人轮流描述「She is wearing a red skirt and white shoes!」；教师计分——完整描述得分；评选「最佳描述员」", "20分钟"],
    ["季节穿衣搭配游戏", "连接季节话题和服装词汇", "教师说季节或天气「It's winter!」学生快速从词卡中选出合适的服装；说句子「In winter, I wear a coat, scarf and boots.」——知识迁移和综合运用", "12分钟"]
  ],
  demoScriptTitle: "Unit 3 真实穿着导入+班级时装秀教学示范",
  demoScriptSteps: [
    "真实穿着导入（5分钟）：「Today, before class, I noticed something. 」走向一个穿着显眼衣服的学生：「You're wearing a BLUE jacket! Let's say: blue jacket.」全班说；再走向另一个学生；用真实穿着导入词汇——全班立刻注意力聚焦。",
    "词汇系统教学（7分钟）：把服装词卡贴在黑板，逐一教：T-shirt（做拉T恤的动作）/jacket（做穿夹克动作）……每个词配动作；然后说词学生做动作——TPR风格词汇教学。",
    "颜色+服装组合（5分钟）：「What colour is your T-shirt?」学生回答颜色；「Great! You have a___ T-shirt!」教师示范完整描述；「Now describe your clothes in TWO words: colour + clothing.」",
    "I'm wearing引入（5分钟）：教师站起来：「Look at me! RIGHT NOW, I'm wearing a red jacket and black pants.」强调right now；让学生站起来说「I'm wearing___」——进行时的「此刻」感。",
    "时装秀排练（8分钟）：快速组织小组，练习描述同伴穿着；志愿者在全班面前展示——完整的描述句是今天的成功标志。"
  ],
  storyHooks: [
    "「服装的语言」：「In China, red is lucky. In Japan, white is for funerals. Do clothes have meanings?」——服装与文化的深层联系，引发思考。",
    "「超级英雄的制服」：「What does Superman wear? What does Batman wear? If you were a superhero, what would YOUR uniform look like?」——用超级英雄激活服装词汇想象力。",
    "「100年前的学生穿什么」：展示历史学生照片；「100 years ago, children wore___. What would they think of our clothes today?」——时间跨度激发对服装演变的好奇。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["服装词汇9个", "真实穿着指认+词卡动作", "能听说认读9个服装词汇"],
    ["I'm wearing___（现在进行时）", "今日穿着描述+互相描述", "能用I'm wearing___描述当前穿着"],
    ["颜色+服装组合描述", "时装秀完整描述", "能用颜色+服装组合描述人的穿着"],
    ["Phonics Tt /t/ Uu /ʌ/", "tiger/umbrella拼读", "建立t→/t/，u→/ʌ/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读9个服装词汇", "能掌握7-8个", "能掌握5个核心词汇", "掌握少于5个"],
    ["穿着描述", "能用I'm wearing___流利描述，正确组合颜色和服装", "能描述2件以上，颜色基本准确", "能描述1件", "描述困难"],
    ["时装秀描述", "能完整准确地用英语描述他人穿着", "能描述大部分内容", "能描述基本服装", "描述困难"],
    ["拼读能力", "能拼读含/t/和/ʌ/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "服装词汇导入（T-shirt/jacket/pants/skirt/dress）+真实穿着", "能听说认读5个核心服装词汇"],
    ["第2课时", "扩展词汇（shoes/socks/hat/scarf/coat）+颜色+服装组合", "扩展词汇，组合颜色描述服装"],
    ["第3课时", "I'm wearing___句型+班级时装秀", "能用I'm wearing___描述穿着"],
    ["第4课时", "Phonics Tt/Uu + 拼读练习", "建立t→/t/ u→/ʌ/的音形对应"],
    ["第5课时", "季节与穿着联结+综合复习", "能根据季节搭配和描述服装"],
    ["第6课时", "单元检测+最佳穿搭展示", "检测听说，展示服装描述能力"]
  ],
  transitionNote: "Unit 4（Sports & Hobbies）：话题转向运动与爱好（Sports & Hobbies）；词汇：run/jump/swim/play football/ride a bike/fly a kite/read books/draw pictures；句型：Can you___? Yes, I can./No, I can't. I like___(verb+ing). What's your hobby?；Phonics推进至Vv /v/ 和 Ww /w/；从外观描述（服装）转向能力与爱好描述，学生开始用英语谈论自己能做什么，表达的维度进一步丰富。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册二年级英语_Unit3_服装穿着时装秀_教材解析.docx", buf); console.log("Done: 英语二下Unit3"); });
