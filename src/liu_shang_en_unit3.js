const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: School Life Around the World — 全球校园生活",
  subtitle: "人教版（PEP）小学英语六年级上册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级上册第三单元：跨文化校园比较；对比连接词是语法核心；学生用英语审视自己熟悉的校园生活，产生「陌生化」的文化觉察",
  overviewItems: [
    "核心话题：世界各国校园生活比较（School Life Comparison Across Cultures）",
    "核心句型：In China, students___. However, in the UK/US/Japan___. I think___ is better because___. While Chinese schools focus on___, Western schools emphasize___.",
    "核心词汇：curriculum, extracurricular, boarding school, semester, term, principal, cafeteria + compulsory, optional, academic",
    "语法重点：对比连接词however/while/whereas/on the other hand；比较结构（more...than/less...than）的进阶使用"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "In China, students wear uniforms and have many exams. However, in Finland, students have very little homework and no ranking. Which system is better?", "能用however等连接词进行跨文化校园比较"],
    ["Let's learn", "校园词汇：curriculum/extracurricular/boarding school/semester/compulsory/optional", "能认读国际校园词汇，理解教育体制差异"],
    ["School Life Comparison", "比较中国、英美、芬兰、日本校园生活", "能用对比结构分析不同国家的教育特点"],
    ["语法重点", "However/While/Whereas/On the other hand等对比连接词的使用", "能用对比连接词构建对比性段落"],
    ["My Ideal School写作", "写一篇「我理想中的学校」短文", "能用对比结构写有逻辑的教育理想短文"]
  ],
  keyPoints: [
    "对比连接词的功能差异：However（然而，强对比/转折）/While（虽然/而，温和对比）/Whereas（然而，对等对比）/On the other hand（另一方面，补充角度）——六年级学生开始感知连接词的细微差别，语篇逻辑能力显著提升",
    "教育体制的文化解读：芬兰不排名/英国公学传统/日本的集体主义/中国的考试文化——这些不是简单的「好」或「坏」，而是不同文化价值观的体现；培养学生的文化相对主义思维",
    "extracurricular的六年级价值：课外活动在不同国家有很大差异；「What extracurricular activities do YOU have? Are they compulsory or optional?」——连接国际视野与个人经历",
    "My Ideal School的创意空间：「If you could design the perfect school, what would it be like?」——这个问题让学生综合运用所有本单元语言，同时表达对学习和教育的个人价值观"
  ],
  difficulties: [
    "难点一：however vs but——however更正式，通常在句首后接逗号（However, Finland...）；but在句中（China has uniforms, but Finland doesn't）；通过正式文本和日常对话的对比感知",
    "难点二：while的双重含义——「while I study, I listen to music」（当……时）vs「China values exams while Finland values creativity」（而/然而）；时间和对比两种用法；在不同语境中区分",
    "难点三：教育词汇的理解：compulsory（强制的）vs optional（可选的）；curriculum（课程体系）vs subject（单科）——词汇之间的语义关系比单个词汇记忆更重要"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["跨文化比较变成批评中国教育", "讨论芬兰/美国校园时，隐含「外国更好」的偏见", "保持文化中立：「每种教育体制都有优缺点。」引导学生讨论：「What does the Chinese system do well? What could be improved?」——辩证思维比单一判断更有价值"],
    ["连接词教学只做填空题", "反复填空however/while/whereas，缺乏真实使用语境", "在真实比较段落写作中练习：「Write a paragraph comparing your school with a school in Finland. Use at least 2 contrast connectors.」——语境中的连接词才有意义"],
    ["忽视学生的真实校园体验", "只介绍外国学校，不连接学生自己的经历", "先问：「What do you like most about YOUR school? What would you change?」然后比较——从个人经验出发比从外部信息出发更有投入感", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["全球校园对比卡片", "认识不同国家校园制度，建立比较框架", "每组一个国家（中国/英国/芬兰/日本/美国）的校园特点卡；组间交流：「In___, students___. However, in our school___」——信息差驱动真实交流", "15分钟"],
    ["教育制度辩论", "用然而/而等连接词构建对比性论述", "辩题：「Chinese education system vs Finnish education system: Which is better?」两组各自用however/while/whereas构建论点——对比连接词在辩论中自然出现", "20分钟"],
    ["My Ideal School设计大赛", "综合运用对比结构表达教育理想", "设计理想学校（课程/时间/规则/设施）；用「In my ideal school, students___. Unlike traditional schools___」介绍——创意设计激发语言输出动力", "20分钟"]
  ],
  demoScriptTitle: "Unit 3 全球校园对比+理想学校设计教学示范",
  demoScriptSteps: [
    "校园导入（5分钟）：「You come to school 6 days a week, 8 hours a day. Did you know some countries only go 5 days a week, 6 hours a day? Or that some schools have no homework?」学生反应；「Today, let's travel to schools around the world!」——惊讶感打开比较视角。",
    "词汇建立（7分钟）：词汇卡+国家学校图片：boarding school（英国公学）/compulsory（强制）/optional（可选）；每个词配一个「不一样」的事实——差异性激发词汇记忆。",
    "连接词教学（8分钟）：「When I want to show CONTRAST in English, I have tools.」板书however/while/whereas；示例：「In China, students take many exams. However, in Finland, there are almost no standardized tests.」——连接词的功能类比「路标」：引导读者转向。",
    "全球校园对比（10分钟）：各组分享自己国家的校园特点；其他同学用however做反应：「In Japan, students clean their own classrooms. However, in our school___」——真实信息交流让连接词有了使用动机。",
    "理想学校预告（2分钟）：「Now design YOUR ideal school. You can combine the best features from different countries.」——跨文化综合是比较学习的最高层次。"
  ],
  storyHooks: [
    "「最不寻常的学校」：「In Germany, children don't start school until age 7. In the US, children start at 5. Which is better for children?」——起点差异背后的教育哲学。",
    "「如果你是校长」：「You're the principal of a new school. You can set 10 rules. What would they be? What would you ban? What would you make compulsory?」——权力和责任让规则讨论有了深度。",
    "「学习的真正目的」：「Why do we go to school? To get a job? To become a good person? To develop creativity? Different countries have different answers.」——教育目的的终极问题。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["However/While/Whereas等连接词", "跨文化比较+辩论", "能使用对比连接词构建对比性论述"],
    ["In___ students___. However, in___", "全球校园对比活动", "能用对比结构描述不同国家校园差异"],
    ["I think___is better because___", "教育辩论", "能用比较结构表达教育观点"],
    ["校园词汇8个", "对比卡片+图片", "能认读并使用8个国际教育词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["对比连接词", "能准确使用3种以上连接词，段落逻辑清晰", "能使用however和while", "能使用however进行转折", "连接词使用困难"],
    ["跨文化比较", "能对比3个以上国家校园特点，有观点支撑", "能对比2个国家，有基本观点", "能说出1个跨文化差异", "比较困难"],
    ["教育词汇", "能认读8个词汇并在比较中正确使用", "能认读6-7个词汇", "能认读5个核心词汇", "词汇掌握少于5个"],
    ["写作段落", "能写对比段落，连接词使用流畅，观点清晰", "能写3句，有连接词和观点", "能写2句对比句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "国际教育词汇+全球校园图片导入", "能认读词汇，建立全球校园概念"],
    ["第2课时", "however/while/whereas引入+对比句型练习", "能使用对比连接词"],
    ["第3课时", "全球校园对比卡片活动+信息差交流", "能用对比结构进行跨文化比较"],
    ["第4课时", "教育制度辩论+论点构建", "能用连接词构建有逻辑的对比性论述"],
    ["第5课时", "综合复习+My Ideal School设计", "综合运用对比结构和教育词汇"],
    ["第6课时", "单元检测+理想学校展示", "检测听说读写，展示跨文化思维"]
  ],
  transitionNote: "Unit 4（Healthy Lifestyles）：话题转向健康生活方式（Healthy Lifestyles）的深化；词汇：physical health/mental health/nutrition/stress/relaxation + balanced/moderate/beneficial；句型：Not only___ but also___. The key to good health is___. Research shows that___；语法：Not only___but also___的递进连接；从跨文化视野回到个人健康，积极生活方式的英语表达得到系统整合。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册六年级英语_Unit3_全球校园跨文化_教材解析.docx", buf); console.log("Done: 英语六上Unit3"); });
