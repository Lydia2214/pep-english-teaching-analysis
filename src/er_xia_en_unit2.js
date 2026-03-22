const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: My House — 我的家",
  subtitle: "人教版（PEP）小学英语二年级下册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "家是最有情感温度的话题；每个学生对自己家都有真实的记忆和感情；房间词汇在真实生活中每天被使用，语言的功能性极强",
  overviewItems: [
    "核心话题：家庭空间（House）的认识与描述",
    "核心句型：Where is ___? It's in the ___. Is there a ___ in your house? Yes, there is. / No, there isn't.",
    "核心词汇：bedroom, living room, kitchen, bathroom, study, garden, garage, balcony",
    "语音重点：Phonics Rr /r/：rabbit, rain, red, river；Ss /s/：sun, sea, sock, sand"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：bedroom/living room/kitchen/bathroom/study/garden", "能听说认读6个家庭空间词汇"],
    ["Let's talk", "Is there a garden in your house? Yes, there is. / No, there isn't.", "能用Is there a___?询问家庭设施"],
    ["My Dream House活动", "设计并介绍梦想中的家", "在创意设计中综合运用家庭空间词汇"],
    ["Phonics: Rr/Ss", "rabbit/rain/red；sun/sea/sock的拼读", "建立r→/r/，s→/s/ 的音形对应"],
    ["A House for Me歌曲", "跟唱关于家的歌曲", "在歌曲中感受家庭的温暖与词汇的节奏"]
  ],
  keyPoints: [
    "家庭词汇的个体差异尊重：不是每个学生都有garden/garage/study；Is there a___ in your house?这个问题尊重了家庭的多样性——不是「我们家都有这些」，而是「你家有没有？」；这种语言态度的设计很重要",
    "living room是compound的整体感知：bedroom / living room / bathroom都是由两个词组成的复合词；引导学生拆解：living room = 生活的房间 = 客厅；这种词义推断能力是英语词汇学习的核心技能",
    "There is/There isn't的对比：Yes, there is和No, there isn't是一年级There is/are的延伸，加入了否定和疑问形式；通过大量真实问答（你家有几个卧室？有没有花园？）让语法形式在交际中自然涌现",
    "梦想家设计的想象力激发：My Dream House让学生可以不受现实限制——I want a swimming pool! I want a game room!——想象力本身就是语言表达的动力；「想说」先于「能说」"
  ],
  difficulties: [
    "难点一：bathroom /ˈbɑːθruːm/ 中/θ/音对中文母语者是挑战；用「舌头伸出来咬住，再吐气」的方法练习；可在实际教学中允许近似发音/bɑːtruːm/，精确度随时间提升",
    "难点二：living room是两个词，但classroom/bedroom是一个词——复合词连写与分写的规则不一致；二年级不必深究规则，只教正确形式",
    "难点三：Yes, there is. / No, there isn't.中isn't的缩写——is+not=isn't；这是学生接触的第三个缩写（前有I'm, don't）；通过多次重复让缩写成为自然语感的一部分"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["家庭词汇假设所有学生家庭条件相同", "课本图片展示大房子有花园有车库，与部分学生现实相差很远", "用Is there a garden in YOUR house?接受各种答案；不同的家庭结构都是正常的，语言表达它们就好"],
    ["忽视梦想家的创意价值", "只让学生画真实的家，画出来的都差不多", "强调Dream House：「Your dream house can have ANYTHING!」——给语言表达一个想象的出口"],
    ["方位语言不复现", "教了bedroom/kitchen但不巩固in/on/under等方位词", "设计「在家里找东西」活动：The TV is in the living room. The shampoo is in the bathroom.——让方位词在新语境中复现", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["我的家调查", "用Is there a___?进行真实家庭调查", "全班调查：「Is there a garden in your house?」举手统计；每种设施统计人数；最后汇报「10 students have a balcony. Only 2 have a garage.」——真实数据产生真实表达", "15分钟"],
    ["梦想家设计展示", "综合运用家庭词汇，激发创意表达", "每人画梦想家的平面图，标注英语房间名称；写3句话描述：「In my dream house, there is a___.」展示给全班——创意设计驱动词汇运用", "20分钟"],
    ["家庭记者采访", "用完整句型交流家庭信息", "两人一组：一人扮记者，用Is there a___?问问题；另一人回答Yes, there is/No, there isn't.；收集信息后汇报「My friend has___but doesn't have___」", "12分钟"]
  ],
  demoScriptTitle: "Unit 2 家庭词汇+梦想家设计教学示范",
  demoScriptSteps: [
    "情感导入（5分钟）：「Close your eyes. Think about your home. What's the first thing you see when you open the door?」学生描述（可先用中文）；引出living room；「What room do you love most at home?」——情感先于语言。",
    "词汇教学（7分钟）：出示家庭平面图（aerial view），逐一介绍每个房间；「This is the bedroom. This is where you sleep.」——功能定义词义；学生跟读并做该房间的标志动作（睡觉/吃饭/洗澡）。",
    "Is there a___?引入（5分钟）：「In MY house, is there a garden? Let me think... Yes! There is a small garden.」走向学生：「Is there a garden in YOUR house?」——从自我分享开始，自然引出问句。",
    "家庭调查（8分钟）：全班站起来，用Is there a___?互相询问；找到「和自己家一样」的同学坐下——快速全班互动，自然使用句型。",
    "梦想家热身（5分钟）：「Now let's design your DREAM house! Close your eyes—in your dream house, what special room would you have?」学生说创意（I want a candy room! A robot room!）——收集创意，激发表达欲望，为下节课梦想家设计做铺垫。"
  ],
  storyHooks: [
    "「如果家会说话」：「If your bedroom could talk, what would it say? 「I'm tired of all your mess!」——让房间变成有个性的角色，用英语给它们发声。",
    "「世界各地的家」：展示蒙古包/水上屋/树屋/冰屋等各种居住形式；「They're all homes, but so different. What room do they all have?」——多样的居住形式激发思考。",
    "「家的味道」：「Every home has a smell. What does your home smell like? The kitchen? Fresh bread? Your grandmother's cooking?」——感官记忆触发最真实的家的情感，然后用英语表达。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["家庭空间词汇6个", "平面图识别+功能定义", "能听说认读6个家庭空间词汇"],
    ["Is there a___? Yes/No回答", "真实家庭调查", "能用Is there a___?询问并回答"],
    ["In my house, there is/isn't___", "梦想家介绍", "能描述家庭设施"],
    ["Phonics Rr /r/ Ss /s/", "rabbit/sun拼读练习", "建立r→/r/，s→/s/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读6个家庭空间词汇", "能掌握5个", "能掌握4个核心词汇", "掌握少于4个"],
    ["空间询问", "能流利用Is there a___?询问并给出Yes/No回答", "能使用句型，基本准确", "在引导下能使用", "句型使用困难"],
    ["梦想家描述", "能用英语完整介绍梦想家，有3句话以上", "能说出2句描述", "能说出1句描述", "描述困难"],
    ["拼读能力", "能拼读含/r/和/s/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "家庭空间词汇导入（bedroom/living room/kitchen/bathroom）+平面图认知", "能听说认读4个核心家庭空间词汇"],
    ["第2课时", "扩展词汇（study/garden/garage/balcony）+Is there a___?引入", "扩展词汇，引入家庭设施询问句型"],
    ["第3课时", "全班家庭调查活动+梦想家设计", "综合运用家庭词汇和Is there a___?句型"],
    ["第4课时", "Phonics Rr/Ss + 拼读练习", "建立r→/r/ s→/s/的音形对应"],
    ["第5课时", "综合复习+梦想家展示", "综合运用家庭词汇，展示创意设计"],
    ["第6课时", "单元检测+家庭记者采访活动", "检测听说，运用完整句型交流家庭信息"]
  ],
  transitionNote: "Unit 3（My Clothes）：话题转向服装（Clothing）；词汇：T-shirt/jacket/pants/skirt/dress/shoes/socks/hat/scarf；句型：I'm wearing___. What are you wearing? He/She is wearing___. What colour is your___?；Phonics推进至Tt /t/ 和 Uu /ʌ/；从家的室内空间转向穿戴在身上的服饰，语言从描述空间转向描述外观，为后续更丰富的人物描述打基础。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册二年级英语_Unit2_家庭空间梦想家_教材解析.docx", buf); console.log("Done: 英语二下Unit2"); });
