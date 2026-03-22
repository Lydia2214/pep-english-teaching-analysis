#!/usr/bin/env python3
"""Generate the remaining English unit JS files for grades 5-6."""
import os

TEMPLATE = '''const {{ buildDocument, Packer, fs }} = require("../docx_template");
const unit = {{
  title: "{title}",
  subtitle: "{subtitle}",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "{rhythmNote}",
  overviewItems: {overviewItems},
  analysisRows: {analysisRows},
  keyPoints: {keyPoints},
  difficulties: {difficulties},
  errorRows: {errorRows},
  activities: {activities},
  demoScriptTitle: "{demoTitle}",
  demoScriptSteps: {demoSteps},
  storyHooks: {storyHooks},
  langRows: {langRows},
  evalRows: {evalRows},
  lessonRows: {lessonRows},
  transitionNote: "{transitionNote}"
}};
const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => {{ fs.writeFileSync("../docx/{docxName}.docx", buf); console.log("Done: {logName}"); }});
'''

units = [
    # 五年级上册 Unit 1-6
    {
        "file": "wu_shang_en_unit1",
        "title": "Unit 1: Great People — 伟人传记与现在完成时",
        "subtitle": "人教版（PEP）小学英语五年级上册 · Unit 1 教材解析",
        "rhythmNote": "五年级开篇；伟人传记是最有力量的英语阅读素材；现在完成时（have/has+过去分词）的系统引入是五年级语法的核心里程碑",
        "overviewItems": '["核心话题：伟人传记（Biographies）的阅读与写作", "核心句型：___ has ___(done). ___ has been to ___. Have you ever___? Yes, I have. / No, I haven\'t.", "核心词汇：achievement, contribution, discovered, invented, established, overcome, inspire, biography, legacy, admire", "语法重点：现在完成时（have/has + 过去分词）的系统引入"]',
        "analysisRows": '[["板块","主要内容","教学目标"],["Let\'s talk","Have you ever read a biography? Who do you admire? Marie Curie has won two Nobel Prizes.","能用现在完成时描述成就，用Have you ever___?询问经历"],["Let\'s learn","传记词汇：achievement/contribution/discovered/invented/established/inspire","能听说认读6个传记相关词汇"],["Let\'s read","科学家传记短文：The Life of Tu Youyou","能理解科学家传记短文，感受伟人精神"],["语法重点","现在完成时：have/has + 过去分词；ever的使用","能理解和使用现在完成时描述经历和成就"],["Biography Writing","写一个中国科学家的简短传记","能用英语写3-5句的人物传记"]]',
        "keyPoints": '["现在完成时连接过去与现在：She has won two Nobel Prizes.——过去赢得，现在仍然成立；与一般过去时的区别：She won in 1903（具体时间，过去时）vs She has won twice（到现在为止的经历，完成时）", "Have you ever___?的体验性功能：ever（曾经）让问题问的是「人生经历」——Have you ever visited Beijing?；这是英语中最常见的交际问句之一；积累「经历」而不只是「事实」", "tu youyou（屠呦呦）的范例价值：2015年诺贝尔医学奖得主；用中国科学家作为传记学习的主要案例，既有语言学习价值，又有文化自豪感；中国科学家已是世界伟人", "过去分词的规则与不规则：discovered/invented（规则-ed）vs won/gone/been（不规则）；通过高频例词建立感知，不要求一次掌握所有不规则形式"]',
        "difficulties": '["难点一：have/has的选择——I have been（I用have）；She has won（she用has）；通过大量示范建立第三人称单数用has的直觉", "难点二：一般过去时vs现在完成时——I went to Beijing last year.（具体时间→过去时）vs I have been to Beijing.（没有具体时间→完成时）；用「有没有时间词」帮助区分", "难点三：过去分词的不规则变化——go→gone；see→seen；take→taken；这些需要在语境中反复接触才能记牢"]',
        "errorRows": '[["常见教学误区","问题分析","改进建议"],["只教语法不教意义","学生会造现在完成时句子但不理解为什么用","先从意义出发：What\'s the difference between \'I ate pizza\' and \'I have eaten pizza\'? 一个是具体过去，一个是到现在的经历"],["伟人只选西方名人","只讲Einstein/Newton/Da Vinci，忽视中国伟人","明确要求：单元中必须有中国科学家案例；屠呦呦/袁隆平/钱学森——用中国伟人讲英语语法"],["传记写作套话化","学生写传记用固定模板：He was born in...He is famous for...没有个性表达","鼓励加入个人感受：What do YOU admire most about this person? Write that.", true]]',
        "activities": '[["活动名称","活动目标","操作要点","时间"],["伟人成就配对","巩固现在完成时和成就词汇","出示伟人名字和成就卡；学生配对并造句：\'Tu Youyou has discovered artemisinin, which saves millions of lives.\'", "12分钟"],["Have you ever___?人生经历调查","用Have you ever___?进行真实的经历交流","每人走动问5位同学8个Have you ever___?问题；统计班级经历数据——真实经历的共享", "18分钟"],["我的伟人传记","综合运用传记词汇和现在完成时","每人选一个中国伟人写3句传记：成就/贡献/为什么值得尊敬；展示给全班——语言+文化价值", "17分钟"]]',
        "demoTitle": "Unit 1 屠呦呦传记+现在完成时教学示范",
        "demoSteps": '["背景导入（5分钟）：展示2015诺贝尔奖颁奖图片；\'Do you know who this is? Her name is Tu Youyou. She has saved millions of lives.\'——震撼的真实人物打开话题。", "传记词汇教学（7分钟）：逐一介绍achievement/discover/contribute等词；每个词连接屠呦呦的真实事迹；词汇有了人的温度。", "现在完成时引入（8分钟）：\'Tu Youyou has won the Nobel Prize. She has discovered artemisinin. She has contributed to medicine.\'写在黑板；\'Notice the pattern: has + past participle.\'", "ever的使用（5分钟）：\'Have you EVER heard of artemisinin?\'——ever让问题从具体问到人生经历；与You ever（非标准）对比。", "写作任务（5分钟）：\'Now write 3 sentences about a Chinese hero using HAVE/HAS + past participle.\'——输出任务收官。"]',
        "storyHooks": '["\"青蒿素改变世界\"：「Artemisinin, discovered by Tu Youyou, has saved over 6 million lives in Africa alone. One person\'s discovery changed the world.」——科学的力量和个人的责任。", "\"她等了40年\"：「Tu Youyou first started researching in 1969. She won the Nobel Prize in 2015. She waited 46 years. Was it worth it?」——坚持的价值。", "\"你想成为谁\"：「Which person\'s life do you find most inspiring? Why? What ONE thing from their life would you apply to YOUR life?」——从他人故事反思自身。"]',
        "langRows": '[["语言重点","训练方式","目标"],["传记词汇6个","伟人成就配对","能听说认读6个传记相关词汇"],["Have/has + 过去分词（现在完成时）","伟人成就句子写作","能用现在完成时描述成就"],["Have you ever___? Yes/No.","人生经历调查","能用Have you ever___?询问经历"],["中国科学家传记写作","传记展示","能用英语写简短的人物传记",true]]',
        "evalRows": '[["评价维度","A（优秀）","B（良好）","C（达标）","D（需努力）"],["词汇掌握","能准确使用6个传记词汇描述成就","能掌握5个","能掌握4个","少于4个"],["现在完成时","能正确使用have/has+过去分词，区分与过去时","have/has选择基本正确，过去分词偶有错误","能使用现在完成时，错误较多","现在完成时使用困难"],["经历询问","能流利用Have you ever___?询问并正确回答Yes/No","能使用，基本流利","在引导下使用","使用困难"],["传记写作","传记内容丰富，时态正确，有个人感悟","传记基本完整，时态基本正确","完成基本传记","写作困难"]]',
        "lessonRows": '[["课时","主要内容","核心目标"],["第1课时","伟人传记导入+屠呦呦案例+传记词汇","能听说认读核心传记词汇"],["第2课时","现在完成时（have/has+过去分词）系统学习","能理解和使用现在完成时"],["第3课时","Have you ever___?经历询问+调查活动","掌握现在完成时的疑问形式"],["第4课时","Let\'s read传记短文+关键信息提取","能理解伟人传记短文"],["第5课时","综合复习+伟人成就配对","综合运用现在完成时和传记词汇"],["第6课时","单元检测+我的伟人传记展示","检测听说读写，展示传记写作能力"]]',
        "transitionNote": "Unit 2（Around the World）：话题转向环球旅行（Around the World）；词汇：地理词汇（continent/ocean/desert/rainforest/glacier/archipelago）+旅行经历（have been to/have travelled to/have seen）；句型：I have been to___. Have you ever been to___? What was it like?；语法：现在完成时在旅行经历中的深化运用；从伟人传记的成就描述，延伸到个人旅行经历的分享，现在完成时在不同话题中得到巩固。",
        "docxName": "上册五年级英语_Unit1_伟人传记现在完成时_教材解析",
        "logName": "英语五上Unit1"
    },
    {
        "file": "wu_shang_en_unit2",
        "title": "Unit 2: Around the World — 环球旅行与地理",
        "subtitle": "人教版（PEP）小学英语五年级上册 · Unit 2 教材解析",
        "rhythmNote": "环球旅行话题把英语学习与地理探索结合；现在完成时在旅行经历中得到深化；世界七大奇观/自然奇景让词汇学习充满震撼感",
        "overviewItems": '["核心话题：环球旅行（Around the World）与地理奇观探索", "核心句型：Have you ever been to ___? I have been to ___. What was it like? It was breathtaking!", "核心词汇：continent, ocean, desert, rainforest, glacier, waterfall, archipelago, ancient ruins, natural wonder", "语法重点：现在完成时been to的旅行经历表达；感叹句（What a/an + adj + noun!）"]',
        "analysisRows": '[["板块","主要内容","教学目标"],["Let\'s talk","Have you ever been to the Great Wall? Yes, I have! It was incredible. No, but I\'d love to go.","能用have been to描述旅行经历，用感叹句表达感受"],["Let\'s learn","地理词汇：continent/ocean/desert/rainforest/glacier/waterfall/archipelago","能听说认读7个地理词汇"],["Let\'s read","世界旅行日记短文：My Journey Around the World","能理解旅行日记短文，感受完成时的叙事功能"],["语法重点","been to（去过）vs gone to（去了还没回来）；感叹句What a/an___!","能区分been to和gone to，能用感叹句表达惊叹"],["World Wonder Map制作","制作世界奇观地图，标注有英语介绍","能用英语介绍世界著名地标和奇观"]]',
        "keyPoints": '["have been to vs have gone to：I have been to Paris.（去过，现在回来了）vs He has gone to Paris.（去了，还没回来）——这个区分在英语中非常重要；用情境对比：班里有位同学去了北京（gone），另一位从北京回来了（been）", "感叹句What a___!的情感力量：What a beautiful rainbow! What an amazing view!——感叹句是情感语言的高峰；教学中要让学生感受到intonation（语调）的重要性：感叹句要读得有感情！", "七大洲七大洋的地理英语：七大洲Asia/Europe/Africa/North America/South America/Oceania/Antarctica；七大洋Pacific/Atlantic/Indian/Southern/Arctic；系统地理英语知识是语言与地理学科的整合", "中国的地理奇观：长城/故宫/九寨沟/张家界/西藏——这些中国世界遗产用英语介绍，让学生成为中国自然和文化奇观的英语传播者"]',
        "difficulties": '["难点一：been to vs gone to——容易混淆的语言细节；用角色扮演区分：有人来找你的朋友，你说\'He has gone to Shanghai\'（他在上海）vs \'He has been to Shanghai\'（他去过但现在在这里）", "难点二：glacier /ˈɡleɪsiə/——gl辅音组合+冰川形态；联系全球变暖讨论冰川融化，词汇有了情感重量", "难点三：archipelago /ˌɑːkɪˈpeləɡəʊ/——最难读的地理词汇；可作为扩展词，鼓励能读出来就很棒"]',
        "errorRows": '[["常见教学误区","问题分析","改进建议"],["地理话题变成地理课","花大量时间讲地理知识，忽视英语语言目标","地理知识是背景，英语表达是目标；每个地理词汇必须出现在英语句子中"],["been to/gone to区分被忽视","大多数教师不区分been to和gone to","专门处理这个区分：两个情境对话；明确告知这是英语中重要的语义区别"],["旅行描述缺乏感叹语气","学生用平淡语气描述世界奇观","专门练习感叹句的语调：What a MAGNIFICENT view! 要读出震撼感——英语语调是语言能力的一部分", true]]',
        "activities": '[["活动名称","活动目标","操作要点","时间"],["Have you been to___?旅行经历采访","用现在完成时进行真实经历交流","每人采访5位同学：Have you ever been to___?整理成班级旅行经历地图——真实经历产生真实数据", "18分钟"],["世界奇观震撼介绍","用感叹句和完成时描述地理奇观","每人选一个世界奇观（可以是中国的），用感叹句介绍：\'The Great Wall! What a magnificent structure! Have you been there?\'", "17分钟"],["我的旅行梦想清单","用现在完成时和未来时综合表达旅行话题","每人写\'Travel Bucket List\'：I have been to___. I want to go to___. I have never been to___but one day I will.", "12分钟"]]',
        "demoTitle": "Unit 2 环球旅行+been to/gone to区分教学示范",
        "demoSteps": '["旅行梦想导入（5分钟）：\'Imagine you can travel ANYWHERE in the world. Where would you go?\'学生自由表达；\'Today we\'ll learn how to talk about places you\'ve been to in English!\'", "been to教学（7分钟）：\'I have been to Beijing. It was amazing!\'指着地图；\'Have YOU been to Beijing? Yes! Great. Have you been to Paris? No, not yet.\'——真实经历导入been to。", "been to vs gone to（8分钟）：两个情境：\'Where is Lucy? She has gone to the library.\'（离开了）vs \'Has Lucy ever been to Paris?\'（经历）；用两个不同的情境图帮助区分。", "感叹句教学（5分钟）：展示九寨沟图片：\'WHAT a beautiful lake! What incredible colours!\'练习语调——感叹句要有感情；学生看图造感叹句。", "旅行清单（5分钟）：每人写3句travel bucket list；分享——用真实梦想结束课堂。"]',
        "storyHooks": '["\"中国的世界遗产\"：\"China has more UNESCO World Heritage Sites than almost any country! 57 cultural and natural wonders! Have you visited any?\"——文化自豪感激发旅行话题热情。", "\"旅行改变人生\"：\"Mark Twain said: Travel is fatal to prejudice. What do you think he meant?\"——旅行的精神价值超越词汇学习。", "\"最偏远的地方\"：\"Point Nemo is the most remote place on Earth—2,700 km from the nearest land. Have you ever wondered what\'s out there?\"——探索欲的激发。"]',
        "langRows": '[["语言重点","训练方式","目标"],["地理词汇7个","地图标注+奇观介绍","能听说认读7个地理词汇"],["Have you been to___? Yes/No.","旅行经历采访","能用现在完成时询问旅行经历"],["been to vs gone to区分","情境对比练习","能区分been to（经历）和gone to（去了未回）"],["What a/an___!感叹句","奇观震撼介绍","能用感叹句表达对地理奇观的惊叹",true]]',
        "evalRows": '[["评价维度","A（优秀）","B（良好）","C（达标）","D（需努力）"],["词汇掌握","能准确使用7个地理词汇描述地方","能掌握5-6个","能掌握4个","少于4个"],["旅行经历表达","能流利用have been to分享旅行经历","基本流利","在引导下能分享","表达困难"],["been to/gone to","能准确区分两种表达的语义差异","基本区分","理解区别但使用有混淆","无法区分"],["感叹句","能用正确语调说感叹句，情感自然","基本正确","能说感叹句，语调平淡","感叹句使用困难"]]',
        "lessonRows": '[["课时","主要内容","核心目标"],["第1课时","地理词汇（continent/ocean/desert/glacier）+世界奇观图片","能听说认读核心地理词汇"],["第2课时","Have you been to___?+been to vs gone to区分","掌握现在完成时的旅行经历表达"],["第3课时","感叹句What a/an___!+世界奇观介绍","能用感叹句描述自然奇观"],["第4课时","Let\'s read旅行日记短文+完成时综合运用","能理解旅行主题阅读材料"],["第5课时","综合复习+世界奇观震撼介绍活动","综合运用地理词汇和完成时"],["第6课时","单元检测+世界奇观地图展示","检测听说读写，展示旅行经历描述能力"]]',
        "transitionNote": "Unit 3（Science Discoveries）：话题转向科学发现（Science Discoveries）；词汇：科学方法词汇（hypothesis/theory/evidence/proof/breakthrough）+科学发现名词（gravity/electricity/evolution/vaccination/antibiotics）；句型：Scientists have discovered/proved/found that___. It has changed the world by___；语法：现在完成时在科学成就描述中的运用；从旅行探索的地理维度，转向科学探索的知识维度，探索精神贯穿两个单元。",
        "docxName": "上册五年级英语_Unit2_环球旅行地理_教材解析",
        "logName": "英语五上Unit2"
    },
    {
        "file": "wu_shang_en_unit3",
        "title": "Unit 3: Science Discoveries — 科学发现与改变世界",
        "subtitle": "人教版（PEP）小学英语五年级上册 · Unit 3 教材解析",
        "rhythmNote": "科学发现话题将现在完成时与人类知识进步联结；科学词汇让英语教学跨越到STEM领域；中国科学发现（高铁/5G/量子/航天）是本单元的重要内容",
        "overviewItems": '["核心话题：科学发现（Science Discoveries）对人类生活的改变", "核心句型：Scientists have discovered ___. This discovery has changed___ by___. Without ___, we wouldn\'t have ___.", "核心词汇：gravity, electricity, evolution, vaccine, antibiotic, DNA, theory, hypothesis, breakthrough, evidence", "语法重点：现在完成时在科学成就描述中的运用；without___条件句感知"]',
        "analysisRows": '[["板块","主要内容","教学目标"],["Let\'s talk","Newton has discovered gravity. This changed our understanding of the universe.","能用现在完成时描述科学发现及其影响"],["Let\'s learn","科学词汇：gravity/electricity/evolution/vaccine/DNA/theory/hypothesis/evidence","能听说认读8个科学词汇"],["Let\'s read","中国科学发现介绍短文：China\'s Scientific Achievements","能理解科学成就短文，感受中国科技贡献"],["语法重点","has changed___by___ing（改变了……通过……）；without___句型感知","能描述科学发现如何改变生活"],["Science Discovery报告","用英语写一个科学发现报告","能用英语写3-5句的科学发现介绍"]]',
        "keyPoints": '["科学词汇的语义深度：gravity（重力）/ electricity（电）/ DNA——这些词汇不只是要记忆的英语单词，它们代表了人类认知世界的里程碑；用每个发现对应的日常应用来建立词义：no gravity understanding = no satellites = no GPS", "现在完成时的「影响持续到现在」功能：\'Newton has discovered gravity\' — 他发现了，影响一直延续到今天；这是现在完成时最核心的语义特征——过去的行为，现在还有意义", "中国科学贡献的英语表达：青蒿素/杂交水稻/高铁/北斗/量子通信——用英语说这些成就，让学生感受中国科学家在世界科学史上的位置；科学自豪感和语言学习同步发展", "without___条件句的逻辑感知：Without Newton\'s discovery, we wouldn\'t have satellites. Without electricity, we couldn\'t use phones.——假设过去没有某发现，世界会怎样；逻辑思维训练嵌入语言学习"]',
        "difficulties": '["难点一：hypothesis /haɪˈpɒθɪsɪs/ 四音节，且复数是hypotheses（不规则）；口语中通常说idea/theory代替；教学时作为扩展词汇处理", "难点二：without + 名词的条件句——Without electricity, we couldn\'t___；这个虚拟条件句结构五年级学生感性接触即可，不要求语法分析", "难点三：DNA（缩写词）vs deoxyribonucleic acid（全称）——缩写的日常使用和全称的科学性；类似例子：AI/TV/DNA——缩写词汇是英语词汇学习的重要类型"]',
        "errorRows": '[["常见教学误区","问题分析","改进建议"],["科学课取代英语课","花大量时间讲科学知识，英语语言目标被忽视","科学知识是背景，每节课保证英语语言输出量：用科学词汇造完整句子"],["只介绍西方科学家","只有牛顿/达尔文/爱因斯坦，没有中国科学家","明确要求：每个学生介绍的科学发现中，至少有一个来自中国（屠呦呦/袁隆平/钱学森）"],["科学报告流于格式","学生写报告只填格式，没有个人思考","要求加入\"I think this discovery is important because___\"——个人思考让科学报告有灵魂",true]]',
        "activities": '[["活动名称","活动目标","操作要点","时间"],["科学发现时间线","用现在完成时系统描述科学发现","在黑板制作时间线（1600-2020）；每人负责一个科学发现；说出发现者和影响：\'In___,___discovered___. This has changed___ by___\'", "20分钟"],["Without___世界会怎样","感性理解科学发现对世界的影响","每人选一个科学发现，描述without它世界会如何：\'Without vaccines, millions more people would die from diseases.\'——反事实思维", "15分钟"],["中国科学自豪展示","用英语介绍中国科学家和科学成就","小组选择一位中国科学家：成就/影响/为什么重要；展示给全班——语言+文化的双重输出", "12分钟"]]',
        "demoTitle": "Unit 3 科学发现现在完成时+影响描述教学示范",
        "demoSteps": '["科学奇迹导入（5分钟）：\'Think about your morning: alarm clock beeps (electricity), you check weather (satellite), you take medicine (antibiotics). All because of science!\'——日常生活的科学联系导入。", "词汇图谱教学（7分钟）：以gravity为中心画词汇图：gravity→satellites→GPS→your phone maps！每个发现都连接学生的日常生活。", "现在完成时科学成就（8分钟）：\'Newton has discovered gravity. Einstein has proved E=mc². Tu Youyou has discovered artemisinin.\'——have+过去分词的科学成就句型。", "影响描述（5分钟）：\'This discovery has changed medicine by saving millions of lives.\'——has changed by...的结构；让学生说出其他发现的影响。", "科学报告布置（5分钟）：\'Choose ONE scientific discovery. Who made it? What did they discover? How has it changed the world?\'——报告框架布置。"]',
        "storyHooks": '["\"没有它，我们不会存在\"：\"Without antibiotics, a small cut could kill you. Without vaccines, most children died before age 5. Science has SAVED billions of lives.\"——科学的生命价值。", "\"下一个大发现\"：\"Scientists are now working on: cancer cure, anti-aging, quantum internet, fusion energy. What discovery do YOU hope happens in your lifetime?\"——未来科学的期待。", "\"失败是发现的路\"：\"Edison tried 10,000 times before inventing the light bulb. Fleming discovered penicillin by ACCIDENT. Science is messy and imperfect.\"——科学精神的真实面貌。"]',
        "langRows": '[["语言重点","训练方式","目标"],["科学词汇8个","词汇图谱+时间线","能听说认读8个科学词汇"],["has discovered/changed/proved___","科学发现句型写作","能用现在完成时描述科学发现"],["This discovery has changed___by___ing","影响描述活动","能描述科学发现对世界的改变"],["中国科学家英语介绍","中国科学展示","能用英语介绍中国科学家成就",true]]',
        "evalRows": '[["评价维度","A（优秀）","B（良好）","C（达标）","D（需努力）"],["词汇掌握","能准确使用8个科学词汇描述发现","能掌握6-7个","能掌握5个","少于5个"],["科学成就表达","能用现在完成时准确描述科学发现和影响","时态基本正确，影响描述基本完整","能描述基本发现和影响","描述困难"],["科学报告质量","报告内容完整，语言准确，有个人思考","报告基本完整","完成基本报告","写作困难"],["中国科学意识","能自信介绍中国科学家，有文化自豪感","能介绍，较自信","能说出中国科学家名字","认知不足"]]',
        "lessonRows": '[["课时","主要内容","核心目标"],["第1课时","科学词汇（gravity/electricity/vaccine/DNA）+日常生活联结","能听说认读核心科学词汇"],["第2课时","现在完成时科学成就句型+著名发现介绍","能用现在完成时描述科学发现"],["第3课时","影响描述（has changed by___ing）+无科学世界假设","能描述科学发现对世界的改变"],["第4课时","Let\'s read中国科学成就短文+中国科学家介绍","能理解中国科学成就短文"],["第5课时","综合复习+科学发现时间线制作","综合运用科学词汇和完成时"],["第6课时","单元检测+我的科学发现报告展示","检测听说读写，展示科学发现描述能力"]]',
        "transitionNote": "Unit 4（Global Challenges）：话题转向全球性挑战（Global Challenges）；词汇：global issues（climate change/poverty/inequality/hunger/disease/war）+解决方案（cooperation/innovation/education/policy/action）；句型：One of the biggest challenges is___. We need to___to solve this. If everyone___,the world would be better.；语法：虚拟条件句If___would___的感性接触；从科学发现的积极面，面对全球挑战的现实面，批判性思维和责任感的综合培养。",
        "docxName": "上册五年级英语_Unit3_科学发现改变世界_教材解析",
        "logName": "英语五上Unit3"
    },
    {
        "file": "wu_shang_en_unit4",
        "title": "Unit 4: Global Challenges — 全球挑战与解决方案",
        "subtitle": "人教版（PEP）小学英语五年级上册 · Unit 4 教材解析",
        "rhythmNote": "全球挑战话题是五年级批判性思维的高峰；学生用英语讨论气候变化/贫困/疾病不只是语言练习，也是成为全球公民的准备；虚拟条件句的感性接触让表达更具深度",
        "overviewItems": '["核心话题：全球性挑战（Global Challenges）与解决方案讨论", "核心句型：One of the biggest challenges is ___. If everyone ___, the world would be better. We can all help by ___.", "核心词汇：climate change, poverty, inequality, hunger, disease, conflict, cooperation, innovation, education, sustainable", "语法重点：If___would___虚拟条件句感性接触；One of the + 最高级 + 名词"]',
        "analysisRows": '[["板块","主要内容","教学目标"],["Let\'s talk","Climate change is one of the biggest challenges. If we reduce carbon emissions, the planet would be safer.","能描述全球性挑战并用条件句提出解决方案"],["Let\'s learn","全球议题词汇：climate change/poverty/inequality/hunger/disease/conflict/cooperation","能听说认读7个全球议题词汇"],["Let\'s read","全球可持续发展目标短文：SDGs for a Better World","能理解全球议题短文，建立全球公民意识"],["语法重点","One of the___challenges is___最高级结构；If___would___虚拟语气初步感知","能用最高级描述挑战程度，能初步使用虚拟条件句"],["Global Solutions设计","为一个全球挑战设计英语解决方案","能用英语提出有针对性的解决方案"]]',
        "keyPoints": '["One of the + 最高级的数量感：One of the biggest challenges——不是the biggest（最大），而是the biggest之一；这是学生第一次接触这种\"之一\"的英语表达方式；通过排行榜类比帮助理解", "虚拟条件句If___would___的逻辑感知：If everyone recycled, there would be less plastic waste.——这是非真实条件（不是所有人都在回收）；与真实条件If___will___对比；五年级只需感性理解，不要求分析语法结构", "全球问题的中国视角：中国在全球减贫方面成就卓越（让8亿人脱贫）；中国在可再生能源投资领域领先世界；让学生知道中国是全球解决方案的重要参与者", "sustainable /səˈsteɪnəbl/的现代意义：sustainable（可持续的）是21世纪最重要的词汇之一；sustainable development（可持续发展）是中国和全球的核心政策方向；从词汇学习到价值观培养"]',
        "difficulties": '["难点一：inequality /ˌɪnɪˈkwɒlɪti/ 五音节——in（不）+equal（平等）+ity（名词）；构词分析帮助记忆；联系equal/equality/inequality的词汇家族", "难点二：虚拟条件句would——If everyone recycled, there WOULD be less plastic.（不是will）；中文没有对应的语法标记，学生难以感知；通过大量示范和对比建立感知", "难点三：sustainable的发音/suː/和拼写——sus-tain-able；这个词越来越常见（可持续包装/可持续城市），日常生活联结帮助记忆"]',
        "errorRows": '[["常见教学误区","问题分析","改进建议"],["全球问题太大，学生感到无力","讨论气候变化/贫困时，学生觉得\"这和我有什么关系\"","聚焦personal action：\"What can YOU do? One person recycling is small, but one billion people doing it is huge.\"——个人行动的力量"],["批判性讨论变成说教","教师主导，学生没有真正的观点输出","真正的讨论：给出两种解决方案，让学生选择并辩护；\"Which do you think is more effective?\"——学生的声音比教师的说教更重要"],["虚拟语气被忽视","If___would___太难，教师跳过不教","至少让学生感受：If + 现在，will（真实）vs If + 过去，would（非真实）——一个直觉感知即可",true]]',
        "activities": '[["活动名称","活动目标","操作要点","时间"],["全球挑战排名辩论","综合运用全球议题词汇和最高级表达","小组为自己认为最重要的全球挑战辩护：\"I think climate change is the most urgent because___\"——投票决定班级共识的最重要挑战", "18分钟"],["解决方案工作坊","针对全球挑战用英语设计解决方案","小组选一个挑战，设计3个解决方案；用If___would___描述每个方案的效果；展示给全班——创造性问题解决", "20分钟"],["一封给世界领导人的信","综合运用批判性思维和建议语言","每人写一段给世界领导人的信：描述一个全球问题+提出一个具体建议——语言能力与全球公民意识的综合体现", "12分钟"]]',
        "demoTitle": "Unit 4 全球挑战+条件句解决方案教学示范",
        "demoSteps": '["全球连接导入（5分钟）：\'Your phone was made in China. Your T-shirt was sewn in Bangladesh. Your chocolate came from Ghana. We are CONNECTED.\'——全球连接的真实感受导入全球公民话题。", "挑战词汇教学（7分钟）：climate change/poverty/hunger/disease——每个词配数字冲击：\'1 billion people don\'t have clean water. 2 billion go to bed hungry.\'——数字让抽象词汇有了重量。", "One of the___最高级（5分钟）：\'One of the biggest challenges is climate change. But also one of the most solvable!\'——最高级结构在真实议题中的使用。", "If___would___条件句（8分钟）：\'If every factory used clean energy, carbon emissions would drop 50%.\'\'If everyone ate less meat...?\'让学生完成条件句——虚拟条件的创造性运用。", "解决方案工作坊（5分钟）：分组，每组一个全球挑战，开始设计解决方案——行动导向收官。"]',
        "storyHooks": '["\"中国的减贫奇迹\"：\"China has lifted 800 million people out of poverty in 40 years — the greatest reduction in human poverty in history. How did China do it?\"——中国对全球挑战解决的贡献。", "\"一个人的影响\"：\"Greta Thunberg was 15 when she started protesting for climate action. Her school strike spread to 150 countries. Can ONE person change the world?\"——个人行动的全球影响。", "\"你生活的2050年\"：\"In 2050, you\'ll be about 40 years old. The world\'s population will be 10 billion. What do you want the world to look like?\"——未来导向的个人责任感激发。"]',
        "langRows": '[["语言重点","训练方式","目标"],["全球议题词汇7个","数字冲击教学","能听说认读7个全球议题词汇"],["One of the biggest___is___","排名辩论","能用最高级结构描述挑战程度"],["If___,___would___虚拟条件句感知","解决方案设计","能初步理解和使用虚拟条件句"],["We can help by___ing个人行动","世界领导人信件","能提出具体个人行动",true]]',
        "evalRows": '[["评价维度","A（优秀）","B（良好）","C（达标）","D（需努力）"],["词汇掌握","能准确使用7个全球议题词汇并举例","能掌握5-6个","能掌握4个","少于4个"],["挑战描述","能用最高级结构描述全球挑战","基本描述，结构基本正确","能描述挑战","描述困难"],["条件句感知","能理解If___would___的虚拟含义，尝试使用","能理解，使用偶有错误","能理解基本含义","无法理解"],["解决方案","解决方案具体可行，语言准确，有创意","方案基本可行","完成基本方案","方案完成困难"]]',
        "lessonRows": '[["课时","主要内容","核心目标"],["第1课时","全球议题词汇（climate change/poverty/hunger/disease）+数字冲击","能听说认读核心全球议题词汇"],["第2课时","One of the biggest___is___最高级结构+挑战排名辩论","能用最高级描述挑战重要性"],["第3课时","If___would___虚拟条件句感知+解决方案设计","初步感知虚拟条件句，提出解决方案"],["第4课时","Let\'s read SDG短文+全球公民意识","能理解全球可持续发展短文"],["第5课时","综合复习+解决方案工作坊","综合运用全球议题词汇和条件句"],["第6课时","单元检测+世界领导人信件展示","检测听说读写，展示全球公民意识"]]',
        "transitionNote": "Unit 5（Chinese History and Culture）：话题转向中国历史文化（Chinese History & Culture）；词汇：朝代词汇（dynasty/emperor/civilization/ancient/bronze/silk/porcelain）+历史成就（Great Wall/Grand Canal/Silk Road/Four Inventions）；句型：During the___dynasty,___was invented/built. The___was used for___. It lasted___years.；语法：过去时和现在完成时在历史叙述中的综合运用；以中国历史文化为话题深化历史叙事能力，是五年级上册最重要的文化主题。",
        "docxName": "上册五年级英语_Unit4_全球挑战解决方案_教材解析",
        "logName": "英语五上Unit4"
    },
    {
        "file": "wu_shang_en_unit5",
        "title": "Unit 5: Chinese History & Culture — 中国历史文化英语叙述",
        "subtitle": "人教版（PEP）小学英语五年级上册 · Unit 5 教材解析",
        "rhythmNote": "中国历史文化是五年级上册最重要的文化主题；用英语叙述中国历史，既是语言能力的综合运用，也是文化认同的最高表达；时态的综合运用（过去时+完成时）是本单元语言重点",
        "overviewItems": '["核心话题：中国历史文化（Chinese History & Culture）的英语叙述", "核心句型：During the ___ dynasty, ___ was invented. The ___ has influenced ___. China has contributed ___ to the world.", "核心词汇：dynasty, civilization, bronze, silk, porcelain, architecture, philosophy, Four Inventions, Silk Road, influence", "语法重点：过去时（发生在特定时间）+ 现在完成时（影响延续至今）的综合运用"]',
        "analysisRows": '[["板块","主要内容","教学目标"],["Let\'s talk","The Great Wall was built during the Qin Dynasty. It has protected China for over 2000 years.","能用过去时描述历史事实，用现在完成时描述持续影响"],["Let\'s learn","历史词汇：dynasty/civilization/bronze/silk/porcelain/architecture/philosophy/Silk Road","能听说认读8个历史文化词汇"],["Let\'s read","中国四大发明英语介绍短文：China\'s Four Great Inventions","能理解四大发明英语短文，感受中国对世界的贡献"],["语法重点","过去时+完成时的时态对比和综合运用","能根据语义选择正确时态描述历史"],["Cultural Heritage Report","写一篇中国文化遗产英语报告","能用英语写3-5段的文化遗产介绍"]]',
        "keyPoints": '["四大发明的英语叙述：paper/printing/gunpowder/compass——这四项发明改变了世界历史；在英语课上用英语叙述中国对世界的贡献，是最有力量的文化教育", "时态选择的意义：\'Paper was invented in Han Dynasty.\'（过去时：具体历史事件）vs \'Paper has influenced human civilization.\'（现在完成时：影响延续到今天）——时态选择反映了说话者对事件的时间定位", "丝绸之路（Silk Road）的全球意义：丝绸之路不只是贸易路线，是文明交流的通道；今天的\'Belt and Road Initiative\'（一带一路）是Silk Road的现代版本——历史与当代的连接", "中国哲学思想的英语表达：Confucianism（儒家）/Taoism（道家）/Buddhism（佛教在中国的发展）——思想词汇是五年级最高级的文化词汇；联系现实生活中的儒家价值观（仁义礼智信）帮助记忆"]',
        "difficulties": '["难点一：dynasty /ˈdaɪnəsti/ 三音节——已在四年级历史故事单元接触；这里深化各朝代名称（Qin/Han/Tang/Song/Ming/Qing）；用统一音节pattern帮助记忆", "难点二：porcelain /ˈpɔːsəlɪn/ 三音节——发音复杂；联系China（瓷器）这个词的来源：China = 中国 = China（陶瓷）——英语中china就是\"瓷器\"的意思", "难点三：was invented（被动语态）——四大发明的介绍自然涉及被动语态；五年级可以将it was invented as整体记忆，感性接触被动语态"]',
        "errorRows": '[["常见教学误区","问题分析","改进建议"],["中国历史课代替英语课","花大量时间讲中国历史，语言输出不足","每个历史词汇/事件必须转化为英语句子；历史知识是内容，英语表达是目标"],["只教正面的历史","只讲辉煌的朝代和发明，回避复杂的历史","中国历史有辉煌也有挑战；客观真实的历史叙述比美化的历史更有教育价值"],["时态使用混乱","学生在历史叙述中随意混用过去时和现在时","专门练习时态选择：给出句子，学生判断用过去时还是现在完成时，并解释原因",true]]',
        "activities": '[["活动名称","活动目标","操作要点","时间"],["四大发明展示","用英语介绍中国四大发明对世界的影响","每组负责一项发明：名称/发明时间/用途/对世界的影响；用has影响+was invented的时态组合——知识与语言综合输出", "20分钟"],["历史时态辨析游戏","通过游戏深化时态选择意识","给出中国历史句子，学生判断用过去时还是现在完成时；解释理由——语法意识在历史语境中的运用", "15分钟"],["我的文化遗产报告","综合写作任务，深化文化认同","每人选一个中国文化遗产，写一段英语报告（3-5句）；包含历史事实（过去时）和现代意义（现在完成时）——时态综合运用", "12分钟"]]',
        "demoTitle": "Unit 5 四大发明+时态综合运用教学示范",
        "demoSteps": '["震撼导入（5分钟）：\'Without paper, there would be no books. Without printing, no newspapers. Without compass, no global navigation. Without gunpowder...\'停顿；\'These are China\'s Four Great Inventions!\'——震撼感激活文化自豪感。", "词汇教学（7分钟）：dynasty/silk/porcelain/Silk Road逐一教；每个词连接真实历史图片；特别强调：china（小写）= 瓷器——英语词汇中的中国印记。", "时态选择教学（8分钟）：\'Paper was invented during the Han Dynasty.\'（过去时——历史事件）vs \'Paper has changed how humans communicate.\'（完成时——影响延续到今天）；两种时态的明确对比。", "四大发明中英对比（5分钟）：用中英双语呈现四大发明的历史叙述；学生感受\"同样的内容，英语如何表达\"——语言的文化转换体验。", "报告写作（5分钟）：\'Choose ONE cultural heritage. Write about it: when was it created? How has it influenced the world?\'——有时态要求的写作任务。"]',
        "storyHooks": '["\"语言中的中国\"：\"English has \'china\' meaning porcelain, \'silk\' from China, \'kung fu\', \'tofu\', \'typhoon\' (from Cantonese)! Chinese culture is literally IN the English language.\"——文化影响力的语言证据。", "\"古代高速公路\"：\"The Silk Road connected China to Rome 2000 years ago. Merchants traveled 7,000 km by camel. What do you think they talked about?\"——丝路历史的人性化叙述。", "\"你最骄傲的中国发明\"：\"If you could choose ONE Chinese invention to show to someone from 3000 years ago, what would you choose? Why?\"——逆向思维激发历史思考。"]',
        "langRows": '[["语言重点","训练方式","目标"],["历史文化词汇8个","历史图片+真实联结","能听说认读8个历史文化词汇"],["was invented/built（历史事件）","四大发明时态练习","能用过去时描述历史事实"],["has influenced/changed（持续影响）","时态辨析游戏","能用现在完成时描述历史的持续影响"],["过去时+完成时综合叙述","文化遗产报告写作","能综合运用两种时态叙述历史",true]]',
        "evalRows": '[["评价维度","A（优秀）","B（良好）","C（达标）","D（需努力）"],["词汇掌握","能准确使用8个历史文化词汇描述中国历史","能掌握6-7个","能掌握5个","少于5个"],["时态运用","能准确区分过去时和完成时，根据语义正确选择","时态基本正确，偶有混淆","能使用基本时态","时态使用困难"],["文化叙述","能用英语完整叙述中国历史文化成就，有深度","叙述基本完整","叙述简单但完整","叙述困难"],["报告写作","报告内容丰富，时态正确，文化自豪感充分","报告基本完整","完成基本报告","写作困难"]]',
        "lessonRows": '[["课时","主要内容","核心目标"],["第1课时","历史文化词汇（dynasty/silk/porcelain/Silk Road）+文化背景","能听说认读核心历史文化词汇"],["第2课时","四大发明英语叙述+was invented（过去时历史事件）","能用过去时描述历史发明事实"],["第3课时","has influenced（完成时持续影响）+时态对比","能用完成时描述历史的持续影响"],["第4课时","Let\'s read四大发明短文+关键信息提取","能理解中国历史文化英语短文"],["第5课时","综合复习+四大发明展示准备","综合运用历史词汇和时态"],["第6课时","单元检测+文化遗产报告展示","检测听说读写，展示历史文化描述能力"]]',
        "transitionNote": "Unit 6（Arts & Expression）：话题转向艺术与表达（Arts & Expression）；词汇：艺术形式（literature/music/painting/dance/film/theatre/sculpture/photography）+评价词汇（moving/thought-provoking/symbolic/masterpiece/expressive）；句型：This work expresses___. The artist has used___to convey___. What does it make you feel?；语法：宾语从句（I think that___）的进一步运用；以艺术话题收官五年级上册，语言表达的情感维度和批判性欣赏能力在本单元达到峰值。",
        "docxName": "上册五年级英语_Unit5_中国历史文化叙述_教材解析",
        "logName": "英语五上Unit5"
    },
    {
        "file": "wu_shang_en_unit6",
        "title": "Unit 6: Arts & Expression — 艺术表达与情感",
        "subtitle": "人教版（PEP）小学英语五年级上册 · Unit 6 教材解析",
        "rhythmNote": "艺术话题是情感语言的最高境界；用英语讨论艺术需要评价性语言和情感表达的综合；五年级上册以艺术收官，让学生感受语言本身就是艺术",
        "overviewItems": '["核心话题：艺术形式（Arts）的欣赏与情感表达", "核心句型：This artwork expresses ___. I think that ___. It makes me feel ___. The artist has used ___ to convey ___.", "核心词汇：literature, sculpture, photography, theatre, masterpiece, expressive, symbolic, moving, thought-provoking, convey", "语法重点：I think that___宾语从句；它使我感到___（情感动词make/make sb feel）"]',
        "analysisRows": '[["板块","主要内容","教学目标"],["Let\'s talk","Look at this painting! What do you think it expresses? I think that the artist is showing loneliness.","能用I think that表达对艺术作品的解读和评价"],["Let\'s learn","艺术形式词汇：literature/sculpture/photography/theatre/masterpiece/expressive/symbolic","能听说认读7个艺术相关词汇"],["Let\'s read","中国艺术欣赏短文：Chinese Art Through the Ages","能理解中国艺术介绍短文，感受中国艺术的独特魅力"],["语法重点","I think that___宾语从句（观点表达）；make sb feel___（情感表达）","能用宾语从句表达艺术观点"],["Art Review写作","写一篇艺术作品英语短评","能用英语写3-5句的艺术作品评论"]]',
        "keyPoints": '["I think that___是观点表达的成熟形式：与三年级的I think相比，I think that + 完整句子是更完整的观点表达；这是写作中议论段落的基础句型", "艺术欣赏没有标准答案：艺术解读是主观的；教师要明确告诉学生：你的解读和别人的不同不代表你错了；这种多元解释的教学态度保护学生的创造性思维", "中国艺术的世界地位：中国书法/中国水墨画/中国戏曲（京剧）在世界艺术史上有独特地位；用英语欣赏和介绍中国艺术，是五年级文化自信的高峰", "make sb feel的力量：Great art makes people feel something.——艺术的评价核心是情感反应；让学生用准确的情感词汇描述艺术带来的感受，是情感语言能力的体现"]',
        "difficulties": '["难点一：thought-provoking /ˈθɔːtprəˌvəʊkɪŋ/ ——thought（想法）+ provoking（激起的）= 引发思考的；用构词分析帮助记忆这个重要评价词", "难点二：convey /kənˈveɪ/ ——传达/表达的意思；与express相似但更强调「传递给受众」；艺术分析中的关键词；通过对比理解两词的细微差别", "难点三：宾语从句that的省略——I think (that) this is beautiful.——口语中常省略that；但写作中保留that更规范；给学生清楚的使用建议"]',
        "errorRows": '[["常见教学误区","问题分析","改进建议"],["艺术欣赏变成艺术历史课","花大量时间讲艺术史背景，忽视学生的感受表达","艺术教学的核心：让学生说出自己的感受和解读；老师的角色是引导而不是告诉答案"],["只欣赏西方艺术","Mona Lisa/Starry Night等西方名画，没有中国艺术","中国艺术是主体：张大千水墨画/齐白石虾/《富春山居图》——用英语欣赏中国艺术"],["评价词汇单一","学生描述艺术只会说beautiful/nice/good","系统教情感评价词：moving/thought-provoking/powerful/expressive/symbolic——艺术欣赏需要精确的语言",true]]',
        "activities": '[["活动名称","活动目标","操作要点","时间"],["中国艺术欣赏会","用英语表达对中国艺术的欣赏和解读","展示3-4幅中国艺术作品（书法/水墨画/民间艺术）；每人用I think that___说出自己的解读；没有对错——多元解读是艺术的魅力", "18分钟"],["我的艺术评论","写英语艺术短评，综合运用评价词汇","每人选一个喜欢的艺术作品（中外均可）；写4句评论：作品介绍+I think that___+It makes me feel___+Why I like it——综合写作任务", "20分钟"],["艺术创作+英语表达","用英语描述自己的创作意图","每人在纸上画/写/拍一件简单作品；然后用英语说：\'I created this to express___. I used___to convey___\'——语言为自己的创作赋予意义", "12分钟"]]',
        "demoTitle": "Unit 6 艺术欣赏+I think that宾语从句教学示范",
        "demoSteps": '["震撼艺术导入（5分钟）：展示齐白石的虾/张大千的泼墨山水；不说任何话，让学生沉浸30秒；\'What do you feel?\'——情感先于语言。", "艺术词汇教学（7分钟）：masterpiece/expressive/symbolic/moving/thought-provoking——每个词连接一件艺术作品；\'This painting is MOVING — it makes people feel emotional.\'", "I think that___教学（8分钟）：\'What do you think this painting shows?\'学生用I think___回答；\'Great! Let\'s add \'that\': I think THAT this painting shows loneliness.\'——从短句到完整宾语从句。", "情感反应（5分钟）：\'It makes me feel___. Great art makes you FEEL something.\'让学生用情感词汇描述艺术的感受——比描述内容更深层。", "创作+表达（5分钟）：\'Now create something tiny — a drawing, a word, a photo of something in the room. Then tell us: I created this to express___.\'——最小创作激活最大表达。"]',
        "storyHooks": '["\"艺术跨越语言\"：\"You don\'t need to speak Chinese to feel moved by Chinese music. You don\'t need to speak English to love Shakespeare. Art speaks a universal language.\"——艺术的普世价值。", "\"最贵的艺术品\"：\"A painting by Leonardo da Vinci sold for $450 million. A Chinese landscape by Zhang Daqian sold for $100 million. What makes art \'worth\' so much?\"——艺术价值的哲学思考。", "\"你的生活是艺术吗\"：\"Every day you make choices about what to wear, how to speak, what to create. In a way, your life is a work of art. What would you title it?\"——生活即艺术的启发。"]',
        "langRows": '[["语言重点","训练方式","目标"],["艺术词汇7个","中国艺术欣赏会","能听说认读7个艺术评价词汇"],["I think that___宾语从句","艺术解读活动","能用I think that表达对艺术的解读"],["It makes me feel___情感反应","情感词汇精确化","能用精确词汇描述艺术带来的情感"],["艺术评论写作","艺术短评写作","能用英语写简短的艺术作品评论",true]]',
        "evalRows": '[["评价维度","A（优秀）","B（良好）","C（达标）","D（需努力）"],["词汇掌握","能准确使用7个艺术词汇进行艺术评价","能掌握5-6个","能掌握4个","少于4个"],["宾语从句","能流利使用I think that___表达完整观点","基本流利，that有时省略","能使用I think___","使用困难"],["情感表达","能用丰富精确的词汇描述艺术带来的情感","情感词汇有限但使用准确","能描述基本情感","情感表达困难"],["艺术短评","评论内容有个人观点，语言准确，情感真实","评论基本完整","完成基本评论","写作困难"]]',
        "lessonRows": '[["课时","主要内容","核心目标"],["第1课时","艺术形式词汇（literature/sculpture/photography/theatre）+中国艺术导入","能听说认读核心艺术词汇"],["第2课时","评价词汇（masterpiece/moving/symbolic）+中国艺术欣赏","能用情感词汇描述艺术作品"],["第3课时","I think that___宾语从句+艺术解读讨论","能用宾语从句表达艺术观点"],["第4课时","Let\'s read中国艺术短文+关键信息提取","能理解中国艺术介绍短文"],["第5课时","综合复习+艺术评论写作","综合运用艺术词汇和观点表达"],["第6课时","单元检测+五年级上册艺术收官展示","检测听说读写，以艺术和文化自信收官"]]',
        "transitionNote": "五年级下册（Grade 5 Semester 2）：进入下半学期；语法深化：被动语态（was/were + 过去分词）的系统学习；时态综合运用；阅读进入更长的议论文和叙事文；写作开始有完整段落结构；话题：太空探索/生物多样性/媒体与信息/职业规划/中华文明/小说阅读；五年级下册是小学英语的能力巅峰阶段，为初中英语学习做最充分的准备。",
        "docxName": "上册五年级英语_Unit6_艺术表达情感_教材解析",
        "logName": "英语五上Unit6"
    },
]

src_dir = "/agent/workspace/english/src"
os.makedirs(src_dir, exist_ok=True)

for u in units:
    content = TEMPLATE.format(
        title=u["title"],
        subtitle=u["subtitle"],
        rhythmNote=u["rhythmNote"],
        overviewItems=u["overviewItems"],
        analysisRows=u["analysisRows"],
        keyPoints=u["keyPoints"],
        difficulties=u["difficulties"],
        errorRows=u["errorRows"],
        activities=u["activities"],
        demoTitle=u["demoTitle"],
        demoSteps=u["demoSteps"],
        storyHooks=u["storyHooks"],
        langRows=u["langRows"],
        evalRows=u["evalRows"],
        lessonRows=u["lessonRows"],
        transitionNote=u["transitionNote"],
        docxName=u["docxName"],
        logName=u["logName"]
    )
    filepath = os.path.join(src_dir, f"{u['file']}.js")
    with open(filepath, "w") as f:
        f.write(content)
    print(f"Written: {filepath}")

print(f"\nTotal written: {len(units)} files")
