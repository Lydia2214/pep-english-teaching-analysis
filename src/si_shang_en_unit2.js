const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: Transportation — 交通工具与出行",
  subtitle: "人教版（PEP）小学英语四年级上册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "交通话题与学生每天上学路上的真实经历直接相关；Go to school by___是四年级最实用的功能句型之一；与It takes me___的复现让时间和交通紧密结合",
  overviewItems: [
    "核心话题：交通工具（Transportation）的认识与出行描述",
    "核心句型：How do you go to school? I go by ___. How long does it take? It takes ___ minutes.",
    "核心词汇：bus, subway, car, bicycle, train, plane, ship, taxi, motorbike, on foot",
    "语法重点：go to + 地点 by + 交通工具；on foot（步行不用by）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "How do you come to school? I come by bus. It takes 20 minutes.", "能询问和描述上学方式和所需时间"],
    ["Let's learn", "交通词汇：bus/subway/car/bicycle/train/plane/ship/taxi", "能听说认读8个交通工具词汇"],
    ["Let's read", "不同交通方式的优缺点短文：Getting Around", "能理解交通方式比较短文，提取关键信息"],
    ["语法重点", "by + 交通工具 vs on foot的使用区别", "能正确使用by___和on foot描述出行方式"],
    ["Transportation Survey", "班级上学方式调查", "能用英语进行交通方式调查并汇报"]
  ],
  keyPoints: [
    "on foot的特殊性：go to school by bus/car/bicycle——但步行是go to school ON FOOT（不用by）；这个例外需要专门强调；用「脚是身体的一部分，不是工具」来解释为什么用on不用by——语言逻辑有时很有趣",
    "How long does it take?的时态回顾：it takes___minutes（一般现在时表示习惯）vs it took___minutes（过去时，今天具体情况）；四年级只教一般现在时版本，为过去时做铺垫",
    "交通与环保的联结：bicycle和on foot比car和plane更环保；「Green travel」的概念让交通话题有了环保意识维度；引导学生思考交通选择对环境的影响",
    "中国交通文化特色：subway（地铁）在中国主要城市极为发达；bicycle（自行车）曾是中国标志性交通工具，现在被共享单车替代；这些变化是语言与文化变迁的真实案例"
  ],
  difficulties: [
    "难点一：subway vs underground——美式英语用subway，英式英语用underground/tube；中国英语教学以美式为主，但了解两种说法体现语言多样性",
    "难点二：by bicycle vs on a bicycle——两种都对，但by bicycle更常用于「交通方式」描述；on a bicycle更具体（骑着一辆自行车）；通常教by bicycle",
    "难点三：How long does it take? 中does的助动词——这是一般现在时三单问句的完整形式；学生往往省略does：「How long it takes?」（错误）；通过反复示范正确句型建立语感"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["on foot vs by foot混用", "学生说I go by foot（错误），因为类比by bus", "专门强调：步行的特殊表达是on foot；可以用顺口溜：「Feet are on the ground, so ON foot!」"],
    ["交通调查没有真实数据价值", "只是练习句型，没有收集和分析真实数据", "让调查结果真实可见：画班级上学方式统计图，讨论「Why do most students come by___?」——数据分析提升调查意义"],
    ["忽视环保维度", "只教交通词汇，没有讨论交通与环境的关系", "设计「绿色出行」讨论：「Which is better for the environment? Bus or car? Bicycle or plane?」——把英语学习与可持续发展意识结合", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["班级上学方式调查图", "真实运用交通词汇和时间表达", "全班调查：「How do you come to school?」统计每种方式的人数；制作条形图；讨论最受欢迎的上学方式和原因——真实数据产生真实讨论", "20分钟"],
    ["交通工具辩论：最佳出行方式", "用比较级评价不同交通方式", "小组辩论：「Subway is faster than bus. But bicycle is more eco-friendly.」——学科整合（数学/环境）提升讨论深度", "15分钟"],
    ["城市交通路线设计", "在创意任务中运用交通词汇", "设计从A地到B地的最佳路线：「Take the subway for 3 stops, then walk 5 minutes, then take bus number___.」——情境性任务激活综合表达", "12分钟"]
  ],
  demoScriptTitle: "Unit 2 班级上学调查+交通词汇教学示范",
  demoScriptSteps: [
    "真实经历导入（5分钟）：「Raise your hand if you came to school by bus today!」统计；「By subway? By car? On foot?」——用真实数据导入话题。",
    "交通词汇教学（7分钟）：出示交通工具图卡；每个词配声音（火车声/汽车声）和动作（开车手势/踩踏板动作）——多感官词汇教学。",
    "by___/on foot区分（5分钟）：「I go by bus. I go by car. I go by bicycle. But... I go ON FOOT!」强调例外；让学生感受：「Why on? Because your feet are ON the ground!」",
    "How long句型（8分钟）：「How long does it take you to come to school?」每个学生回答真实时间；「20 minutes by bus. 5 minutes on foot.」——真实时间数据让句型有意义。",
    "调查表发放（5分钟）：发放调查表；学生走动问5位同学的上学方式和时间；下节课汇报结果——开放性任务延续学习。"
  ],
  storyHooks: [
    "「交通工具的演变」：「100 years ago, no cars, no planes. How did people travel? 50 years from now, will we have flying cars?」——交通工具的历史和未来。",
    "「中国高铁」：「China's high-speed train goes 350 km/h! It's faster than many planes when you include airport time. Do you know about China's transportation miracle?」——科技自豪感。",
    "「最长的通勤」：「Some people in big cities spend 3 hours a day commuting. That's 750 hours a year! What would you do with that time?」——通勤时间的思辨。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["交通工具词汇8个", "图卡多感官教学+调查", "能听说认读8个交通工具词汇"],
    ["by___/on foot出行方式", "真实上学方式描述", "能正确使用by___和on foot"],
    ["How long does it take?", "真实时间问答+调查", "能询问和描述出行所需时间"],
    ["交通方式比较（比较级复现）", "交通辩论", "能用比较级评价不同交通方式", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读8个交通词汇", "能掌握6-7个", "能掌握5个核心词汇", "少于5个"],
    ["出行描述", "能正确使用by___/on foot描述出行方式", "能使用大部分，on foot基本正确", "能使用by___", "描述困难"],
    ["时间询问", "能流利用How long does it take?询问和回答", "能使用句型，基本准确", "在引导下能使用", "困难"],
    ["调查与汇报", "能完成调查并用英语汇报数据", "能完成调查，汇报简单", "能完成调查", "完成困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "交通词汇导入（bus/subway/car/bicycle/train）+真实上学方式", "能听说认读5个核心交通词汇"],
    ["第2课时", "扩展词汇（plane/ship/taxi）+by___/on foot区别", "扩展词汇，掌握by/on foot用法"],
    ["第3课时", "How long does it take?+班级上学时间调查", "能询问和描述出行时间"],
    ["第4课时", "Let's read阅读+交通方式优缺点讨论", "能理解交通比较短文，运用比较级"],
    ["第5课时", "综合复习+班级上学方式统计图", "综合运用交通词汇和时间描述"],
    ["第6课时", "单元检测+绿色出行倡议展示", "检测听说读写，展示交通描述能力"]
  ],
  transitionNote: "Unit 3（Healthy Food）：话题转向健康饮食（Healthy Food）；词汇：food groups（grains/protein/dairy/vegetables/fruits/sweets）+ 健康描述词（healthy/unhealthy/delicious/nutritious）；句型：You should eat more/less___. ___ is good/bad for you. What do you usually eat for___?；语法：should的建议用法；从交通出行转向饮食健康，健康意识贯穿本单元。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册四年级英语_Unit2_交通工具出行_教材解析.docx", buf); console.log("Done: 英语四上Unit2"); });
