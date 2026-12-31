/* ================= 07–08 学习 ================= */
ROOM("learn", "cat", "猫在等吃饭", "先来的，预告后来的。", [
  ["bell", "每次摇铃就给饭。后来只摇铃，它也流口水。", "Classical conditioning", "经典条件作用", "Pavlov：中性刺激（铃声）和 UCS（食物）反复配对，变成 CS，能自己引起反应（CR）。", 2, { play: "pavlov" }],
  ["drill", "一听到钻牙的声音，你就紧张。声音本身不会痛。", "Conditioned emotional response", "条件性情绪反应", "情绪也可以被条件化。例如怕狗，可能发展成 phobia。", 2],
  ["rabbit", "有个婴儿被吓到以后，怕白老鼠。后来看到兔子、毛大衣也怕。", "Stimulus generalization", "刺激泛化", "对和 CS 相似的刺激也有反应。例子是 Little Albert；以今天的标准，那个实验不道德。", 2],
  ["phones", "别人的手机响，你不动。自己的响，你才动。", "Stimulus discrimination", "刺激辨别", "不再对从未和 UCS 配对的相似刺激反应。", 2, { cau: "手机的例子是我的延伸。" }],
  ["empty", "一直摇铃，没有饭。它慢慢不理你了。隔天再摇，它又来看一下。", "Extinction · spontaneous recovery", "消退与自发恢复", "CS 反复出现却没有 UCS，CR 会减弱、消失；休息之后可能又短暂出现。", 2],
  ["cloud", "天先黑，才下雨。所以天一黑，你就去收衣服。先后很重要。", "Rescorla: CS as information", "条件刺激提供信息", "CS 有效，是因为它预告了 UCS 要来。所以 CS 要在 UCS 之前。", 2],
  ["cupboard", "它先认得开罐头的声音。后来你一走向柜子，它就来了。", "Higher-order conditioning", "高级条件作用", "用已经学会的 CS，和新的 NS 配对，让新的刺激也变成 CS。", 2],
  ["shrimp", "吃坏过一次虾，吐了。之后闻到就不想吃。一次就够。", "Conditioned taste aversion", "条件性味觉厌恶", "一次配对就学会。有生存价值的联结学得特别快，叫 biological preparedness。", 2],
]);
ROOM("learn", "shop", "街角杂货铺", "后来发生的事，决定你还要不要做。", [
  ["gacha", "不知道第几次才会出。所以你一直转。", "Variable ratio (VR)", "变动比率", "每隔不定的次数强化一次，例如老虎机。反应快，中间没有停顿。", 4, { play: "slot" }],
  ["card", "买十杯送一杯。喝完免费那杯，你会先停一阵子。", "Fixed ratio (FR)", "固定比率", "每做到固定的次数就强化一次。强化之后会有停顿。", 4],
  ["payday", "每个月同一天发钱。快到那天，你最勤劳。", "Fixed interval (FI)", "固定时距", "隔固定的时间之后强化一次，例如定期发工资。强化之后也会停顿。", 4],
  ["popquiz", "老师随时会小考。你只好每天都看一点。", "Variable interval (VI)", "变动时距", "隔不定的时间之后强化一次，例如突击测验。反应平稳，没有停顿。", 4],
  ["belt", "不系安全带，车就一直叫。系上，安静了。以后你一上车就系。", "Negative reinforcement", "负强化", "拿走不愉快的东西，行为变多。Negative 是「拿走」，不是「坏」。", 3, { play: "quad" }],
  ["sticker", "帮忙收碗，得到一颗星星。明天又来帮忙。", "Positive reinforcement", "正强化", "加上愉快的东西，行为变多。星星贴纸是 secondary reinforcer：和 primary 配对后才有效。", 3],
  ["fine", "乱停车，收到罚单。下次不停了。", "Positive punishment", "正惩罚", "加上不愉快的东西，行为变少。", 3],
  ["taken", "玩太晚，手机被收走。第二天早早就放下了。", "Negative punishment", "负惩罚", "拿走想要的东西，行为变少。", 3],
  ["open", "灯亮着，你才推门。灯没亮，你不会试。", "Discriminative stimulus", "辨别刺激", "提示「这时候做，会有强化」的线索。", 5],
]);
ROOM("learn", "yard", "后院训练场", "没有人奖励，也会学会。", [
  ["shoes", "想养成跑步的习惯：今天穿上鞋就算赢。明天走出门。后天才跑。", "Shaping", "塑造", "强化一步步接近目标的行为（successive approximation）。", 6],
  ["raccoon", "教浣熊把硬币放进盒子。教了很久，它还是一直搓，像在洗东西。", "Instinctive drift", "本能漂移", "动物退回本能行为，训练不掉。", 6],
  ["maze", "每天走同一条路，没想过要记。有一天要带路，发现自己都认得。", "Latent learning", "潜伏学习", "Tolman：没有奖励时学习也会发生，只是没表现出来。老鼠脑中已经有 cognitive map。", 8],
  ["sticks", "一根棍子拿不到，两根也拿不到。它看了一会儿，突然把两根接起来。", "Insight learning", "顿悟学习", "Köhler 的黑猩猩：突然看出问题各部分的关系，不能只靠试误。", 8],
  ["fence", "以前试过很多次，都没用。后来有用了，你也不试了。", "Learned helplessness", "习得性无助", "Seligman 和 Maier：曾经逃不掉的狗，后来能逃也不逃。", 8],
  ["doll", "小孩看大人打娃娃。没有人教他，他也会打。", "Observational learning", "观察学习", "Bandura 的 Bobo doll。四要素：attention、memory、imitation、motivation。学会了不一定会做出来。", 8],
  ["box", "猫被关在箱子里，乱碰，碰到机关，门开了。下一次，它更快出来。", "Law of effect", "效果律", "Thorndike：带来愉快后果的反应会被重复。这是 operant conditioning 的基础。", 3],
  ["scold", "骂得很凶。小孩学会的不是改，是躲开你。", "Problems with punishment", "惩罚的问题", "严厉惩罚可能只让人学会躲避、说谎、害怕，还示范了攻击。有效的惩罚要立即、一致，同时强化正确行为。", 5],
  ["corner", "太吵了，去旁边坐三分钟。没有人看你。", "Time-out", "暂时隔离", "温和的 punishment by removal：移到得不到注意的地方。", 6],
]);

/* ================= 02–03 人格 上 ================= */
ROOM("freud", "night", "半夜的冰箱前", "一块蛋糕，三个声音。", [
  ["devil", "「现在就要吃。」", "Id", "本我", "天生的，完全无意识。遵循 pleasure principle：马上满足，不管后果。", 1],
  ["angel", "「都几点了，你还吃？」", "Superego", "超我", "学会社会规则后形成的道德标准。Conscience 会让你内疚。", 1],
  ["tato", "「吃一口，剩下的明天吃。」", "Ego", "自我", "遵循 reality principle：在不会有坏结果的时候才满足 id。它是做决定的裁判，不是天使。", 1],
  ["ice", "有些事你正在想，有些一问就想起来，有些你自己都不知道。", "Levels of mind", "心智的层次", "Freud：conscious、preconscious、unconscious。这和 id、ego、superego 是两种不同的分法。", 1],
  ["nails", "一紧张就咬指甲。Freud 会说：有一个阶段没有走完。", "Fixation", "固着", "某个 psychosexual stage 的冲突没有解决，就卡在那里。咬指甲对应 oral stage。", 3, { cau: "Freud 的理论被批评不科学、难以证伪、样本有限。" }],
  ["masks", "很远很远的两个地方，都有英雄的故事，也都有怪物的故事。", "Collective unconscious", "集体无意识", "Jung：全人类共有的无意识，内容是 archetypes（原型）。", 4],
  ["steps", "从小觉得自己比别人矮，所以一直往上爬。", "Compensation", "补偿", "Adler：feelings of inferiority → strive for superiority。他也研究 birth order。", 4],
  ["giants", "小时候，每个大人都很高，很大声。", "Basic anxiety", "基本焦虑", "Horney：孩子出生在一个大人很强大的世界里，会产生焦虑。", 4],
]);
ROOM("freud", "flat", "合租的客厅", "不想面对的时候，大家各有办法。", [
  ["bill", "信封上写着「最后通知」。你说：寄错了吧。", "Denial", "否认", "拒绝承认现实。", 2],
  ["chest", "那件事太可怕，你完全想不起来。不是不想讲。", "Repression", "压抑", "把有威胁的想法推出意识。", 2],
  ["grapes", "没选上。你说：我本来就不想去。", "Rationalization", "合理化", "给行为编一个听起来合理的理由。", 2],
  ["finger", "你自己在生气，却说：「你干嘛生气？」", "Projection", "投射", "把自己的想法或冲动安到别人身上。", 2],
  ["gift", "很讨厌他，却对他特别客气，还送水果。", "Reaction formation", "反向作用", "表现出和真实冲动相反的行为。", 2],
  ["bin", "在外面被骂。回家，踢垃圾桶。", "Displacement", "转移", "把情绪发泄到比较安全的替代对象上。", 2],
  ["thumb", "弟弟出生以后，七岁的他又开始吸手指。", "Regression", "退行", "退回比较幼稚的行为。", 2],
  ["glove", "一肚子火，去打拳。打着打着，成了选手。", "Sublimation", "升华", "把不被接受的冲动，转成社会接受的方式。", 2],
  ["shoes", "小孩穿上爸爸的鞋，学他走路。", "Identification", "认同", "学习、变得像一个更有力量的人。Freud 认为孩子这样学到父母的价值观。", 2],
]);

/* ================= 02–03 人格 下 ================= */
ROOM("traits", "party", "周末派对", "同一个派对，五种人。", [
  ["open", "什么都想试。桌上那盘没人敢碰的，他先吃。", "Openness", "开放性", "高分的人好奇、有想象力、喜欢新点子。Big Five（OCEAN）之一。", 7],
  ["tidy", "大家还在玩，他已经在收杯子。", "Conscientiousness", "尽责性", "高分的人有条理、可靠、细心。", 7],
  ["sing", "人越多，他越有精神。", "Extraversion", "外向性", "高分的人外向、爱社交、精力充沛。", 7],
  ["kind", "看见你杯子空了，他先帮你倒。", "Agreeableness", "宜人性", "高分的人友善、信任别人、合作。", 7],
  ["worry", "蛋糕还没切，他已经在想会不会不够分。", "Neuroticism", "神经质", "高分的人爱担心、情绪不稳定。", 7],
  ["host", "在派对上很会讲笑话的人，在葬礼上不会讲。", "Trait-situation interaction", "特质与情境的互动", "情境会影响特质怎样表现出来。", 7, { play: "party" }],
  ["tags", "你看见的是害羞、安静、不爱人多。底下其实是同一件事。", "Surface vs source traits", "表面特质与根源特质", "Cattell：看得到的 surface traits，来自更核心的 source traits。16PF 测的是 16 个 source traits。", 7],
  ["twins", "一出生就分开的双胞胎，39 岁才比较，很多兴趣都一样。", "Heritability · Jim twins", "遗传与人格", "遗传对人格影响很大，Big Five 约 50%。但这两人的成长环境也没有那么不同。", 8],
]);
ROOM("traits", "room", "聊天的小房间", "你觉得自己是怎样的人。", [
  ["mirror", "现在的你，和你觉得「应该」的你，差得越远，越难受。", "Self-concept: real vs ideal self", "真实自我与理想自我", "Rogers：两者接近，觉得自己有能力；差距大，会焦虑。", 6],
  ["hug", "考好考坏，都一样有人煮饭等你。", "Unconditional positive regard", "无条件积极关注", "Rogers：不带条件的爱、关心、尊重，人需要它才能发挥潜能。只有达到期望才给，叫 conditional。", 6],
  ["climb", "觉得自己爬得上去的人，会去爬。", "Self-efficacy", "自我效能", "Bandura：预期自己的努力能不能达成目标。来自过去的经验，以及自己和别人对能力的看法。", 5],
  ["dice", "考得不好。你说是没读够，还是运气差？", "Locus of control", "控制点", "Rotter：internal = 结果靠自己；external = 结果靠命运或别人。", 5],
  ["loop", "你爱讲话，朋友就多。朋友多，你就更爱讲话。", "Reciprocal determinism", "交互决定论", "Bandura：环境、行为、个人因素三者互相影响。", 5],
  ["ink", "一团墨水。有人看到蝴蝶，有人看到怪物。", "Projective test", "投射测验", "给模糊的图像，让人说出想到什么，例如 Rorschach、TAT。很主观，信度和效度有问题。", 9, { play: "ink" }],
  ["form", "两百多题，每题选「像我」或「不像我」。", "Personality inventory", "人格量表", "标准化的问卷，例如 NEO-PI-3、MMPI。比较客观，但作答的人可能挑好听的答案。", 9],
  ["clip", "有人拿着本子在旁边数你笑了几次。你就不太自然了。", "Observer effect", "观察者效应", "行为评估（direct observation、frequency count）的限制之一：被观察会改变行为。", 9],
]);

/* ================= 05 动机与情绪 ================= */
ROOM("motive", "fair", "夜市和游乐园", "为什么要做这件事。", [
  ["noodle", "饿了，不舒服，去吃。吃饱了，就停。", "Drive-reduction theory", "驱力降低论", "Need → drive（紧张）→ 行为 → 紧张降低。目标是 homeostasis。", 2],
  ["cake", "已经饱了。看到蛋糕，又想吃。", "Incentive theory", "诱因论", "外面的奖励把你「拉」过去。Drive 是把你「推」出去。", 2],
  ["coaster", "平时怕累，放假却花钱去吓自己。太无聊也不舒服。", "Arousal theory", "唤醒理论", "每个人有一个最佳唤醒水平，会增加或减少刺激去维持它。", 2],
  ["piano", "一个因为喜欢才弹。一个因为有零用钱才弹。", "Intrinsic vs extrinsic motivation", "内在与外在动机", "Intrinsic：事情本身让人满足。Extrinsic：为了外在的结果。", 1],
  ["tower", "先吃饱，再安全，再有朋友。最上面才是「做自己想做的」。", "Hierarchy of needs", "需要层次", "Maslow：低层需要满足后才追求更高层，直到 self-actualisation。", 2],
  ["trio", "自己选的，做得到，有人陪。三样都有，你就会一直做下去。", "Self-determination theory", "自我决定论", "Ryan 和 Deci：autonomy、competence、relatedness。满足之后，intrinsic motivation 会增加。", 5],
  ["ring", "套圈圈。站太近没意思，站太远套不到。他选中间。", "Need for achievement (nAch)", "成就需要", "McClelland：想成功的人挑有挑战但现实的目标。另外两种是 nAff（友好关系）和 nPow（影响别人）。", 3],
  ["claw", "夹娃娃。太无所谓夹不到，太紧张也夹不到。", "Yerkes-Dodson law", "叶克斯–多德森定律", "表现和唤醒呈倒 U 形。简单的任务适合高一点，困难的任务适合低一点。", 4, { play: "arousal", cau: "这是很粗略的规律，不能算出每个人的最佳状态。" }],
]);
ROOM("motive", "diner", "中午的食堂", "肚子饿，不只是肚子的事。", [
  ["switch", "脑子里有两个开关。一个叫你开始吃，一个叫你停。", "Hypothalamus: LH & VMH", "下丘脑的 LH 与 VMH", "LH 让进食开始，坏了就不吃；VMH 让进食停止，坏了就吃不停。", 6, { play: "hunger" }],
  ["sugar", "吃完饭，血里的糖变多。有一种东西把它收起来，另一种把它放出来。", "Insulin / glucagon", "胰岛素与升糖素", "都来自 pancreas。Insulin 降低血糖，glucagon 升高血糖。", 6],
  ["belly", "你的脂肪也会讲话。它说：够了。", "Leptin", "瘦素", "来自脂肪组织，告诉 hypothalamus 吃够了，降低食欲。", 6],
  ["noon", "其实不饿。可是十二点了，大家都站起来了。", "Social cues for eating", "进食的社会线索", "到饭点、别人在吃、文化、把吃当安慰，都会影响你吃不吃。", 6],
  ["weigh", "饿了几天，瘦了。过一阵子，又回到原来那里。", "Weight set point", "体重设定点", "身体想维持的体重。Metabolism 和运动也会影响它。", 6],
  ["nap", "躺着什么都不做，身体也在烧能量。", "Basal metabolic rate (BMR)", "基础代谢率", "休息时身体燃烧能量的速度。", 6],
]);
ROOM("motive", "alley", "巷口有一只狗", "先发抖，还是先害怕？", [
  ["dog", "狗一吼，你发抖，也害怕。哪个先？六个人有六种说法。", "Theories of emotion", "情绪理论的顺序", "Cannon-Bard 认为信号经过 thalamus，身体反应和情绪同时发生。每种理论比的都是顺序。", 8, { play: "emotion" }],
  ["knees", "你发现自己在发抖。所以你知道：我怕了。", "James-Lange theory", "詹姆斯–兰格理论", "刺激 → 身体反应 → 解读成情绪。", 8],
  ["clap", "心跳很快。旁边有人鼓掌，你觉得是兴奋。旁边是狗，你觉得是害怕。", "Schachter-Singer two-factor theory", "情绪二因素论", "身体唤醒 + 根据环境线索贴标签 = 情绪。", 8],
  ["gate", "狗在吼。你看一眼，有围栏。就不怕了。", "Lazarus: cognitive appraisal", "认知评估理论", "先评估（appraisal），才有情绪和身体反应。它把认知放在最前面。", 8],
  ["pencil", "用牙咬着笔，脸会像在笑。有人发现，这样看漫画比较好笑。", "Facial feedback hypothesis", "面部反馈假说", "表情会反馈给大脑，加强情绪。来自 Strack 等人 1988 年的实验。", 8, { cau: "这个实验后来有争议，不要当成定论。" }],
  ["hose", "地上有一条弯弯的东西。你先跳开，才看清是水管。", "Low road / high road", "低路与高路", "刺激有两条路到 amygdala：low road 快而粗，high road 经过 cortex，慢但认得出是什么。", 7],
  ["faces", "没学过他的语言，也看得出他在生气。", "Universal facial expressions", "普遍的表情", "表情是 universal 的；怎样给情绪贴标签，则受语言和文化影响。", 7],
  ["late", "朋友没回信息。换个想法：他可能在开车。你就没那么气了。", "Reappraisal", "重新评估", "换一种方式理解事情来调节情绪。和 distraction 一样，都会让 amygdala 的活动降低。", 7],
]);
