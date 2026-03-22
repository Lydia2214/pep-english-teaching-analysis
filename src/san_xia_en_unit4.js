const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: Weather & Seasons — 天气与季节深化",
  subtitle: "人教版（PEP）小学英语三年级下册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "二年级学过基础天气，三年级深化到天气与活动的紧密结合；季节偏好的表达涉及比较，为四年级比较级做铺垫；双元音的拼读让学生接触更丰富的元音系统",
  overviewItems: [
    "核心话题：天气（Weather）与季节（Seasons）的深度描述与活动关联",
    "核心句型：What's the weather like in ___ in ___? In spring, I like to ___. Which season do you prefer? I prefer ___ because ___.",
    "核心词汇：thunderstorm, fog, hail, breeze, temperature + skiing, surfing, hiking, harvesting, spring festival",
    "自然拼读：双元音组合 ai/ay — rain/train/day/play；ee/ea — tree/green/sea/read"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What's the weather like in Beijing in winter? It's very cold and snowy.", "能询问和描述特定地点特定季节的天气"],
    ["Let's learn", "天气词汇进阶：thunderstorm/fog/hail/breeze + 温度词汇", "能听说认读更丰富的天气词汇"],
    ["Let's read", "四季活动短文：My Favourite Season", "能理解季节活动描述，感受作者表达喜好的方式"],
    ["自然拼读双元音", "ai/ay/ee/ea的双元音拼读", "能拼读ai/ay/ee/ea组合的单词"],
    ["Which season do you prefer?辩论", "用英语表达季节偏好并给出理由", "能用I prefer___because___表达有理由的偏好"]
  ],
  keyPoints: [
    "地点+季节+天气的三维描述：What's the weather like IN BEIJING IN WINTER?——在+地点+在+季节的双重限定，让天气描述更加精准；这个句型让学生理解「不同地方不同季节天气不同」的世界观",
    "I prefer___because___的推理意识：prefer比like更强调「在两者中选一个」；because引出理由——这是从「表达」到「说服」的进阶；三年级开始培养「有理由的表达」，为高年级议论性写作奠基",
    "季节活动词汇的扩展：skiing（滑雪）/ surfing（冲浪）/ harvesting（收割）——这些活动词汇把季节与具体行为连接；学生通过活动感受季节的特点，而不只是通过天气词汇",
    "双元音组合的拼读规律：ai/ay/ee/ea——多数情况下「第一个元音发长音，第二个元音不发音」（Two vowels go walking, the first one does the talking）；这个顺口溜是学习双元音拼读的经典方法"
  ],
  difficulties: [
    "难点一：thunderstorm /ˈθʌndəstɔːm/ 中/θ/音——学生熟悉thunder的中文「雷」，但/θ/的发音有挑战；联系已学的the/this/that中的/ð/，thunderstorm中的/θ/是清辅音版本",
    "难点二：prefer + to的用法——I prefer summer to winter（偏好比较）或I prefer to swim（偏好做某事）；三年级只教最基本的I prefer summer/I prefer swimming，不深究搭配",
    "难点三：双元音ai和ay的区别——rain vs day——ai在词中，ay在词尾；这是一个拼写位置规则（ai出现在单词中间，ay出现在单词末尾）；通过对比记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["天气描述没有地点和季节限定", "只问「What's the weather like?」没有地点和季节，回答没有意义", "一定要加限定：「In Beijing/Shanghai in winter/summer, what's the weather like?」——有具体语境的问题才有实际意义"],
    ["season偏好没有理由", "学生说I like summer.没有because，表达不完整", "要求句子必须有because：「I like summer because I can swim and eat ice cream.」——理由让表达更有内容和说服力"],
    ["双元音教成单独字母", "ai/ay/ee/ea逐字母教，没有整体感知", "把ai/ay/ee/ea作为整体「元音组合」来教：ai→/eɪ/，整体发一个音——组合意识优先于单字母", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["季节偏好辩论", "练习I prefer___because___的有理由偏好表达", "全班分成四组分别代表四个季节；每组用3个理由为自己的季节辩护「Summer is the best because you can swim, eat ice cream and have no school!」——辩论中自然使用大量季节词汇和because", "20分钟"],
    ["世界天气博主", "综合运用地点+季节+天气的描述框架", "每人选一个城市，描述该城市一个季节的天气：「In Sydney in summer, it's very hot and sunny. People like surfing and swimming.」——模拟天气博主的英语表达", "15分钟"],
    ["双元音单词家族树", "通过归类感受双元音拼读规律", "给出ai/ay/ee/ea四组，学生往每组下面添加认识的单词；rain/train/plain→ai家族；day/play/say→ay家族——家族归类强化规律感知", "12分钟"]
  ],
  demoScriptTitle: "Unit 4 季节偏好辩论+双元音拼读教学示范",
  demoScriptSteps: [
    "天气头脑风暴（5分钟）：「What weather do you know in English?」让学生列出所有知道的天气词；在黑板上归类；引出今天的新词：thunderstorm/fog/hail/breeze——从已知到未知。",
    "地点+季节天气描述（7分钟）：出示不同城市+季节的图片：「This is Moscow in winter! It's very cold and snowy. Thick fog in the morning!」每张图配天气描述；让学生也来描述图片。",
    "I prefer___because___（8分钟）：「Do you know what's MY favourite season?」制造悬念；「I prefer autumn because the weather is cool and the leaves are beautiful.」强调because后面的理由；走向学生「Which season do you PREFER?」等待理由。",
    "双元音引入（5分钟）：「You know rain and day. Let's look at how they're spelled: r-A-I-n, d-A-Y.」用颜色标出ai和ay；「When two vowels walk together, the first one talks!」——顺口溜记忆规则。",
    "辩论热身（5分钟）：「Team Summer, why is summer the best season? Give me ONE reason.」一个学生给理由；「Team Winter, give me a counter-reason!」——辩论意识的种子。"
  ],
  storyHooks: [
    "「地球的两端」：「When it's winter in China, it's summer in Australia! Children there go to the beach on Christmas day!」——季节的南北半球差异，激发地理好奇心。",
    "「气候变化是真的吗」：「Scientists say our weather is changing. Summers are getting hotter. Winters are getting shorter. What do you notice?」——气候变化意识的早期植入。",
    "「季节与诗歌」：展示中国古诗中的季节意象（春风/秋叶/冬雪）；「Chinese poets have been writing about seasons for thousands of years. What season would YOU write a poem about?」"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["进阶天气词汇", "图片描述+天气博主", "能用更丰富的词汇描述天气"],
    ["地点+季节+天气描述", "城市天气介绍", "能描述特定地点和季节的天气"],
    ["I prefer___because___", "季节偏好辩论", "能用有理由的句型表达偏好"],
    ["自然拼读ai/ay/ee/ea双元音", "单词家族树归类", "能拼读含双元音组合的单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["天气词汇", "能准确使用进阶天气词汇描述天气", "能使用大部分天气词汇", "能使用基础天气词汇", "词汇使用困难"],
    ["综合天气描述", "能用地点+季节+天气框架完整描述", "能描述2个维度（地点或季节+天气）", "能描述基本天气", "综合描述困难"],
    ["偏好+理由", "能流利说I prefer___because___，理由充分", "能说偏好和简单理由", "能说偏好", "表达困难"],
    ["双元音拼读", "能准确拼读ai/ay/ee/ea单词，理解规律", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "进阶天气词汇（thunderstorm/fog/hail/breeze）+地点天气描述", "能使用进阶天气词汇描述天气"],
    ["第2课时", "季节活动词汇（skiing/surfing/hiking）+In___I like to___", "能用季节活动描述季节特点"],
    ["第3课时", "I prefer___because___+季节偏好辩论", "能用有理由的句型表达季节偏好"],
    ["第4课时", "双元音ai/ay/ee/ea自然拼读", "能拼读含双元音组合的单词"],
    ["第5课时", "综合复习+世界天气博主活动", "综合运用天气和季节词汇"],
    ["第6课时", "单元检测+我最爱的季节短文写作", "检测听说读写，写季节偏好短文"]
  ],
  transitionNote: "Unit 5（My Daily Routine）：话题深化每日作息（Daily Routine进阶），引入更完整的时间表达；词汇：具体时间（quarter past/half past/quarter to）+作息动词扩展（brush teeth/take a shower/do exercise）；句型：What time do you___? I___ at quarter past seven. It takes me___minutes to___；自然拼读：双元音oa/ow/oe（boat/snow/toe）；从季节的大时间尺度回到每天的小时间单位，时间表达更加精确。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册三年级英语_Unit4_天气季节深化_教材解析.docx", buf); console.log("Done: 英语三下Unit4"); });
