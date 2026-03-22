const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: Healthy Food — 健康饮食与营养",
  subtitle: "人教版（PEP）小学英语四年级上册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "健康饮食是跨学科话题（英语+生物+体育）；should的建议用法让语言从「描述」升级到「建议」；食物分类的认知让学生用更系统的眼光看待饮食",
  overviewItems: [
    "核心话题：健康饮食（Healthy Food）与食物营养分类",
    "核心句型：You should eat more/less ___. ___ is good/bad for you. I usually have ___ for breakfast.",
    "核心词汇：grains, protein, dairy, vegetables, fruits, snacks, nutritious, healthy, unhealthy, junk food, balanced diet",
    "语法重点：should的建议用法 — You should / You shouldn't；情态动词的功能引入"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Should I eat more vegetables? Yes, you should. Vegetables are good for you.", "能用should提建议，描述食物对健康的影响"],
    ["Let's learn", "食物分组：grains/protein/dairy/vegetables/fruits/snacks", "能听说认读食物分组词汇，建立食物营养概念"],
    ["Let's read", "健康饮食金字塔短文：Eat Well, Live Well", "能理解食物营养短文，运用英语讨论健康饮食"],
    ["语法重点", "should + 动词原形（建议）；shouldn't（不建议）", "能用should/shouldn't给出健康饮食建议"],
    ["My Food Diary活动", "用英语记录一天的饮食日志", "能用英语记录和描述日常饮食，反思饮食习惯"]
  ],
  keyPoints: [
    "should的功能意识：should表示「建议/应该」，比must更温和；You should eat more vegetables.（建议）vs You must eat vegetables.（命令）；用语气对比帮助学生感受情态动词的细微差别",
    "食物分类的系统化认知：食物不只是孤立的个体词汇，而是有系统的营养分类；grains/protein/dairy/vegetables/fruits的分类帮助学生用更「科学」的眼光理解饮食；这是STEM思维的语言表达",
    "junk food的文化批判性思维：junk food（垃圾食品）——hamburger/chips/soda——香好吃但不健康；四年级开始培养学生的批判性消费意识；语言学习中的价值判断能力培养",
    "balanced diet的整体观：没有绝对的「坏食物」，只有不平衡的饮食；A balanced diet includes all food groups.——整体思维比简单的好/坏判断更成熟"
  ],
  difficulties: [
    "难点一：nutritious /njuːˈtrɪʃəs/ 四音节，且-tious结尾读/ʃəs/；联系nutrition（营养）记忆；这是四年级接触的第一批-ious/-tious后缀词",
    "难点二：should的否定形式shouldn't——注意缩写；You shouldn't eat too much junk food.；通过提供和拒绝建议的对话练习自然习得",
    "难点三：dairy /ˈdeəri/ 与dairy products的使用——dairy是可数/不可数名词的边界词；作为food group，dairy是不可数；作为「乳制品店」是可数；四年级只教food group用法"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["食物分类变成死记硬背", "让学生记住哪些食物属于哪个分类，但不理解为什么", "通过功能理解分类：「Protein helps build muscles. So meat/eggs/beans are protein. Does that make sense?」——理解优先于记忆"],
    ["should只用于否定批评", "只教「You shouldn't eat junk food」，忽视正面建议", "平衡正负建议：「You should eat more fruit. You should try new vegetables.」——正面建议比批评更有效"],
    ["忽视文化饮食差异", "以西方food pyramid为唯一标准", "讨论中国传统饮食智慧：「In Chinese medicine, food has hot/cold properties. What do you think of that?」——东西方饮食观对比", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["食物分类大挑战", "系统化理解食物营养分类", "给出20种食物图片，学生分组分类（grains/protein/dairy/vegetables/fruits/snacks）；讨论有争议的食物（pizza属于哪类？）——分类思维", "15分钟"],
    ["健康饮食顾问角色扮演", "用should/shouldn't给出饮食建议", "一人描述自己的一天饮食（用图片或文字）；另一人作为「营养师」给建议：「You should eat more vegetables. You shouldn't drink too much soda.」", "18分钟"],
    ["My Food Diary展示", "综合运用食物词汇反思饮食习惯", "每人展示自己的一天饮食日志；自我评价：「I think my diet is___because___. I should___」——真实的自我反思", "12分钟"]
  ],
  demoScriptTitle: "Unit 3 食物分类+should建议教学示范",
  demoScriptSteps: [
    "今天吃了什么（5分钟）：「What did you have for breakfast today? Bread? Rice? Eggs?」收集全班早餐信息；「Are these breakfasts healthy?」——真实饮食激活话题。",
    "食物分组教学（8分钟）：用食物金字塔图；从底部（grains最多）到顶部（sweets最少）；每层说食物名和原因：「Vegetables and fruits—lots of vitamins!」",
    "should引入（7分钟）：扮演医生：「You have a headache and feel tired. Let me check your diet. You should eat more fruits! You shouldn't drink coffee!」——情境化引出should/shouldn't。",
    "学生给建议（5分钟）：出示一个「不健康饮食」的一天食谱：太多junk food，太少vegetables；学生用should/shouldn't给建议——从理解到产出。",
    "Food Diary布置（5分钟）：「Tonight, write down everything you eat for one day. Tomorrow we'll review.」——将学习延伸到真实生活。"
  ],
  storyHooks: [
    "「肠道是第二大脑」：「Scientists discovered that your gut (intestines) affects your mood and thinking. Eating well literally makes you smarter and happier!」——科学事实激发健康饮食的内在动机。",
    "「世界各地的早餐」：展示不同国家的早餐；「In England: cereal. In Japan: miso soup and rice. In Mexico: tortillas. In China: congee and dim sum.」——文化多样性中感受共同的营养需求。",
    "「超级食物」：「Some foods are called SUPERFOODS—they have extra health benefits. Blueberries, spinach, nuts. Does Chinese food have superfoods?」——引发学生对中国传统健康食品的思考。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["食物分组词汇", "分类大挑战", "能理解和使用食物营养分类词汇"],
    ["___is good/bad for you", "健康食物评价", "能评价食物的健康价值"],
    ["You should/shouldn't___", "营养师角色扮演", "能用should/shouldn't给出饮食建议"],
    ["I usually have___for breakfast/lunch", "饮食日志记录", "能描述日常饮食内容", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["食物分类", "能准确将食物归入正确的营养分类，并说明理由", "能正确归类大部分食物", "能归类核心食物", "归类困难"],
    ["健康建议", "能用should/shouldn't流利给出有理由的健康建议", "能给出建议，理由简单", "能给基本建议", "建议表达困难"],
    ["饮食描述", "能描述自己的日常饮食，并用健康标准评价", "能描述日常饮食", "能描述一餐饮食", "描述困难"],
    ["should语法", "能正确使用should/shouldn't+动词原形", "should基本正确，shouldn't偶有错误", "能使用should", "语法使用困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "食物营养分类（grains/protein/dairy/vegetables/fruits）+健康金字塔", "能理解食物分类，认读分组词汇"],
    ["第2课时", "___is good/bad for you+junk food讨论", "能评价食物健康价值"],
    ["第3课时", "should/shouldn't建议用法+营养师角色扮演", "能用should/shouldn't给出健康建议"],
    ["第4课时", "Let's read健康饮食短文+关键信息提取", "能理解健康饮食话题阅读材料"],
    ["第5课时", "综合复习+Food Diary制作", "综合运用健康饮食词汇和建议句型"],
    ["第6课时", "单元检测+健康饮食顾问展示", "检测听说读写，展示健康建议能力"]
  ],
  transitionNote: "Unit 4（The Human Body）：话题转向人体健康（Human Body & Health）；词汇：器官词汇（heart/lung/stomach/brain/kidney）+健康问题（headache/stomachache/cold/fever/toothache）；句型：What's wrong with you? I have a___. You should___. Have you been to the doctor?；语法：现在完成时初步接触（Have you___?）；从食物对身体的影响，深入到身体器官和健康问题，语言的医疗健康功能初现。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册四年级英语_Unit3_健康饮食营养_教材解析.docx", buf); console.log("Done: 英语四上Unit3"); });
