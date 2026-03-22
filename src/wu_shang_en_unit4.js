const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: Global Challenges — 全球挑战",
  subtitle: "人教版（PEP）小学英语五年级上册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级上册第四单元：全球问题与责任感；条件句的语感建立是语法核心；批判性思维和社会意识在全球问题的讨论中萌芽",
  overviewItems: [
    "核心话题：全球挑战与解决方案（Global Challenges & Solutions）",
    "核心句型：One of the biggest challenges is___. If we all___, the world would be better. We should___ to protect___. Every small action counts.",
    "核心词汇：climate change, poverty, disease, inequality, pollution, cooperation, solution, responsibility + sustainable, challenge",
    "语法重点：条件句（If + 一般现在时 + would/could）；One of the + 最高级 + 名词复数结构；We should/must表达义务"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "One of the biggest challenges today is climate change. If we all used less energy, the world would be healthier. We should cooperate to solve global problems.", "能用条件句和One of结构描述全球挑战"],
    ["Let's learn", "全球问题词汇：climate change/poverty/disease/inequality/pollution + cooperation/solution/responsibility", "能认读全球问题词汇，理解其含义"],
    ["Global Problem Summit", "模拟全球峰会，讨论并提出解决方案", "能用英语讨论全球问题，提出有逻辑的方案"],
    ["语法重点", "One of the + 最高级；If___would___条件句的感性理解；should/must在解决方案中的运用", "能使用One of和条件句描述全球问题和解决方案"],
    ["My Solution Plan写作", "写一个针对某全球问题的解决方案", "能用英语写简短的问题分析和解决方案"]
  ],
  keyPoints: [
    "One of the biggest challenges的数量感：One of the biggest challenges——不是the biggest（最大），而是最大之一；这是学生第一次接触这种表达方式；通过排行榜类比帮助理解：「There are many big problems. Climate change is ONE OF the biggest.」",
    "条件句的逻辑感知：If everyone recycled, there would be less plastic waste.——这是非真实条件（不是所有人都在回收）；与真实条件If___will___对比；五年级只需感性理解，通过多听多说建立直觉",
    "全球问题的中国视角：中国在全球减贫方面成就卓越（让数亿人脱贫）；中国在可再生能源投资领域领先世界；让学生知道中国是全球解决方案的重要参与者",
    "sustainable的现代意义：sustainable（可持续的）是21世纪最重要的词汇之一；sustainable development（可持续发展）是中国和全球的核心政策方向；从词汇学习到价值观培养"
  ],
  difficulties: [
    "难点一：条件句中would的虚拟语气——If we all recycled, there WOULD be less waste（不是will）；五年级通过大量例句感知would用于假设性情境，不做深入语法分析",
    "难点二：全球问题词汇的多音节：inequality /ˌɪnɪˈkwɒlɪti/，sustainability /səˌsteɪnəˈbɪlɪti/——长词发音挑战；分音节练习+词根帮助：in（不）+ equality（平等）= 不平等",
    "难点三：全球问题的复杂性——学生可能认为问题太大而无力感；始终与个人行动连接：「You can't solve climate change alone, but 7 billion small actions add up to big change.」"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["全球问题太大，学生感到无力", "讨论气候变化/贫困时，学生觉得与自己无关，参与度低", "聚焦personal action：「What can YOU do? One person recycling is small, but one billion people doing it is huge.」——个人行动的力量感"],
    ["批判性讨论变成说教", "教师主导，学生没有真正的观点输出", "真正的讨论：给出两种解决方案，让学生选择并辩护；「Which do you think is more effective?」——学生的声音比教师的说教更重要"],
    ["条件句被跳过不教", "If___would___太难，一些教师完全回避", "至少让学生感受到条件句的语感：一个简单输入即可——多听带有条件句的段落，不强求产出", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["全球问题卡片排序", "了解全球问题词汇，理解问题的相对重要性", "8张全球问题卡片；学生按「紧迫程度」排序；用One of the most urgent problems is___说明理由——价值判断激活语言表达", "12分钟"],
    ["全球峰会模拟", "用If条件句提出解决方案", "每组代表一个国家；讨论：「If our country___the world would___. We should___」；模拟联合国会议格式——情境扮演让条件句有了真实使用动机", "22分钟"],
    ["个人行动承诺卡", "将全球问题与个人行动连接", "每人写「My Commitment Card」：「I believe___ is important. I will___to help. If everyone did this, the world would___」——个人行动承诺让语言有了责任感", "15分钟"]
  ],
  demoScriptTitle: "Unit 4 全球问题排序+峰会模拟教学示范",
  demoScriptSteps: [
    "全球问题导入（5分钟）：展示三张图片：洪水/贫困儿童/工厂烟囱；「These are GLOBAL CHALLENGES — problems that affect everyone on Earth. Which do you think is most serious?」让学生先用中文或简单英语回应——情感连接先于语言输入。",
    "词汇建立（7分钟）：词汇图卡：climate change/poverty/disease/inequality/pollution；每个词配一个关键数据；「Which problem do you think is most urgent?」——用数据激发讨论动力。",
    "One of结构引入（8分钟）：「There are many serious problems. Climate change is ONE OF THE BIGGEST challenges.」板书结构：One of the + 最高级 + 名词复数；让学生替换：「Poverty is one of the___challenges.」",
    "全球峰会（10分钟）：分组扮演不同国家；每组讨论一个全球问题的解决方案；用If___would___结构陈述——条件句在模拟外交语境中出现。",
    "承诺收官（5分钟）：「The world's problems are big. But your actions matter. What will YOU do?」——个人承诺让课堂有了行动导向。"
  ],
  storyHooks: [
    "「最重要的问题是什么？」：「If you could solve ONE global challenge, which would you choose: climate change, poverty, or disease? Why? What would happen to the world?」——优先级思考训练批判性判断力。",
    "「中国和全球问题」：「China has lifted hundreds of millions of people out of poverty. That is the largest poverty reduction in human history. What does that tell you about what's possible?」——中国经验与全球视野。",
    "「你的碳足迹」：「Every choice you make has a carbon footprint. Flying once: 250kg CO2. Eating beef once: 27kg CO2. What would you be willing to change? What would be hardest?」——个人代价的真实讨论。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["One of the biggest/most___challenges/problems is___", "问题排序+峰会", "能用One of结构描述全球问题的重要性"],
    ["If we all___the world would___", "峰会模拟", "能用条件句表达集体行动的效果"],
    ["We should/must___to___", "解决方案讨论", "能用情态动词表达环保责任"],
    ["全球问题词汇8个", "图卡+排序游戏", "能认读并使用8个全球问题词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["One of结构", "能准确使用One of the + 最高级 + 复数名词", "能基本正确，偶有单复数错误", "能理解并填写句型", "结构使用困难"],
    ["If条件句", "能流利使用If___would___表达集体行动效果", "能使用条件句，偶有时态错误", "能理解条件句含义", "条件句困难"],
    ["全球词汇", "能认读8个词汇，描述其含义", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["解决方案写作", "能写3句以上，有问题、原因、方案", "能写3句，基本完整", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "全球问题词汇+情感导入+词汇理解", "能认读全球问题词汇，建立情感连接"],
    ["第2课时", "One of the biggest引入+问题排序活动", "能用One of结构描述全球问题"],
    ["第3课时", "If___would___条件句感知+解决方案讨论", "能感知并初步使用条件句"],
    ["第4课时", "全球峰会模拟+we should表达责任", "能用英语参与全球问题讨论"],
    ["第5课时", "综合复习+个人行动承诺卡", "综合运用所有本单元句型"],
    ["第6课时", "单元检测+解决方案展示", "检测听说读写，展示全球责任感"]
  ],
  transitionNote: "Unit 5（Chinese History & Culture）：话题回归中华历史文化；词汇：dynasty/Silk Road/emperor/philosophy/heritage + ancient/civilization/porcelain；句型：___ was invented during the ___Dynasty. The Silk Road connected___. Chinese culture has influenced___；语法：过去时与现在完成时在历史叙述中的综合运用；从全球挑战回到中华文明的智慧，历史视角与全球视野交汇。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册五年级英语_Unit4_全球挑战责任_教材解析.docx", buf); console.log("Done: 英语五上Unit4"); });
