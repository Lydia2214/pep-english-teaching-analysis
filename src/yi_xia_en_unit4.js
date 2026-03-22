const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 4: My Classroom — 我的教室",
  subtitle: "人教版（PEP）小学英语一年级下册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "一年级下册收官单元；教室是学生每天身处的环境，所有词汇都可以当场指认；Phonics完成一年级基础字母拼读的下半部分",
  overviewItems: [
    "核心话题：教室（Classroom）环境描述与物品位置表达",
    "核心句型：What's in the classroom? There is/are ___. Where is the ___? It's on/in/under the ___.",
    "核心词汇：classroom, desk, chair, blackboard, window, door, floor, wall, light, fan",
    "语音重点：Phonics Ff /f/：fish, fan, flower, frog；Gg /g/：girl, game, goat, grass"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：classroom/desk/chair/blackboard/window/door/floor/wall/light/fan", "能听说认读10个教室物品词汇"],
    ["Let's talk", "What's in the classroom? There is a blackboard. There are many desks.", "能用There is/are描述教室物品"],
    ["Location活动", "介词词组：on/in/under + 位置描述", "能用方位介词描述物品位置"],
    ["Phonics: Ff/Gg", "fish/fan/flower；girl/game/goat的拼读", "建立f→/f/，g→/g/ 的音形对应"],
    ["一年级英语学习回顾", "复习全册核心词汇与句型", "一年级英语学习的整体收官与自信建立"]
  ],
  keyPoints: [
    "指实物教学的终极场景：教室里的所有词汇都可以当场指认；不需要任何图片，直接在教室里转一圈：「This is the blackboard. These are desks.」——现实即教材，是一年级词汇教学最理想的状态",
    "There is/are的自然引入：There is a blackboard.（单数）vs There are many desks.（复数）；一年级不讲语法，只通过指实物重复正确形式输入；学生会感觉到单数用is、复数用are",
    "方位介词的具体化：on/in/under通过实物操作内化；教师把书放在桌子上：「The book is on the desk.」放进抽屉：「It's in the desk.」放到桌子下面：「It's under the desk.」——动作记忆比语言讲解深刻得多",
    "一年级收官的仪式感：这是学生完成的第一个完整英语学期；回顾全册学过的词汇和句型，帮助学生建立「我学了很多英语」的成就感——这个正向的自我认知比词汇本身更有价值"
  ],
  difficulties: [
    "难点一：There is/are的数量一致——对一年级学生，单复数的区分仍然是挑战；只需大量正确输入，不做语法分析；重点是多次听到正确形式",
    "难点二：blackboard /ˈblækbɔːrd/ 三音节对一年级有挑战；用「黑·板·板」三步走记忆：black-board，配合拍黑板的动作",
    "难点三：/f/ 和 /v/ 的混淆（虽然/v/在Grade 1还未出现，但部分学生会把fish读成vish）；强调上牙碰下唇，送气——用一根羽毛测试：fan能吹动羽毛，f的气流要明显"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["忽视教室实物的教学价值", "用PPT图片教classroom物品，白白浪费了真实教室这个天然教材", "全程指实物：站起来转一圈，手指每个物品说出名称——教室就是最好的挂图"],
    ["There is/are讲解过度", "花大量时间解释be动词的单复数规则，一年级不需要也无法理解", "多说正确句子：There is a door. There are six windows. 反复输入，等待学生自然感知"],
    ["收官课流于形式", "最后一课只是复习，没有成就感的建立", "设计「我的英语护照」：让学生写下或画出这一学年学过的所有英语词汇，感受自己的积累", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["教室大搜索", "在真实环境中认识和巩固教室词汇", "教师说单词，学生跑到/指向/触摸对应的教室物品；速度和趣味并重；引入there is/are自然描述", "12分钟"],
    ["藏宝游戏（介词实操）", "通过游戏内化on/in/under介词", "教师把一个小物品藏在教室某处（桌上/椅子下/门后），学生用Where is it? Is it on/in/under___?问直到找到；找到后说It's on/under/in the ___", "15分钟"],
    ["我的英语护照制作", "回顾全册学习成果，建立英语学习成就感", "每人制作迷你英语护照：画出或写下这一年学过的词汇分类（动物/颜色/身体/玩具/文具/家人/教室）；展示并互相欣赏", "15分钟"]
  ],
  demoScriptTitle: "Unit 4 教室大搜索+介词藏宝游戏教学示范",
  demoScriptSteps: [
    "词汇热身（5分钟）：指着教室里的实物逐一介绍：「This is the blackboard. These are chairs.」让学生跟读；然后教师不说话，只指，学生说单词——从被动到主动。",
    "There is/are引入（5分钟）：「In our classroom, there is one blackboard.」边说边伸出一根手指；「There are many desks.」双臂展开表示many；学生跟说句子。",
    "教室大搜索（8分钟）：说单词，学生快速触摸对应物品；升级：说描述句「Something you write on」学生猜并触摸——加入思维挑战。",
    "藏宝游戏（10分钟）：把一个文具盒/小玩具「藏」在明显的地方（桌上/椅子下/书包里）；全班问「Where is it? Is it on the desk?」教师回答Yes/No；找到后说出完整位置句。",
    "英语护照收官（2分钟）：「You've learned so much English this year! Let's make your English Passport.」分发护照模板，学生填写——用成就感结束一年级英语学习。"
  ],
  storyHooks: [
    "「教室的眼睛」：「If the classroom could talk, what would it say? The blackboard says I help you learn. The door says I welcome you every day.」引导学生用英语拟人化教室物品。",
    "「全世界的教室」文化对比：展示不同国家教室的图片（日本的榻榻米教室/芬兰的户外教室/埃及的简陋教室）；「Our classroom is____」——感受同一个词对应不同的现实。",
    "「一年级英语冒险回顾」：「还记得第一天上英语课，我们学的第一个词是什么？」回顾Hello!→身体部位→颜色→玩具→家人→动物→文具→教室——一次完整的学习旅程的呈现。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["教室词汇10个", "实物指认+触摸游戏", "能听说认读10个教室物品词汇"],
    ["There is/are___", "教室描述+听说练习", "能用There is/are描述教室物品"],
    ["on/in/under方位介词", "藏宝游戏实操", "能用on/in/under描述物品位置"],
    ["Phonics Ff /f/ Gg /g/", "图卡拼读", "建立f→/f/，g→/g/的音形对应", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读10个教室词汇", "能掌握8-9个", "能掌握6个核心词汇", "掌握少于6个"],
    ["环境描述", "能用There is/are___流利描述教室", "能使用句型，基本准确", "在引导下能描述", "句型使用困难"],
    ["方位表达", "能准确用on/in/under描述位置", "能使用2-3个介词", "能理解介词含义", "介词使用困难"],
    ["全年英语成就", "能回忆全册主要词汇和句型，有学习自信", "能回忆大部分内容", "能回忆部分内容", "全年学习印象模糊"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "教室词汇导入（desk/chair/blackboard/window/door）+实物指认", "能听说认读5个基础教室词汇"],
    ["第2课时", "扩展词汇（floor/wall/light/fan/classroom）+There is/are引入", "扩展词汇，引入存在句描述"],
    ["第3课时", "方位介词on/in/under+藏宝游戏", "能用方位介词描述物品位置"],
    ["第4课时", "Phonics Ff/Gg + 拼读练习", "建立f→/f/ g→/g/的音形对应"],
    ["第5课时", "综合复习+教室大搜索活动", "综合运用教室词汇和描述句型"],
    ["第6课时", "单元检测+英语护照制作收官", "检测听说，建立一年级英语学习成就感"]
  ],
  transitionNote: "二年级上册（Grade 2 Semester 1）：话题扩展至学校生活（School Life）；词汇进入季节、天气、食物、数字等更丰富的生活话题；句型从单一描述发展到问答交流；Phonics进入Hh/Ii等字母；学生在一年级积累的基础词汇将在二年级开始真正用于交流，从输入转向输出。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册一年级英语_Unit4_教室环境方位介词_教材解析.docx", buf); console.log("Done: 英语一下Unit4"); });
