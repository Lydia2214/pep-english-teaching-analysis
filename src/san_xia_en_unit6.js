const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: My Favourite Festival — 节日与文化",
  subtitle: "人教版（PEP）小学英语三年级下册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "三年级下册收官单元；节日话题情感最深厚，文化价值最突出；中外节日对比让学生成为中国文化的英语代言人；以文化自豪感收官，激励下一学年的学习",
  overviewItems: [
    "核心话题：中外节日（Festivals）的认识、庆祝方式与文化内涵",
    "核心句型：What's your favourite festival? When is it? How do you celebrate it? We___ during ___.",
    "核心词汇：Spring Festival, Dragon Boat Festival, Mid-Autumn Festival, Christmas, Halloween, Easter + make dumplings/watch fireworks/eat mooncakes/go trick-or-treating",
    "自然拼读：辅音组合结尾 -nd/-nt/-st/-sk — hand/plant/best/desk/sand/tent/fast/mask"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "My favourite festival is Spring Festival. We make dumplings and watch fireworks.", "能介绍最喜欢的节日及庆祝方式"],
    ["Let's learn", "节日词汇：Spring Festival/Dragon Boat/Mid-Autumn/Christmas/Halloween/Easter", "能听说认读6个中外节日名称"],
    ["Let's read", "中外节日对比短文：Festivals Around the World", "能理解节日文化对比短文，建立跨文化意识"],
    ["自然拼读辅音组合结尾", "-nd/-nt/-st/-sk结尾辅音组合拼读", "能拼读含-nd/-nt/-st/-sk结尾的单词"],
    ["文化大使节日展示", "用英语向「外国朋友」介绍中国节日", "能完整介绍中国传统节日，展现文化自豪感"]
  ],
  keyPoints: [
    "中国节日词汇的英语化：Spring Festival（春节）/ Dragon Boat Festival（端午节）/ Mid-Autumn Festival（中秋节）——这些是中国传统节日的英语表达；让学生成为中国文化的英语介绍者，而不只是西方文化的接受者",
    "How do you celebrate it?的实践性：节日庆祝方式是最具体的文化内容——We make dumplings. We eat mooncakes. We watch the dragon boat race.——动词+节日特色食物/活动的组合，让文化通过行动来表达",
    "中外节日的文化平等性：Christmas和Spring Festival同样重要；Halloween和Dragon Boat Festival都有独特意义；教学要避免西方节日「更高级」的隐性偏见——所有文化的节日都值得了解和尊重",
    "辅音结尾组合的拼读：hand/plant/best/desk中，-nd/-nt/-st/-sk是单词末尾的辅音组合；学生往往读得很清楚开头但含糊结尾；专项训练收尾辅音的清晰度"
  ],
  difficulties: [
    "难点一：Mid-Autumn Festival是三个词的复合节日名；Dragon Boat Festival也是；这些长名称对三年级有挑战；通过重复和歌曲帮助记忆，不要求马上完美拼写",
    "难点二：celebrate /ˈselɪbreɪt/ 四音节——cel-e-brate；这是三年级会接触到的较长词汇；用「庆祝」的热闹感来帮助记忆发音",
    "难点三：结尾辅音组合-nd/-nt的发音——hand中的d和plant中的t往往被省略；强调「单词末尾要发完整」——用「轻轻敲桌子」来提示末尾爆破音"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["节日教学以西方节日为主", "Halloween/Christmas占大量时间，中国节日一带而过", "明确主次：中国节日是本单元的主体；Spring Festival/Dragon Boat/Mid-Autumn是核心词汇，详讲；西方节日是文化扩展，了解即可"],
    ["节日词汇没有文化内涵", "只教节日名称，没有介绍节日背后的故事和意义", "每个节日配一个简短的「节日故事」：端午节——屈原的故事；中秋节——嫦娥奔月——故事让词汇有了灵魂"],
    ["文化大使展示流于形式", "学生读几句课本上的节日介绍，没有个人投入", "要求学生用自己的真实经历：「Last Spring Festival, I made dumplings with my grandma. It was fun!」——个人经历让文化介绍有温度", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["节日知识问答", "在竞争中巩固节日词汇和文化知识", "准备节日相关问题：「Which festival involves eating mooncakes?」「Which festival has dragon boat races?」学生抢答——竞争激发文化知识记忆", "12分钟"],
    ["我是中国文化大使", "用英语完整介绍中国节日，建立文化自豪感", "每人选一个中国传统节日，准备2分钟介绍（名称/时间/庆祝活动/食物）；面对「外国朋友」（同学）介绍；评选「最佳文化大使」", "20分钟"],
    ["节日对比表", "系统比较中外节日，建立跨文化理解", "制作对比表格：节日名称/国家/时间/庆祝方式/特色食物；填写中外各3个节日；讨论相同点（都有special food! 都有家人聚在一起！）——文化共性发现", "15分钟"]
  ],
  demoScriptTitle: "Unit 6 节日词汇+文化大使展示教学示范",
  demoScriptSteps: [
    "节日图片导入（5分钟）：展示春节烟花/端午龙舟/中秋月亮的图片，不说英语，让学生感受节日的情感温度；然后：「These are OUR festivals. How do we say them in English?」——情感导入激活文化认同。",
    "节日词汇教学（8分钟）：逐一出示节日图卡：「This is Spring Festival. When is it? In January or February. What do we do? We make dumplings, wear new clothes, watch fireworks!」——词汇和文化同步；对比「What about Halloween?」",
    "How do you celebrate?引入（7分钟）：「I ask you: How do you celebrate Spring Festival?」如果学生回答中文，帮助转化成英语：「OK, so you make dumplings. In English: We make dumplings during Spring Festival!」——从母语出发，过渡到英语。",
    "文化大使展示准备（7分钟）：「Now you'll be Cultural Ambassadors for China! Pick ONE Chinese festival. Tell a foreign friend: What is it? When is it? How do you celebrate?」给2分钟准备。",
    "收官庆典（3分钟）：「This is our last unit of Grade 3. You've learned SO much English!」简短回顾三年级下册所有话题；「Next year, we'll go even further!」——收官的鼓励。"
  ],
  storyHooks: [
    "「节日的英语旅行」：「Chinese dumplings are now loved worldwide. In many cities, people celebrate Spring Festival even if they're not Chinese. Our culture is spreading!」——中国文化全球化的自豪感。",
    "「节日的意义是什么」：「Why do we have festivals? Is it just about food and celebrations?」引导学生思考节日的深层意义——家人团聚、感恩、记忆传统——文化的精神核心。",
    "「发明一个节日」：「If you could create a NEW festival, what would it celebrate? When would it be? What would people do?」——创意节日设计激发语言想象力。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["节日词汇6个（中外）", "节日问答竞赛", "能听说认读6个中外节日名称"],
    ["节日庆祝活动词汇", "文化大使介绍", "能用英语描述主要节日庆祝方式"],
    ["How do you celebrate___?", "真实节日经历分享", "能询问和描述节日庆祝方式"],
    ["自然拼读-nd/-nt/-st/-sk结尾", "hand/best/desk单词练习", "能准确发出结尾辅音组合", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["节日词汇", "能准确听说认读6个节日词汇，并说出节日时间", "能掌握4-5个节日词汇", "能掌握3个核心节日词汇", "少于3个"],
    ["节日庆祝描述", "能完整描述一个节日（名称/时间/活动/食物）", "能描述名称和主要活动", "能说出节日名称和1个活动", "描述困难"],
    ["文化大使表现", "能自信流利地向他人介绍中国节日，文化自豪感明显", "能介绍节日，基本流利", "能参与介绍", "表达困难"],
    ["结尾辅音拼读", "能准确发出-nd/-nt/-st/-sk结尾，清晰完整", "能发出大多数结尾辅音", "能发出部分结尾辅音", "结尾发音困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "中国节日词汇（Spring Festival/Dragon Boat/Mid-Autumn）+节日文化故事", "能说出3个中国节日及庆祝方式"],
    ["第2课时", "西方节日（Christmas/Halloween/Easter）+中外节日文化比较", "能说出3个西方节日，进行文化对比"],
    ["第3课时", "How do you celebrate___?+节日庆祝表达+文化大使准备", "能用英语描述节日庆祝方式"],
    ["第4课时", "辅音结尾组合-nd/-nt/-st/-sk自然拼读", "能准确发出结尾辅音组合"],
    ["第5课时", "综合复习+节日对比表制作", "综合运用节日词汇和文化表达"],
    ["第6课时", "文化大使展示+三年级下册英语学习收官", "检测听说读写，以文化自豪感收官"]
  ],
  transitionNote: "四年级上册（Grade 4 Semester 1）：英语学习进入中年级阶段；语言特征：比较级/最高级出现（bigger/biggest）；时态扩展（一般过去时初步接触）；阅读文本变长；写作开始有段落意识；话题：校园生活/交通/食物营养/身体健康/自然科学；四年级是小学英语由「积累」向「运用」转变的关键年级，语言能力的整合和输出是教学重点。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册三年级英语_Unit6_节日文化跨文化_教材解析.docx", buf); console.log("Done: 英语三下Unit6"); });
