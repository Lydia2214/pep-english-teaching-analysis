const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: My Classroom — 教室规则与学习用品进阶",
  subtitle: "人教版（PEP）小学英语三年级下册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "三年级下册开篇；学生经过上半学期，语言能力有了基础；教室话题在此深化为「规则」和「行为指令」；辅音组合的拼读是本学期重要的语音目标",
  overviewItems: [
    "核心话题：教室规则（Classroom Rules）与学习行为的英语表达",
    "核心句型：Please ___. Don't ___. Can I ___, please? Of course! / Sorry, you can't. Let me help you.",
    "核心词汇：listen, speak, write, read, stand up, sit down, open/close the book, clean the board, line up",
    "自然拼读：辅音组合 bl/cl/fl — black/blue/class/clean/fly/flag/flower/clock"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Please listen. Don't talk. Can I go to the toilet, please? Of course.", "能用Please/Don't表达规则，用Can I___?礼貌请求"],
    ["Let's learn", "课堂行为词汇：listen/speak/write/read/stand up/sit down", "能听说认读6个课堂行为词汇"],
    ["Let's read", "学校规则短文：Our Class Rules", "能理解课堂规则短文并讨论规则的意义"],
    ["自然拼读辅音组合", "bl/cl/fl的辅音组合拼读", "能拼读以bl/cl/fl开头的单词"],
    ["Classroom Rules制定", "用英语制定班级英语课规则", "能用英语讨论并表达课堂规则"]
  ],
  keyPoints: [
    "Please + 动词 vs Don't + 动词的对比：Please listen.（积极规则）vs Don't talk.（消极规则）——同一件事可以用正面或负面的方式表达；引导学生思考：哪种方式更让人愿意遵守？（研究表明正面规则更有效）",
    "Can I___?的礼貌请求：Can I go to the toilet? Can I open the window?——「可以……吗？」是英语礼貌文化的重要表达；与中文「老师，我能去厕所吗？」是功能对应的；让学生在真实需求中使用这个句型",
    "课堂行为词汇的TPR属性：listen/speak/write/read/stand up/sit down天然适合TPR；教师说指令，学生做动作——这些词既是词汇，又是真实课堂指令；在每天的英语课中反复使用",
    "辅音组合bl/cl/fl的感知：black/class/flag——辅音组合是英语拼读从简单到复杂的关键阶段；帮助学生感知：两个辅音连在一起，两个音都要发，只是很快速地连读"
  ],
  difficulties: [
    "难点一：Don't + 动词——don't已经在二年级出现，但这里是「命令形式」（imperative）；Don't talk.（命令）vs I don't talk.（陈述）；通过语境（课堂规则）来建立理解",
    "难点二：辅音组合的连读挑战——/bl/学生容易读成/bəl/（加了一个元音）；强调两个辅音要紧紧连在一起，不能有元音插入；用「快速」来描述连读速度",
    "难点三：Of course!（当然可以！）的语气——这个表达比较正式和肯定；教师示范热情的语气「Of COURSE!」；对比Sure!/OK!/Yes, you can!——礼貌语气的多种表达"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["规则词汇只教词不用于真实规则管理", "学了Please/Don't，但英语课上还是用中文发指令", "英语课上真实使用：「Please listen! Don't talk!」——让规则语言成为真实课堂管理工具"],
    ["辅音组合逐字母发音", "教cl时读「k-l-class」，加了多余的停顿", "辅音组合要作为整体发音单位：cl- → /kl/，快速连读，像一个声音——用「连上的双子音」来比喻"],
    ["Can I___?只在课文中出现", "学了Can I go to the toilet?但学生实际需要时仍说中文", "明确规定：在英语课上，需要去厕所/开窗/借东西时，必须用英语说——真实需求驱动真实语言使用", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["课堂规则制定会议", "用英语讨论并建立班级英语课规则", "学生提议规则（中英文均可），教师帮助翻译成英语；写在大纸上贴在教室：「Please speak English. Don't use phones.」——学生参与制定的规则更有执行力", "20分钟"],
    ["Simon Says（教师版）", "通过游戏内化课堂行为指令", "教师说「Simon says, please stand up!」学生执行；说「Please sit down.」（没有Simon says）学生不动；提高反应和听力的同时内化行为词汇", "10分钟"],
    ["规则辩论：正面vs负面表达", "通过比较理解Please和Don't两种规则表达", "同一条规则，一组用Please表达（Please listen to the teacher），另一组用Don't表达（Don't ignore the teacher）；讨论哪种感觉更好——批判性思维+语言意识", "12分钟"]
  ],
  demoScriptTitle: "Unit 1 课堂规则制定+辅音组合拼读教学示范",
  demoScriptSteps: [
    "真实规则导入（5分钟）：「New semester! New class! Let's make our English class rules together.」提问「What should we do in English class? What should we NOT do?」学生说中文，教师帮转英语——从学生需求出发。",
    "行为词汇TPR（7分钟）：说「listen」学生做听的动作；「write」做写字动作；「stand up」站起来；「sit down」坐下；「read」做读书动作——全程动作，快速建立词义联结。",
    "规则句型教学（5分钟）：把行为词汇变成规则：「Please listen. → Don't talk while someone is speaking.」对比正负两种规则；学生感受哪种规则更友好。",
    "辅音组合bl/cl/fl（8分钟）：写「black」在黑板：「You know b and l. When they come together: BL! /bl/. Not b-l, but BL!」快速说bl；然后class/clean/fly/flag；学生跟读—感受辅音组合的连读感觉。",
    "规则海报制作（5分钟）：小组写班级英语课规则海报；贴在教室——成果物强化归属感和规则意识。"
  ],
  storyHooks: [
    "「规则的意义」：「Why do we have rules? Without rules, what would happen?」引发思考：规则保护每个人的学习权利——从更深层理解Please/Don't的意义。",
    "「各国课堂规则」：「In Finland, students can move around the classroom. In Japan, students clean their own classroom. What's special about our classroom?」——不同课堂文化对比。",
    "「语言是力量」：「When you can say Please/Can I... in English, you have POWER in an English environment!」——语言能力与现实能力的连接，激发学习动机。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["课堂行为词汇6个", "TPR指令游戏", "能听说认读6个课堂行为词汇"],
    ["Please___ / Don't___规则表达", "规则制定活动", "能用Please和Don't表达课堂规则"],
    ["Can I___? Of course!/Sorry", "真实请求练习", "能礼貌提出请求并回应"],
    ["自然拼读bl/cl/fl辅音组合", "black/class/fly单词练习", "能拼读以bl/cl/fl开头的单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读6个课堂行为词汇，并在真实情境中使用", "能掌握5个词汇，基本使用", "能掌握4个核心词汇", "少于4个"],
    ["规则表达", "能用Please/Don't流利表达规则，语气自然", "能表达规则，偶有停顿", "在引导下能表达", "表达困难"],
    ["礼貌请求", "能在真实需求中主动使用Can I___?, 礼貌自然", "能使用句型，偶有提示", "在引导下能使用", "使用困难"],
    ["辅音组合拼读", "能准确拼读bl/cl/fl组合的单词", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "课堂行为词汇（listen/speak/write/read/stand up/sit down）+TPR", "能听说认读6个课堂行为词汇"],
    ["第2课时", "Please___/Don't___规则句型+规则制定", "能用规则句型表达课堂行为要求"],
    ["第3课时", "Can I___?礼貌请求+Of course!/Sorry回应", "能礼貌提出请求并回应"],
    ["第4课时", "辅音组合bl/cl/fl自然拼读", "能拼读以辅音组合开头的单词"],
    ["第5课时", "综合复习+Simon Says游戏", "综合运用课堂行为词汇和规则句型"],
    ["第6课时", "单元检测+班级规则海报展示", "检测听说读，展示英语规则海报"]
  ],
  transitionNote: "Unit 2（My Sports Life）：话题转向运动生活（Sports Life）；词汇：运动词汇扩展（basketball/football/swimming/running/cycling/table tennis）+频率副词（always/usually/sometimes/never）；句型：I often/always/sometimes play___. Do you like___? What sport do you play?；自然拼读：辅音组合br/cr/dr/fr（bread/crown/dress/fruit）；从课堂规则转向运动爱好，语言从「应该/不应该」的规范性转向「喜欢/习惯」的表达性。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册三年级英语_Unit1_教室规则学习行为_教材解析.docx", buf); console.log("Done: 英语三下Unit1"); });
