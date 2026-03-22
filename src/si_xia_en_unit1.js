const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: Holiday Adventures — 假期经历与一般过去时",
  subtitle: "人教版（PEP）小学英语四年级下册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "四年级下册核心语法开篇——一般过去时；每个学生都有假期经历，是过去时最自然的语境；规则动词和不规则动词的感知是四下的重要学习任务",
  overviewItems: [
    "核心话题：假期活动（Holiday Activities）与过去经历的描述",
    "核心句型：What did you do during the holiday? I went to ___. I visited ___. Did you enjoy it? Yes, it was great!",
    "核心词汇：went, saw, visited, ate, played, swam, took, bought + amazing, wonderful, boring, tiring, unforgettable",
    "语法重点：一般过去时规则和不规则动词变化；did you___?疑问句；was/were的过去时"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What did you do last holiday? I went to Beijing. I saw the Great Wall. It was amazing!", "能用一般过去时描述假期经历"],
    ["Let's learn", "过去式不规则变形：go→went；see→saw；eat→ate；swim→swam；buy→bought", "能认读和使用常见不规则动词过去式"],
    ["Let's read", "Amy的暑假游记短文：My Summer Holiday", "能理解假期游记短文，感受过去时的叙事功能"],
    ["语法重点", "一般过去时：规则动词（-ed）vs不规则动词", "能理解一般过去时的构成，区分规则和不规则变化"],
    ["Holiday Postcard写作", "用英语写假期明信片", "能用一般过去时写简短的假期经历描述"]
  ],
  keyPoints: [
    "一般过去时的「时光机」功能：过去时让语言可以「穿越时间」——描述已经发生的事情；这是叙事的基础；用「时光机」比喻过去时，让语法有了想象力",
    "不规则动词的记忆策略：go→went / see→saw / eat→ate / swim→swam——这些不规则变化没有规律，只能「认识」；用「不规则动词歌」或「变形故事」帮助记忆；把不规则动词当作英语的个性来欣赏",
    "Did you___?的疑问句结构：用did提问时，动词回到原形（Did you go? Not Did you went?）；这个规则非常重要；通过大量问答操练建立语感：「Did you eat dumplings? Yes, I did!」",
    "假期经历词汇的情感温度：went/visited/ate这些动词在假期语境中有真实的情感记忆；「You went to see the Great Wall — how did it feel?」语言与情感记忆的连接让语法学习有了温度"
  ],
  difficulties: [
    "难点一：过去式疑问句中动词回原形——Did you went?（错）→ Did you go?（对）；这个规则学生最容易犯错；专项练习：给出错误句子，学生改正",
    "难点二：was/were——I/he/she/it was；you/we/they were；be动词的过去时有两种形式；通过大量例子感知：「I WAS happy. They WERE tired.」",
    "难点三：不规则动词的记忆负担——短期内需要记忆10-15个不规则动词；采用分组记忆（i→a组：swim/swam, sing/sang）或配画面记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["过去时语法讲解过度", "花大量时间讲规则变化和不规则动词，学生负担重且无聊", "先大量输入真实假期故事；让学生感受过去时的意义；再总结规则——意义先于形式"],
    ["不规则动词死记硬背", "让学生背不规则动词表，效率低且枯燥", "通过有趣的语境记忆：「I SWIM every summer, last summer I SWAM for 2 hours!」——联系真实经历记忆不规则变化"],
    ["假期描述千篇一律", "所有学生都写「I went to Shanghai. I ate good food. It was fun.」", "鼓励个性化表达：「What was the MOST surprising thing? What didn't you expect?」——独特的经历产生独特的语言", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["假期经历分享圈", "在真实交流中使用一般过去时", "全班围圈，每人分享假期一件难忘的事；说完后同伴问「Did you___?」追问细节；真实的经历激活过去时的使用", "15分钟"],
    ["不规则动词配对游戏", "通过游戏记忆不规则动词变化", "原形和过去式卡片混乱摆放，学生配对（go↔went；see↔saw）；计时挑战；小组竞争——游戏化减轻记忆负担", "12分钟"],
    ["假期明信片写作", "用过去时完整描述假期经历", "每人写一张假期明信片（3-5句话）：「Dear___, I went to___. I saw/ate/visited___. It was___.」；设计邮票和图案——完整的写作任务", "20分钟"]
  ],
  demoScriptTitle: "Unit 1 一般过去时时光机+假期分享教学示范",
  demoScriptSteps: [
    "时光机导入（5分钟）：「Close your eyes. Go back to your last holiday. Where are you? What do you see?」让学生沉浸在过去的记忆里；睁眼后：「Let's talk about that time—but in ENGLISH!」",
    "过去时感知（7分钟）：「Last holiday, I WENT to a park. I ATE ice cream. I SAW a beautiful sunset.」重点说动词；「Notice: go→went, eat→ate, see→saw. The past is different!」",
    "不规则动词教学（8分钟）：用「变形战士」比喻不规则动词：「These verbs transform! go→went! swim→swam!」配动作：说原形做一个手势，说过去式做另一个手势——身体记忆。",
    "Did you___?引入（5分钟）：走向学生：「Did YOU go somewhere special last holiday?」等待回答；如果学生说went，说「Great! Or you can say: Yes, I did! I went to___」",
    "明信片写作（5分钟）：「Let's write a postcard from your holiday. Three sentences minimum: where you went, what you did, how you felt.」——写作任务收官。"
  ],
  storyHooks: [
    "「最难忘的旅行」：「What is ONE holiday you'll never forget? What happened that made it so special?」——最难忘的经历往往最有语言表达的动力。",
    "「时间旅行者」：「If you could travel back in time to ANY holiday, which one would you choose? Why?」——反事实假设激活对过去经历的深层思考。",
    "「假期的意义」：「Why do people have holidays? Just to rest? Or to discover new things?」——假期的价值探讨，超越词汇层面的思维挑战。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["过去式不规则动词10个", "配对游戏+动作记忆", "能认读和使用10个常见不规则动词过去式"],
    ["What did you do? I went/saw/ate___", "假期经历分享圈", "能用过去时描述假期经历"],
    ["Did you___? Yes, I did./No, I didn't.", "追问细节交流", "能用Did you___?询问过去经历"],
    ["假期描述形容词（amazing/boring等）", "明信片写作", "能用情感形容词评价假期体验", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["不规则动词", "能准确使用10个不规则动词过去式，疑问句动词回原形正确", "能使用7-9个，疑问句基本正确", "能使用5个，疑问句偶有错误", "不规则动词掌握少于5个"],
    ["过去时叙述", "能流利用过去时描述假期经历，细节丰富", "能描述主要经历，时态基本正确", "能描述简单经历，时态有些错误", "叙述困难"],
    ["明信片写作", "3句以上，内容具体，时态正确，有情感表达", "3句，内容基本具体，时态基本正确", "完成3句，时态有错误", "写作困难"],
    ["问答交流", "能主动用Did you___?追问，回答完整", "能使用Did you___?", "在引导下使用", "交流困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "一般过去时引入+规则动词（-ed）+常见不规则动词", "理解过去时的概念，认识规则变化"],
    ["第2课时", "不规则动词（go/see/eat/swim/buy/take）+假期词汇", "能使用常见不规则动词过去式"],
    ["第3课时", "What did you do?+Did you___?问答+假期分享", "能用过去时进行假期经历问答"],
    ["第4课时", "was/were的过去时+情感形容词", "能用was/were描述过去状态"],
    ["第5课时", "综合复习+假期经历分享圈", "综合运用一般过去时描述假期"],
    ["第6课时", "单元检测+假期明信片写作展示", "检测听说读写，展示过去时运用能力"]
  ],
  transitionNote: "Unit 2（Historical Stories）：话题转向历史故事（Historical Stories）；词汇：历史时间词（in ancient times/hundreds of years ago/in the past）+历史故事词汇（emperor/dynasty/legend/hero/invention）；句型：Long ago, there was___. The story goes that___. What happened next?；语法：过去时在叙事中的深化运用；从个人假期经历延伸到历史叙事，过去时的叙事功能得到进一步强化。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册四年级英语_Unit1_假期经历过去时_教材解析.docx", buf); console.log("Done: 英语四下Unit1"); });
