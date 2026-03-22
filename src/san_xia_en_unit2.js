const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 2: My Sports Life — 运动频率与健康习惯",
  subtitle: "人教版（PEP）小学英语三年级下册 · Unit 2 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "运动话题在二年级Can you___的基础上进阶到「频率习惯」；频率副词是描述生活规律的重要工具；br/cr/dr/fr辅音组合在日常词汇中极为常见",
  overviewItems: [
    "核心话题：运动生活（Sports Life）与运动频率的描述",
    "核心句型：I always/usually/sometimes/never ___. Do you often ___? Yes, I do. / No, I don't.",
    "核心词汇：basketball, football, swimming, running, cycling, table tennis, badminton + always/usually/sometimes/never/often",
    "自然拼读：辅音组合 br/cr/dr/fr — bread/bridge/crown/dress/drum/fruit/frog/friend"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Do you often play basketball? Yes, I do. I play it every day.", "能用频率副词描述运动习惯，询问他人运动频率"],
    ["Let's learn", "运动词汇：basketball/football/swimming/cycling/table tennis/badminton", "能听说认读6个运动词汇"],
    ["Let's read", "健康运动习惯短文：Li Lei's Active Life", "能理解运动习惯短文，理解频率副词的使用"],
    ["自然拼读辅音组合", "br/cr/dr/fr的辅音组合拼读", "能拼读以br/cr/dr/fr开头的单词"],
    ["My Sports Schedule制作", "制作个人运动计划表", "能用频率副词描述自己的运动习惯"]
  ],
  keyPoints: [
    "频率副词的尺度意识：always（100%）> usually（~70%）> sometimes（~30%）> never（0%）——这是一个频率的尺度；用「时间轴」可视化展示四个副词在频率轴上的位置；让学生理解频率副词不是非此即彼，而是有连续性的",
    "table tennis（乒乓球）的文化联结：乒乓球是中国国球；英语用table tennis是「桌上的网球」——描述性名词；而ping-pong是口语非正式说法（来自打球的声音）；这是语言文化的一个有趣交汇点",
    "do often的助动词意识：Do you often play basketball?——do在问句中的功能学生已经接触过（Do you like___?）；这里的do+often+play的组合是一般现在时问句的完整形式；通过大量示范建立语感",
    "运动与健康的连接：运动话题天然连接健康教育；Playing sports is good for you. Staying active keeps you healthy.——英语课与体育课、健康教育的跨学科联结"
  ],
  difficulties: [
    "难点一：频率副词的位置——always/usually/sometimes放在动词前：I always play basketball.（不是I play always basketball）；这个语序对中文母语者是挑战；通过大量正确输入建立语感",
    "难点二：cycling /ˈsaɪklɪŋ/ 的发音——cy-cling，注意/saɪ/的发音；联系bicycle（自行车）来记忆cycling（骑自行车）——词根cycle的复现",
    "难点三：辅音组合br/cr/dr/fr中/r/的发音——学生容易把r读成类似汉语的「r」；英语/r/是卷舌或不卷舌的摩擦音；用「轻轻卷舌」来描述"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["频率副词只教词义不教位置", "学生知道always=总是，但说「I play always basketball.」", "专门练习副词位置：给出错误句子让学生改正；「I play sometimes football. → I sometimes play football.」"],
    ["运动词汇停留在命名层面", "学了basketball/football但不能用于频率描述", "从词汇引入就与频率结合：「Do you always/sometimes/never play basketball?」——词汇和句型同步教学"],
    ["忽视运动文化价值", "只把运动当词汇话题，没有健康和文化的维度", "讨论：「Why is table tennis so popular in China?」「What sports are popular in different countries?」——语言学习扩展到文化和价值", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["频率副词排序游戏", "通过视觉感受频率副词的尺度差异", "给出always/usually/sometimes/never的4张词卡；4人一组，讨论并排序在频率轴上；然后各自造句「I always___but I never___」——协作理解频率尺度", "12分钟"],
    ["班级运动调查", "用频率副词描述班级运动习惯", "每人调查3位同学的运动习惯：「Do you often play basketball?」记录结果；汇报「3 students always play basketball. 5 sometimes swim.」", "18分钟"],
    ["我的运动计划", "综合运用频率副词制定运动计划", "每人制作一周运动计划表；用频率副词写3句话：「I always walk to school. I sometimes play basketball after school.」分享给全班", "15分钟"]
  ],
  demoScriptTitle: "Unit 2 频率副词教学+运动调查示范",
  demoScriptSteps: [
    "运动频率调查导入（5分钟）：「Raise your hand if you play basketball every day!」统计人数；「Every week?」「Sometimes?」「Never?」——用真实数据导入频率概念，引出always/usually/sometimes/never。",
    "频率副词可视化（7分钟）：在黑板画频率轴（0%-100%）；逐一放置4个频率副词；造句示范「I always eat breakfast. I sometimes eat vegetables. I never eat insects!」——用有趣的例子让频率副词生动。",
    "运动词汇导入（5分钟）：出示运动图片，学生已认识部分（run/swim）；新词：basketball/table tennis/cycling/badminton；每个词配典型动作姿势。",
    "Do you often___?引入（5分钟）：走向学生：「Do you often play basketball?」等待；如果学生答不上来，示范：「Yes, I do. I play basketball usually.」——从示范到模仿。",
    "br/cr/dr/fr拼读（8分钟）：写bread/crown/dress/fruit——「Do you see a pattern? Two consonants together!」快速说br/cr/dr/fr；对比b-read和bread的发音——辅音组合感知。"
  ],
  storyHooks: [
    "「中国的国球」：「Table tennis is called China's national sport. Chinese players have won most Olympic gold medals. Why do you think that is?」——激发体育文化自豪感。",
    "「运动改变大脑」：「When you exercise, your brain gets more oxygen and works better. So playing sports actually helps you study!」——运动的科学价值。",
    "「频率与习惯」：「If you want to learn piano, should you practice sometimes or always? If you want to learn English?」——频率副词的生活哲学维度。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["运动词汇6个", "图片识别+动作模拟", "能听说认读6个运动词汇"],
    ["频率副词always/usually/sometimes/never", "频率轴排序+造句", "能理解和使用4个频率副词"],
    ["I always/sometimes___运动习惯描述", "班级运动调查", "能用频率副词描述运动习惯"],
    ["自然拼读br/cr/dr/fr辅音组合", "bread/fruit单词练习", "能拼读以br/cr/dr/fr开头的单词", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["词汇掌握", "能准确听说认读6个运动词汇", "能掌握5个", "能掌握4个核心词汇", "少于4个"],
    ["频率副词运用", "能准确区分4个频率副词并正确放置在句中", "能使用3个频率副词，位置基本正确", "能使用always/never", "频率副词运用困难"],
    ["运动习惯表达", "能用频率副词完整描述自己的运动习惯", "能描述2-3种运动频率", "能描述1种运动频率", "描述困难"],
    ["辅音组合拼读", "能准确拼读br/cr/dr/fr组合的单词", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "运动词汇导入（basketball/football/swimming/cycling）+图片识别", "能听说认读4个运动词汇"],
    ["第2课时", "扩展词汇（table tennis/badminton）+频率副词（always/usually/sometimes/never）", "能理解和区分4个频率副词"],
    ["第3课时", "I___play___句型+Do you often___?问答", "能用频率副词描述运动习惯"],
    ["第4课时", "辅音组合br/cr/dr/fr自然拼读", "能拼读以br/cr/dr/fr开头的单词"],
    ["第5课时", "综合复习+班级运动调查活动", "综合运用运动词汇和频率表达"],
    ["第6课时", "单元检测+我的运动计划展示", "检测听说读，展示运动习惯描述能力"]
  ],
  transitionNote: "Unit 3（My Community）：话题转向社区（Community）环境——街道/商店/设施；词汇：shop/post office/park/hospital/supermarket/bank/cinema；句型：Where is the___? Turn left/right. Go straight. It's next to/between/in front of the___；自然拼读：辅音组合gr/pr/tr/str（grass/pray/tree/street）；从个人运动习惯扩展到社区公共空间，方位语言在更广阔的社区环境中深化。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册三年级英语_Unit2_运动频率健康习惯_教材解析.docx", buf); console.log("Done: 英语三下Unit2"); });
