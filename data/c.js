/* ================= 12 感觉与知觉 ================= */
ROOM("sense", "kitchen", "晚上的厨房", "身体收到了什么，没收到什么。", [
  ["fridge", "冰箱一直在响。刚开始你会注意到，久了就听不见。出去再回来，又听见了。", "Habituation", "习惯化", "大脑不再注意持续不变的信息。例如上课时听不到冷气声。", 1],
  ["soup", "第一口很香。吃到后面，没什么味道了。", "Sensory adaptation", "感觉适应", "Receptor 对不变的刺激反应变弱。和 habituation 不同：那个发生在大脑，这个发生在感受器。", 1],
  ["watch", "很安静的时候，你才听得到手表在走。再小声一点，就没有了。", "Absolute threshold", "绝对阈限", "50% 的时候能察觉到的最低强度。例子：安静房间里，20 英尺外的手表滴答声。", 1, { play: "tick" }],
  ["bag", "袋子里多放一颗糖，你不知道。多放一包，你才觉得重了。", "Just noticeable difference (JND)", "最小可觉差", "两个刺激之间，50% 的时候能察觉到的最小差异。", 1, { play: "jnd" }],
  ["knee", "膝盖撞到桌角。你马上去揉。揉了真的没那么痛。", "Gate-control theory", "闸门控制理论", "Spinal cord 里有一个「闸门」。揉的感觉不是痛觉，可以把闸门关上，痛的信号就少一点。", 6, { play: "rub" }],
  ["durian", "眼睛、耳朵收到的，都要先经过中转站。只有味道不用排队。", "Olfaction", "嗅觉", "信号直接到 olfactory bulbs，不经过 thalamus，再送到 piriform cortex、orbitofrontal cortex 和 amygdala。", 5],
  ["msg", "不甜，不酸，不咸，不苦。可是很好喝。", "Umami", "鲜味", "五种基本味道之一，来自 glutamate，例如 MSG。整个舌头都能尝到各种味道。", 5],
  ["radio", "高低、大小声、像不像小提琴。一个声音有三样东西可以调。", "Pitch · volume · timbre", "音高、音量、音色", "频率决定 pitch，amplitude 决定 volume，purity 决定 timbre。", 4, { play: "tone" }],
]);
ROOM("sense", "gallery", "会骗人的展览", "眼睛没有坏，是脑子在猜。", [
  ["arrows", "两条线，一样长。你量过了，还是觉得不一样。", "Müller-Lyer illusion", "缪勒–莱尔错觉", "箭头向内或向外，让一样长的线看起来不一样长。", 9, { play: "muller" }],
  ["grid", "白线交叉的地方有灰点。你一看它，它就不见了。", "Hermann grid", "赫曼方格", "交叉处好像有灰点，其实没有。", 9, { play: "hermann" }],
  ["flag", "盯着绿色看二十秒，再看白墙。墙上出现红色。", "Afterimage · opponent-process theory", "后像与对立过程理论", "Hering：视觉 neuron 被一种颜色刺激，被另一种颜色抑制（红–绿、蓝–黄）。绿的累了，红的就冒出来。", 3, { play: "afterimage" }],
  ["vase", "看到花瓶，就看不到两张脸。看到脸，就看不到花瓶。", "Figure-ground", "图形与背景", "Gestalt 原则：把物体看成在背景上。", 7],
  ["dotart", "点点靠近一点，你就把它们看成一组。没有人画线。", "Proximity · similarity", "接近性与相似性", "Gestalt 原则：距离近的看成一组，长得像的也看成一组。", 7, { play: "gestalt" }],
  ["logo", "这个圆没有画完。你还是看成圆。", "Closure", "闭合", "Gestalt 原则：把不完整的图形补完整。", 7],
  ["b13", "旁边是 A 和 C，它是 B。旁边是 12 和 14，它是 13。它自己没有变。", "Top-down processing", "自上而下加工", "用已有的知识把特征组织成整体。相反的是 bottom-up：从小特征拼出整体。", 9, { play: "b13" }],
  ["cloudart", "有人先说「像一只狗」。你就再也看不到别的了。", "Perceptual set", "知觉定势", "过去的经验或期待，会影响你看到什么。", 9],
  ["tv", "这么多颜色，眼睛里其实只有三种感应器。", "Trichromatic theory", "三色论", "Retina 有三种 cones：S、M、L。大脑比较它们的相对活动来决定颜色。", 3],
]);
ROOM("sense", "roof", "天台看出去", "平平的一张画面，你怎么知道远近。", [
  ["rail", "两条铁轨，越远越靠近。你知道它们没有碰在一起。", "Linear perspective", "线条透视", "平行线在远处看起来汇合。一只眼睛就够用（monocular cue）。", 8],
  ["train", "坐火车，路边的树飞过去，远山几乎不动。", "Motion parallax", "运动视差", "移动时，近的东西看起来动得快，远的动得慢。也是 monocular cue。", 8, { play: "parallax" }],
  ["hills", "越远的山，颜色越淡。", "Aerial perspective", "空气透视", "越远越朦胧。Monocular cue。", 8],
  ["finger", "举起一根手指，左眼看一次，右眼看一次。手指会跳。", "Binocular disparity", "双眼视差", "两只眼睛看到的影像不同，越近差异越大。需要两只眼睛。", 8, { play: "eyes" }],
  ["moon", "刚升起来的月亮很大。升高以后，变小了。月亮没有变。", "Moon illusion", "月亮错觉", "地平线上的月亮前面有建筑物可以比较，看起来更大。", 9],
  ["door", "门打开的时候，形状已经不是长方形。你还是知道它是长方形。", "Perceptual constancy", "知觉恒常性", "形状、大小、亮度在眼里变了，仍然知觉为一样。", 9, { play: "door" }],
  ["shirts", "天黑以后收衣服，分不出哪件红哪件蓝。形状倒是看得见。", "Rods & cones", "杆细胞与锥细胞", "Rods 对弱光敏感，但没有颜色；cones 负责颜色和清晰度，要够亮才好用。", 2],
  ["slam", "你刚说完一句话，门「砰」一声。你以为他在生气。是风。", "Contiguity", "时间接近", "时间上接近的两件事，会被看成有关系。", 7],
  ["overlap", "水塔挡住了楼。所以水塔在前面。", "Overlap (interposition)", "遮挡", "被挡住的东西在后面。Monocular cue。", 8],
]);

/* ================= 10 神经细胞与突触 ================= */
ROOM("nerve", "wire", "电线和骨牌的房间", "一条神经里面，靠电。", [
  ["pot", "手碰到热锅，马上缩回来。一个去报告，一个转达，一个叫手动。", "Sensory · interneuron · motor neuron", "三种神经元", "Sensory（afferent）把信息送进 CNS，interneuron 在中间，motor（efferent）对肌肉下命令。", 3],
  ["domino", "推倒第一块，后面一块接一块。传到最后，力气也没有变小。", "Action potential", "动作电位", "Axon 内部的电荷从负翻成正，约 1 毫秒。每一段都重新产生一次，所以不会变弱。", 7, { play: "domino" }],
  ["toilet", "轻轻按，不冲。按够了，就整桶冲下去。没有冲一半的。", "All-or-none · threshold", "全或无与阈值", "达不到 threshold 就没有动作电位；达到了，就全力发放。", 7],
  ["tank", "刚冲完，马上再按，没有水。要等一下。", "Refractory period", "不应期", "动作电位之后，absolute 期间多强的刺激都不行；relative 期间要比平常更强才行。", 7],
  ["knock", "很急的人，不是敲得更大力，是敲得更快。", "Rate coding", "用频率表示强度", "同一个神经元的动作电位强度都一样。强刺激靠发放频率和参与的神经元数量来区分。", 7],
  ["bow", "弓已经拉满，还没有放。", "Resting potential", "静息电位", "神经元不发放时约 −70 mV，里面比外面更负。为快速发放做好准备。", 6],
  ["pump", "每一轮，三个出去，两个进来。一直做，一直耗电。", "Sodium-potassium pump", "钠钾泵", "每轮把 3 个 Na⁺ 泵出、2 个 K⁺ 泵入，需要 ATP。", 5],
  ["cable", "电线外面包着胶。包着的地方不用停，一段一段跳过去。", "Myelin · saltatory conduction", "髓鞘与跳跃传导", "Myelin sheath 让传导更快。动作电位只在 nodes of Ranvier 重新产生，看起来像在跳。", 8],
  ["cleaner", "主角在台上。扫地的、送水的、修电线的，也都不能少。", "Glial cells", "胶质细胞", "支持 neuron 的细胞：astrocytes 控制血流，microglia 清除废物，oligodendrocytes 和 Schwann cells 形成 myelin。", 4],
]);
ROOM("nerve", "port", "渡口", "两条神经之间，靠船。", [
  ["ferry", "电到了岸边，就过不去了。要装上船，开到对面。", "Synaptic transmission", "突触传递", "动作电位到达 → Ca²⁺ 进入 → vesicles 放出递质（exocytosis）→ 跨过 synaptic cleft。", 13],
  ["bucket", "这个桶会漏。水倒得够快，才满得出来。", "EPSP / IPSP · summation", "突触后电位与总和", "EPSP 像倒水，IPSP 像舀水。到达 threshold 才产生动作电位。连续倒是 temporal，几个一起倒是 spatial summation。", 11, { play: "bucket" }],
  ["lock", "这把钥匙，只开这个锁。", "Receptor site", "受体", "受体是突触后细胞表面的蛋白质，形状只适合特定的递质，像锁和钥匙。", 13],
  ["net", "船送完货，自己人把它收回去，下次再用。", "Reuptake · SSRI", "再摄取", "递质被突触前神经元收回。SSRI 阻断 serotonin 的 reuptake，让它在 cleft 里停留更久。", 13, { play: "ssri" }],
  ["shred", "没人收的，就剪碎。", "Enzymatic degradation", "酶分解", "递质被酶改变结构，不能再作用。例如 MAO 分解 serotonin、dopamine、norepinephrine。", 13],
  ["fake", "一把假钥匙开得了门。另一把塞在锁里，谁也进不来。", "Agonist / antagonist", "激动剂与拮抗剂", "Agonist 模拟或增强递质的作用；antagonist 阻断或减弱反应。", 15],
  ["frogs", "两颗青蛙的心泡在水里。把第一杯水倒进第二杯，第二颗心也慢下来。", "Loewi's experiment", "洛维的实验", "转移过去的是化学物质，不是电。所以突触传递靠 neurotransmitter。", 12],
  ["mail", "开关一按就亮。寄信要等，但是效果久一点。", "Ionotropic vs metabotropic", "两类受体", "Ionotropic 立刻打开通道（< 1 ms），很短；metabotropic 要约 30 ms，可以持续几秒到几分钟。", 16],
]);
ROOM("nerve", "bar", "饮料摊", "七罐递质，一个广播站。", [
  ["ach", "这一罐让你的手会动，也让你记得事情。", "Acetylcholine (ACh)", "乙酰胆碱", "控制肌肉收缩，也和 arousal、attention、memory 有关。", 14],
  ["ne", "这一罐让你醒过来。", "Norepinephrine (NE)", "去甲肾上腺素", "主要兴奋。和 arousal、mood 有关。", 14],
  ["da", "这一罐管动作，也管开心。太少，手会抖；某些地方太多，会出别的问题。", "Dopamine (DA)", "多巴胺", "运动控制、愉悦感。某些脑区太少和 Parkinson's disease 有关，另一些脑区太多和 schizophrenia 有关。", 14],
  ["ht", "这一罐管睡觉、心情、担心，还有胃口。", "Serotonin (5-HT)", "血清素", "和 sleep、mood、anxiety、appetite 有关。", 14],
  ["gaba", "这一罐是刹车。", "GABA", "γ-氨基丁酸", "主要抑制。和 sleep、抑制运动有关。抗焦虑药 benzodiazepine 是它的 agonist。", 14],
  ["glu", "这一罐是油门。学新东西要用它。", "Glutamate", "谷氨酸", "主要兴奋。和 learning、memory formation、synaptic plasticity 有关。", 14],
  ["endo", "这一罐让你没那么痛。", "Endorphins", "内啡肽", "抑制性的神经调节物，止痛。", 14],
  ["radio", "不是打电话给一个人，是整条街一起广播。慢，但是大家都听到。", "Hormones", "激素", "由腺体分泌，经血液运送到其他器官，在身体多个部位引发持久的变化。", 17],
  ["aircon", "太冷，它自己停。太热，它自己开。", "Negative feedback", "负反馈", "某个产物反过来减少自己的生产，让偏得太远的状态回到正常。", 17],
]);

/* ================= 11 神经系统解剖 ================= */
ROOM("brain", "base", "大楼地下室", "越往下，越保命。", [
  ["engine", "这台机器停了，整栋楼就没了。", "Medulla", "延髓", "控制呼吸、心跳、吞咽，紧接 spinal cord。受损会危及生命。", 5],
  ["bridge", "楼上楼下，都要经过这座桥。晚上做梦也归它管。", "Pons", "脑桥", "连接 cerebellum 和脑的上部；和睡眠、做梦、arousal 有关。", 5],
  ["balance", "单脚站，端着盘子，不会倒。", "Cerebellum", "小脑", "平衡、协调、快速动作，还有学会的技能和习惯。", 5],
  ["guard", "保安决定谁可以进来，也负责把你叫醒。", "Reticular formation", "网状结构", "穿过 medulla 和 pons，负责 attention、alertness、arousal。", 5],
  ["cams", "有东西一闪，你的头先转过去。有声音，也一样。", "Superior / inferior colliculus", "上丘与下丘", "都在 midbrain。Superior 管视觉，inferior 管听觉。", 5],
  ["fuel", "这里做的油，是给身体「准备要动」用的。", "Substantia nigra", "黑质", "在 midbrain，产生 dopamine，让身体准备好动作。太少和 Parkinson's 有关。", 5],
  ["pipe", "脚踩到东西，马上缩起来。还没有报告给楼上，楼下自己先处理了。", "Spinal cord reflex", "脊髓反射", "Receptor → sensory neuron → interneuron（在 grey matter）→ motor neuron → muscle。", 4],
  ["siren", "有危险：心跳快，不想吃饭。没事了：心跳慢，肚子饿。不能同时做。", "Sympathetic / parasympathetic", "交感与副交感神经", "Sympathetic 是 fight-or-flight；parasympathetic 让身体恢复、消化。两者都属于 autonomic nervous system。", 3, { play: "sym" }],
]);
ROOM("brain", "office", "楼上的办公室", "每个柜台，管一件事。", [
  ["mailroom", "所有信件先到收发室，再送去各层。只有「味道」走后门。", "Thalamus", "丘脑", "感觉中继站。除了嗅觉，感觉信息都先经过这里。", 6],
  ["thermo", "饿了、渴了、热了、困了，都找这个柜台。", "Hypothalamus", "下丘脑", "调节体温、吃、喝、睡眠与清醒、情绪，并指挥 pituitary 释放 hormones。", 6],
  ["archive", "今天发生的新事情，在这里登记。它请假，今天就没有记录。", "Hippocampus", "海马体", "形成新的长期陈述性记忆。在 temporal lobe 内侧。", 6],
  ["alarm", "看到可怕的东西，它第一个按警铃。", "Amygdala", "杏仁核", "恐惧反应和恐惧记忆。就在 hippocampus 旁边。", 6],
  ["starter", "想走路，先要有人按「开始」。", "Basal ganglia", "基底核", "Caudate nucleus、putamen、globus pallidus。运动控制、运动学习、执行功能。", 6],
  ["cross", "左边办公室管右手，右边办公室管左手。中间有一条走廊。", "Corpus callosum · contralateral", "胼胝体与对侧控制", "Corpus callosum 连接左右半球；每个半球负责身体的对侧。", 7],
  ["aquarium", "整层楼泡在水里，撞到了也有东西挡一下。", "Ventricles · cerebrospinal fluid", "脑室与脑脊液", "4 个 ventricles 装着 cerebrospinal fluid，给脑做缓冲，也储存 hormones 和养分。", 6],
]);
ROOM("brain", "top", "顶楼和检查室", "四个大房间，几台机器。", [
  ["front", "想计划、做决定、忍住不说，都在前面这一间。", "Frontal lobe · PFC", "额叶与前额叶皮层", "计划、人格、做决定，也有 motor cortex。PFC 负责 working memory、inhibition、self-control。", 7],
  ["touch", "闭上眼睛，也知道自己的手在哪里、摸到什么。", "Parietal lobe", "顶叶", "Somatosensory cortex：触觉、温度、身体位置。", 7],
  ["see", "眼睛在前面，「看」却在后脑勺。", "Occipital lobe", "枕叶", "Primary visual cortex 和 visual association cortex。", 7],
  ["hear", "耳朵旁边这一间，负责听，也帮忙听懂。", "Temporal lobe", "颞叶", "Primary auditory cortex；也参与语言、学习、记忆。", 7],
  ["broken", "听得懂你说什么。自己要说，一个字一个字，断断续续。", "Broca's area", "布洛卡区", "在左 frontal lobe。受损后听得懂，自己说不顺。", 7],
  ["wordy", "说得很流利。可是听不出在讲什么。", "Wernicke's area", "韦尼克区", "在左 temporal lobe。受损后说得流利，但没有意义。", 7],
  ["rod", "一根铁棍穿过他的头，他活下来了。认识他的人说：这不是他了。", "Phineas Gage", "盖奇的案例", "PFC 受伤后变得冲动、缺乏抑制，人格改变。", 7],
  ["eeg", "站在球场外面听欢呼：知道什么时候进球，不知道是谁进的。", "EEG", "脑电图", "头皮电极记录电活动。时间分辨率好，空间分辨率差。只记录，不刺激。", 8],
  ["mri", "身上有金属，不能进这台。要拍结构，换另一台。", "MRI vs CT", "磁共振与 CT", "MRI 用磁场和无线电波，空间分辨率好，有金属不能做；CT 用 X-ray，有金属也能做。fMRI 看的是血氧变化。", 8],
]);
