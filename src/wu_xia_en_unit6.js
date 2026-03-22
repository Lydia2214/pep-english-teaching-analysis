const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: Arts & Music — 艺术与音乐",
  subtitle: "人教版（PEP）小学英语五年级下册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "五年级下册收官单元：艺术与音乐的语言表达；使役动词（make/let）在审美感受中自然出现；这是全学期语言积累最丰富的一个单元",
  overviewItems: [
    "核心话题：艺术与音乐（Arts & Music）",
    "核心句型：___ composed ___ in ___. This music makes me feel ___. Art can express emotions that words cannot. I think art is important because ___.",
    "核心词汇：symphony, opera, folk music, jazz, abstract art, sculpture, composer, conductor + Beethoven, Mozart, traditional Chinese music",
    "语法重点：使役动词（make + sb + feel/think/do）；Art makes me feel___；that/which引导定语从句初步"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Beethoven composed the Fifth Symphony. It's powerful music. It makes me feel excited and strong. Music can express what words cannot.", "能用make sb feel描述艺术作品的情感效果"],
    ["Let's learn", "音乐流派词汇：symphony/opera/folk music/jazz + 著名作曲家：Beethoven/Mozart/黄河大合唱", "能认读艺术音乐词汇，了解中外著名作品"],
    ["Art Gallery活动", "观看/聆听艺术作品，用英语描述情感反应", "能用英语表达对艺术作品的情感体验"],
    ["语法重点", "make/let + sb + 动词原形；定语从句（that/which）初步感知", "能用使役结构描述艺术对情感的影响"],
    ["My Favourite Art写作", "写一篇「我最喜欢的艺术形式」短文", "能用英语表达艺术偏好及理由"]
  ],
  keyPoints: [
    "艺术作品的情感语言：音乐/绘画可以表达语言无法准确描述的情感；Art makes me feel something that I can't put into words.——这个观点让学生理解艺术的独特价值，也让他们用英语探索情感词汇（peaceful/excited/nostalgic/melancholy）",
    "make sb feel的使役结构：This music makes me feel happy. Art makes people think about life.——make + 宾语 + 动词原形/形容词是高频实用结构；在艺术情感语境中自然习得，比语法练习更有效",
    "中国音乐的英语表达：《黄河大合唱》is a famous Chinese choral work. It was composed by Xian Xinghai. It expresses the Chinese people's love of their homeland.——用英语讲中国音乐故事，既有文化传承，又有语言训练",
    "五年级收官的语言丰收：这一学年学生从基础句型走向复杂表达；艺术话题让学生的情感词汇、观点表达、文化意识都得到充分展示——用艺术作为语言总结是有意义的选择"
  ],
  difficulties: [
    "难点一：情感词汇的细分——happy/sad太笼统；引导学生使用：excited/peaceful/powerful/melancholy/nostalgic——情感词汇的精细化是语言发展的标志",
    "难点二：定语从句初步（This is a song that makes me think of home）——学生感知that引导的定语从句；不需要讲语法规则，只需大量例句输入让学生感知结构",
    "难点三：音乐词汇的发音：symphony /ˈsɪmfəni/；conductor /kənˈdʌktər/；composed /kəmˈpəʊzd/——音节复杂；分音节练习，结合视频看指挥家的动作帮助记忆"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["艺术课代替英语课", "播放大量音乐但英语输出时间很少", "音乐是媒介，语言是目标；每次欣赏后立即用英语回应：「Write down 3 words that describe how you feel.」——输入后必须有语言输出"],
    ["情感表达停留在happy/sad", "所有音乐都是「It makes me feel happy」或「It makes me feel sad」", "提供情感词汇菜单：「Is it peaceful? Powerful? Mysterious? Nostalgic?」——词汇扩展改变情感表达的深度"],
    ["忽视中国艺术的英语表达", "只讲西方古典音乐（Beethoven/Mozart），不讲中国音乐", "黄河大合唱/二胡/古琴——这些都值得用英语介绍；让学生用英语表达对自己文化的热爱和理解", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["盲听情感描述", "用英语表达对音乐的情感体验", "播放3段不同风格音乐（古典/爵士/中国民乐），学生闭眼听后写3个情感词；分享：「This music makes me feel___because___」——音乐即情感，情感即语言", "15分钟"],
    ["艺术品配音", "用make sb feel描述艺术作品的情感效果", "展示6张著名画作（梵高/齐白石/毕加索），学生选择一幅写配音文字：「This painting makes me feel___. I think the artist wanted to___」——视觉艺术激发语言", "18分钟"],
    ["My Favourite Art展览", "综合运用本单元语言表达艺术偏好", "每人介绍「我最喜欢的艺术形式」：音乐/绘画/舞蹈/文学；用模板：「I love___ because it makes me feel___. My favourite___ is___by___. It's about___」——全学期语言能力的综合展示", "18分钟"]
  ],
  demoScriptTitle: "Unit 6 盲听情感体验+艺术品配音教学示范",
  demoScriptSteps: [
    "艺术导入（5分钟）：「Before we start, I need you to CLOSE YOUR EYES.」播放贝多芬《命运交响曲》开头（10秒）；「What did you feel? What did you SEE in your mind?」学生用中文或英语描述——感官体验打开艺术话题。",
    "词汇建立（7分钟）：展示情感词汇卡：peaceful/powerful/mysterious/exciting/melancholy；每个词配一段对应音乐片段；学生听音乐举词卡——听觉与词汇的连接建立。",
    "make sb feel引入（8分钟）：「Beethoven's music is powerful. It MAKES me FEEL strong and determined.」板书：make + sb + feel + 形容词；让学生用相同结构描述刚才听到的音乐——从感受到语言。",
    "艺术品配音（10分钟）：展示梵高《星夜》；「Look at this painting. What do you feel? Write it down: This painting makes me feel___ because I see___」；小组分享——视觉艺术的语言化。",
    "收官回顾（2分钟）：「This is our last unit of Grade 5. You've learned English through sports, history, science, music, and art. What's YOUR favourite topic? What makes YOU feel most excited about English?」——全学年反思收官。"
  ],
  storyHooks: [
    "「音乐改变了你的心情吗？」：「Think of a time when music changed how you felt. Were you sad and then happy? Nervous and then calm? Music has that power.」——个人经历连接艺术话题。",
    "「如果你是作曲家」：「If you could compose a piece of music for China right now, what would it sound like? Peaceful? Powerful? Modern? What emotions would you want people to feel?」——创意想象与文化认同。",
    "「艺术和语言哪个更有力量？」：「Some things can only be said in music. Some things can only be said in words. What can art express that language cannot?」——哲学辩题触发深度思考。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["make/let + sb + feel/think___", "盲听情感描述+配音活动", "能用使役结构描述艺术的情感效果"],
    ["___composed___in___", "艺术家介绍", "能用过去时描述艺术家和作品"],
    ["情感形容词8个（精细化）", "音乐情感配对", "能用精细化情感词汇表达艺术感受"],
    ["Art/Music makes me feel___because___", "艺术展览介绍", "能用英语完整表达艺术偏好和理由", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["使役结构", "能准确使用make/let + sb + feel/think，形容词丰富", "能基本正确使用，形容词一般", "能使用make me feel___", "结构使用困难"],
    ["艺术词汇", "能认读艺术音乐词汇，能说出代表作品", "能认读6-7个词汇", "能认读4-5个核心词汇", "词汇掌握少于4个"],
    ["情感表达", "能用3个以上精细化情感词汇描述艺术感受", "能使用2个精细化情感词汇", "能说出happy/sad以外的1个情感词", "情感表达单一"],
    ["艺术介绍写作", "能写3句以上，有艺术作品+情感+理由，内容具体", "能写3句，有基本内容", "能完成2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "艺术音乐词汇+情感词汇扩展+盲听体验", "能认读艺术词汇，用情感词汇描述感受"],
    ["第2课时", "make/let + sb + feel引入+著名作曲家介绍", "能用使役结构描述艺术的情感效果"],
    ["第3课时", "中国音乐（黄河大合唱/二胡）英语介绍+文化表达", "能用英语介绍中国音乐文化"],
    ["第4课时", "艺术品配音活动+综合语言输出", "能用英语描述视觉艺术作品的情感"],
    ["第5课时", "综合复习+My Favourite Art展览准备", "综合运用本单元和全学期语言能力"],
    ["第6课时", "单元检测+艺术展览展示+五年级英语收官", "检测听说读写，庆祝五年级英语学习成果"]
  ],
  transitionNote: "六年级上册（Grade 6 Semester 1）：进入小学英语最高年级；话题进入更抽象的层面（梦想/环境/科技/社会）；语法：综合运用所有已学时态；阅读篇幅和词汇量显著提升；写作要求从句子扩展到段落；六年级是小学到初中的桥梁期，英语综合运用能力和学习自主性的培养是核心目标。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册五年级英语_Unit6_艺术音乐表达_教材解析.docx", buf); console.log("Done: 英语五下Unit6"); });
