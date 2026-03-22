const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: Let's Eat — 食物与餐桌礼仪",
  subtitle: "人教版（PEP）小学英语三年级上册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "餐桌礼仪话题将食物学习提升到交际礼貌层面；Would you like___?是学生英语礼貌语言的重要起点；用餐场景天然真实，文化比较价值高",
  overviewItems: [
    "核心话题：食物（Food）的进阶表达与餐桌礼仪（Table Manners）",
    "核心句型：Would you like some ___? Yes, please. / No, thank you. Pass me the ___, please. Help yourself!",
    "核心词汇：soup, salad, steak, pizza, spaghetti, chopsticks, fork, knife, spoon, plate, bowl, cup",
    "自然拼读：CVCe长元音 o_e — home/bone/note/rose/phone/stone"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Would you like some soup? Yes, please. Pass me the spoon, please.", "能用Would you like___?提供食物，用Please礼貌请求"],
    ["Let's learn", "餐具词汇：chopsticks/fork/knife/spoon/plate/bowl", "能听说认读6个餐具词汇"],
    ["Let's read", "中西方用餐习惯对比短文", "能理解中西餐桌礼仪对比，建立文化意识"],
    ["自然拼读CVCe", "home/bone/note/phone的长元音/əʊ/拼读", "能拼读CVCe结构产生的长元音/əʊ/"],
    ["Dinner Party角色扮演", "模拟晚餐派对，综合运用餐桌礼仪语言", "能在真实餐桌场景中运用礼貌语言"]
  ],
  keyPoints: [
    "Would you like___?与Do you like___?的区别：Do you like___?问喜好（一般性），Would you like___?在此刻提供某物（情境性）；用场景区分：「It's dinner time. I'm offering you food: Would you like some soup?」——功能差异比语法解释更清晰",
    "中西餐具的文化比较：chopsticks（筷子）vs fork/knife/spoon——同样是吃饭，工具截然不同；这是三年级学生接触中西文化差异的经典切入点；既有语言学习，又有文化自豪感（我们用筷子几千年了！）",
    "Yes, please. / No, thank you.的礼貌功能：这是英语礼貌文化的核心表达；Please表示礼貌接受，thank you in no表示礼貌拒绝；这种「拒绝也要感谢」的文化逻辑与中文有所不同，值得专门处理",
    "o_e CVCe的生活联结：home（家）/phone（电话）——这些是学生最熟悉的生活词汇；在熟悉词汇上发现CVCe规律，比在陌生词汇上应用更有成就感"
  ],
  difficulties: [
    "难点一：spaghetti /spəˈɡeti/ 是本单元最难读的词（意大利语来源）；可以作为「趣味难词」处理——「This is a fun word to say! Spa-ghe-tti!」用夸张语气练习，减轻学习压力",
    "难点二：Would you like some/a___?的some和a的用法——不可数名词（soup/salad）用some，可数名词可用a；二年级没有系统讲，三年级通过大量输入建立感知",
    "难点三：knife的哑音k——knife中k不发音，/naɪf/；这是英语中「哑音」的又一例；可收集哑音字母例子建立学生的语言意识：know/knock/knee——字母的沉默"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["礼貌语言没有真实场景", "只在课本上学Would you like___?没有实际使用场景", "设计班级Dinner Party：桌上放（假）食物道具，学生轮流充当主人和客人，用真实道具进行礼貌互动"],
    ["忽视文化对比教学价值", "只教chopsticks/fork/knife词汇，没有文化比较", "专门讨论：「Why do Chinese people use chopsticks? What's special about Chinese eating culture?」——文化意识比词汇更重要"],
    ["Yes please和No thank you停留在机械应答", "学生会说但不理解「拒绝也说thank you」的文化逻辑", "解释文化逻辑：「In English, even when you say no, you say thank you — it shows you appreciate the offer.」——文化理解深化语言使用", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Dinner Party角色扮演", "在真实餐桌场景中运用所有礼貌语言", "桌上放道具食物，3-4人一组；一人当主人，说Would you like___?其他人回答；轮换角色；评选「最礼貌的主人」和「最礼貌的客人」", "20分钟"],
    ["筷子vs叉子文化讨论", "建立餐具文化意识，感受中西饮食文化差异", "展示chopsticks和fork的图片；讨论「为什么？」；可以让学生用筷子夹豆子（实物）体验；对比「用叉子更容易还是筷子更容易」", "12分钟"],
    ["餐厅点菜对话", "综合运用食物和礼貌语言，模拟真实餐厅场景", "两人一组：一人当服务员「What would you like?」另一人点菜「I'd like___please. And can I have___?」——最接近真实生活的英语场景", "15分钟"]
  ],
  demoScriptTitle: "Unit 5 Dinner Party餐桌礼仪教学示范",
  demoScriptSteps: [
    "餐具导入（5分钟）：把真实的筷子、勺子、叉子（或道具）放在桌上；「What are these?」学生说中文；教师教英语：chopsticks / spoon / fork / knife；让学生摸和说——实物带来真实感。",
    "文化对比（5分钟）：「In China, we use chopsticks. 」举起筷子；「In America, they use fork and knife.」举起叉子；「Which is harder to use? Which came first?」——文化话题激活学习热情。",
    "Would you like___?引入（7分钟）：拿着「食物」道具（可以是食物图片）；走向学生：「Would you like some soup?」等待；如果学生不知道回答，示范Yes, please. / No, thank you.；让学生练习接受和礼貌拒绝。",
    "Pass me___请求练习（5分钟）：「Oops! The soup bowl is far away. 」做出伸手够不着的动作；「What do I say?」引出Pass me the bowl, please.——真实的需求驱动礼貌请求。",
    "Dinner Party演练（8分钟）：分组，每组4-5人，开始Dinner Party；教师巡视，评价礼貌语言的使用——真实的社交演练。"
  ],
  storyHooks: [
    "「世界各地的食物」：「In Italy, they eat spaghetti. In Japan, sushi. In Mexico, tacos. In China, dumplings! 」——食物是了解世界文化最好的窗口。",
    "「餐桌礼仪的差异」：「In England, you say 'please' and 'thank you' VERY often. In Japan, you say 'Itadakimasu' before eating. What do WE say?」——餐前礼仪的跨文化比较。",
    "「筷子的历史」：「Chopsticks have been used in China for over 5,000 years! They're smarter than they look — try picking up a single grain of rice.」——筷子的文化自豪感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["餐具词汇6个", "实物接触+词汇认读", "能听说认读6个餐具词汇"],
    ["Would you like___? 礼貌提供", "Dinner Party角色扮演", "能用Would you like___?礼貌提供食物"],
    ["Yes, please./No, thank you礼貌回答", "接受和拒绝练习", "能礼貌接受或拒绝食物提供"],
    ["自然拼读CVCe /əʊ/", "home/phone单词家族", "能拼读CVCe结构产生的长元音/əʊ/", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["餐具词汇", "能准确听说认读6个餐具词汇", "能掌握5个", "能掌握4个核心词汇", "少于4个"],
    ["礼貌语言运用", "能流利自然地使用Would you like/Pass me/Yes please/No thank you", "能使用大部分礼貌语言", "能使用基本礼貌语言", "礼貌语言使用困难"],
    ["Dinner Party表现", "能主动充当主人和客人，礼貌自然", "能参与对话，礼貌基本恰当", "能参与基本对话", "参与困难"],
    ["CVCe拼读", "能准确拼读o_e单词，理解Magic E规律", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "食物词汇复习扩展（soup/salad/steak/pizza）+餐具词汇", "能听说认读食物和餐具词汇"],
    ["第2课时", "Would you like___?提供食物+文化对比", "引入礼貌提供句型和中西餐具文化"],
    ["第3课时", "Pass me the___, please.+Yes/No礼貌回答+Dinner Party", "综合运用餐桌礼貌语言"],
    ["第4课时", "CVCe自然拼读（o_e）+单词家族", "能拼读含Magic E的长元音/əʊ/单词"],
    ["第5课时", "综合复习+餐厅点菜对话练习", "综合运用食物和礼貌语言"],
    ["第6课时", "单元检测+Dinner Party展示", "检测听说读，展示餐桌礼仪能力"]
  ],
  transitionNote: "Unit 6（Happy Birthday!）：话题转向生日庆祝（Birthday）；词汇：月份词汇（January-December）+生日用品（cake/candle/gift/balloon/card）；句型：When's your birthday? It's in___. Happy birthday! How old are you? Make a wish!；自然拼读：CVCe长元音 u_e（cute/cube/tune/mule/rule）；从餐桌礼仪转向节日庆祝，月份词汇的学习让学生的时间概念扩展到一整年，为日后的时间和日期表达打基础。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册三年级英语_Unit5_食物餐桌礼仪_教材解析.docx", buf); console.log("Done: 英语三上Unit5"); });
