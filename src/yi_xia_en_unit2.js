const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: Animals — 动物",
  subtitle: "人教版（PEP）小学英语一年级下册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "动物话题是最能激发低龄学生热情的话题；大量图片、动物声音、模拟动作，多感官全面调动",
  overviewItems: [
    "核心话题：动物（Animals）的认识与喜好表达",
    "核心句型：I like ___. I don't like ___. It's a ___. Look at the ___!",
    "核心词汇：dog, cat, bird, fish, rabbit, monkey, elephant, tiger, panda",
    "语音重点：Phonics Bb /b/：ball, book, bed, boy, bag；Cc /k/：cat, cup, car, cake"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's learn", "词汇：dog/cat/bird/fish/rabbit/monkey/elephant/tiger/panda", "能听说认读9个动物词汇"],
    ["Let's talk", "Look at the panda! I like pandas. Do you like tigers?", "能用I like/don't like表达动物喜好"],
    ["Animal Sounds活动", "听动物叫声猜动物名称", "通过听觉线索激活动物词汇"],
    ["Phonics: Bb/Cc", "ball/book/bed; cat/cup/car的拼读", "建立b→/b/，c→/k/ 的音形对应"],
    ["Old MacDonald Had a Farm歌曲", "农场动物歌曲与动物声音", "在歌曲中综合动物词汇与模拟声音"]
  ],
  keyPoints: [
    "动物词汇与真实情感连接：每个学生对动物都有真实的喜好，I like/I don't like在这里有最真实的意义；先让全班举手（who likes dogs? tigers?），再教对应语言",
    "I don't like的引入时机：否定式在遇到不喜欢的动物时自然产生；先教I like（积极情感），当学生对某动物摇头时顺势引入I don't like——情感驱动语言",
    "动物声音的跨语言意识：同一动物在中英文中「叫法」不同（中文「汪汪」/英文「Woof woof」）；这是文化差异的有趣入口，让学生感受英语的独特性",
    "Panda是中国文化符号：Panda是中国特有的动物，在英语里也叫panda——这是中文直接进入英语的例子；激发民族文化自豪感的同时感受语言借用现象"
  ],
  difficulties: [
    "难点一：elephant /ˈelɪfənt/ 是本单元最长的词——三个音节对一年级有挑战；用「三步走」记忆：el-e-phant，配合大象三步走的动作",
    "难点二：fish的复数——fish本身既是单数也是复数（two fish，不是fishes）；一年级暂不深讲，用I like fish直接练习即可",
    "难点三：/b/与/p/的混淆——两者发音部位相同，区别在清浊；book /b/ vs park /p/；用一张纸放在嘴边，/p/吹走纸，/b/不吹——直观区分清浊辅音"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["词汇表太长，全部要求掌握", "9个动物词汇一次掌握对一年级太重；重点掌握6个，其余认识即可", "分层：dog/cat/bird/fish/rabbit/panda为核心词；elephant/tiger/monkey为扩展词"],
    ["只教词汇不教语用", "学生认识动物词却不知道如何在交流中使用", "每节课设计真实交流场景：动物投票/动物调查/动物问答游戏"],
    ["忽视Old MacDonald的歌词延伸", "歌曲只是娱乐，没有利用歌曲结构扩展语言", "用歌曲结构仿编：Old MacDonald had a farm, ...and on that farm he had a PANDA!", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["Animal Guess（动物猜谜）", "激发词汇提取动机", "听动物声音猜动物名→看动物局部图猜→全图揭晓；三个线索层层猜，兴趣递增", "12分钟"],
    ["I like/I don't like 投票墙", "真实表达动物喜好", "全班为每种动物投票（喜欢/不喜欢），统计结果；每人发言说I like___. I don't like___.", "15分钟"],
    ["Animal Action（动物律动）", "用动作辅助记忆动物词汇", "边说单词边模仿动物动作：dog→四肢爬行；bird→张开双臂；elephant→摆鼻子", "10分钟"]
  ],
  demoScriptTitle: "Unit 2 Animal Guess猜动物游戏教学示范",
  demoScriptSteps: [
    "听声音导入（3分钟）：关闭投影，只播放动物声音（狗叫/猫叫/大象叫），学生猜：Is it a dog? Is it a cat? 先不揭晓，制造悬念。",
    "词汇图卡（5分钟）：一边播放声音，一边出示动物图卡揭晓；学生大声说动物名称；逐一贴在黑板上建立词汇墙。",
    "I like引入（5分钟）：指着每个动物图卡，教师表演喜欢或不喜欢的表情：I like dogs! 摸摸狗图（做出喜欢表情）；I don't like spiders! 做出害怕表情。",
    "全班投票（8分钟）：每种动物举手投票，在黑板上画正字统计；统计完后让几个学生说：I like rabbits. I don't like monkeys.——真实的统计数据驱动语言使用。",
    "Old MacDonald（9分钟）：学唱Old MacDonald，先听一遍，再逐段学；仿编：把歌词里的动物换成今天学的动物，全班一起改编演唱。"
  ],
  storyHooks: [
    "「动物园的一天」情境：假设全班去动物园，遇到各种动物——Oh look! It's a panda! Do you like pandas? 把课堂变成虚拟动物园。",
    "「中国国宝」文化时刻：Panda在全世界都叫panda（来自中文「熊猫」的音译）——这是中文影响英语的例子；Tiger在中文里有「老虎」，但英语tiger来自希腊语——语言的旅行。",
    "「我的动物朋友」画报：每人画一种自己最喜欢的动物，写上I like___，贴成班级动物爱好墙。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["动物词汇9个", "图卡认读+动物律动", "能听说认读6个核心动物词汇"],
    ["I like/I don't like", "班级投票+个人表达", "能用I like/don't like真实表达动物喜好"],
    ["Phonics Bb /b/", "ball/book/bed/boy拼读", "建立b→/b/的音形对应"],
    ["Phonics Cc /k/", "cat/cup/car拼读", "建立c→/k/的音形对应（软c后续再学）", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读9个动物词汇", "能掌握7-8个", "能掌握6个核心词汇", "掌握少于6个"],
    ["喜好表达", "能流利说I like/don't like并解释why", "能说I like/don't like___", "在引导下能表达", "表达困难"],
    ["拼读能力", "能拼读含/b/和/k/的单词", "能拼读大多数", "能感知音形对应", "拼读困难"],
    ["歌曲参与", "能完整跟唱Old MacDonald并能仿编", "能跟唱基本内容", "能参与跟唱", "参与度低"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "动物词汇导入（dog/cat/bird/fish/rabbit）+听声猜动物", "能听说认读5个动物词汇"],
    ["第2课时", "词汇扩展（monkey/elephant/tiger/panda）+I like引入", "扩展词汇，引入I like表达喜好"],
    ["第3课时", "I don't like+投票活动+Old MacDonald", "掌握否定喜好表达，通过歌曲综合词汇"],
    ["第4课时", "Phonics Bb/Cc + 拼读练习", "建立b→/b/ c→/k/的音形对应"],
    ["第5课时", "复习巩固+动物喜好调查报告", "综合运用动物词汇和I like/don't like"],
    ["第6课时", "单元检测+我的动物朋友展示", "检测听说，展示动物画报"]
  ],
  transitionNote: "Unit 3（My School Things）：话题转向学习用品（pencil/pen/ruler/eraser/book/bag）；句型：I have a/an ___. Is this your ___? Yes/No；Phonics推进至Dd /d/ 和 Ee /e/；从动物的趣味话题回到学校日常物品。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册一年级英语_Unit2_动物喜好Phonics_教材解析.docx", buf); console.log("Done: 英语一下Unit2"); });
