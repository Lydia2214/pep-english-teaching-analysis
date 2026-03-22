const { buildDocument, Packer, fs } = require("../docx_template");
const unit = {
  title: "Unit 4: Community Service — 社区服务与公民意识",
  subtitle: "人教版（PEP）小学英语四年级下册 · Unit 4 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "社区服务话题培养学生的社会责任感；过去时在服务描述中得到深化运用；It made me feel___是情感表达的进阶——语言连接行动与感受",
  overviewItems: [
    "核心话题：社区服务（Community Service）与志愿精神",
    "核心句型：I volunteered to ___. We helped ___ by ___ing. It made me feel ___. Have you ever done volunteer work?",
    "核心词汇：volunteer, donate, organize, participate, elderly, disabled, homeless, fundraising, charity, kindness",
    "语法重点：过去时描述服务经历；by + 动名词（手段）；make sb feel___（使人感到）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Last weekend, we helped clean the park. We picked up litter. It felt great!", "能用过去时描述社区服务经历"],
    ["Let's learn", "服务词汇：volunteer/donate/organize/elderly/disabled/homeless/charity", "能听说认读7个社区服务相关词汇"],
    ["Let's read", "学生志愿者经历短文：Our Day at the Shelter", "能理解志愿服务经历短文"],
    ["语法重点", "helped___by___ing（通过什么方式帮助）；make sb feel___（使感到）", "能用by+动名词描述服务方式"],
    ["Community Service Plan", "用英语规划一次社区服务活动", "能用英语描述服务目标、方式和预期感受"]
  ],
  keyPoints: [
    "by + 动名词描述手段：We helped the elderly by reading to them.——by后面接动名词（读书这个行为）描述帮助的方式；这个结构在四年级是新语法点，但意义直观；从意义理解出发",
    "It made me feel___的情感语言：made me feel happy/proud/useful/warm inside——情感语言让服务描述有了深度；鼓励学生用英语表达帮助他人后的真实感受——这比描述行为更有价值",
    "volunteer vs volunteer的词性：volunteer既是名词（I'm a volunteer）也是动词（I volunteered to help）；通过两种用法的对比，建立词性意识",
    "社区服务的文化多样性：中国的「雷锋精神」；英美的community service；日本的社区清扫文化——不同文化中都有服务精神，名称不同，意义相通"
  ],
  difficulties: [
    "难点一：by + 动名词——「We helped by cleaning.」中by后接动名词的形式；区分by（手段）和for（目的）：「We work FOR money. We learn BY practicing.」",
    "难点二：elderly vs old——elderly（老年人）比old（老的）更礼貌和正式；英语语言文化中对年长者的称呼有敏感度；这是语用能力的一部分",
    "难点三：fundraising /ˈfʌndreɪzɪŋ/ ——fund（资金）+raise（筹集）+ing；构词分析帮助记忆；联系「给灾区筹款」的真实经历"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["服务只是话题，没有真实体验", "只在课堂上谈论服务，没有真实的服务经历", "如果可能，组织一次真实的小型服务活动（打扫校园/给低年级同学讲故事）；用英语描述真实体验"],
    ["感受描述只用good/happy", "学生描述服务感受只会说It was good/I felt happy", "引入更丰富的情感词汇：proud/warm/fulfilled/meaningful/inspired；展示真实的感受差异"],
    ["忽视服务对象的尊严", "讨论帮助homeless/elderly时用词不当，显得俯视", "语言教育中的尊重：「We help each other. Everyone has dignity. We serve BESIDE people, not ABOVE them.」——服务精神的正确价值观", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["我的服务经历分享", "用过去时描述真实或想象的服务经历", "每人描述一次帮助他人的经历（可以是小事）：「Once, I helped an elderly woman carry her groceries. It made me feel proud.」——真实经历激活服务语言", "15分钟"],
    ["社区服务设计工作坊", "综合运用服务词汇制定行动计划", "小组设计一次社区服务：服务对象/服务内容/所需物品/预期感受；用英语写计划书；展示给全班——创意任务驱动语言综合运用", "20分钟"],
    ["感受词汇光谱", "丰富情感词汇，精确表达服务感受", "在黑板画「感受光谱」（从OK到amazing）；让学生把服务感受词汇放在光谱上：好/开心/自豪/感动/深受启发——情感词汇的精细化", "12分钟"]
  ],
  demoScriptTitle: "Unit 4 服务经历+by动名词+情感表达教学示范",
  demoScriptSteps: [
    "情感导入（5分钟）：「Has anyone ever helped a stranger? What happened? How did you feel?」让学生分享（中文可以）；教师帮助转化成英语表达——真实情感体验开启话题。",
    "服务词汇教学（7分钟）：出示服务场景图片；每张图教两个词：cleaning park / volunteer；visiting elderly / charity；每个场景问「How would YOU feel doing this?」",
    "by+动名词教学（8分钟）：「We helped the park by cleaning it.」在黑板写句子；强调by + cleaning（-ing形式）；「We helped elderly people by___?」学生补充：reading/talking/cooking——创造性造句。",
    "It made me feel___（5分钟）：「When I help someone, it makes me feel...」教师真诚分享；「What does it make YOU feel?」让学生用新词汇描述感受——情感真实性。",
    "服务计划布置（5分钟）：「Design a community service event for your neighborhood. What will you do? Who will you help? How?」——任务延伸到课后思考。"
  ],
  storyHooks: [
    "「雷锋精神与英语世界」：「China has Lei Feng Spirit—selfless service. In English-speaking countries, there's volunteerism. Different names, same heart.」——中西服务文化比较。",
    "「一个行动改变世界」：「A 16-year-old started a charity that collected 1 million books for poor children. One person, one action.」——激励学生相信个人行动的力量。",
    "「感恩与给予的循环」：「When you help others, you often receive more than you give—new friends, new skills, new confidence. Why?」——服务的反馈性思考。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["服务词汇7个", "场景图片教学", "能听说认读7个社区服务词汇"],
    ["I volunteered to___/We helped___", "服务经历分享", "能用过去时描述服务经历"],
    ["by + 动名词（手段）", "by句型造句", "能用by+动名词描述服务方式"],
    ["It made me feel___情感表达", "感受词汇光谱", "能用丰富的情感词汇描述服务感受", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确使用7个服务词汇描述服务场景", "能掌握5-6个", "能掌握4个核心词汇", "少于4个"],
    ["服务描述", "能用过去时连贯描述服务内容和方式", "能描述服务内容，方式表达基本正确", "能描述基本服务内容", "描述困难"],
    ["情感表达", "能用丰富词汇描述服务感受，情感真实", "能表达感受，词汇有限", "能说出基本感受", "情感表达困难"],
    ["服务计划", "计划具体可行，语言准确，体现服务精神", "计划基本可行", "完成基本计划", "计划完成困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "服务词汇（volunteer/donate/elderly/disabled）+服务场景导入", "能听说认读核心服务词汇"],
    ["第2课时", "过去时服务描述+I volunteered to___句型", "能用过去时描述服务经历"],
    ["第3课时", "by+动名词手段描述+It made me feel___感受", "能描述服务方式和情感体验"],
    ["第4课时", "Let's read志愿服务短文+关键信息提取", "能理解志愿服务主题短文"],
    ["第5课时", "综合复习+社区服务设计工作坊", "综合运用服务词汇和表达"],
    ["第6课时", "单元检测+服务计划展示", "检测听说读写，展示服务语言和公民意识"]
  ],
  transitionNote: "Unit 5（Technology & Innovation）：话题转向科技创新（Technology）；词汇：invention/innovation/artificial intelligence/robot/smart device/app/code/digital；句型：In the future, robots will___. Technology has changed our lives by___. What can you do with technology?；语法：will + 动词（未来时初步感知）；从过去的历史和服务，跳向未来的科技，时态跨度从past到future，语言的时间维度完整覆盖。"
};
const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册四年级英语_Unit4_社区服务公民意识_教材解析.docx", buf); console.log("Done: 英语四下Unit4"); });
