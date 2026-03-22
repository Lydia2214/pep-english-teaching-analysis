const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: Philosophy & Life Questions — 哲学与人生之问",
  subtitle: "人教版（PEP）小学英语六年级下册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级下册第三单元：用英语思考人生根本问题；whether宾语从句是语法核心；这是小学英语语言思维深度最高的一个单元",
  overviewItems: [
    "核心话题：人生哲学问题与价值思考（Philosophy & Core Life Values）",
    "核心句型：The question is whether___. According to___, ___. I believe that the purpose of life is___. What matters most to me is___.",
    "核心词汇：wisdom, justice, freedom, equality, compassion, purpose, value, principle + philosopher, ethics, meaningful",
    "语法重点：Whether引导宾语从句（I wonder whether___/ The question is whether___）；According to___引用观点；What matters to sb is___"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Confucius believed that kindness was the highest virtue. The question is whether that's still true today. According to my own experience, being kind to others makes me happier too.", "能用哲学句型表达对价值观的思考"],
    ["Let's learn", "哲学词汇：wisdom/justice/freedom/equality/compassion/purpose/meaningful + value/principle", "能认读基础哲学词汇，理解其内涵"],
    ["Big Questions讨论", "讨论人生根本问题（What is success? What is happiness?）", "能用英语参与哲学性人生问题的讨论"],
    ["语法重点", "Whether宾语从句；According to___；What matters to sb is___", "能使用宾语从句和引用结构表达哲学观点"],
    ["My Life Philosophy写作", "写一篇「我的人生哲学」短文", "能用英语表达个人价值观和人生信条"]
  ],
  keyPoints: [
    "哲学问题的英语表达：What is the purpose of life? Is it better to be kind or smart? What makes life meaningful?——这些问题没有标准答案；英语课变成了思考空间；语言是思维的工具，不只是交流的媒介",
    "Whether宾语从句的思考性：I wonder whether success means money. The question is whether happiness comes from achievements or relationships.——whether后接宾语从句，表达不确定性和思考；这种语言形式本身就是思维成熟的标志",
    "According to___的多元视角：According to Confucius, kindness is the highest virtue. According to my grandfather, hard work is everything.——引用不同来源（哲学家/家人/自己）的观点，培养多元视角思维",
    "What matters most的价值核心：What matters most to me is not success, but growth. What matters most to our society is not wealth, but justice.——What matters结构让学生明确自己的价值排序，英语表达有了真实的个人重量"
  ],
  difficulties: [
    "难点一：whether从句语序（陈述句序）——I wonder whether happiness is a choice（不是whether is happiness）；间接疑问句不倒装；通过直接疑问→间接疑问的对比练习建立语感",
    "难点二：哲学词汇的抽象性——justice/equality/compassion对六年级是高度抽象的概念；必须通过具体情境建立理解：「Is it JUST if two students work equally hard but one gets more help?」——正义的具体情景",
    "难点三：用英语表达个人哲学的真实性挑战——学生可能「不知道自己相信什么」；通过「你在乎什么？」的引导性问题（家庭/友谊/成就/自由）帮助学生发现自己的价值观"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["哲学话题超出学生认知", "用过于抽象的哲学讨论，学生无法参与", "从学生真实的选择困境出发：「Is it wrong to lie to protect someone's feelings?」「Should you always follow the rules?」——小的道德两难比大哲学命题更真实"],
    ["正确答案导向", "哲学讨论也要找「正确答案」，学生不敢说真实想法", "明确：「There is no right answer here. What matters is that you can EXPLAIN your thinking.」——观点+理由比正确更重要"],
    ["忽视中国哲学智慧", "只引用西方哲学（苏格拉底/柏拉图），不引用中国哲学", "孔子/老子/庄子的核心思想用英语表达：「According to Laozi, the wisest people know when NOT to act.」——中国哲学的英语表达", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Big Questions选择卡", "通过价值选择表达个人哲学立场", "展示10对价值选择（成功vs快乐/自由vs安全/真相vs善意）；学生写下选择并用I believe___because___解释；同伴讨论分歧——价值选择激活深度语言表达", "15分钟"],
    ["东西方哲学对话", "用According to___引用中西方哲学思想", "卡片：中国哲学家（孔子/老子/庄子）vs西方哲学家（苏格拉底/亚里士多德）；学生选一条他们认同的格言，用According to___说出，解释为什么认同——跨文化哲学对话", "18分钟"],
    ["我的人生信条", "综合运用哲学句型表达个人价值观", "每人写3条「我的人生信条」（I believe that___. What matters most to me is___. According to my own experience___）；制作信条卡片；分享展示——真实的价值观表达", "22分钟"]
  ],
  demoScriptTitle: "Unit 3 大问题价值选择+人生信条教学示范",
  demoScriptSteps: [
    "哲学导入（5分钟）：「I have a question that has no answer. Ready? If you could choose between being the smartest person in the world OR the happiest person in the world, which would you choose?」学生举手；「Why? That's a PHILOSOPHICAL question — a question about what truly matters.」——无标准答案的问题打开哲学思维。",
    "词汇建立（7分钟）：哲学词汇配意义：wisdom（making good decisions）/justice（treating people fairly）/compassion（caring about others' pain）；每个词配一个具体情景——抽象词汇在具体情境中建立。",
    "Whether从句教学（8分钟）：「I WONDER whether happiness comes from success. The question IS whether money can buy happiness.」板书whether结构；强调语序不倒装；对比：「Is happiness about success?」→「I wonder whether happiness is about success.」",
    "大问题讨论（10分钟）：展示5个Big Questions（What is success? What is a good life? Is it more important to be smart or kind?）；学生选一个讨论；用I believe___because___回答；同伴追问——真实思考产生真实语言。",
    "信条写作（5分钟）：「Write ONE sentence that you truly believe about life. This is your life principle.」——提炼一生信条，语言与价值观高度融合。"
  ],
  storyHooks: [
    "「什么是成功？」：「Your parents, your teachers, and your classmates might all have different answers. What do YOU think success means? And does it matter if other people disagree?」——定义成功的个人化思考。",
    "「如果只能留一样东西」：「If you could keep only ONE of these: health, wealth, wisdom, love, freedom — which would you choose? What would you lose? Is it worth it?」——极端选择激发价值排序思考。",
    "「你会为什么而活？」：「Philosophers say that knowing your PURPOSE gives life meaning. At your age, what gives YOUR life meaning? Family? Friends? Learning? A dream?」——意义问题的个人化探索。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["I wonder/The question is whether___", "大问题讨论", "能用whether宾语从句表达哲学思考"],
    ["According to___,___", "东西方哲学对话", "能引用中西方哲学思想支持观点"],
    ["What matters most to me is___", "人生信条写作", "能用What matters表达核心价值观"],
    ["哲学词汇8个", "价值选择卡+词汇图", "能认读并理解8个基础哲学词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["Whether从句", "能准确使用whether宾语从句，语序正确", "能基本正确使用，偶有语序错误", "能理解whether从句", "whether从句困难"],
    ["哲学词汇", "能使用8个词汇，理解其内涵，结合情境使用", "能使用6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["观点表达", "能用I believe/According to/What matters清晰表达观点，有理由", "能表达观点，有基本理由", "能说出个人观点", "观点表达困难"],
    ["哲学写作", "能写3条有深度的人生信条，语言准确", "能写2-3条信条，基本准确", "能写1-2条", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "哲学词汇+Big Questions导入+价值观感知", "能认读词汇，感知哲学问题的意义"],
    ["第2课时", "Whether宾语从句+哲学性思考表达", "能使用whether从句表达思考"],
    ["第3课时", "According to___+中西方哲学引用", "能引用哲学思想支持观点"],
    ["第4课时", "价值选择活动+What matters结构", "能表达个人价值排序"],
    ["第5课时", "综合复习+人生信条制作", "综合运用所有哲学表达句型"],
    ["第6课时", "单元检测+人生信条展示+哲学讨论", "检测听说读写，展示价值观思考深度"]
  ],
  transitionNote: "Unit 4（Exploring the Unknown）：话题转向探索未知（Exploring the Unknown）；词汇：universe/ocean depths/ancient civilizations/quantum physics + mystery/hypothesis/evidence/experiment；句型：No one knows for certain whether___. Scientists believe that___. What if___?；语法：宾语从句的综合运用；从哲学思考转向科学探索，好奇心和探究精神在语言中找到新的表达形式。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册六年级英语_Unit3_哲学人生之问_教材解析.docx", buf); console.log("Done: 英语六下Unit3"); });
