const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 5: Technology & Society — 科技与社会",
  subtitle: "人教版（PEP）小学英语六年级上册 · Unit 5 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级上册第五单元：科技与社会的辩证分析；On the one hand___On the other hand___是核心语法结构；批判性思维在科技议题中达到小学阶段的高点",
  overviewItems: [
    "核心话题：科技对社会的影响（Impact of Technology on Society）",
    "核心句型：Technology has changed the way we___. On the one hand,___. On the other hand,___. I wonder whether___is always a good thing.",
    "核心词汇：artificial intelligence, social media, digital divide, automation, privacy, algorithm, cybersecurity + beneficial, harmful, dependency",
    "语法重点：On the one hand___On the other hand___（辩证结构）；Technology has changed the way + 从句；I wonder whether/if___（间接疑问句）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Artificial intelligence has changed the way we work and learn. On the one hand, it saves time. On the other hand, it might take people's jobs. I wonder whether this is always good.", "能用辩证结构分析科技的利弊"],
    ["Let's learn", "科技词汇：AI/social media/digital divide/automation/privacy/algorithm", "能认读科技词汇，理解其社会影响"],
    ["Tech Debate辩论", "分析某一科技的优缺点，用辩证结构表达", "能用On the one hand___On the other hand___构建辩证论述"],
    ["语法重点", "辩证连接词结构；Technology has + 现在完成时（影响至今）", "能使用辩证结构分析议题，现在完成时描述科技影响"],
    ["Tech & Society短文写作", "写一篇分析科技利弊的短文", "能写结构完整的辩证分析段落"]
  ],
  keyPoints: [
    "On the one hand___On the other hand___的辩证思维：这个结构不是「非此即彼」，而是「两个都真实」——同一个科技既可以帮助人，也可能伤害人；辩证思维是六年级最重要的思维方式升级",
    "Technology has changed的现在完成时：「AI has changed the way we learn」——has changed强调影响延续至今；这不是「昨天发生的事」，而是「持续改变中的现实」；让学生感知现在完成时的「相关性」",
    "I wonder whether/if的间接疑问句：I wonder whether AI will replace human teachers.——这个结构比直接问句更有深度感，体现了思考的不确定性；六年级学生开始用更成熟的语言表达不确定",
    "数字鸿沟（digital divide）的公平意识：Some people have fast internet and the latest devices. Others have nothing.——科技不是人人平等的；这个认知让学生的科技讨论超越「AI很酷」的表层，触及社会公正"
  ],
  difficulties: [
    "难点一：On the one hand___on the other hand___的并行结构——两个部分需要语法并行（都是名词短语，或都是完整句）；通过范例对比让学生感知并行结构的美感",
    "难点二：间接疑问句语序——I wonder whether AI is good（陈述句语序，不倒装）而不是I wonder whether is AI good；间接疑问句语序是六年级重要语法点，通过大量例句输入建立语感",
    "难点三：科技词汇的多音节：algorithm /ˈælɡərɪðəm/；cybersecurity /ˌsaɪbəsɪˈkjʊərɪti/——六年级词汇的发音和拼写挑战达到最高点；词根分析+分音节法"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["科技辩论只说优点", "学生讨论AI/社交媒体只说好处，不提风险", "强制要求辩证：「For every benefit you mention, you must also mention a potential problem.」——规则培养辩证习惯"],
    ["On the one hand结构用完就忘", "课上用了连接词，课后写作又变回and/but", "写作评分标准明确要求：「Must use at least ONE on the one hand___on the other hand___structure」——评价导向改变写作行为"],
    ["科技议题太抽象", "讨论AI和算法，但学生没有真实的接触经验", "从学生真实经验出发：「Have you ever used a translation app? Have you ever watched a video recommended by an algorithm?」——把抽象议题连接到具体经历", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["科技利弊天平", "用辩证结构分析一项科技的利弊", "每组选一项科技（社交媒体/AI翻译/在线游戏/机器人）；画「天平」：左边On the one hand（好处），右边On the other hand（坏处）；天平倾哪边说明什么——可视化促进辩证思考", "15分钟"],
    ["Tech Debate科技辩论", "用英语进行有结构的科技利弊辩论", "辩题：「Social media does more harm than good to teenagers.」正反两组；每组用On the one hand___On the other hand___构建论点；计时2分钟陈述——正式辩论结构训练", "22分钟"],
    ["I Wonder科技提问墙", "用间接疑问句表达对科技的思考", "每人写3个I wonder whether/if___的问题（关于AI/隐私/未来科技）；贴到「I Wonder Wall」；全班投票选出最值得思考的问题——问题比答案更有价值", "12分钟"]
  ],
  demoScriptTitle: "Unit 5 科技天平+社交媒体辩论教学示范",
  demoScriptSteps: [
    "科技导入（5分钟）：「In the last 5 minutes, how many of you checked your phone? How many of you used an app? You're already living in a tech world. Today, let's think CRITICALLY about it.」——从习惯行为切入批判性思考。",
    "词汇建立（7分钟）：词汇图卡+具体案例：artificial intelligence（围棋AI战胜人类）/digital divide（有网络vs没网络的学习差距）——每个词汇都与真实世界案例连接。",
    "辩证结构教学（8分钟）：「When something has BOTH good effects AND bad effects, we say: On the one hand, it helps___. On the other hand, it might harm___.」板书结构；示例：「Social media: On the one hand, it connects friends. On the other hand, it can cause anxiety.」",
    "科技天平活动（10分钟）：每组分析一项科技；天平图可视化；各组展示；追问：「Which side is heavier? Why?」——辩证思维的可视化检验。",
    "I Wonder预告（2分钟）：「Before next class, think of one I wonder whether question about technology that you GENUINELY don't know the answer to.」——真实的好奇心是最好的作业。"
  ],
  storyHooks: [
    "「如果没有手机24小时」：「Could you live for 24 hours without your phone? What would you do differently? Would you be happier or unhappier?」——科技依赖的自我检视。",
    "「AI能替代谁？」：「Research shows AI can already do tasks of doctors, lawyers, and teachers. What jobs do you think ONLY humans can do?」——存在感与科技未来的深层问题。",
    "「算法的力量」：「Every video you watch, every post you see on social media — it's chosen by an algorithm. The algorithm knows what you like better than you do. Does that scare you?」——个人自主与算法控制的哲学议题。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["On the one hand___On the other hand___", "科技辩论+天平活动", "能用辩证结构分析科技利弊"],
    ["Technology has changed the way___", "科技影响讨论", "能用现在完成时描述科技的持续影响"],
    ["I wonder whether/if___", "I Wonder问题墙", "能用间接疑问句表达对科技的思考"],
    ["科技词汇8个", "图卡案例+辩论", "能认读并使用8个科技社会词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["辩证结构", "能准确使用On the one hand___On the other hand___，两方面平衡", "能使用辩证结构，一方较强", "能说出科技的优缺点", "辩证表达困难"],
    ["科技词汇", "能认读8个词汇，结合案例解释含义", "能认读6-7个词汇", "能认读5个核心词汇", "词汇少于5个"],
    ["间接疑问句", "能准确使用I wonder whether语序（陈述句序）", "能使用I wonder whether，偶有语序错误", "能说出I wonder about___", "间接疑问句困难"],
    ["分析写作", "能写辩证段落，两方面论述，结论清晰", "能写3句，有辩证结构", "能写2句", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "科技词汇+案例导入+批判性思维引入", "能认读词汇，建立对科技的批判意识"],
    ["第2课时", "On the one hand___On the other hand___+科技天平", "能使用辩证结构分析利弊"],
    ["第3课时", "Technology has + 现在完成时+影响分析", "能描述科技对社会的持续影响"],
    ["第4课时", "I wonder whether间接疑问句+科技辩论", "能用间接疑问句表达思考，参与辩论"],
    ["第5课时", "综合复习+I Wonder问题墙", "综合运用辩证和质疑句型"],
    ["第6课时", "单元检测+科技利弊短文展示", "检测听说读写，展示批判性思维写作"]
  ],
  transitionNote: "Unit 6（Looking Back, Moving Forward）：话题转向小学英语学习总结与初中展望（Review & Looking Ahead）；词汇：comprehensive review of all Grades 1-6 vocabulary themes；句型：I used to___but now I can___. Looking back,___. Looking ahead,___. The most important thing I've learned is___；语法：综合复习所有时态和句型；这是小学英语的最后一个单元，收官感和期待感并重，为初中英语学习建立积极的出发点。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册六年级英语_Unit5_科技社会批判_教材解析.docx", buf); console.log("Done: 英语六上Unit5"); });
