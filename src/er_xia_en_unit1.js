const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: Seasons & Weather — 季节与天气",
  subtitle: "人教版（PEP）小学英语二年级下册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "季节和天气是最贴近生活的自然话题；每天的天气变化就是天然的教学素材；开学季（通常是春季）让spring话题更有情境感",
  overviewItems: [
    "核心话题：四季（Four Seasons）与天气（Weather）的描述",
    "核心句型：What season is it? It's ___. What's the weather like? It's sunny/rainy/cloudy/snowy/windy.",
    "核心词汇：spring, summer, autumn, winter, sunny, cloudy, rainy, snowy, windy, hot, cold, warm, cool",
    "语音重点：Phonics Pp /p/：pig, pan, pencil, pink；Qq /kw/：queen, quiz, quilt, quick"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：spring/summer/autumn/winter；sunny/cloudy/rainy/snowy/windy", "能听说认读四季和5种天气词汇"],
    ["Let's talk", "What's the weather like today? It's sunny and warm. What can we do?", "能用天气句型描述当日天气并联系活动"],
    ["Weather Report活动", "模拟天气预报员播报天气", "在角色扮演中综合运用天气词汇和句型"],
    ["Phonics: Pp/Qq", "pig/pan/pencil；queen/quiz/quilt的拼读", "建立p→/p/，qu→/kw/ 的音形对应"],
    ["The Seasons Song", "四季歌曲演唱", "在歌曲中感受四季的特点和情感色彩"]
  ],
  keyPoints: [
    "天气词汇的真实教学时机：每天早上上课时是天气话题最好的教学时机——打开窗看看今天天气，用英语描述；把课堂和真实世界连起来的这个习惯，是培养英语自动化使用的重要方法",
    "形容词和名词天气表达：sunny/rainy/snowy是形容词（用-y结尾的构词方式：sun→sunny, rain→rainy）；这是学生感知「英语构词规律」的早期机会——教师可以点出：「You can add -y to make a new word!」",
    "季节与活动的关联：In summer, we can swim. In winter, we can build snowmen.——把季节词汇和已学的动词词汇连接，建立语义网络；这种联结比孤立的词汇记忆更持久",
    "Weather Report角色扮演：天气预报员是现实中真实存在的职业；模拟真实场景（拿着地图、指着屏幕）给语言使用一个真实的功能框架，极大提升二年级学生的参与度和表达欲望"
  ],
  difficulties: [
    "难点一：autumn /ˈɔːtəm/ 的b不发音——是英语中「哑音」的早期例子；可暂不深讲，只教正确发音；美式英语中用fall，可作为文化注脚提及",
    "难点二：cloudy /ˈklaʊdi/ 中的/kl/辅音集群（consonant cluster）；对二年级学生是挑战；先拆分cl，再连读——cl-oudy",
    "难点三：What's the weather like?中like的特殊用法——这里like不是「喜欢」，而是「像/怎么样」；不讲语法，只让学生把这个句型作为整体记忆，通过重复建立问句意识"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["天气教学脱离真实天气", "用教材图片教「今天是晴天/雨天」，但不联系真实的窗外天气", "每天上课开头：「Look outside! What's the weather like today?」——把教室窗户变成每日天气教具"],
    ["四季词汇脱离季节特征", "只教spring/summer/autumn/winter词汇，没有建立季节特征的联结", "每个季节配图（樱花/游泳/落叶/雪人）并配一句话：In spring, flowers bloom. 用情境建立语义"],
    ["天气预报只是朗读", "学生照着课本念天气预报，没有真实表达", "提供今天真实的天气数据（温度/天气状况），让学生播报真实天气——信息的真实性提升表达的意义", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["每日天气播报员", "建立天气词汇的日常使用习惯", "每天上课由一位「值日天气员」用英语播报当天天气：「Good morning! Today is___ and___. The temperature is___.」全班齐说——形成日常英语习惯", "5分钟（每日）"],
    ["四季活动墙", "建立季节与活动的语义联结", "四张大纸分别写Spring/Summer/Autumn/Winter，学生在每个季节下面贴图或写词：In summer, I can swim/eat ice cream/...——合作建构四季活动语义网络", "20分钟"],
    ["小小气象员角色扮演", "综合运用天气句型，锻炼表达自信", "学生准备一个城市的天气预报（教师提供数据），用英语完整播报；加入手势和地图道具——角色扮演提升表达自信", "15分钟"]
  ],
  demoScriptTitle: "Unit 1 每日天气导入+Weather Report角色扮演教学示范",
  demoScriptSteps: [
    "真实天气导入（3分钟）：走到窗边：「Let's check today's weather!」看窗外，问学生「What can you see? Sun? Clouds? Rain?」引出天气词汇；不急着正式教，先让学生感受真实情境。",
    "四季情感联结（7分钟）：出示四季图片，每张图片停留时问：「Which season do you like? Why?」学生用一两个词回答；教师补充季节词汇；情感先行，词汇跟上。",
    "天气词汇教学（5分钟）：出示天气图标（太阳/云/雨/雪/风），学生猜词；然后反向：说词，学生画图标——双向连接词义与符号。",
    "What's the weather like?引入（5分钟）：用教具钟和日历设定场景：「It's Monday morning. What's the weather like?」出示一张天气图；学生回答「It's sunny!」；教师引导完整回答「It's sunny and warm.」",
    "Weather Report排练（10分钟）：两人一组，一人问「What's the weather like in Beijing?」，另一人看卡片回答；轮流；志愿者在全班面前播报——成就感收官。"
  ],
  storyHooks: [
    "「天气改变一切」：「Can weather change what you do? If it's sunny, you play outside. If it's rainy, you stay inside. What about snowy?」——天气与行动的真实关联，语言的功能性立刻显现。",
    "「世界各地的天气」：「In Australia, Christmas is in summer! When we have cold winter, they have hot summer.」——地球另一侧的季节反差，激发地理好奇心。",
    "「天气诗」创作：「Let's write a weather poem: Sunny, sunny, yellow and bright. Rainy, rainy, grey and... What rhymes?」——简单的押韵诗将天气词汇变为创意语言材料。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["四季词汇4个", "季节图片情感联结", "能听说认读四季词汇"],
    ["天气词汇5个", "真实天气观察+图标连接", "能听说认读5种天气表达"],
    ["What's the weather like?", "每日天气播报+角色扮演", "能用天气句型描述并交流天气状况"],
    ["Phonics Pp /p/ Qq /kw/", "pig/queen拼读练习", "建立p→/p/，qu→/kw/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读四季和5种天气词汇", "能掌握大部分", "能掌握基本词汇", "掌握困难"],
    ["天气描述", "能流利描述天气，并联系活动（It's sunny, I can go outside）", "能描述天气，基本准确", "在引导下能描述天气", "描述困难"],
    ["角色扮演", "能完整播报天气，声音清晰，有肢体语言", "能播报基本天气", "能参与播报", "参与度低"],
    ["拼读能力", "能拼读含/p/和/kw/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "四季词汇导入+Seasons Song", "能听说认读spring/summer/autumn/winter"],
    ["第2课时", "天气词汇（sunny/cloudy/rainy/snowy/windy）+真实观察", "能听说认读5种天气词汇"],
    ["第3课时", "What's the weather like?句型+天气活动联结", "能用句型描述天气并联系活动"],
    ["第4课时", "Phonics Pp/Qq + 拼读练习", "建立p→/p/ qu→/kw/的音形对应"],
    ["第5课时", "综合复习+Weather Report角色扮演", "综合运用天气词汇和句型"],
    ["第6课时", "单元检测+四季活动墙展示", "检测听说，展示四季活动语义网络"]
  ],
  transitionNote: "Unit 2（My House）：话题转向家庭空间（bedroom/living room/kitchen/bathroom/garden/study）；句型：Where is___? It's in the___. Is there a___in your house? Yes/No；Phonics推进至Rr /r/ 和 Ss /s/；从自然环境（天气/季节）回到家庭空间，语境从户外转向室内，方位语言在新语境中复现。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册二年级英语_Unit1_季节天气_教材解析.docx", buf); console.log("Done: 英语二下Unit1"); });
