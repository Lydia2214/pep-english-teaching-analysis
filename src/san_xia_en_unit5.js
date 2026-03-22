const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: My Daily Routine — 每日作息进阶与精确时间",
  subtitle: "人教版（PEP）小学英语三年级下册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "二年级学过o'clock，三年级引入quarter past/half past等精确时间表达；作息词汇扩展到清晨细节；时间表达的精确化是语言成熟度的重要标志",
  overviewItems: [
    "核心话题：每日作息（Daily Routine）的精确时间描述",
    "核心句型：What time do you ___? I ___ at half past seven. It takes me ___ minutes to ___.",
    "核心词汇：brush teeth, take a shower, do exercise, make breakfast, pack bag + quarter past/half past/quarter to",
    "自然拼读：双元音 oa/ow/oe — boat/coat/road；snow/flow/grow；toe/hoe/foe"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "What time do you brush your teeth? At quarter past seven. It takes 2 minutes.", "能精确说出作息时间并描述所需时长"],
    ["Let's learn", "清晨作息：brush teeth/take a shower/do exercise/make breakfast/pack bag", "能听说认读5个清晨作息词汇"],
    ["Let's read", "Sam的清晨作息时间表短文", "能理解精确时间表达的作息短文"],
    ["自然拼读双元音", "oa/ow/oe的双元音拼读", "能拼读oa/ow/oe组合的单词"],
    ["My Morning Routine制作", "制作个人清晨时间表，用精确时间描述", "能用精确时间表达完整描述清晨作息"]
  ],
  keyPoints: [
    "quarter past/half past/quarter to的系统理解：7:15=quarter past seven；7:30=half past seven；7:45=quarter to eight——这三种表达涉及「以小时为参照」的时间观念；用钟面图形可视化：把钟面分成四等分，四分之一=quarter，一半=half",
    "It takes me___minutes/hours to___：这个句型描述「花多长时间」——时间的量化表达；联系学生真实生活「It takes me 20 minutes to walk to school.」——真实的时间经历让句型有意义",
    "清晨作息的细节化：brush teeth / take a shower / do exercise——二年级只教了get up/have breakfast；三年级细化到清晨的每个环节；这些细节性词汇让作息描述更加完整和真实",
    "oa/ow/oe的拼读规律：boat/snow/toe都发/əʊ/音；这个音与o_e（home/bone）的/əʊ/相同，但拼写方式不同——英语拼写的多样性需要通过足量输入来感知"
  ],
  difficulties: [
    "难点一：quarter to的「倒计时」逻辑——7:45是「差15分到8点」，中文说法是「7点45分」，英语说法是「差15分到8点钟（quarter to eight）」；时间参照点的切换需要多练习",
    "难点二：It takes me___的句型结构——It（非人称主语）takes（花费）me（受益者）___；这个结构对三年级有一定难度；作为整体短语记忆：「It takes me___」",
    "难点三：ow有两个发音——snow中/əʊ/ vs cow中/aʊ/；三年级先专注snow/flow/grow的/əʊ/；告知学生同一个拼写可能有不同发音（英语的复杂性）"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["精确时间只在钟面纸上练", "用工作纸填写时间，但不能说出时间", "每节课用教具钟随机拨时间，学生立刻说出：「Quarter past six!」——口语时间表达优先于书写"],
    ["It takes me___当做写作练习", "让学生写「It takes me___minutes to___」但学生不理解句子的意义", "先问真实问题：「How long does it take you to brush your teeth?」学生回答1分钟/2分钟；再教句型——真实数据让句型有意义"],
    ["忽视清晨作息的健康意义", "只教词汇，没有讨论这些作息习惯的健康价值", "讨论：「Why is it important to brush your teeth? To exercise? 」——英语课中的健康教育，提升词汇学习的意义感", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["钟面时间大挑战", "快速掌握quarter past/half past/quarter to", "教师用教具钟拨时间，学生抢答；重点练习7:15（quarter past seven）/ 7:30（half past seven）/ 7:45（quarter to eight）——竞争提升反应速度", "10分钟"],
    ["清晨时间表制作", "综合运用精确时间和清晨作息词汇", "每人制作清晨时间表（6:00-8:00）；每个时间点填入作息活动；用精确时间写：「I brush my teeth at quarter past seven. It takes me 3 minutes.」", "20分钟"],
    ["我的清晨vs你的清晨", "真实交流作息信息，发现相同与不同", "两人互相介绍清晨时间表；找到相同点（We both take a shower at___）和不同点（You get up earlier than me!）——真实比较激发交流", "15分钟"]
  ],
  demoScriptTitle: "Unit 5 精确时间钟面教学+清晨时间表制作示范",
  demoScriptSteps: [
    "时间复习（5分钟）：出示教具钟，拨到整点：「What time is it? It's 7 o'clock!」——复习二年级的o'clock；「Now, what about THIS?」拨到7:30，制造悬意。",
    "Half past教学（5分钟）：「The minute hand is in the MIDDLE—that's HALF!」「7:30 = half past seven!」让学生感受「半个小时」的意义；拨几个half past时间，学生说。",
    "Quarter past / to（8分钟）：「The clock face has FOUR quarters. 」画钟面四等分；「7:15 = first quarter = quarter PAST seven.」「7:45 = last quarter = quarter TO eight.」——用钟面可视化quarter概念。",
    "清晨作息连接（5分钟）：「When do you brush your teeth?」学生说时间；「It takes me 2 minutes!」教It takes me___；让学生说自己的时间：「It takes me 5 minutes to get dressed.」",
    "时间表制作（7分钟）：分发时间表模板（6:00-8:00每15分钟一格）；学生填写自己的清晨时间表；完成后互相分享——成果物收官。"
  ],
  storyHooks: [
    "「最早起床的人」竞赛：「Who wakes up earliest in our class? What time?」——收集真实数据；「5:30?! That's VERY early! Quarter past five!」——真实作息激活时间词汇。",
    "「时间是怎么发明的」：「Before clocks, people used the sun to tell time. The first mechanical clocks were made about 700 years ago.」——时间计量的历史，给时间词汇一个宏观背景。",
    "「效率与习惯」：「If it takes you 5 minutes to brush your teeth twice a day, that's 10 minutes a day, 60 hours a year just for teeth brushing!」——时间的积累让学生对It takes me___有深刻的数学感受。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["清晨作息词汇5个", "时间表制作", "能听说认读5个清晨作息词汇"],
    ["quarter past/half past/quarter to", "钟面大挑战", "能用精确时间表达说出时刻"],
    ["It takes me___minutes to___", "真实时间统计", "能描述某件事所需时间"],
    ["自然拼读oa/ow/oe双元音", "boat/snow/toe单词家族", "能拼读含oa/ow/oe的单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读5个清晨作息词汇", "能掌握4个", "能掌握3个核心词汇", "少于3个"],
    ["精确时间表达", "能流利说出quarter past/half past/quarter to时间", "能说大部分精确时间", "能说half past", "精确时间表达困难"],
    ["作息时间表", "时间表完整，时间精确，能完整叙述清晨作息", "时间表基本完整，时间基本准确", "完成时间表，叙述不流畅", "时间表完成困难"],
    ["双元音拼读", "能准确拼读oa/ow/oe单词", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "清晨作息词汇导入（brush teeth/take a shower/do exercise）+钟面复习", "能听说认读清晨作息词汇"],
    ["第2课时", "Half past/Quarter past时间表达+钟面练习", "能用half past/quarter past说时间"],
    ["第3课时", "Quarter to时间+It takes me___句型", "掌握完整精确时间表达和时长描述"],
    ["第4课时", "双元音oa/ow/oe自然拼读", "能拼读含oa/ow/oe的单词"],
    ["第5课时", "综合复习+清晨时间表制作", "综合运用作息词汇和精确时间"],
    ["第6课时", "单元检测+我的清晨时间表展示", "检测听说读写，展示精确时间表达"]
  ],
  transitionNote: "Unit 6（My Favourite Festival）：话题转向节日（Festivals）；词汇：中外节日（Spring Festival/Dragon Boat Festival/Mid-Autumn Festival/Christmas/Halloween/Easter）+节日活动（make dumplings/watch fireworks/go trick-or-treating）；句型：What's your favourite festival? When is it? How do you celebrate it?；自然拼读：辅音组合结尾（-nd/-nt/-st/-sk：hand/plant/best/desk）；节日话题是三年级下册的情感收官——文化认同感的培养是这个单元的核心价值。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册三年级英语_Unit5_每日作息精确时间_教材解析.docx", buf); console.log("Done: 英语三下Unit5"); });
