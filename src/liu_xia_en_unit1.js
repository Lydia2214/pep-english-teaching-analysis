const { buildDocument, Packer, fs } = require("../docx_template");

const unit = {
  title: "Unit 1: Stories & Literature — 故事与文学",
  subtitle: "人教版（PEP）小学英语六年级下册 · Unit 1 教材解析",
  timeNote: "建议课时：6课时（新授4课时+复习1课时+检测1课时）",
  rhythmNote: "六年级下册开篇聚焦文学与故事叙述；小学英语最后一学期从文学视角出发，连接语言、想象力与人类经验；叙述技巧和文学语言是核心",
  overviewItems: [
    "核心话题：故事与文学欣赏（Stories & Literary Appreciation）",
    "核心句型：The story begins with___. The turning point is when___. The theme of the story is___. What I find most interesting is___. The story made me think about___.",
    "核心词汇：theme, plot, character, setting, conflict, resolution, narrator + literature, metaphor, symbol, moral",
    "语法重点：间接引语（He said that___/ She asked whether___）；what从句（What I find interesting is___）"
  ],
  analysisRows: [
    ["板块", "主要内容", "教学目标"],
    ["Let's talk", "I just read a story about a boy who travels through time. The theme is that every choice has consequences. What I find most interesting is the ending.", "能用文学分析语言讨论故事"],
    ["Let's learn", "文学词汇：theme/plot/character/setting/conflict/resolution + metaphor/symbol", "能认读基础文学分析词汇"],
    ["Story Analysis活动", "分析一个经典故事的主题、情节和人物", "能用英语进行简单的文学分析"],
    ["语法重点", "间接引语（said that/asked whether）；What从句（What I think is___）", "能使用间接引语和what从句进行文学讨论"],
    ["Short Story创作", "创作一个有主题的短故事", "能用英语写有结构的创意短故事"]
  ],
  keyPoints: [
    "文学分析语言的价值：「The theme of the story is___」「The conflict is between___ and___」——这些不只是英语句型，也是分析文本的通用工具；学生掌握这些句型，英语阅读能力和文学思维同步发展",
    "What从句的主观表达：What I find most interesting is the ending. What the author wants to tell us is___——这个结构让学生的文学感受有了语言形式；个人阅读体验的表达比客观描述更有深度",
    "间接引语的叙述功能：The narrator said that the boy had no friends. The witch asked whether he was brave enough.——讲故事时用间接引语转述对话，是叙事写作的重要技能",
    "故事的道德与主题：Every great story has a theme. In Charlotte's Web, the theme is friendship and sacrifice. In The Journey to the West, it's about perseverance.——引导学生思考故事背后的意义，超越情节层面的阅读"
  ],
  difficulties: [
    "难点一：间接引语的时态回退——直接引语He said: \"I am happy\" → 间接引语He said that he was happy；时态回退是六年级的新语法挑战；通过大量真实例句输入建立语感，不过度讲解规则",
    "难点二：what从句的语序——What I find interesting IS（不是What I find interesting BE）；what从句作主语时谓语用单数——通过模型句子反复操练",
    "难点三：文学词汇的抽象性——theme/metaphor/symbol对六年级是抽象概念；必须通过具体例子建立理解：「In The Lion King, the circle of life is a SYMBOL of___」"
  ],
  errorRows: [
    ["常见教学误区", "问题分析", "改进建议"],
    ["故事分析变成情节复述", "学生只会说「First___then___finally___」，没有主题和人物分析", "引导更深层的思考：「Why did the character do that? What does the ending tell us about life?」——推动从情节复述到意义分析"],
    ["文学词汇脱离文本", "背theme/plot/conflict的定义，但不能用于真实分析", "用一个具体故事贯穿整个单元：「Let's analyze THIS story together using all our new vocabulary」——词汇在真实文本分析中习得"],
    ["创意写作缺乏结构指导", "让学生「自由写故事」，但没有给任何结构框架", "提供故事结构图：开始（setting+character）→冲突（conflict）→转折→结局（resolution）；在框架内鼓励创意——结构解放而非限制创意", true]
  ],
  activities: [
    ["活动名称", "活动目标", "操作要点", "时间"],
    ["故事主题大发现", "用主题词汇分析经典故事的深层含义", "给出5个经典故事简介（灰姑娘/猴王/哈利波特/论语故事/爱丽丝）；学生讨论：「What is the THEME? What is the main CONFLICT? How is it resolved?」——主题分析激活文学思维", "15分钟"],
    ["间接引语改写游戏", "在真实语境中练习间接引语转换", "扑克牌：直接引语（\"I will come tomorrow\" she said）→学生说间接引语（She said that she would come the next day）；最快且最准确的学生得分——竞争激活语法练习", "12分钟"],
    ["我的短故事创作", "综合运用叙事语言写有结构的短故事", "给出主题词（friendship/courage/change）；学生选择一个写3-5句短故事；必须包含：setting/character/conflict/resolution；展示并互评——写作是语言输出的最高形式", "25分钟"]
  ],
  demoScriptTitle: "Unit 1 故事主题分析+短故事创作教学示范",
  demoScriptSteps: [
    "故事导入（5分钟）：「I'm going to tell you a story in ONE SENTENCE. 'A lonely robot learned to feel when it met a little girl.' What do you think the THEME is?」学生猜测；「That's what great stories do — they make you THINK.」——最简短的故事引出最深的思考。",
    "文学词汇建立（7分钟）：Story Anatomy图（故事解剖）：setting（时间地点）/character（人物）/conflict（冲突）/resolution（解决）/theme（主题）；用一个简单故事演示每个词——词汇在故事语境中建立。",
    "间接引语教学（8分钟）：「When we TELL a story, we often report what characters said.」示例：「The prince said, 'I will find you.'」→「The prince said that he would find her.」板书变化规则——叙事功能驱动语法学习。",
    "故事主题分析（10分钟）：展示《愚公移山》英文简版；学生用文学词汇分析：「The setting is___. The main conflict is___. The theme is___. What I find most interesting is___」——真实文本分析。",
    "写作启动（5分钟）：「Now it's YOUR turn to be an author. Choose one theme: Friendship, Courage, or Change. Write a 3-sentence story with a setting, a conflict, and a resolution.」——创作任务收官。"
  ],
  storyHooks: [
    "「一句话的故事」：「Can you tell a COMPLETE story in just one sentence? It must have a beginning, a conflict, and an ending.」——最短的故事挑战语言的精准性和创意。",
    "「所有故事都一样吗？」：「A hero faces a challenge. The hero overcomes it. The hero is transformed. Is every story basically the same? What makes YOUR story unique?」——故事原型的哲学思考。",
    "「故事改变了你吗？」：「Has a story — a book, a movie, a folktale — ever changed how you think about something? What story? How did it change you?」——文学对人的影响的真实讨论。"
  ],
  langRows: [
    ["语言重点", "训练方式", "目标"],
    ["The theme/conflict/resolution is___", "故事分析活动", "能用文学词汇进行基本故事分析"],
    ["He/She said that___（间接引语）", "间接引语改写游戏", "能正确使用间接引语转述对话"],
    ["What I find___is___（what从句）", "故事讨论+写作", "能用what从句表达个人阅读感受"],
    ["文学词汇6个", "故事解剖图+分析活动", "能认读并使用6个基础文学分析词汇", true]
  ],
  evalRows: [
    ["评价维度", "A（优秀）", "B（良好）", "C（达标）", "D（需努力）"],
    ["文学分析", "能用theme/conflict/resolution等词分析故事，观点有深度", "能使用文学词汇分析，观点基本清晰", "能说出故事的主题和情节", "文学分析困难"],
    ["间接引语", "能准确转换直接引语，时态回退正确", "能基本正确，时态偶有错误", "能理解间接引语概念", "间接引语困难"],
    ["what从句", "能流利使用What I find___is___表达观点", "能使用what从句，偶有错误", "能完成句子填写", "what从句困难"],
    ["创意写作", "能写3-5句有主题的短故事，结构完整", "能写3句，有基本故事结构", "能写2句有故事元素的句子", "写作困难"]
  ],
  lessonRows: [
    ["课时", "主要内容", "核心目标"],
    ["第1课时", "文学词汇（故事解剖）+经典故事分析", "能认读文学词汇，进行基本故事分析"],
    ["第2课时", "间接引语（said that/asked whether）+叙事练习", "能使用间接引语转述故事对话"],
    ["第3课时", "What从句（What I think/find___）+阅读感受表达", "能用what从句表达个人阅读体验"],
    ["第4课时", "故事主题分析活动+中外经典故事对比", "能用英语分析故事主题和文化内涵"],
    ["第5课时", "综合复习+短故事创作", "综合运用叙事语言写短故事"],
    ["第6课时", "单元检测+故事创作展示+作者分享", "检测听说读写，展示文学创作能力"]
  ],
  transitionNote: "Unit 2（Community Service & Citizenship）：话题转向社区服务与公民意识（Community Service & Citizenship）；词汇：volunteer/donation/community/citizenship + empathy/responsibility/solidarity；句型：___has made a difference by___ing. As a citizen, we have the responsibility to___. I believe that everyone deserves___；语法：定语从句（who/which/that）的扩展使用；从文学的想象世界回到现实的社会责任，主动参与公民生活的意识得到深化。"
};

const doc = buildDocument(unit);
Packer.toBuffer(doc).then(buf => { fs.writeFileSync("../docx/下册六年级英语_Unit1_故事文学叙述_教材解析.docx", buf); console.log("Done: 英语六下Unit1"); });
