// 内容库。每一条的写法：
//   id | 大白话（不出现学名） | 学名 | 中文名 | 比较学术的解释 | 笔记第几节 | 选填 { play: 小游戏, cau: 限制 }
// 规则：1. 解释都要在公开笔记那一节里找得到。 2. 大白话只讲发生了什么，短句，不抒情。 3. 只写大家都会遇到的事，不写任何人的私事。
// 加一条 = 这里加一行 + rooms/ 里画一个同名的东西。改完跑 node tools/check.mjs。
window.ROOMS = [];
window.FLOORS = [
  { id: "intro", no: "01", b: "info" }, { id: "memory", no: "06", b: "cog" }, { id: "thought", no: "09", b: "cog" }, { id: "iq", no: "04", b: "cog" },
  { id: "learn", no: "07–08", b: "learn" }, { id: "freud", no: "02–03", b: "person", part: "上半" }, { id: "traits", no: "02–03", b: "person", part: "下半" }, { id: "motive", no: "05", b: "person" },
  { id: "sense", no: "12", b: "sense" }, { id: "nerve", no: "10", b: "bio" }, { id: "brain", no: "11", b: "bio" },
];
window.ROOM = (floor, id, title, line, items) => window.ROOMS.push({ floor, id, title, line, items: items.map(([oid, say, term, cn, def, sec, more]) => ({ id: oid, say, term, cn, def, sec: String(sec), ...(more || {}) })) });

/* ================= 01 导论 ================= */
ROOM("intro", "hall", "考场外的走廊", "同一个紧张的人，七种看法。", [
  ["heart", "心跳很快，手心出汗。你还没开始想，身体先紧张了。", "Biopsychological perspective", "生物心理视角", "行为来自身体里的生物事件：基因、hormones、神经系统的活动。考前紧张 = 交感神经系统被激活。", 3],
  ["thought", "脑子里一直在说「我会考砸」。题目就没有位置放了。", "Cognitive perspective", "认知视角", "研究记忆、知觉、思维、解决问题这些心理过程。担心的想法占用了 working memory。", 3],
  ["exit", "上次一紧张就不复习，马上轻松了。这次又不想复习。", "Behavioural perspective", "行为视角", "看行为怎样被后果塑造。逃避带来轻松，所以逃避被强化（reinforcement）了。代表人物：Skinner。", 3],
  ["photo", "你怕的也许不是这张考卷，是小时候留下的事。你自己不知道。", "Psychodynamic perspective", "心理动力视角", "精神分析的现代版。关注无意识、早年经验、自我感的发展和行为背后的动机。", 3],
  ["mirror", "你把分数当成「我值不值得」。考试就变得很重。", "Humanistic perspective", "人本视角", "心理学的「第三势力」，不同意精神分析和行为主义对人的看法，强调 free will 和 self-actualisation。代表人物：Maslow、Rogers。", 3],
  ["phone", "全家都在问考得怎样。压力是从外面来的。", "Sociocultural perspective", "社会文化视角", "研究社会和文化怎样影响行为，包括 social psychology、cultural psychology 和跨文化研究。", 3],
  ["tiger", "以前遇到老虎，会紧张的人才活得下来。现在考试也用同一套。", "Evolutionary perspective", "演化视角", "看所有人共有的心理特征有什么适应或生存价值。", 3],
]);
ROOM("intro", "museum", "旧东西陈列室", "一百多年前，大家怎么研究「心」。", [
  ["metro", "听一声「嗒」，然后仔细说出你刚才感觉到什么。1879 年，第一个心理学实验室就在做这件事。", "Objective introspection", "客观内省", "客观地检查、测量自己的思想和心理活动。Wundt 在 Leipzig 大学用的方法，他被称为心理学之父。", 2],
  ["apple", "把「吃苹果」拆开：红的、脆的、甜的、开心。拆到不能再拆。", "Structuralism", "结构主义", "Titchener 把 Wundt 的想法带到美国：研究心智由什么组成，经验 = sensations、images、affections。20 世纪初就消失了。", 2],
  ["umbrella", "不问雨伞是什么做的，先问它有什么用。对「害怕」也这样问：它让你跑快一点。", "Functionalism", "功能主义", "William James：心智怎样帮助人适应、生活、工作。后来影响了教育心理学和工业组织心理学。", 2],
  ["music", "一个音一个音分开听，不是歌。连起来才是。", "Gestalt psychology", "格式塔心理学", "Wertheimer：整体大于部分之和。感觉和知觉不能拆成小元素来研究。", 2, { play: "melody" }],
  ["couch", "躺下来，想到什么就说什么。没说出口的那些，才是对方想听的。", "Psychoanalysis", "精神分析", "Freud：被压抑在无意识里的冲动造成神经症，强调童年经验。它是现代心理治疗的基础。", 2],
  ["camera", "只记看得见的：走了几步，按了几次。心里怎么想，不写。", "Behaviorism", "行为主义", "Watson：只研究看得见、能测量的行为，认为恐惧症是学来的。", 2],
]);
ROOM("intro", "study", "研究室门口", "想知道「是不是真的」，要一步一步来。", [
  ["steps", "先发现问题，再猜答案，再去试，最后才下结论。不能反过来。", "Scientific method", "科学方法", "发现问题 → 提出假设 → 检验假设 → 得出结论 → 报告结果。目标是减少偏差和测量误差。", 4],
  ["news", "「研究证明……」先别转发。问一句：证据在哪？跟谁比？", "Critical thinking", "批判性思考", "对说法做出有理据的判断。", 4],
  ["stamp", "研究还没开始，先有一群人坐下来看：这样做安全吗？", "Institutional review board (IRB)", "伦理审查委员会", "由心理学家或其他专业人员组成，审查每个研究提案的安全性，以及对参与者的照顾。", 4],
  ["form", "参加以前，先告诉你要做什么、有什么风险。做到一半不想做，也可以走。", "Informed consent", "知情同意", "参与者在知道研究内容和风险之后自愿同意，而且可以随时退出。", 4],
  ["letter", "实验里骗了你。结束以后，要告诉你真相。", "Debriefing", "事后说明", "研究结束后向参与者说明真实目的，用了 deception（欺骗）的研究更要做。", 4],
  ["rat", "有些问题不能拿人来试。只有大约 7% 的心理学研究用动物，而且不能让它们白白受苦。", "Animal research", "动物研究", "可以回答无法用人做的问题；要避免不必要的痛苦。", 4],
]);

/* ================= 06 记忆 ================= */
ROOM("memory", "kopi", "很吵的茶室", "东西进得来，不一定留得下。", [
  ["menu", "菜单闪了一下就没了。你觉得全看到了，写下来只有四个。", "Iconic memory", "图像记忆", "视觉的 sensory memory：一眼看到的全部都存下来，但约 0.25 秒就消退。Sperling (1960) 用字母方格证明了这一点。", 2, { play: "flash" }],
  ["mum", "你在发呆，有人问你话。你刚说「啊？」，就听见对方刚才说什么了。", "Echoic memory", "回声记忆", "听觉的 sensory memory：容量比 iconic 小，能停留约 2–4 秒，所以可以「回放」。", 2],
  ["name", "隔壁桌在讲什么，你都没听。有人讲到你的名字，你马上听见。", "Cocktail party effect", "鸡尾酒会效应", "没有被注意的声音里，重要的信息（例如自己的名字）还是会被听见。Broadbent 的 filter model 解释不了它。", 3],
  ["radio", "你在听朋友讲话，旁边的声音变小了，但是没有关掉。", "Attenuation model", "衰减模型", "Treisman：没被选中的信号只是被减弱，没有删掉；够重要的还是能穿过去。", 3],
  ["order", "你一次点九样东西，店员只记得七样左右。", "Short-term memory", "短期记忆", "容量约 7±2（Miller），不复述的话约维持 12–30 秒，主要用声音的形式记。", 4, { play: "digits" }],
  ["waiter", "店员一路念「两杯奶茶、一份吐司」，念到厨房。中间有人叫他一声，就没了。", "Maintenance rehearsal", "维持性复述", "在脑中反复念，把信息留在 STM。很容易被干扰。", 4],
  ["cars", "刚才门口停了几辆车？你答不出来。不是忘了，是根本没看。", "Encoding failure", "编码失败", "没有注意或受到干扰，信息从来没有存进去。遗忘的四种原因之一。", 10],
]);
ROOM("memory", "desk", "晚上十一点的房间", "明天要考，今晚怎么背。", [
  ["abc", "第十五个字母是什么？你要从 A 开始唱。", "Rote learning", "机械背诵", "用反复念硬塞进长期记忆。效率低，因为只留下一种线索：声音。", 5],
  ["web", "新的东西，接到你早就知道的事上面。这样比较难忘。", "Elaborative rehearsal", "精细化复述", "把新信息和已有的知识联系起来，让它有意义，也增加 retrieval cue。", 5],
  ["book", "只看字体漂不漂亮，马上忘。想一想它在讲什么，才记得久。", "Levels of processing", "加工层次", "按意义加工（deep）比只按外形或声音加工（shallow）记得更久、更牢。", 1],
  ["pile", "一边听，一边算，一边记。桌子就这么大，再放一样，就有一样掉下去。", "Working memory", "工作记忆", "Baddeley & Hitch：STM 不是仓库，是主动加工信息的地方。有 central executive、phonological loop、visuo-spatial sketchpad 和 episodic buffer。", 4],
  ["bed", "背完就去睡。你睡着以后，脑子还在整理。", "Consolidation", "记忆巩固", "记忆形成时神经元结构和功能的变化，快的几分钟，慢的几年。睡眠对它很重要。", 11],
  ["cal", "一天背五小时，比不上五天每天背一小时。", "Distributed practice", "分散练习", "分散复习比考前一次塞完（massed practice / cramming）效果好。", 10],
  ["curve", "刚背完的第一个小时，忘得最多。后面就慢了。", "Forgetting curve", "遗忘曲线", "Ebbinghaus 用无意义音节测试自己：遗忘先快后慢，之后趋于平稳。", 10, { play: "curve" }],
  ["bike", "很久没骑，坐上去还是会。叫你讲怎么骑，你讲不出来。", "Procedural memory", "程序性记忆", "技能和习惯，属于 nondeclarative（implicit）memory：不进入意识，但会影响行为。", 6],
  ["globe", "你知道巴黎在法国，忘了在哪里学的。去玩那天下雨，你倒是记得。", "Semantic / episodic memory", "语义记忆 / 情景记忆", "两种 declarative memory。Semantic 是一般知识；episodic 是个人经历，会不断被更新修改。", 6],
]);
ROOM("memory", "door", "明明记得的", "存着，就是拿不出来。", [
  ["doorway", "走进厨房，忘了要拿什么。走回房间，又想起来了。", "Context-dependent learning", "情境依赖", "回忆时的物理环境和记的时候一样，会比较容易想起来。Encoding specificity 的一种。", 7],
  ["quarrel", "一吵架，以前那些让你生气的事，全部想起来了。", "State-dependent learning", "状态依赖", "回忆时的生理或心理状态和当时一样，就比较容易想起来。", 7],
  ["tongue", "那个演员叫什么……你知道几个字，也知道姓什么。就是说不出来。", "Tip-of-the-tongue (TOT)", "话到嘴边", "一种 retrieval failure：信息存着，但拿不出来。先不想它，过一会儿常常自己冒出来。", 7],
  ["quiz", "有选项，你会选。要自己写，就空白。", "Recall vs recognition", "回忆与再认", "Recall 线索很少，要自己拉出来；recognition 的线索就是答案本身，只要判断见没见过。", 7],
  ["list", "十样东西要买。你记得头几样和最后几样，中间的忘了。", "Serial position effect", "序列位置效应", "开头的有更多复述时间（primacy effect）；结尾的还在 STM 里（recency effect）。", 7, { play: "serial" }],
  ["witness", "有人问你：「那辆红车撞得多猛？」车是蓝色的。过几天，你也记成红色。", "Misinformation effect", "错误信息效应", "事件之后收到的误导信息，会改变对事件本身的记忆。", 9],
  ["match", "比赛输了。你说「我早就知道」。赛前你没有说过。", "Hindsight bias", "事后聪明", "用后来知道的信息改写原来的记忆，以为自己早就知道。", 9],
  ["number", "换了新电话号码。写出来的，还是旧的那个。", "Proactive interference", "前摄干扰", "旧的信息干扰新的。反过来，新的干扰旧的，叫 retroactive interference。", 10],
  ["tvnews", "听到大新闻那一刻，你在哪里，记得很清楚。清楚，不等于对。", "Flashbulb memory", "闪光灯记忆", "意外而情绪强烈的事件会被自动编码，但一样会衰退、会被改写。", 8],
  ["scan", "有个人动了脑部手术。从此记不住新认识的人。可是新的动作，他学得会。", "Patient H.M. · hippocampus", "海马体与 H.M.", "切除双侧 hippocampus 以后，无法形成新的 declarative 记忆，nondeclarative 记忆完好。所以这两类记忆是两个系统。", 11],
]);

/* ================= 09 语言与思维 ================= */
ROOM("thought", "fix", "什么都坏了的家", "遇到问题，你怎么解决。", [
  ["keys", "一大串钥匙，不知道是哪一把。一把一把试。", "Trial and error", "试误", "一个一个试，直到成功。也叫 mechanical solution。", 3, { play: "keys" }],
  ["recipe", "照着食谱，一步一步做。慢，但一定做得出来。", "Algorithm", "算法", "非常具体的步骤，只要有解，就一定找得到。", 3],
  ["clock", "九点要到，所以八点半出门，所以八点起床。从最后往前排。", "Working backward", "倒推", "一种 heuristic（经验法则）：从目标往回推。", 3],
  ["report", "整份报告看了就不想动。先写第一段，就动了。", "Subgoals", "子目标", "一种 heuristic：把大目标拆成小目标。", 3],
  ["shower", "想了一整天没想出来。洗澡的时候，突然就懂了。", "Insight", "顿悟", "突然看出解法的「啊哈」时刻，常在想别的事情时出现。", 3],
  ["pliers", "两根绳子，你只抓得到一根。手上有钳子。你没想到，钳子可以绑上去当摆锤。", "Functional fixedness", "功能固着", "只把东西看成它平常的用途，所以想不到别的用法。", 4],
  ["dots", "九个点，四条直线连完，不能提笔。大家都卡在那个「框」里。根本没有框。", "Mental set", "心理定势", "一直用以前有效的方法，即使现在不适合。它是解题方法的惯性。", 4, { play: "ninedots" }],
  ["brick", "一块砖能拿来做什么？盖房子、压纸、垫脚、挡门……越多越好。", "Divergent thinking", "发散思维", "从一个点想出很多可能，和 creativity 有关。相反的是 convergent thinking：只有一个正确答案。", 5, { play: "brick" }],
]);
ROOM("thought", "living", "看电视的客厅", "脑子很爱走捷径。", [
  ["shark", "新闻一直播鲨鱼咬人。你就不敢下海了。", "Availability heuristic", "易得性启发", "越容易想到例子，就越觉得它常见。", 3],
  ["guest", "来的人戴眼镜、话很少。你猜他在图书馆工作。他是卖鱼的。", "Representativeness heuristic", "代表性启发", "觉得某人某物很像某一类的特征，就认为它属于这一类。", 3, { cau: "图书馆和卖鱼的例子是我自己编的，笔记里用的是别的例子。" }],
  ["horo", "星座说中的那几次，你都记得。没说中的，你没算进去。", "Confirmation bias", "确认偏误", "只找支持自己想法的证据，忽略反对的证据。", 4],
  ["fruit", "想一种水果。你先想到苹果，不是榴莲。", "Prototype", "原型", "最符合一个概念特征的例子，取决于你平常接触得多的是什么。", 2],
  ["shapes", "正方形有规定：四边一样长，四个直角。「水果」没有规定，番茄算不算，大家会吵。", "Formal vs natural concept", "正式概念与自然概念", "Formal concept 由明确的规则定义；natural concept 从日常经验中形成，边界模糊。", 2],
  ["dinner", "去餐厅：入座、点菜、吃、付钱。没有人教过你，你也知道顺序。", "Script", "脚本", "Schema 的一种，内容是一串熟悉的活动顺序。Schema 是对物体、地点、事件、人的一般化认识。", 2],
  ["blocks", "这两块积木是同一个吗？你在脑子里把它转过来看。转得越多，想得越久。", "Mental rotation", "心理旋转", "两个图形之间的角度越大，判断越久。所以人可以像转动真实物体一样转动心像。", 1, { play: "rotate" }],
]);
ROOM("thought", "nursery", "学说话的地方", "从「啊——」到吵架，只要几年。", [
  ["bat", "bat 和 pat，只差一个音，就变成别的东西。", "Phoneme", "音素", "最小的声音单位。/b/ 和 /p/ 让 bat 和 pat 变成不同的词。", 6, { play: "phoneme" }],
  ["cards", "playing 可以剪成两块：play 和 ing。每一块都有意思。", "Morpheme", "语素", "最小的意义单位。playing = play + ing，两个。", 6],
  ["dogman", "「狗咬人」和「人咬狗」，字一样，顺序不一样。", "Syntax", "句法", "把词组成合乎语法的句子的规则。", 6, { cau: "笔记里的例子是英文句子，中文这一句是我换的。" }],
  ["ball", "「他打了球」「球被他打了」，说法不同，意思一样。", "Semantics", "语义", "决定词和句子意思的规则。这两句 semantics 相同，syntax 不同。", 6],
  ["baby", "一岁说「奶！」，一岁半说「妈妈去」，后来一整天停不下来。", "Telegraphic speech", "电报式语言", "语言发展：cooing → babbling → one-word speech → telegraphic speech（约 1.5 岁）→ 完整句子。", 7],
  ["aunt", "一看到小婴儿，大人的声音自动变高、变慢，还会重复。", "Child-directed speech", "儿向语言", "音调高、重复、像唱歌，给照顾者和婴儿制造学习的机会。", 7],
  ["paint", "有一种语言只有两个颜色词。说这种语言的人，看颜色跟你一样清楚。", "Linguistic relativity", "语言相对论", "Sapir-Whorf 认为思维受语言控制。Dani 族的研究不支持它；目前证据不一致。", 8],
  ["ape", "Kanzi 认识大约 150 个词，听得懂一些复杂的指令。会不会造句，没有确切证据。", "Animal language", "动物语言", "Communication 不等于 language。没有确切证据显示动物能掌握 syntax。", 9],
]);

/* ================= 04 智力 ================= */
ROOM("iq", "cafe", "刚开张的咖啡店", "聪明，到底是哪一种聪明。", [
  ["ledger", "会算成本，会想新菜单，会跟供应商讲价。这是三种不一样的本事。", "Triarchic theory", "智力三元论", "Sternberg：analytical（拆解问题）、creative（处理新情境）、practical（把信息用在生活里）。", 1],
  ["report", "数学好的人，语文多半也不差。", "g factor", "一般智力", "Spearman：g 是一般智力（推理、解决问题），s 是特定领域的能力。被批评把智力过度简化。", 1],
  ["guitar", "有人会唱歌，有人会认路，有人很懂别人在想什么。", "Multiple intelligences", "多元智能", "Gardner：原本 7 种，现在 9 种。", 1, { cau: "证据很少。有学者认为这些更像「能力」，不是智力。" }],
  ["crossword", "填字游戏，她一眼就写。她看过的书比你多。", "Crystallized intelligence", "晶体智力", "学到的知识和技能。CHC 理论的一部分，也是目前实证支持最强的智力理论。", 1],
  ["machine", "没见过的咖啡机，没有说明书。你按几下，就会用了。", "Fluid intelligence", "流体智力", "在陌生情境中解决问题、适应的能力。和 working memory 有关。", 1],
  ["friend", "朋友说「没事」。你听得出来，有事。", "Emotional intelligence", "情绪智力", "察觉、管理自己的情绪来帮助思考，也能理解别人的感受。", 4],
  ["brain", "解难题的时候，脑子的前面和上面一起忙。", "P-FIT", "顶额整合理论", "Parieto-Frontal Integration Theory：frontal lobe 和 parietal lobe 对智力很重要。", 1],
]);
ROOM("iq", "clinic", "量东西的房间", "一个分数，是怎么来的。", [
  ["scale", "这台秤，每次都多五公斤。它很稳定，可是不准。", "Reliability vs validity", "信度与效度", "Reliable：每次测都一样。Valid：真的测到该测的东西。Reliable 是 valid 的前提，但不保证 valid。", 3, { play: "scale" }],
  ["chart", "65 公斤算重吗？先量一万个跟你同年的人，才知道。", "Standardisation · norms", "标准化与常模", "把测验给一大群有代表性的人做，他们的分数就是 norms，以后的人都和它比较。", 3],
  ["bell", "大部分人挤在中间，两边的人很少。", "Deviation IQ", "离差智商", "假设 IQ 呈常态分布，平均 100，标准差约 15。130 = 高于平均 2 个标准差。", 3],
  ["kid", "十岁的孩子，答得像十二岁。12 除以 10，再乘 100。", "Mental age · ratio IQ", "心理年龄与比率智商", "Binet 和 Simon 先用 mental age 找出需要补救教育的孩子。后来 IQ = MA ÷ CA × 100。", 2, { play: "iq" }],
  ["odd", "狗、车、猫、鸟、鱼，哪个不一样？在不同的地方长大，答案不一样。", "Cultural bias", "文化偏差", "IQ 测验反映设计者文化的语言和内容。Culture-fair 测验改用非语言的图形，例如 Raven's Progressive Matrices。", 3, { play: "raven" }],
  ["gens", "同一份题目，这一代人的平均分比上一代高。基因不会变这么快。", "Flynn effect", "弗林效应", "现代化国家的 IQ 分数随时间持续上升，显示环境的作用。", 5],
  ["twins", "越亲的人，分数越像。可是只有一半左右跟基因有关。", "Heritability", "遗传率", "双生子和收养研究：遗传关系越近，IQ 相关越高。IQ 的 heritability 约 0.50，讲的是一群人之间的差异。", 5],
  ["badge", "考试前有人说「你们这种人数学不好」。你本来会的，也写错了。", "Stereotype threat", "刻板印象威胁", "意识到对自己群体的负面刻板印象，会让人在智力测验上表现变差。", 5],
]);
