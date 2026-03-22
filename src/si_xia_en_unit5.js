const { buildDocument, Packer, fs } = require("../docx_template");
const unit = {
  title: "Unit 5: Technology & Innovation — 科技创新与未来",
  subtitle: "人教版（PEP）小学英语四年级下册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "科技话题点燃学生的想象力和未来感；will的未来时让英语有了「预言」的功能；中国科技成就的英语介绍让学生有了现代文化自豪感",
  overviewItems: [
    "核心话题：科技创新（Technology & Innovation）与未来展望",
    "核心句型：In the future, ___ will ___. Technology can help us ___. I think robots will ___. What invention do you find most useful?",
    "核心词汇：invention, robot, artificial intelligence, smart device, app, digital, code, satellite, space station",
    "语法重点：will + 动词原形（一般将来时初步感知）；I think + 句子（观点表达）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "In the future, robots will do our homework! Do you think so? I think AI will change everything.", "能用will表达对未来科技的预测，用I think表达观点"],
    ["Let's learn", "科技词汇：robot/artificial intelligence/smart device/app/code/satellite/space station", "能听说认读7个科技词汇"],
    ["Let's read", "中国科技成就短文：China in Space", "能理解科技成就介绍短文，感受中国科技自豪感"],
    ["语法重点", "will的未来时感性接触；I think___观点句型", "能初步使用will预测未来，用I think表达看法"],
    ["Future Invention设计", "设计并用英语介绍一项未来发明", "能用英语完整介绍一项创意发明的功能和影响"]
  ],
  keyPoints: [
    "will的「预测」功能：In the future, cars will fly.——will表示预测/意愿；这是未来时态的核心意义；与「现在发生的事」对比，让学生感受时态的时间意义",
    "I think___的观点表达：I think AI will replace some jobs.——I think引导的观点句让语言从「描述事实」升级到「表达看法」；这是批判性思维的语言起点",
    "中国科技成就是绝佳话题：中国空间站/北斗卫星/高铁/5G/量子计算机——这些成就用英语介绍，让学生感受「科技强国」与英语语言的连接；激发科技热情和文化自豪感",
    "artificial intelligence /ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/：AI是最重要的当代科技词汇；可以先教AI这个缩写，再教全称；学生已经在使用AI工具，语言和经验有真实联结"
  ],
  difficulties: [
    "难点一：satellite /ˈsætəlaɪt/ 三音节；联系「中国北斗卫星」（China's Beidou satellite）记忆；卫星是学生日常生活中GPS/手机信号的来源——功能联结",
    "难点二：artificial intelligence的理解——artificial（人造的）+ intelligence（智慧）= 人造智慧；与natural intelligence（自然智慧）对比——构词分析",
    "难点三：I think + 句子结构——I think robots will help us. 注意I think后面是完整句子，不需要that（口语中常省略）"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["科技词汇停留在认识层面", "只教学生认识robot/AI，不能用于表达观点", "每个科技词汇必须连接一个观点：「I think robots will___」——从认识到表达"],
    ["未来时只教will，不讨论意义", "语法重点放在will的形式，忽视了未来的不确定性", "讨论「未来是确定的还是不确定的？」「We predict, but we don't know for sure.」——批判性思维嵌入语法学习"],
    ["忽视中国科技成就", "只讲SpaceX/Apple/Google等西方科技公司", "明确告知：China's space station/Beidou/Huawei/5G领先世界——科技话题中的中国视角", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["未来世界辩论", "用will和I think表达对科技未来的预测和观点", "辩题：「AI will replace teachers in 50 years. Yes or No?」两组辩论，用I think/I don't think + will___支持观点——批判性思维+语言表达", "18分钟"],
    ["我的未来发明", "用英语描述创意发明，激发科技想象力", "每人设计一项未来发明；用英语写3句：名称/功能/影响；「My invention is a___. It will___. In the future, it will help people to___」", "17分钟"],
    ["中国科技成就展示", "用英语介绍中国科技成就，建立科技自豪感", "小组选一项中国科技成就（空间站/北斗/高铁/量子计算机）；用英语介绍：是什么/用途/为什么了不起——语言+文化的综合输出", "12分钟"]
  ],
  demoScriptTitle: "Unit 5 will未来时+科技词汇+未来辩论教学示范",
  demoScriptSteps: [
    "科技震撼导入（5分钟）：展示10年前vs现在的科技对比（手机/AI/无人机）；「10 years ago, nobody had a smartphone. Now everyone does! What will happen in the NEXT 10 years?」",
    "科技词汇教学（7分钟）：robot/AI/smart device/satellite逐一教；每个词连接真实产品（教师手机=smart device；GPS=satellite）——词汇与现实的连接。",
    "will引入（8分钟）：「Let's PREDICT the future!」写：「In 2050, cars WILL fly.」「Robots WILL cook our meals.」强调will + 动词原形；问学生「What do YOU think will happen?」",
    "I think表达（5分钟）：「I THINK AI will be a good helper. But I don't think robots will replace human feelings.」——示范有观点的表达；让学生也说I think___",
    "未来发明热身（5分钟）：「If you could invent ONE thing for the future, what would it be?」快速收集创意——热身为下节课的发明设计做准备。"
  ],
  storyHooks: [
    "「中国的宇宙梦」：「China's Tiangong Space Station is orbiting Earth right now. Chinese astronauts live and work there. How does that make you feel?」——航天成就的情感联结。",
    "「AI会思考吗」：「AI can write poems, paint pictures, and win chess. But can it FEEL happy? Can it dream?」——哲学问题激发深层思考。",
    "「技术的双刃剑」：「The same technology that helps us also creates problems. Can you think of a technology that has both good and bad sides?」——批判性技术素养。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["科技词汇7个", "真实产品联结教学", "能听说认读7个科技词汇"],
    ["In the future, ___will___预测", "未来世界辩论", "能用will表达对未来的预测"],
    ["I think___观点表达", "辩论和创意发明介绍", "能用I think表达科技观点"],
    ["中国科技成就英语介绍", "成就展示", "能用英语介绍中国科技成就", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确使用7个科技词汇描述技术功能", "能掌握5-6个", "能掌握4个核心词汇", "少于4个"],
    ["未来预测", "能用will流利预测未来，内容有创意", "能预测，will使用基本正确", "能使用will预测", "will使用困难"],
    ["观点表达", "能用I think表达有理由的观点，逻辑清晰", "能表达观点，理由简单", "能说出观点", "观点表达困难"],
    ["发明介绍", "发明创意丰富，介绍完整，语言流畅", "发明有基本介绍", "完成基本介绍", "介绍困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "科技词汇（robot/AI/smart device/satellite）+真实产品联结", "能听说认读核心科技词汇"],
    ["第2课时", "will未来时感性接触+科技预测", "能用will表达对未来的预测"],
    ["第3课时", "I think___观点表达+未来辩论", "能用I think表达科技观点"],
    ["第4课时", "Let's read中国科技短文+关键信息提取", "能理解中国科技成就介绍短文"],
    ["第5课时", "综合复习+未来发明设计", "综合运用科技词汇和未来时表达"],
    ["第6课时", "单元检测+未来发明博览会展示", "检测听说读写，展示科技创新语言"]
  ],
  transitionNote: "Unit 6（Cultures Around the World）：话题转向世界文化（World Cultures）；词汇：continent/culture/custom/tradition/monument/landmark/typical food + 各大洲文化特色；句型：In___, people usually___. One famous landmark is___. The typical food is___. What do you know about___?；语法：复习总结四年级全年语法（过去时/比较级/should/will）；以世界文化视野收官四年级下册，英语语言的国际交流功能得到最完整的体现。"
};
const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册四年级英语_Unit5_科技创新未来_教材解析.docx", buf); console.log("Done: 英语四下Unit5"); });
