const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: Protecting the Environment — 保护环境",
  subtitle: "人教版（PEP）小学英语六年级上册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级上册第二单元：环境保护的深化讨论；情态动词的辨析是语法核心；从个人行动到系统性思考，批判性语言能力在环境话题中得到锻炼",
  overviewItems: [
    "核心话题：环境保护与可持续发展（Environmental Protection & Sustainability）",
    "核心句型：We should/must___to protect___. It's our responsibility to___. If we don't___, ___will be in danger. Every small action counts.",
    "核心词汇：ecosystem, biodiversity, carbon footprint, renewable energy, endangered species, sustainable, deforestation + pollution, conservation",
    "语法重点：情态动词should/must/ought to的意义辨析；It's + 形容词 + to + 动词的形式主语结构"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Polar bears are endangered. We should reduce carbon emissions. It's our responsibility to protect them. Every person can make a difference.", "能用情态动词表达环保义务和建议"],
    ["Let's learn", "环境词汇：ecosystem/biodiversity/endangered/carbon footprint/renewable energy", "能认读环境保护词汇，理解其科学含义"],
    ["Environmental Action Plan", "制定班级/个人环保行动计划", "能用should/must制定有逻辑的环保行动计划"],
    ["语法重点", "should（建议）vs must（义务/必须）vs ought to（道义责任）的细微差别", "能理解并正确使用三个情态动词表达环保行动"],
    ["Environmental Report写作", "写一篇关于一个环境问题的报告", "能写结构完整的环境问题分析短文"]
  ],
  keyPoints: [
    "情态动词的意义梯度：should（建议/应该，比较轻）→ ought to（道义上应该，偏正式）→ must（必须/义务，比较重）；在环境语境中：「You should turn off the lights」vs「We must stop deforestation」——强度不同，语言选择反映价值判断",
    "It's + adj + to + 动词的形式主语：It's important to save water. It's our responsibility to protect endangered species.——这个结构避免了「Saving water is important」的头重脚轻；六年级开始感知英语的句子平衡",
    "碳足迹（carbon footprint）的具体化：What is YOUR carbon footprint? Taking a plane = 250kg CO2; Eating beef once = 27kg CO2; Using a phone for one year = 70kg CO2——具体数据让抽象词汇有了现实感",
    "环保行动的层次：个人行动（turn off lights/use reusable bags）→社区行动（plant trees/organize clean-ups）→政策倡导（write letters/raise awareness）——从小到大的行动层次训练学生的系统思维"
  ],
  difficulties: [
    "难点一：should/must/ought to的语义区分——在具体语境中，差别有时很细微；通过场景卡（紧急/日常/道义）让学生选择最合适的情态动词——情境判断比语法规则更有效",
    "难点二：endangered /ɪnˈdeɪndʒəd/、biodiversity /ˌbaɪəʊdaɪˈvɜːsɪti/——六年级词汇长度和复杂度显著增加；分音节法+词根分析（bio=生命，diversity=多样性）帮助理解和拼写",
    "难点三：被动语态的扩展使用——Forests are being destroyed. Animals are being hunted.——进行时被动（are being + pp）是六年级新语法点；在环境保护语境中自然引入"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["环保话题变成道德说教", "花大量时间强调「我们应该保护环境」，但没有具体行动和真实思考", "把道德倡导转化为具体的语言任务：「Write your top 3 actions. Explain WHY each one matters.」——具体行动比空洞宣言更有教育价值"],
    ["情态动词只做选择题", "通过选择题（should/must/ought to）练习情态动词，缺乏真实使用语境", "在真实的环保情境中选择：「Is this a suggestion or an obligation? Then use should or must.」——意义驱动形式选择"],
    ["忽视环境问题的复杂性", "环保话题被简化为「recycling is good」，没有讨论困难和取舍", "引入真实的两难困境：「A factory provides jobs for 500 families but also pollutes the river. What should be done?」——复杂问题产生复杂的语言", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["碳足迹计算器", "理解个人行为对环境的影响，激发改变动机", "学生填写「My Carbon Footprint」问卷（交通/饮食/用电）；计算结果；用I should/must___to reduce my carbon footprint说出改变计划——数据让环保有了个人意义", "15分钟"],
    ["濒危物种辩护团", "用情态动词为濒危物种的保护进行辩护", "每组选一种濒危动物（雪豹/中华白鳍豚/大熊猫）；准备「保护理由」：We must protect___because___. If we don't___, they will___——辩护任务激活情态动词的真实使用", "18分钟"],
    ["班级环保宪章制定", "综合运用should/must制定有效的行动计划", "全班讨论并投票制定「Class Environmental Charter」：5条must（必须执行）+ 5条should（尽量做到）；每条附上理由——真实的班级决策让语言有了意义", "18分钟"]
  ],
  demoScriptTitle: "Unit 2 碳足迹计算+濒危物种辩护教学示范",
  demoScriptSteps: [
    "情感导入（5分钟）：展示一张北极熊在融化冰块上的图片；「What do you see? How does it make you feel?」然后：「This bear is endangered. What can WE do? What MUST we do?」——情感先于语言，环保话题打开。",
    "词汇建立（7分钟）：词汇图卡：ecosystem/endangered/carbon footprint/renewable energy；每个词配一个关键数据：「Every hour, 3 species go extinct. Every day.」——数据给词汇带来紧迫感。",
    "情态动词辨析（8分钟）：「When I say SHOULD, it's a suggestion — like a friend's advice. When I say MUST, it's an obligation — like a law. When I say OUGHT TO, it's a moral duty — like what a good person does.」三张脸（朋友/法律/良心）——具象化情态动词的意义。",
    "濒危物种辩护（10分钟）：每组选择一种濒危动物；准备3条「保护理由」，用should/must/ought to；向「环境委员会」（其他同学）陈述；委员会投票——模拟真实决策场景。",
    "宪章起草（2分钟）：「Let's write our class environmental charter. What are the 3 things we MUST do? What are the 3 things we SHOULD do?」——班级公约让行动承诺落地。"
  ],
  storyHooks: [
    "「消失的动物」：「In your parents' lifetime, the Yangtze River dolphin went extinct. In YOUR lifetime, which animal might disappear?」——时间感让濒危问题具体化。",
    "「1.5度的差距」：「Scientists say if Earth gets 1.5 degrees warmer, 70% of coral reefs will die. If it gets 2 degrees warmer, 99% will die. That's the difference that makes YOUR choices matter.」——微小差距的巨大影响。",
    "「你愿意改变多少？」：「To reduce your carbon footprint by 50%, you would need to: stop eating beef, take trains instead of planes, and use solar energy. Would you do it? Which change is hardest?」——个人代价的真实讨论。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["should/must/ought to辨析", "濒危物种辩护+宪章制定", "能根据语义正确选用三个情态动词"],
    ["It's our responsibility/important to___", "环保报告写作", "能用形式主语结构表达环保责任"],
    ["If we don't___will be in danger", "辩护活动", "能用条件句表达不行动的后果"],
    ["环境词汇8个", "碳足迹计算+图卡", "能认读并使用8个环境保护词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["情态动词使用", "能准确区分should/must/ought to，语义选择恰当", "能使用should和must，区分基本正确", "能使用should表达环保建议", "情态动词使用混淆"],
    ["环境词汇", "能认读8个词汇并结合数据解释含义", "能认读6-7个词汇", "能认读5个核心词汇", "词汇掌握少于5个"],
    ["问题分析", "能分析环境问题原因、影响和解决方案", "能描述主要问题和解决方案", "能说出基本环保行动", "分析困难"],
    ["写作报告", "能写4-5句，结构完整，有问题/原因/解决方案", "能写3句，基本结构", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "环境词汇+濒危物种+情感导入", "能认读环境词汇，建立环保意识"],
    ["第2课时", "should/must/ought to辨析+环保行动讨论", "能正确使用三个情态动词"],
    ["第3课时", "碳足迹活动+个人环保计划制定", "能用情态动词制定具体环保计划"],
    ["第4课时", "濒危物种辩护+形式主语结构", "能用形式主语表达环保重要性"],
    ["第5课时", "综合复习+班级环保宪章制定", "综合运用所有本单元句型"],
    ["第6课时", "单元检测+环境报告写作展示", "检测听说读写，展示环保主题写作"]
  ],
  transitionNote: "Unit 3（School Life Around the World）：话题转向全球校园生活（School Life Around the World）；词汇：curriculum/semester/extracurricular/boarding school + uniform/cafeteria/principal；句型：In China, students___. However, in the UK___. I think___ is better because___；语法：however/while/whereas等对比连接词；从环境责任扩展到跨文化理解，比较性思维在校园生活语境中得到训练。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册六年级英语_Unit2_环境保护责任_教材解析.docx", buf); console.log("Done: 英语六上Unit2"); });
