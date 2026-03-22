const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: Exploring the Unknown — 探索未知",
  subtitle: "人教版（PEP）小学英语六年级下册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级下册第四单元：用英语探索未知世界；宾语从句综合运用是语法核心；科学探究精神与语言能力在对未知世界的好奇心中共同生长",
  overviewItems: [
    "核心话题：探索宇宙、深海与未解之谜（Exploring the Unknown）",
    "核心句型：No one knows for certain whether___. Scientists believe that___. What if we discovered that___? I'm fascinated by the mystery of___.",
    "核心词汇：universe, ocean depths, ancient civilization, quantum physics, hypothesis, evidence, mystery + explorer, discovery, phenomenon",
    "语法重点：宾语从句综合（that/whether/if）；Scientists believe/suggest/claim that___；What if___（假设性问题）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "No one knows for certain whether there is life beyond Earth. Scientists believe that there might be planets like ours. I'm fascinated by the mystery of the universe.", "能用宾语从句表达科学探索中的不确定性"],
    ["Let's learn", "探索词汇：universe/ocean depths/ancient civilization/hypothesis/evidence/phenomenon + explorer/discovery", "能认读科学探索词汇"],
    ["Mystery Files讨论", "讨论未解之谜：宇宙生命/深海生物/古文明密码", "能用英语讨论科学谜题，表达假设和推测"],
    ["语法重点", "宾语从句综合：Scientists believe that___/I wonder whether___/No one knows if___", "能综合使用多种宾语从句结构表达科学观点"],
    ["My Exploration Report写作", "写一篇关于未知领域的探索报告", "能用英语写有证据支撑的科学探索报告"]
  ],
  keyPoints: [
    "不确定性的语言表达：No one knows for certain whether___/Scientists suggest that___/It is possible that___——科学的本质是在不确定中寻找证据；这些表达让学生感知「知识是暂时的」的科学精神",
    "宾语从句的认知功能：「I believe that___」「I wonder whether___」「No one knows if___」——不同的宾语从句引导词表达不同程度的确定性；从that（比较确定）到whether/if（不确定）——语言形式映射认知态度",
    "What if的想象力激发：What if we discovered that ancient Egyptians had more advanced technology than we thought? What if the ocean is home to intelligent creatures?——What if问句打开无边界的科学想象，英语成为探索的语言",
    "探索与谦逊的精神：Scientists don't say 'I know'. They say 'The evidence suggests'. This humility makes science trustworthy.——引导学生用「建议性」而非「断言性」的语言表达科学观点，培养认识论上的谦逊"
  ],
  difficulties: [
    "难点一：that vs whether/if的确定性区分——believe that（比较确定）vs wonder whether（不确定）；通过语境判断：「我99%确定」用that，「我不确定」用whether/if",
    "难点二：宾语从句的时态一致性——Scientists discovered that water existed on Mars（不是exists）；主句过去时时，从句时态回退；不做过度要求，通过大量例句建立语感",
    "难点三：phenomenon /fɪˈnɒmɪnən/（现象）、hypothesis /haɪˈpɒθɪsɪs/（假设）的发音和拼写——六年级最具挑战的词汇；词根帮助：hypo（在下面）+thesis（命题）=初步命题"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["探索话题变成背科学事实", "花大量时间讲宇宙/深海知识，忽视英语表达", "科学知识是激发语言的背景；每个科学事实都转化为英语宾语从句：「Scientists recently discovered that___. This means that___」——知识服务于语言"],
    ["宾语从句过度区分", "花大量时间区分that/whether/if的细微区别，学生负担重", "简化原则：确定的事实用that，不确定的问题用whether；掌握这两条，其余语感慢慢建立——重点是使用不是规则背诵"],
    ["未解之谜被当作事实讲", "把「外星人存在」「百慕大三角」当事实教，学生无法区分证据和猜测", "科学思维的关键：「Is this a FACT or a HYPOTHESIS? What EVIDENCE do we have?」——批判性区分事实和猜测是最重要的科学语言能力", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Mystery Files神秘档案", "用宾语从句表达对未解之谜的推测", "5个未解之谜档案（宇宙暗物质/深海巨兽/玛雅消失/月球起源/大脑意识）；每组选一个讨论：「Scientists believe that___. However, no one knows for certain whether___」——神秘感驱动语言输出", "20分钟"],
    ["What If星球辩论", "用What if___假设性结构进行科学想象讨论", "辩题：What if we discovered intelligent life on another planet? 分正反：「If that happened, I think___because___」；追问：「But what if they were hostile?」——假设链激发连续表达", "18分钟"],
    ["我的探索报告", "综合运用科学语言写探索报告", "选择一个未知领域；报告结构：What is known（Scientists believe that___）→What is unknown（No one knows whether___）→My hypothesis（I think that___because___）；展示汇报——科学报告格式训练", "20分钟"]
  ],
  demoScriptTitle: "Unit 4 神秘档案+宇宙探索讨论教学示范",
  demoScriptSteps: [
    "探索导入（5分钟）：「Here is a question that even the world's greatest scientists cannot answer: Are we alone in the universe? What do YOU think?」让学生先说中文或简单英语——先激发curiosity，再给语言工具。",
    "词汇建立（7分钟）：探索词汇图卡：universe/hypothesis/evidence/phenomenon；「Scientists use EVIDENCE to support HYPOTHESES. Without evidence, it's just a guess.」——词汇在科学思维框架中建立。",
    "宾语从句综合（8分钟）：「How do scientists talk? They don't say 'I know'. They say 'Evidence suggests that___' or 'It is possible that___'.」板书三种确定程度：Scientists proved that___（确定）/ Scientists believe that___（较确定）/ No one knows whether___（不确定）",
    "神秘档案活动（10分钟）：各组分配神秘档案；讨论并用宾语从句汇报：「Scientists believe that___. However, no one knows for certain whether___. My hypothesis is that___」——科学语言在真实讨论中运用。",
    "What if提问（5分钟）：「What if you were the scientist who discovered life on another planet? What would you say? What EVIDENCE would you need?」——想象的挑战收官。"
  ],
  storyHooks: [
    "「宇宙中最孤独的问题」：「If you sent a message into space and it reached an alien civilization in 200 years, what would you want to say?」——科学想象与人类存在感的交汇。",
    "「最深的地方」：「The deepest part of the ocean is deeper than Everest is tall. We know less about the ocean floor than we know about the surface of Mars. Why do you think we explore space more than the ocean?」——探索优先级的思考。",
    "「你最想解开的谜」：「If you could know the answer to ONE of the world's greatest mysteries, which would you choose? What question keeps you awake at night?」——个人好奇心的最深处。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Scientists believe/suggest that___", "神秘档案讨论", "能用宾语从句表达科学观点"],
    ["No one knows whether/if___", "探索报告写作", "能用whether/if宾语从句表达科学不确定性"],
    ["What if___（假设性思考）", "星球辩论", "能用What if提出科学假设性问题"],
    ["探索词汇8个", "档案活动+图卡", "能认读并使用8个科学探索词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["宾语从句综合", "能准确使用that/whether三种宾语从句，确定性层次清晰", "能使用that和whether，基本正确", "能使用believe that___", "宾语从句困难"],
    ["科学探索词汇", "能认读8个词汇，结合科学语境使用", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["科学报告", "能写结构完整的探索报告，知与未知清晰区分", "能写3句，有已知和未知内容", "能写2句科学观察", "写作困难"],
    ["批判思维", "能区分事实、推测和假设，语言选择准确", "能区分基本事实和猜测", "能识别明显的科学事实", "思维区分困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "探索词汇+未知世界导入+好奇心激发", "能认读词汇，建立科学探索意识"],
    ["第2课时", "宾语从句综合（that/whether/if）+确定性层次", "能根据确定程度选择宾语从句类型"],
    ["第3课时", "神秘档案活动+科学语言运用", "能用科学语言讨论未解之谜"],
    ["第4课时", "What if假设思考+星球辩论", "能用What if构建科学想象讨论"],
    ["第5课时", "综合复习+探索报告写作", "综合运用宾语从句写科学探索报告"],
    ["第6课时", "单元检测+探索报告展示", "检测听说读写，展示科学探究思维"]
  ],
  transitionNote: "Unit 5（Languages & Communication）：话题转向语言与沟通（Languages & Communication）；词汇：dialect/bilingual/translation/body language/tone + multilingual/nuance/context；句型：Language is more than just words. The way we communicate shows___. Being able to speak a language means___；语法：综合复习所有主要语法点；从探索外部世界回到探索语言本身，用英语思考语言的本质是六年级英语的元认知高峰。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册六年级英语_Unit4_探索未知宇宙_教材解析.docx", buf); console.log("Done: 英语六下Unit4"); });
