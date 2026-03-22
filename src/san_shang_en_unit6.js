const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 6: Happy Birthday! — 生日与月份",
  subtitle: "人教版（PEP）小学英语三年级上册 · Unit 6 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "三年级上册收官单元；生日话题情感饱满，每个学生都有真实的生日；12个月份词汇是三年级的核心词汇挑战；用庆祝气氛结束上学期，仪式感拉满",
  overviewItems: [
    "核心话题：生日庆祝（Birthday）与月份（Months）的认识",
    "核心句型：When's your birthday? My birthday is in ___. Happy birthday! How old are you today? Make a wish!",
    "核心词汇：January, February, March, April, May, June, July, August, September, October, November, December",
    "自然拼读：CVCe长元音 u_e — cute/cube/tune/rule/mule/June"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "When's your birthday? It's in June. Happy birthday, Sam! Blow out the candles!", "能询问和回答生日月份，说生日祝福语"],
    ["Let's learn", "12个月份词汇：January-December", "能听说认读12个月份词汇"],
    ["Let's read", "生日派对邀请信短文", "能理解生日话题短文并朗读邀请信"],
    ["自然拼读CVCe", "cute/cube/tune/June的长元音/juː/拼读", "能拼读CVCe结构产生的长元音/juː/"],
    ["Birthday Calendar制作", "班级生日日历，全年记录同学生日", "能用英语说出生日月份，建立班级共同体"]
  ],
  keyPoints: [
    "12个月份是三年级最大的词汇挑战：September/October/November/December都是长词，不同寻常；用词源法：September=Septem(七)+...（原来是罗马历的第七个月）；这种解释让记忆有了故事支撑，远比死记硬背效果好",
    "When's your birthday?的时间表达：My birthday is in June.——in+月份表示「在某月」；这个介词搭配在日期表达中非常稳定；让学生感受in March / in August的音感",
    "Birthday作为情感触发点：每个学生的生日都是个人重要时刻；当教师记住并在课堂上用英语祝贺学生生日，就建立了「英语有真实情感功能」的认知——Happy Birthday!不只是课本上的句子",
    "u_e CVCe的特殊性：June / cute / cube / tune——u_e中的元音是/juː/（带有y音），这在元音系统中比较特殊；联系生活：June（六月）是这个规则最好的学习时机，正好是本单元的核心词汇"
  ],
  difficulties: [
    "难点一：12个月份的发音难度不均等——May/June/July容易，September/October/November/December难；用「月份接龙歌」把12个月串起来，用音乐节奏帮助记忆",
    "难点二：When's = When is的缩写——这是缩写形式的新例；通过大量示范让学生感受缩写是自然口语的一部分",
    "难点三：生日日期的完整表达：My birthday is on the 15th of June.（序数词+月份）——序数词是另一个话题，三年级只需掌握「in+月份」，「在某天」留到四年级"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["12个月份一次全部教完", "一节课教12个月份，学生根本消化不了", "分组教：1-6月一组，7-12月一组；每组教完后先巩固，再教下一组；分散难度"],
    ["月份只是词汇，没有连接真实日期", "学生会说September但不知道自己生日在哪个月", "先问学生「什么时候是你的生日？什么月份？」建立真实连接，再教英语月份名称"],
    ["生日话题只停留在句型操练", "反复练When's your birthday?没有情感温度", "为当月生日的学生在课堂上用英语庆祝；全班唱Happy Birthday to You——真实的庆祝比任何操练都有意义", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["班级生日日历", "建立全班的生日记录，真实使用月份词汇", "发给每人一张月份条；学生写上自己的生日月份；贴在班级日历上；统计「哪个月生日最多」——真实数据驱动月份词汇使用", "15分钟"],
    ["月份接龙歌", "通过音乐节奏记忆12个月份词汇", "教师先示范月份歌（用固定旋律）；全班跟唱；然后随机点名说出某个数字对应的月份（7→July）——节奏记忆+随机测试", "10分钟"],
    ["生日派对邀请信写作", "综合运用生日和月份词汇，初步尝试英语写作", "每人写一张生日派对邀请信（提供模板）：「Dear___, My birthday is in___. Please come to my birthday party on___. Love,___」——真实写作任务", "20分钟"]
  ],
  demoScriptTitle: "Unit 6 月份词汇教学+班级生日日历教学示范",
  demoScriptSteps: [
    "生日情感导入（5分钟）：「Do you know what today's date is?」查看日历；「Is anyone's birthday this month?」如果有，立刻用英语庆祝「Happy Birthday,___!」全班唱生日歌——真实庆祝打开情感通道。",
    "月份词汇分组教学（10分钟）：先教1-6月（January through June）用手指数月份；注意重音：JANuary / FEBruary / MARCH / APril / MAY / JUNE；每教完一组让学生接龙。",
    "7-12月（5分钟）：继续教JUly / AUgust / SEPtember / OCTober / NOVember / DECember；Dec=10（来自拉丁语decem=ten）——历史故事帮助记忆。",
    "When's your birthday?引入（5分钟）：走向学生：「When's YOUR birthday?」学生说月份；「Happy birthday in advance!」（提前祝贺）——把问答和真实生日连接。",
    "生日日历制作（5分钟）：发月份条，学生填写；贴在日历上；「Look! We have 3 birthdays in March!」——用班级数据结束本课，建立集体感。"
  ],
  storyHooks: [
    "「月份名字的秘密」：January来自Janus（罗马两面神）；March来自Mars（战神）；August来自Augustus（罗马皇帝）——月份词汇背后的历史故事，让记忆有了文化深度。",
    "「生日在不同文化里」：中国有虚岁/实岁；西方按生日精确计算；韩国全国同一天加一岁——文化差异激发学生对「年龄」的新思考。",
    "「世界上同一天生日的人」：「Millions of people share your birthday. What famous people were born in the same month as you?」——生日的宇宙联结感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["12个月份词汇", "月份接龙歌+日历制作", "能听说认读12个月份词汇"],
    ["When's your birthday? In___", "班级生日调查", "能询问和回答生日月份"],
    ["Happy Birthday!/Make a wish!", "真实生日庆祝", "能用英语表达生日祝贺"],
    ["自然拼读CVCe /juː/", "cute/June单词家族", "能拼读CVCe结构产生的长元音/juː/", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["月份词汇", "能准确听说认读12个月份词汇，顺序正确", "能掌握10-11个月份", "能掌握8个月份", "少于8个"],
    ["生日表达", "能用When's your birthday? In___流利问答", "能问答，偶有停顿", "能回答自己生日月份", "表达困难"],
    ["邀请信写作", "能写完整的生日邀请信，格式正确，语言自然", "能写基本邀请信内容", "能填写邀请信模板", "写作困难"],
    ["CVCe拼读", "能准确拼读u_e单词，理解Magic E规律", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "月份词汇（January-June）+月份接龙歌", "能听说认读前6个月份"],
    ["第2课时", "月份词汇（July-December）+When's your birthday?", "能听说认读后6个月份"],
    ["第3课时", "班级生日日历制作+生日祝福语", "掌握生日月份询问，建立班级生日记录"],
    ["第4课时", "CVCe自然拼读（u_e）+单词家族", "能拼读含Magic E的长元音/juː/单词"],
    ["第5课时", "综合复习+生日派对邀请信写作", "综合运用月份和生日词汇"],
    ["第6课时", "单元检测+三年级上册英语学习收官庆祝", "检测听说读写，用生日派对气氛收官"]
  ],
  transitionNote: "三年级下册（Grade 3 Semester 2）：进入Semester 2，话题转向学校生活（Classroom Objects/School Rules）/运动爱好/季节活动等；自然拼读进入辅音组合（consonant blends: bl/cl/fl/sl/br/cr/dr/fr）；句型复杂度提升，开始出现完整的段落阅读；三年级上册建立的词汇和CVC/CVCe拼读基础，在三年级下册中开始系统扩展和应用。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册三年级英语_Unit6_生日月份庆祝_教材解析.docx", buf); console.log("Done: 英语三上Unit6"); });
