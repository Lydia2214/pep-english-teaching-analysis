const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 3: Let's Paint — 颜色、形状与艺术",
  subtitle: "人教版（PEP）小学英语三年级上册 · Unit 3 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "颜色和形状是三年级美术课的英语对应；这个单元是英语和艺术学科的自然融合点；CVCe长元音的引入是拼读系统的重要升级",
  overviewItems: [
    "核心话题：颜色与形状（Colours & Shapes）的描述与艺术表达",
    "核心句型：What colour is it? It's ___. What shape is this? It's a ___. Let's paint the ___ ___!",
    "核心词汇：brown, grey, purple + circle, square, triangle, rectangle, star, heart, diamond",
    "自然拼读：CVCe长元音 a_e — cake/lake/make/name/same/late"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "Let's paint! What colour shall we use? Blue! Let's paint it blue.", "能用Let's___!提议，用颜色+形状描述绘画"],
    ["Let's learn", "形状词汇：circle/square/triangle/rectangle/star/heart", "能听说认读6个形状词汇"],
    ["Let's read", "Amy和Sam的美术课对话短文", "能理解并朗读美术场景的对话"],
    ["自然拼读CVCe", "cake/lake/make/name的长元音/eɪ/拼读", "能拼读CVCe结构产生的长元音/eɪ/"],
    ["My Artwork介绍", "用英语介绍自己的绘画作品", "能用颜色和形状词汇描述自己的艺术作品"]
  ],
  keyPoints: [
    "CVCe vs CVC的关键区别：hat（短元音/æ/）vs hate（长元音/eɪ/）——末尾加e改变了元音的发音；这是英语拼读规律中最重要的规律之一（Magic E / Silent E）；用直观对比：「The E at the end is magic — it changes everything!」",
    "颜色+形状的组合描述：a red circle / a blue triangle / a yellow star——形容词+名词的组合在颜色和形状中最直观；让学生在艺术创作中自然产生这类描述",
    "Let's + 动词的语用功能：Let's paint! / Let's go!是建议/邀请的功能；这是学生用英语「做事」的重要句型——不只是描述，而是发起行动；充满童真语境的自然使用",
    "跨学科联结（英语+美术）：这个单元提供了英语与美术课整合的绝佳机会；如果学校有条件，可以在美术课用英语描述颜色和形状；学科融合让英语成为真实工具而不只是课程"
  ],
  difficulties: [
    "难点一：triangle /ˈtraɪæŋɡl/ 三音节，且tri-开头——可先教形状图形，再教词汇；配合三角形的三个角动作（tri=3）帮助记忆",
    "难点二：CVCe规则的Magic E概念——学生需要意识到末尾的e虽然不发音，但改变了元音；用有趣的类比：「The silent E has magic power!」；充分利用CVC和CVCe的对比配对",
    "难点三：rectangle /ˈrektæŋɡl/ 三音节，rec-tan-gle——联系「长方形有4个直角」记忆：rect=直角（来自拉丁语rectus）；这是词源学习的早期接触"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["形状教学脱离艺术语境", "用flash card教triangle/circle，没有在绘画创作中使用", "让学生在画画时描述形状：「I'm drawing a big red circle and a small blue triangle!」——语言服务于创作"],
    ["CVCe规则死记硬背", "让学生背「末尾加e元音变长」的规则，不理解不会用", "大量CVC↔CVCe对比：hat→hate, cap→cape, cut→cute——感受变化而不是背规则"],
    ["颜色词汇是一年级的重复", "三年级只复习red/blue/green，没有扩展新颜色", "三年级必须扩展brown/grey/purple/gold/silver/navy；颜色描述更精准，表达更丰富", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["形状猎人", "在教室和自然中发现和说出形状名称", "「Look around! Find as many shapes as you can!」窗户是rectangle，钟是circle，书是rectangle……学生发现并说出「The window is a rectangle!」——生活即教材", "10分钟"],
    ["Magic E变换游戏", "通过对比感受CVCe规则的「魔法」", "出示CVC单词（hat/cap/cut/pin），加上Magic E变成hate/cape/cute/pine；学生预测长元音读法；用颜色区分变化前后——视觉化呈现", "12分钟"],
    ["我的艺术品介绍", "综合运用颜色和形状词汇描述创作", "学生用老师提供的形状剪纸拼成一幅画；用英语写2-3句描述：「I have a big yellow circle. It's the sun. I have small blue triangles. They're stars.」展示介绍", "20分钟"]
  ],
  demoScriptTitle: "Unit 3 Magic E变换+艺术品介绍教学示范",
  demoScriptSteps: [
    "形状热身（5分钟）：用PPT快速闪烁形状图，学生抢说「Circle! Triangle! Square!」；升级：闪烁颜色+形状的组合「A red circle! A blue triangle!」——复习和新词汇结合。",
    "颜色扩展（5分钟）：出示brown/grey/purple的颜料管或色块；「You know red and blue. Today we'll learn new colours!」联系已知（red+blue=purple；black+white=grey）——从已知推导新知。",
    "形状词汇教学（7分钟）：用手势画形状：circle（手画圆圈）；triangle（手势三角形）；rectangle（双手框成长方形）——手势记忆词汇；然后「I spy a shape」游戏找教室里的形状。",
    "Magic E引入（8分钟）：写hat在黑板上，读/hæt/；「Watch!」加上e变成hate，读/heɪt/；「Did you hear the difference? The E is MAGIC!」连续做4-5组CVC→CVCe对比；学生参与预测。",
    "艺术品创作收官（5分钟）：给学生2分钟用彩色笔画一个简单图形；然后说「I have a___ ___!」——用语言描述自己的创作成果。"
  ],
  storyHooks: [
    "「Mondrian的艺术」：展示蒙德里安的格子画；「This famous painting is made of rectangles and squares! What shapes can you see?」——用真实艺术作品激发形状词汇。",
    "「形状在自然界」：「A spider web? Hexagons! A snowflake? Symmetry! A leaf? Many shapes!」——自然界的形状让形状词汇有了新的意义。",
    "「Magic E的起源」：「A long time ago, English words ended in E and people DID say it. Over hundreds of years, people stopped saying it, but kept writing it — magic!」——简短的语言历史让语法有了故事感。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["形状词汇6个", "形状猎人+手势记忆", "能听说认读6个形状词汇"],
    ["颜色扩展（brown/grey/purple）", "颜料联想+颜色混合", "能说出3种新颜色"],
    ["颜色+形状组合描述", "艺术品介绍", "能用颜色+形状组合描述物品"],
    ["自然拼读CVCe /eɪ/", "CVC→CVCe Magic E对比", "能拼读CVCe结构产生的长元音/eɪ/", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["形状词汇", "能准确听说认读6个形状词汇，并在环境中识别", "能掌握5个形状词汇", "能掌握4个核心形状词汇", "少于4个"],
    ["颜色+形状描述", "能流利用颜色+形状组合描述物体", "能描述，偶有停顿", "能描述基本颜色形状", "描述困难"],
    ["艺术品介绍", "能用3句以上英语介绍自己的艺术作品", "能用2句介绍", "能用1句介绍", "介绍困难"],
    ["CVCe拼读", "能准确拼读CVCe单词，理解Magic E规律", "能拼读大多数", "能拼读示例单词", "拼读困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "形状词汇导入（circle/square/triangle/rectangle）+形状猎人", "能听说认读4个基础形状词汇"],
    ["第2课时", "扩展形状（star/heart/diamond）+颜色扩展（brown/grey/purple）", "扩展形状和颜色词汇"],
    ["第3课时", "颜色+形状组合描述+Let's Paint活动", "能用颜色+形状组合描述"],
    ["第4课时", "CVCe自然拼读（Magic E）+a_e单词家族", "能拼读CVCe长元音单词"],
    ["第5课时", "综合复习+我的艺术品创作", "综合运用颜色形状词汇进行创作描述"],
    ["第6课时", "单元检测+艺术画廊展示", "检测听说读，展示艺术品和语言描述"]
  ],
  transitionNote: "Unit 4（We Love Animals）：话题转向动物（Animals）的深度学习——从一年级的基础动物词汇进入更丰富的动物特征描述；词汇：动物词汇扩展+形容词（big/small/tall/short/fast/slow）；句型：What animal is it? It has___(长颈/斑点). It can___(run fast). It's___(tall/cute)；自然拼读：CVCe长元音 i_e（bike/kite/like/nine/fine）；从无生命的形状颜色转向有生命的动物，语言描述的对象变得更加生动有趣。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/上册三年级英语_Unit3_颜色形状艺术_教材解析.docx", buf); console.log("Done: 英语三上Unit3"); });
