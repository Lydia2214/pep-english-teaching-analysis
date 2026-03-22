const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: Around the World — 环游世界",
  subtitle: "人教版（PEP）小学英语五年级上册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级上册第二单元：世界地理与旅行经历；现在完成时表旅行经历是语法核心；文化多样性的探索激发学生的全球视野",
  overviewItems: [
    "核心话题：世界地理与旅行经历（World Geography & Travel Experiences）",
    "核心句型：Have you ever been to___? I've been to___. It's famous for___. In___, people usually___. What a wonderful place!",
    "核心词汇：continent, landmark, capital, culture, tradition, diverse, unique + heritage, ancient, modern",
    "语法重点：现在完成时（Have you ever been to___?）表旅行经历；What a + 形容词 + 名词的感叹句"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Have you ever been to the Great Wall? Yes, I've been there twice! It's amazing. What about you? I've never been there, but I'd love to go.", "能用现在完成时问答旅行经历"],
    ["Let's learn", "世界地理词汇：continent/landmark/capital + 著名景点：Eiffel Tower/Great Barrier Reef/Machu Picchu", "能认读世界地理词汇和著名地标"],
    ["World Travel Survey", "调查同伴的旅行经历，统计班级去过的地方", "能用现在完成时进行旅行经历调查"],
    ["语法重点", "Have you ever been to___?和I've been to___的使用；never/ever/twice/many times的频率词", "能正确使用现在完成时询问和描述旅行经历"],
    ["Travel Blog写作", "写一篇旅行博客文章", "能用现在完成时写旅行经历博客"]
  ],
  keyPoints: [
    "Have you ever been to___的「人生经历」感：这个问句问的是「你的一生中有没有去过」——ever强调终身视角；I've been there twice说明「我有这个经历，而且去了两次」；经历型现在完成时与学生的旅行记忆自然连接",
    "It's famous for的万能结构：The Great Wall is famous for its length. Japan is famous for its cherry blossoms. Egypt is famous for pyramids.——这个句型适用于任何地方，是描述世界的高效工具",
    "What a + 形容词 + 名词的感叹：What a beautiful city! What an amazing view!——感叹句让旅行描述有了情感温度，超越单纯的信息描述",
    "旅行经历的想象性补充：大多数学生没有出过国，Have you been to Paris?对他们是假想问题；引导用「我想去」的表达：I've never been there, but I'd love to because___ ——想象性参与也是真实的语言运用"
  ],
  difficulties: [
    "难点一：I've been to vs I went to的区别——been to表示经历（不强调时间），went to表示过去的具体事件（通常有时间点）；通过语境对比：「Have you been to Beijing?」(经历)vs「When did you go to Beijing?」(具体时间)",
    "难点二：ever/never在现在完成时中的位置——放在have/has之后、过去分词之前：I have NEVER been to Paris；Have you EVER been to Japan?；通过大量例句建立语序习惯",
    "难点三：What a/an的冠词选择——形容词以元音开头用an（What an amazing place!），辅音开头用a（What a beautiful city!）；通过歌谣和示例句输入建立语感"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["旅行词汇脱离真实地理背景", "只背landmark/continent等词，不了解对应的真实地点", "每个地理词汇配真实图片和有趣事实：「The Amazon Rainforest produces 20% of the world's oxygen!」——知识让词汇有了记忆价值"],
    ["旅行调查问题太简单", "Survey只问「Have you been to Beijing?」，缺乏追问", "加入追问：「When? How many times? What did you like most?」——完整的旅行对话比单一问答更有价值"],
    ["忽视没有旅行经历的学生", "有些学生从未出省，被旅行话题排除在外", "重新定义「旅行」：你去过的最远的地方是哪里？你最想去的地方是哪里？Why?——让所有学生都有话说", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["世界旅行家问卷调查", "在真实情境中使用现在完成时问答旅行经历", "学生在全班做调查：Have you ever been to___?；统计结果：「15 students have been to Beijing. 3 students have been to Shanghai.」——调查产生真实的数据，数据产生真实的报告", "15分钟"],
    ["梦想旅行目的地", "用It's famous for描述梦想目的地", "每人选梦想目的地；制作旅行海报：「I want to go to___ because it's famous for___」；在班内举办「梦想旅行展览」——梦想有了语言形式", "18分钟"],
    ["Travel Blog写作", "综合运用现在完成时和旅行词汇", "博客结构：「I have been to___. It was amazing. It is famous for___. I would love to visit___ next because___」——写作整合所有本单元语言", "18分钟"]
  ],
  demoScriptTitle: "Unit 2 世界旅行问卷+梦想目的地教学示范",
  demoScriptSteps: [
    "旅行导入（5分钟）：「Quick show of hands: How many of you have been outside your home city? How many have been to another province? Another country?」——真实经历数据打开旅行话题。",
    "词汇建立（7分钟）：世界地图+地标图片：Eiffel Tower/Great Wall/Colosseum/Taj Mahal；每个地标：「It's in___ and it's famous for___」——词汇在真实地理背景中建立。",
    "现在完成时引入（8分钟）：「I have a question about your LIFE EXPERIENCE. Have you EVER been to___?」示范回答：「I've been to Beijing twice! It was incredible.」板书Have you ever/I've been——旅行经历自然引出时态。",
    "世界旅行调查（10分钟）：学生起立走动，调查全班：「Have you ever been to___?」记录结果；汇报：「___ students have been to Beijing」——调查数据产生真实的汇报语言。",
    "梦想目的地（5分钟）：「Now let's talk about where you WANT to go. I've never been to___, but I'd love to go because it's famous for___」——想象性表达让所有学生参与。"
  ],
  storyHooks: [
    "「中国的世界遗产」：「China has more UNESCO World Heritage Sites than almost any country — 57 cultural and natural wonders! Have you visited any of them?」——文化自豪感激发旅行话题热情。",
    "「旅行改变人生」：「Mark Twain said: Travel is fatal to prejudice. What do you think he meant? Can learning about other places change how you think?」——旅行的精神价值。",
    "「最偏远的地方」：「Point Nemo is the most remote place on Earth — 2,700 km from the nearest land. Have you ever wondered what it feels like to be completely alone?」——探索欲的激发。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["Have you ever been to___? I've been to___", "旅行调查活动", "能用现在完成时问答旅行经历"],
    ["It's famous for___", "梦想目的地展览", "能用It's famous for描述地方特色"],
    ["What a/an + 形容词 + 名词", "旅行博客写作", "能用感叹句表达旅行惊叹"],
    ["地理词汇8个", "地图标注+图卡", "能认读并使用8个世界地理词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["现在完成时经历", "能准确使用Have you ever been/I've been，ever/never正确", "能基本正确使用，偶有错误", "能使用I've been to___", "时态使用困难"],
    ["地理词汇", "能认读8个词汇，结合真实地点使用", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["旅行描述", "能描述3个地方，It's famous for使用丰富", "能描述2个地方", "能描述1个地方", "描述困难"],
    ["写作", "能写旅行博客3句以上，时态正确，内容具体", "能写3句，基本完整", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "世界地理词汇+著名地标图片+旅行经历导入", "能认读地理词汇，建立全球地理意识"],
    ["第2课时", "Have you ever been to___?引入+I've been to___回答", "能用现在完成时询问和描述旅行经历"],
    ["第3课时", "It's famous for___+What a感叹句+旅行描述", "能描述地方特色，表达旅行感受"],
    ["第4课时", "世界旅行问卷调查+数据汇报", "能进行旅行经历调查并汇报结果"],
    ["第5课时", "综合复习+梦想目的地展览", "综合运用旅行词汇和现在完成时"],
    ["第6课时", "单元检测+Travel Blog展示", "检测听说读写，展示旅行主题写作"]
  ],
  transitionNote: "Unit 3（Science Discoveries）：话题转向科学发现（Science Discoveries）；词汇：gravity/electricity/microscope/DNA/experiment + hypothesis/evidence/discovery；句型：Scientists have discovered that___. ___ was discovered by___. This changed the world because___；语法：现在完成时与被动语态的综合运用；从旅行世界到探索科学，现在完成时在发现与发明的叙述中深化。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册五年级英语_Unit2_环游世界旅行_教材解析.docx", buf); console.log("Done: 英语五上Unit2"); });
