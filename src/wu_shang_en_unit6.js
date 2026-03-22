const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: Arts & Expression — 艺术与表达",
  subtitle: "人教版（PEP）小学英语五年级上册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级上册收官单元：艺术与情感表达；使役动词make/let是语法核心；艺术话题让学生的情感词汇和审美语言得到充分发展",
  overviewItems: [
    "核心话题：艺术、音乐与情感表达（Arts, Music & Emotional Expression）",
    "核心句型：___ makes me feel___. This artwork/music expresses___. I think art is important because___. The artist wanted to show___.",
    "核心词汇：masterpiece, symphony, folk art, calligraphy, performance, composer, conductor, emotion + abstract, realistic, powerful",
    "语法重点：使役动词（make + sb + feel/think）；I think that___because___的观点表达"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Beethoven's Fifth Symphony makes me feel powerful and determined. I think music is a universal language because it makes everyone feel emotions without words.", "能用make sb feel描述艺术作品的情感效果"],
    ["Let's learn", "艺术词汇：masterpiece/symphony/folk art/calligraphy/composer + emotion词汇：peaceful/powerful/melancholy/nostalgic", "能认读艺术词汇和精细化情感词汇"],
    ["Art Gallery活动", "欣赏艺术作品，用英语表达情感反应", "能用英语描述对艺术作品的情感体验"],
    ["语法重点", "make + sb + feel + 形容词（使役结构）；I think art is important because___（观点+理由）", "能用使役结构和观点句型讨论艺术"],
    ["My Favourite Art写作", "写一篇关于最喜欢的艺术形式的短文", "能用英语表达艺术偏好及理由"]
  ],
  keyPoints: [
    "make sb feel的使役力量：This music makes me feel peaceful. Art makes people think about life.——make + 宾语 + 感受/动词原形是高频实用结构；在艺术情感语境中自然习得，比语法练习更有效",
    "情感词汇的精细化：从simple happy/sad到nuanced peaceful/powerful/melancholy/nostalgic——情感词汇的精细化是语言发展的标志；艺术欣赏是情感词汇扩展的最佳语境",
    "中国艺术的英语表达：Calligraphy is a traditional Chinese art form. It makes people feel connected to history. The brushstrokes express the artist's emotion.——用英语讲中国艺术，文化传承与语言能力同步",
    "I think art is important because___的论述逻辑：Art expresses what words cannot. Art helps people process emotions. Art connects cultures.——让学生建构对艺术价值的个人理解，不只是背诵答案"
  ],
  difficulties: [
    "难点一：make sb feel的宾语位置——make ME feel peaceful（不是make feel me peaceful）；宾语在feel之前；通过大量正确例句建立语序习惯",
    "难点二：情感形容词的细分——学生常用happy/sad；引入：peaceful（平和）/powerful（有力量）/melancholy（忧郁）/nostalgic（怀旧）——情感词汇在具体艺术作品中习得",
    "难点三：calligraphy /kəˈlɪɡrəfi/ 的发音——四音节；联系希腊语词根：calli（美丽）+ graphy（书写）= 美丽的书写——词根帮助记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["艺术欣赏课取代英语课", "播放大量音乐/展示大量画作，英语语言输出时间减少", "艺术是媒介，语言是目标；每次欣赏后立即要求英语回应：「Write 3 words that describe how you feel.」——输入后必须有输出"],
    ["情感表达停留在happy/sad", "所有艺术作品都是「It makes me feel happy」或「sad」", "提供情感词汇菜单；在欣赏前展示：「Which of these words might describe this music?」——词汇扩展改变情感表达的深度"],
    ["忽视中国艺术的英语表达", "只讲西方古典音乐和绘画，不讲中国艺术", "书法/国画/二胡/京剧——这些都值得用英语介绍；让学生用英语讲述自己文化的艺术之美", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["盲听情感地图", "用英语表达对音乐的情感体验", "播放3段不同风格音乐（贝多芬/二胡/爵士乐）；学生闭眼听后在情感地图上标记感受；分享：「This music makes me feel___because___」——音乐情感即语言", "15分钟"],
    ["艺术品配音", "用make sb feel描述艺术作品的情感效果", "展示5张著名画作（梵高/齐白石/莫奈）；学生选择一幅写配音文字：「This painting makes me feel___. I think the artist wanted to express___」——视觉艺术激发语言", "18分钟"],
    ["My Favourite Art展览", "综合运用本单元语言表达艺术偏好", "每人介绍最喜欢的艺术形式：音乐/绘画/书法/舞蹈；模板：「I love___ because it makes me feel___. My favourite piece is___. It was created by___. It expresses___」——全学期语言的综合展示", "18分钟"]
  ],
  demoScriptTitle: "Unit 6 盲听情感体验+艺术品配音教学示范",
  demoScriptSteps: [
    "艺术导入（5分钟）：「Before we start, close your eyes.」播放贝多芬命运交响曲开头10秒；「What did you feel? What did you see in your mind?」——感官体验打开艺术话题。",
    "情感词汇建立（7分钟）：展示情感词汇卡：peaceful/powerful/mysterious/melancholy/nostalgic；每个词配一段对应音乐；学生听音乐举词卡——听觉与词汇连接。",
    "make sb feel引入（8分钟）：「This music is powerful. It MAKES me FEEL determined.」板书：make + sb + feel + adjective；让学生替换：「This painting makes me feel___」——从感受到语言。",
    "艺术品配音（10分钟）：展示梵高星夜；「Look at this painting. What do you feel? Write: This painting makes me feel___because I see___」；小组分享——视觉艺术的语言化。",
    "收官（5分钟）：「You've learned to express emotions in English. The most powerful English is not grammar-perfect sentences — it's honest feelings. What feeling do YOU want to express today?」——情感表达收官。"
  ],
  storyHooks: [
    "「艺术跨越语言的障碍」：「You don't need to speak Chinese to feel moved by Chinese calligraphy. You don't need to speak English to love Beethoven. Art speaks a language everyone understands. What does that tell us?」——艺术的普世价值。",
    "「最贵的艺术品」：「A painting by Leonardo da Vinci sold for $450 million. What makes art worth so much? Is it the beauty? The history? The emotion it carries?」——艺术价值的哲学思考。",
    "「你的生活是艺术吗」：「Every day you make choices about what to wear, how to speak, what to create. In a way, your life is a work of art. If it had a title, what would you call it?」——生活即艺术的启发。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["make/let + sb + feel + 形容词", "盲听情感地图+配音活动", "能用使役结构描述艺术的情感效果"],
    ["I think art is important because___", "艺术展览讨论", "能用I think___because___表达对艺术的观点"],
    ["情感形容词8个（精细化）", "情感地图训练", "能用精细化情感词汇表达艺术感受"],
    ["艺术音乐词汇8个", "词卡+盲听", "能认读并使用8个艺术相关词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["使役结构", "能准确使用make/let + sb + feel，形容词丰富多样", "能基本正确使用，形容词一般", "能使用make me feel___", "结构使用困难"],
    ["情感词汇", "能使用4个以上精细化情感词汇表达艺术感受", "能使用2-3个精细化词汇", "能使用happy/sad以外的1个", "情感表达单一"],
    ["艺术词汇", "能认读8个词汇，结合作品使用", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["写作表达", "能写3句以上，使役结构正确，情感具体真实", "能写3句，有使役结构和情感词汇", "能完成2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "艺术词汇+情感词汇扩展+盲听体验", "能认读艺术词汇，用情感词汇描述感受"],
    ["第2课时", "make + sb + feel引入+著名作品欣赏", "能用使役结构描述艺术的情感效果"],
    ["第3课时", "中国艺术（书法/国画/二胡）英语介绍", "能用英语介绍中国艺术形式"],
    ["第4课时", "艺术品配音活动+综合语言输出", "能用英语描述艺术作品的情感"],
    ["第5课时", "综合复习+My Favourite Art展览准备", "综合运用本单元语言能力"],
    ["第6课时", "单元检测+艺术展览展示+五年级上册收官", "检测听说读写，庆祝五年级上册英语学习成果"]
  ],
  transitionNote: "五年级下册（Grade 5 Semester 2）：话题继续深化，进入更宏观的视野；语法：被动语态深化（was/were + pp）；条件句深化（if___would___的虚拟条件）；词汇量和阅读篇幅显著提升；五年级下册是小学英语语言能力快速跃升的关键学期。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册五年级英语_Unit6_艺术情感表达_教材解析.docx", buf); console.log("Done: 英语五上Unit6"); });
