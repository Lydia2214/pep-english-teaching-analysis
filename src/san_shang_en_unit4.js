const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: We Love Animals — 动物特征描述",
  subtitle: "人教版（PEP）小学英语三年级上册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "动物话题永远是小学生最喜欢的；三年级的动物话题从「认识动物」升级到「描述特征」；形容词的引入让表达有了维度；i_e CVCe让bike和kite这类生活词汇能被解码",
  overviewItems: [
    "核心话题：动物（Animals）的特征描述与能力表达",
    "核心句型：What animal is it? It's a ___. It has ___. It can ___. It's ___ (big/cute/fast).",
    "核心词汇：giraffe, elephant, zebra, kangaroo, penguin, lion, wolf, bear + big/small/tall/short/fast/slow/cute/fierce",
    "自然拼读：CVCe长元音 i_e — bike/kite/like/nine/fine/rice/mice"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Look at the giraffe! It's so tall! It has a long neck.", "能用It has___/It can___/It's___描述动物特征"],
    ["Let's learn", "动物词汇：giraffe/elephant/zebra/kangaroo/penguin/lion", "能听说认读6个野生动物词汇"],
    ["Let's read", "动物园参观的对话短文", "能理解动物特征描述短文并朗读"],
    ["自然拼读CVCe", "bike/kite/like/nine/fine的长元音/aɪ/拼读", "能拼读CVCe结构产生的长元音/aɪ/"],
    ["Animal Report活动", "制作动物小报告，用英语描述最喜爱的动物", "能用英语写3-5句描述动物特征"]
  ],
  keyPoints: [
    "It has___描述外貌特征：It has a long neck. / It has black and white stripes.——has用于描述外貌特征（有……）；这是描述语言的重要工具；通过真实动物图片，让has的「拥有」意义非常直观",
    "形容词的比较感知：tall giraffe / small penguin / fast cheetah——形容词描述动物让学生感受到「形容词」的功能；这为四年级的比较级（taller/faster）打下感性基础",
    "kangaroo和penguin的词汇难度管理：kangaroo /kæŋkəˈruː/ 和penguin /ˈpeŋɡwɪn/ 音节多、读音复杂；可以作为「高级词汇」处理——能认识就好，不要求所有学生精确拼写",
    "i_e CVCe的生活词汇联结：bike（自行车）/ kite（风筝）/ like（喜欢）/ nine（九）——这些都是学生生活中常见的词；CVCe规律在熟悉词汇上的应用让拼读更有意义感"
  ],
  difficulties: [
    "难点一：giraffe /dʒɪˈræf/ 末尾两个f容易多读一个音节；强调只有一个f的发音，虽然写两个f；这是英语拼写中「双辅音」不改变读音的早期例子",
    "难点二：It has的语法：It has（第三人称单数）vs I have（第一人称）——「有」的不同形式；通过I have a cat. My cat has long ears.的对比让学生感知have和has的区别",
    "难点三：/aɪ/ vs /ɪ/的区分——bike/bɪk这样的混淆；用嘴型对比：/ɪ/嘴张小，/aɪ/从/ɑ/滑向/ɪ/；Magic E的存在改变了一切"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["动物词汇教太多，要求全部掌握", "一次教10+个动物词汇，学生负担过重", "分层：6个核心词汇精学（能说能写）；其余3-4个扩展词汇认识即可；质量优先于数量"],
    ["只描述外貌不描述行为", "只教It has___外貌描述，没有It can___行为描述", "It has___（外貌）+ It can___（能力）+ It's___（性格/大小）三维度描述——让动物描述立体"],
    ["Animal Report变成抄写作业", "学生直接抄课本的动物描述，没有个性化表达", "要求学生选自己最喜欢的动物，写真实的理由「I love pandas because___」——个性化表达才有意义", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["动物特征猜谜", "激活It has___/It can___的描述性语言", "教师描述动物特征：「It's big. It has a long nose. It has big ears. It can swim. What is it?」学生猜；升级：学生出谜给全班猜——理解和产出同步", "12分钟"],
    ["Animal Report制作", "综合运用动物词汇和描述句型", "每人选一种动物，写3-5句描述（名称/外貌/能力/喜好）；画图配文；展示给小组听——语言与图画结合的综合输出", "20分钟"],
    ["动物园导游模拟", "在角色扮演中综合运用动物话题语言", "3-4人一组：一人当导游，其他人当游客；导游介绍「Welcome! This is a giraffe. It has a very long neck. It can eat leaves from tall trees.」——角色扮演激活完整表达", "15分钟"]
  ],
  demoScriptTitle: "Unit 4 动物特征猜谜+描述语言教学示范",
  demoScriptSteps: [
    "动物声音热身（3分钟）：播放动物声音，学生猜动物；快速复习一年级学过的动物词汇——旧知识热身，新课程铺垫。",
    "新动物词汇引入（7分钟）：出示野生动物图片；每张图先遮住，露出一个特征（长颈/黑白条纹/袋子），学生猜；揭示全图→教词汇；用猜谜导入词汇而不是直接给出。",
    "It has句型教学（8分钟）：指着长颈鹿：「Look! It has a long neck.」做手势模拟长颈；「It has four legs.」数腿；「It can eat from tall trees!」——从外貌到能力，三个维度展示。",
    "学生猜谜操练（7分钟）：教师给出描述，学生猜；然后让学生来描述，其他学生猜——从被动接收到主动产出。",
    "i_e拼读引入（5分钟）：「You've seen bike and kite before. Can you read them? b-i-k-e → /baɪk/! The Magic E strikes again!」——在熟悉词汇上应用CVCe规则，建立拼读信心。"
  ],
  storyHooks: [
    "「濒危动物」情感联结：「Some animals are in danger. The panda has only about 1,800 left. The elephant is hunted for its tusks. How do you feel?」——动物保护意识的早期培养。",
    "「动物超能力」：「A dog can smell 10,000 times better than us. A bat uses sound to see. An eagle can see a mouse from 3 km away. What animal superpower would you want?」",
    "「动物来中国」文化连接：熊猫是中国送给世界各国的「外交大使」——世界各地的动物园都有来自中国的熊猫；Giant panda is a symbol of China——语言教学中的文化自豪感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["野生动物词汇6个", "猜谜游戏+图片描述", "能听说认读6个野生动物词汇"],
    ["It has___外貌描述", "动物特征猜谜", "能用It has___描述动物外貌特征"],
    ["It can___能力描述", "Animal Report制作", "能用It can___描述动物能力"],
    ["自然拼读CVCe /aɪ/", "bike/kite/like单词家族", "能拼读CVCe结构产生的长元音/aɪ/", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读6个野生动物词汇", "能掌握5个", "能掌握4个核心词汇", "少于4个"],
    ["特征描述", "能用It has/can/is___流利三维度描述动物", "能描述两个维度", "能描述外貌（It has___）", "描述困难"],
    ["Animal Report", "报告内容丰富（3维度以上），语言流畅", "报告有2个维度描述", "报告有1-2句描述", "报告完成困难"],
    ["CVCe拼读", "能准确拼读i_e单词，理解Magic E规律", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "野生动物词汇导入（giraffe/elephant/zebra/lion）+图片猜谜", "能听说认读4个野生动物词汇"],
    ["第2课时", "扩展词汇（kangaroo/penguin/wolf/bear）+It has___特征描述", "扩展词汇，引入动物特征描述"],
    ["第3课时", "It can___能力描述+形容词（big/fast/tall）+动物猜谜游戏", "能用三维度描述动物"],
    ["第4课时", "CVCe自然拼读（i_e）+单词家族", "能拼读含Magic E的长元音/aɪ/单词"],
    ["第5课时", "综合复习+Animal Report制作", "综合运用动物描述语言"],
    ["第6课时", "单元检测+动物园导游模拟展示", "检测听说读，展示动物描述能力"]
  ],
  transitionNote: "Unit 5（Let's Eat）：话题转向食物与餐桌礼仪（Food & Table Manners）；词汇：食物词汇扩展+用餐动词（cut/drink/eat/serve/pour）；句型：Pass me the___, please. Would you like___? Yes, please./No, thank you.；自然拼读：CVCe长元音 o_e（home/bone/note/rose/those）；从野生动物的宏大世界回到餐桌的温馨场景，礼貌用语的引入让英语有了交际礼仪的维度。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册三年级英语_Unit4_动物特征描述_教材解析.docx", buf); console.log("Done: 英语三上Unit4"); });
