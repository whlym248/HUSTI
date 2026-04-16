const traitMeta = {
  H: {
    label: "Heat 热场行动",
    short: "热场",
    description: "外放、带动气氛、愿意先迈出第一步。"
  },
  U: {
    label: "Upgrade 进阶探索",
    short: "探索",
    description: "理性、好奇、喜欢钻研和优化方法。"
  },
  S: {
    label: "Social 联结共振",
    short: "联结",
    description: "重视合作、关系和集体中的存在感。"
  },
  T: {
    label: "Tender 松弛治愈",
    short: "松弛",
    description: "在意舒适感、节奏感和情绪稳定。"
  },
  I: {
    label: "Independent 独立表达",
    short: "独立",
    description: "强调个人审美、边界和自己的节奏。"
  }
};

const typeProfiles = {
  HU: {
    name: "东十二楼 RUSH",
    personalityCode: "RUSH",
    summary: "四字母人格 RUSH：你做事像开到第三档，喜欢把话说到位、把节奏推到前面。你不拖情绪，靠推进把关系和生活一起“拉起来”。",
    campus: "你的气质像东十二楼：沉稳庄重，古朴却不守旧；像把“要做就做得更快更好”刻在墙上的人。你在东九先冲，在图书馆把行动续上，在小组里把节奏推到位。",
    buildingName: "东十二楼（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "先手推进 / 节奏感强 / 快速落地 / 不绕弯"
  },
  HS: {
    name: "韵苑 VIBE",
    personalityCode: "VIBE",
    summary: "四字母人格 VIBE：你最擅长把氛围做热、把关系做暖。你会用“顺滑感”让人放松：聊得来、一起笑、一起把日子过得像电影。",
    campus: "你的气质像紫菘的夜灯：热闹有温度，不冷场；在韵苑/大活的场面里，你把陌生人聚成同盟，把想法聊成共识。",
    buildingName: "紫菘/韵苑夜景（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "氛围感 / 圈子黏合 / 会招呼 / 让人舒服"
  },
  HT: {
    name: "西十二楼 CALM",
    personalityCode: "CALM",
    summary: "四字母人格 CALM：你是情绪稳压器。你不靠硬撑，靠“节奏慢一点但更可靠”。喜欢在合适的温度里表达，不急着证明自己。",
    campus: "你的气质像西十二楼走廊：安静、克制，节奏慢但可靠；期末周你先把自己调顺，再去图书馆把收尾做漂亮。你很会照顾身边人的“情绪湿度”。",
    buildingName: "西十二楼走廊（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "松弛稳定 / 克制认真 / 会调节 / 长线陪跑"
  },
  HI: {
    name: "主楼 WISE",
    personalityCode: "WISE",
    summary: "四字母人格 WISE：你不是冲动型，你是“先看清再行动”。你用审美、逻辑和表达把人拉近，让喜欢变得有质感、也更有边界。",
    campus: "你的气质像主楼展厅：古典审美与个人表达并存，不跟风也不吵闹。你做展示、写内容、做作品集时会特别亮，因为你把“想法”变成“能被看懂的作品”。",
    buildingName: "主楼/展厅（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "审美表达 / 深度判断 / 不随便 / 有底线"
  },
  US: {
    name: "图书馆 DOCS",
    personalityCode: "DOCS",
    summary: "四字母人格 DOCS：你把世界整理成可执行的结构。你喜欢“讲清楚、做正确”，也喜欢在关系里用稳定沟通减少误会。",
    campus: "你的气质像图书馆东区的自习管理员：结构明确，细节很会管；你能把混乱变成规则，把团队带到同一页——协作因此变得顺滑。",
    buildingName: "华科图书馆东区（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "结构清晰 / 细节强 / 稳定沟通 / 很会收束"
  },
  UT: {
    name: "期末 HUST",
    personalityCode: "HUST",
    summary: "四字母人格 HUST：你是长期主义的代表。你相信“慢也能赢”，用持续投入把关系和目标一起做完。你更喜欢可持续的甜，而不是爆发式热闹。",
    campus: "你的气质像图书馆里那种固定座位：长期主义，耐压续航；复习周和项目周期不是“冲刺”，而是你自己的持续推进线，慢慢把结果推到终点。",
    buildingName: "图书馆自习区（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "长期有效 / 能量管理 / 耐压续航 / 慢热深投"
  },
  UI: {
    name: "校史馆 WEST",
    personalityCode: "WEST",
    summary: "四字母人格 WEST：你偏理性与证据链。你更想知道“为什么”，也更擅长把复杂关系讲明白，让相处从暧昧升级到理解与承诺。",
    campus: "你的气质像校史馆的展陈柜：信息密度高、逻辑线清晰；你只相信你自己想明白的那条证据链。你会深挖到“可以被解释”的程度，再把观点讲清楚。",
    buildingName: "校史馆（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "深挖逻辑 / 独立判断 / 证据感 / 不被带偏"
  },
  ST: {
    name: "梅园 LOVE",
    personalityCode: "LOVE",
    summary: "四字母人格 LOVE：你负责让人安心。你把共情做得很细，把陪伴做得很长；你不一定最外放，但你是让关系变温柔的那一盏灯。",
    campus: "你的气质像梅园食堂傍晚的一盏灯：温柔、稳定，让人愿意靠近；朋友难的时候你会先把情绪安放好，再给到“能做点什么”的小建议。",
    buildingName: "梅园食堂/傍晚窗口（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "共情细腻 / 陪伴感强 / 温柔稳住 / 很会安放情绪"
  },
  SI: {
    name: "东十二书架 EAST",
    personalityCode: "EAST",
    summary: "四字母人格 EAST：你慢热但精准。你更在乎连接的质量与长期性：边界清楚、节奏舒服，一旦熟了就很专一也很有磁场。",
    campus: "你的气质像东十二楼小型书架区：慢热却精准，边界感强；熟起来之后你会成为小圈子的磁场核心，让人愿意把重要的事交给你。",
    buildingName: "东十二楼书架区（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "慢热精准 / 边界清晰 / 高质量连接 / 静静地靠近"
  },
  TI: {
    name: "韵苑 FUCK",
    personalityCode: "FUCK",
    summary: "四字母人格 FUCK：你会更直接地说清、也更直接地守住。你不喜欢拐弯的暧昧，你要的是舒服、真实和确定的节奏。",
    campus: "你的气质像韵苑的傍晚回充模式：节奏自洽，舒服优先；懂得在喧闹里给自己按下“静音键”。你不需要被推动，自己就能把生活调回最舒服的频率。",
    buildingName: "韵苑/傍晚回充场景（请提供真实图片URL）",
    buildingPhotoUrl: "",
    keywords: "直接清晰 / 边界感强 / 舒服优先 / 不玩拉扯"
  }
};

const questions = [
  {
    tag: "华科场景题",
    title: "东九早八，你的灵魂启动键是哪一个？",
    subtitle: "闹钟响的那一刻，你更像……",
    options: [
      { text: "先冲出门再说，早餐也要顺手‘带回’。", scores: { H: 2, S: 1 } },
      { text: "把行程排成最优解：今天能少熬就少熬。", scores: { U: 2, T: 1 } },
      { text: "直接进入快进模式：少说话，多到位。", scores: { I: 2, T: 1 } },
      { text: "观察走廊气压：太困就用温柔把大家拉起来。", scores: { T: 2, S: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "图书馆抢座：你在意哪种‘胜利’？",
    subtitle: "同样坐下，有人的内心是竞技场，有人的内心是避风港。",
    options: [
      { text: "有人求位你就立刻安利：这个座位就是‘宝藏区’。", scores: { S: 2, H: 1 } },
      { text: "一坐下就开深度模式：先定目标再进入学习。", scores: { U: 2, I: 1 } },
      { text: "把水杯耳机笔记摆好：先把自己调成专注音量。", scores: { T: 2, I: 1 } },
      { text: "默默坐下不出声：位置是我的秘密通道。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "紫菘/韵苑排队时，你的选择是？",
    subtitle: "你排的不是队，是你对生活的态度。",
    options: [
      { text: "切窗口、抢效率：心情先别管，先吃到再说。", scores: { H: 2, U: 1 } },
      { text: "先问同学‘哪个更值’，顺便抱团决策。", scores: { S: 2, U: 1 } },
      { text: "排也行：当成‘等待一口快乐’。", scores: { T: 2, S: 1 } },
      { text: "观察队伍流向并记住规律：下次不跟人类挤。", scores: { U: 2, I: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "站在大活舞台前，你更像哪种主理/主持？",
    subtitle: "你负责把‘活动’变成‘记忆点’。",
    options: [
      { text: "先把场子点燃：一句话让全场开始回应。", scores: { H: 2, S: 1 } },
      { text: "台本和节奏先做满：每个点都对齐。", scores: { U: 2, I: 1 } },
      { text: "让气氛轻一点：观众舒服地笑出来就赢了。", scores: { T: 2, S: 1 } },
      { text: "先确认自己的表达风格：不随大流但要有质感。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "光谷体育馆/操场跑圈：你的运动观是？",
    subtitle: "行动偏好里，藏着你的性格线索。",
    options: [
      { text: "组局！拉朋友一起跑：把汗变成社交能量。", scores: { H: 2, S: 1 } },
      { text: "带指标去：配速、次数、心率，今天要能复盘。", scores: { U: 2, H: 1 } },
      { text: "运动是回血：强度舒服就好，别硬撑。", scores: { T: 2, I: 1 } },
      { text: "一个人练专注节奏：背景音乐选好就稳赢。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "宿舍熄灯后你会聊什么？",
    subtitle: "夜晚闲聊最容易暴露你的真实精神世界。",
    options: [
      { text: "离谱趣事安排上：笑着把emo都干掉。", scores: { H: 2, S: 1 } },
      { text: "聊课程和未来：把‘以后’说得可执行。", scores: { U: 2, S: 1 } },
      { text: "聊情绪和日常：让对方先松一口气。", scores: { T: 2, S: 1 } },
      { text: "只聊真正关心的：少量但很诚恳。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "选修课第一次点名自我介绍（西十二楼教室）：你更像？",
    subtitle: "你怎么开口，就暴露了你的社交风格。",
    options: [
      { text: "轻松开场+一点幽默：希望全班记住我。", scores: { H: 2, I: 1 } },
      { text: "把兴趣和方向讲清楚：重点要有信息量。", scores: { U: 2, I: 1 } },
      { text: "顺着气氛说两句：让大家感觉好相处。", scores: { S: 2, T: 1 } },
      { text: "低调但说得准：不想输出太多无效信息。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "老师突然丢小组作业：你在组里最像谁？",
    subtitle: "协作分工真的能暴露你的天然定位。",
    options: [
      { text: "拉群+拆任务+推进：别让项目变成‘明天再说’。", scores: { H: 2, S: 1 } },
      { text: "写结构和关键内容：让东西能交、且交得漂亮。", scores: { U: 2, I: 1 } },
      { text: "负责沟通和包容：让每个人都能参与进来。", scores: { S: 2, T: 1 } },
      { text: "安静交付：我把自己的那块做到干净利落。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "机房/实验debug卡住时，你会？",
    subtitle: "你处理‘卡住’的方式，就是你的性格版本。",
    options: [
      { text: "先试大胆方案：气势不能输，不行就换。", scores: { H: 2, U: 1 } },
      { text: "快速定位原因：日志、变量、复现步骤都写出来。", scores: { U: 2, I: 1 } },
      { text: "先把自己状态调好：不急不慌更快找到点。", scores: { T: 2, U: 1 } },
      { text: "暂停独处思考：让我安静把bug抓出来。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "期末周从东十二楼到图书馆：你最常见的心态？",
    subtitle: "压力下的本能，往往比平时更真实。",
    options: [
      { text: "能做一点是一点：边走边把任务塞进脑内。", scores: { H: 2, T: 1 } },
      { text: "先排优先级：今天先救最关键的。", scores: { U: 2, T: 1 } },
      { text: "拉朋友抱团监督：互相提醒别翻车。", scores: { S: 2, H: 1 } },
      { text: "进入深度模式：我不听世界的噪音。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "突然下雨没带伞：你通常怎么破局？",
    subtitle: "临场反应，最像真实你。",
    options: [
      { text: "冲！把狼狈当剧情，还能顺便聊两句。", scores: { H: 2, S: 1 } },
      { text: "找最优路线：最近避雨点+最快到位。", scores: { U: 2, I: 1 } },
      { text: "问同学拼伞/借伞：雨天也要有人陪。", scores: { S: 2, T: 1 } },
      { text: "等雨小一点再走：我只走自己舒服的节奏。", scores: { T: 2, I: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "去鲁巷/校外夜宵后，你会先做什么？",
    subtitle: "这道题决定你是‘分享型’，还是‘私享型’。",
    options: [
      { text: "立刻报菜名：让大家馋到自发集合。", scores: { H: 2, S: 1 } },
      { text: "复盘‘哪家更值’：下次直接闭眼冲。", scores: { U: 2, I: 1 } },
      { text: "边吃边放空：让今天别那么硬核。", scores: { T: 2, S: 1 } },
      { text: "保持边界：只和聊得来的人慢慢吃。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "校庆/运动会志愿工作：你更期待扮演？",
    subtitle: "把‘辛苦’变成‘有意义’，看你怎么选。",
    options: [
      { text: "主场气氛：我负责把现场喊醒。", scores: { H: 2, S: 1 } },
      { text: "流程控：我负责把事情跑顺。", scores: { U: 2, H: 1 } },
      { text: "服务与关照：让工作人员和观众都舒服。", scores: { T: 2, S: 1 } },
      { text: "按自己方式做：不求热闹但求有质量。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "听讲座：你更想要哪种‘收获’？",
    subtitle: "你要的不是信息量，是‘和你匹配的那一口’。",
    options: [
      { text: "边听边输出：想把现场讨论起来。", scores: { H: 2, S: 1 } },
      { text: "抓方法和框架：听完能拿去做事。", scores: { U: 2, I: 1 } },
      { text: "现场舒服就沉进去：当一次精神疗愈。", scores: { T: 2, S: 1 } },
      { text: "只关心是否真正打动我：不合口味就保持距离。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "你会把自己放在哪种图书馆座位？",
    subtitle: "你选座位的方式，暴露你怎么进入状态。",
    options: [
      { text: "靠窗但不太安静：学习也要有一点热闹。", scores: { H: 2, S: 1 } },
      { text: "靠近资源区：随时补资料就是效率。", scores: { U: 2, I: 1 } },
      { text: "角落小角：低刺激、慢慢进入状态。", scores: { T: 2, I: 1 } },
      { text: "固定在属于我的那一片：熟悉感=效率。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "选课时你最看重的是？",
    subtitle: "不是只看课，是看你未来想怎么过。",
    options: [
      { text: "老师/课程名气+评价：冲就完事了。", scores: { H: 2, S: 1 } },
      { text: "内容结构+难度曲线：要可控、要顺。", scores: { U: 2, T: 1 } },
      { text: "能不能和喜欢的人同排同组：学习也要有人味。", scores: { S: 2, T: 1 } },
      { text: "只选我真正想学的：不为将来硬凑。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "社团招新摊位一字排开，你通常停在？",
    subtitle: "你的兴趣，往往藏着你最自然的能量来源。",
    options: [
      { text: "最热闹最能认识人的那个：人多我就有电。", scores: { H: 2, S: 1 } },
      { text: "写着能产出成果的那个：我想做点真的。", scores: { U: 2, H: 1 } },
      { text: "氛围舒服能聊天的那个：来回血，不是来打仗。", scores: { T: 2, S: 1 } },
      { text: "调性独特有审美的那个：我只跟风格走。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "小组讨论时，你更常做的是？",
    subtitle: "你‘一开口’就能暴露你到底在追什么。",
    options: [
      { text: "把话题点燃：先开口把大家拉进来。", scores: { H: 2, S: 1 } },
      { text: "把逻辑整理成骨架：大家说完我来收束。", scores: { U: 2, I: 1 } },
      { text: "照顾节奏：让沉默的人也有空间。", scores: { S: 2, T: 1 } },
      { text: "我先想清楚再开口：不乱说，一说就对。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "被点名代表上台汇报：你会？",
    subtitle: "你是把自己带上去，还是把团队带上去？",
    options: [
      { text: "站出去就行：我负责把气势带到最后。", scores: { H: 2, S: 1 } },
      { text: "认真准备：逻辑链和数据都要能站住。", scores: { U: 2, I: 1 } },
      { text: "把同学的贡献讲得温柔又清楚。", scores: { S: 2, T: 1 } },
      { text: "按自己的表达风格来：不想把自己演成别人。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "华科场景题",
    title: "周末去光谷广场逛：你更想要哪种节奏？",
    subtitle: "新鲜感、灵感、舒适、还是边界？",
    options: [
      { text: "逛到停不下来：偶遇和新鲜感吃满。", scores: { H: 2, S: 1 } },
      { text: "慢慢找灵感：观察记录回去整理成想法。", scores: { U: 2, I: 1 } },
      { text: "轻松散步+聊天：别太赶，舒服最重要。", scores: { T: 2, S: 1 } },
      { text: "只在自己舒服的时间段出现：人少的时候才去。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "恋爱初期，你更像哪种相处节奏？",
    subtitle: "暧昧升级的第一步，你想怎么走？",
    options: [
      { text: "先主动推进：约出去、把话说清楚。", scores: { H: 2, S: 1 } },
      { text: "先做计划：观察节奏，慢慢加深。", scores: { U: 2, T: 1 } },
      { text: "先把关系粘牢：一起做点小事更重要。", scores: { S: 2, T: 1 } },
      { text: "先保留边界：慢热但认真，不急着融合。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "暧昧/沟通时，你更偏向哪种方式？",
    subtitle: "你想用什么让对方懂你？",
    options: [
      { text: "强暗示+直接推进：节奏由我带。", scores: { H: 2, S: 1 } },
      { text: "理性沟通+不越界：把需求说清楚。", scores: { U: 2, I: 1 } },
      { text: "共情拉近：用关心和回应让关系更稳。", scores: { S: 2, T: 1 } },
      { text: "温柔照顾+自我安放：让聊天舒服就赢。", scores: { T: 2, I: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "吵架时你最先做什么？",
    subtitle: "是先把气氛拉回，还是先把问题理清？",
    options: [
      { text: "先把情绪拉起来：当场说清楚，不搞冷战。", scores: { H: 2, S: 1 } },
      { text: "先复盘逻辑：原因/边界/可改进一次讲明。", scores: { U: 2, I: 1 } },
      { text: "先安抚再谈：让对方先松下来再继续。", scores: { T: 2, S: 1 } },
      { text: "先独处冷静：等自己稳了再回到对话。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "对方忙的时候，你最需要什么？",
    subtitle: "你更想要“催进度”，还是“被照顾到”？",
    options: [
      { text: "明确时间表：知道什么时候能接上。", scores: { U: 2, H: 1 } },
      { text: "温柔 check-in：不催，但会让我安心。", scores: { T: 2, I: 1 } },
      { text: "一起分工：各忙各的，但别断联。", scores: { S: 2, U: 1 } },
      { text: "边界感：不打扰，但会在关键节点出现。", scores: { I: 2, S: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "纪念日/520你更喜欢哪种礼物体验？",
    subtitle: "送的不是物，是情绪和节奏。",
    options: [
      { text: "仪式感+带节奏：安排一个只属于你们的小场。", scores: { H: 2, S: 1 } },
      { text: "实用+有规划：预约/课程/书单都可以很浪漫。", scores: { U: 2, T: 1 } },
      { text: "温柔手写+照顾细节：知道你喜欢什么。", scores: { T: 2, S: 1 } },
      { text: "独立审美：先挑风格，再把你带进我的世界。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "你更愿意公开恋情，还是慢慢来？",
    subtitle: "你在意的到底是表达，还是安全感？",
    options: [
      { text: "公开有态度：让关系被看见。", scores: { H: 2, S: 1 } },
      { text: "合适的人面前分享：保留一点默契。", scores: { S: 2, T: 1 } },
      { text: "看环境和节奏：先判断再决定。", scores: { U: 2, I: 1 } },
      { text: "私密优先：不想被围观，先把日子过好。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "恋爱观题",
    title: "约会风格你更吃哪一套？",
    subtitle: "把约会当成一次你们的生活实验。",
    options: [
      { text: "热场探索型：边走边聊，偶遇越多越好。", scores: { H: 2, S: 1 } },
      { text: "理性升级型：有路线、有计划，玩得更值。", scores: { U: 2, I: 1 } },
      { text: "松弛治愈型：慢慢吃慢慢逛，别赶进度。", scores: { T: 2, S: 1 } },
      { text: "边界自洽型：只去自己舒服的时间段与地方。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "社交媒体题",
    title: "社交媒体上你更像哪种？",
    subtitle: "你把注意力投向哪里？",
    options: [
      { text: "猛发动态：热度我来带。", scores: { H: 2, S: 1 } },
      { text: "输出观点：长文复盘、讲清楚逻辑。", scores: { U: 2, I: 1 } },
      { text: "记录与共鸣：分享朋友和共同生活。", scores: { S: 2, T: 1 } },
      { text: "少发但精心：收藏、边界、只留有质感的。", scores: { I: 2, T: 1 } }
    ]
  },
  {
    tag: "审美与情绪题",
    title: "你什么时候最容易‘心动’？",
    subtitle: "审美触发点不同，选择会完全不一样。",
    options: [
      { text: "被现场能量点燃：热闹里我会更像我。", scores: { H: 2, S: 1 } },
      { text: "被细节打动：看懂原理/质感/结构。", scores: { U: 2, I: 1 } },
      { text: "被温柔氛围感染：让人舒服的那种美。", scores: { T: 2, S: 1 } },
      { text: "被独立风格击中：我就是我，不解释。", scores: { I: 2, U: 1 } }
    ]
  },
  {
    tag: "成长选择题",
    title: "兼职/实习机会来得突然，你怎么选？",
    subtitle: "你更看重成长、回报、氛围还是可持续？",
    options: [
      { text: "直接接：机会不能错过，我能扛住。", scores: { H: 2, U: 1 } },
      { text: "先评估再决定：时间成本+学习收益要算清。", scores: { U: 2, I: 1 } },
      { text: "看团队氛围：一起做事更重要。", scores: { S: 2, T: 1 } },
      { text: "选我舒服且可持续的：别为了忙而忙。", scores: { T: 2, I: 1 } }
    ]
  }
];

const introCard = document.getElementById("introCard");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const retryBtn = document.getElementById("retryBtn");
const questionCounter = document.getElementById("questionCounter");
const questionTag = document.getElementById("questionTag");
const questionTitle = document.getElementById("questionTitle");
const questionSubtitle = document.getElementById("questionSubtitle");
const optionsContainer = document.getElementById("optionsContainer");
const progressBar = document.getElementById("progressBar");
const resultCode = document.getElementById("resultCode");
const resultName = document.getElementById("resultName");
const resultSummary = document.getElementById("resultSummary");
const campusDescription = document.getElementById("campusDescription");
const keywords = document.getElementById("keywords");
const traitsList = document.getElementById("traitsList");
const radarCanvas = document.getElementById("radarCanvas");
const resultArt = document.getElementById("resultArt");
const buildingHint = document.getElementById("buildingHint");
const buildingImage = document.getElementById("buildingImage");

const typeArtThemes = {
  HU: { base: "#0a2a4c", accent: "#6fe7ff", glow: "rgba(111, 231, 255, 0.35)" },
  HS: { base: "#2b1450", accent: "#a68cff", glow: "rgba(166, 140, 255, 0.35)" },
  HT: { base: "#0f3a2e", accent: "#93f7b6", glow: "rgba(147, 247, 182, 0.35)" },
  HI: { base: "#3a2b14", accent: "#ffd08a", glow: "rgba(255, 208, 138, 0.35)" },
  US: { base: "#0d2a57", accent: "#7d8cff", glow: "rgba(125, 140, 255, 0.35)" },
  UT: { base: "#3a2a08", accent: "#ffb870", glow: "rgba(255, 184, 112, 0.35)" },
  UI: { base: "#2b1a55", accent: "#bda3ff", glow: "rgba(189, 163, 255, 0.35)" },
  ST: { base: "#4a1038", accent: "#ff9ac7", glow: "rgba(255, 154, 199, 0.35)" },
  SI: { base: "#0e3b3a", accent: "#49e8d7", glow: "rgba(73, 232, 215, 0.35)" },
  TI: { base: "#1c2f6d", accent: "#7be0ff", glow: "rgba(123, 224, 255, 0.35)" }
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function generatePortraitSVG(typeCode, personalityCode) {
  const theme = typeArtThemes[typeCode] || typeArtThemes.HU;
  const code = String(personalityCode || "").toUpperCase();

  const accent = theme.accent;
  const base = theme.base;

  const emblem = (() => {
    switch (typeCode) {
      case "HU":
        return "东";
      case "HS":
        return "紫";
      case "HT":
        return "西";
      case "HI":
        return "主";
      case "US":
        return "图";
      case "UT":
        return "期";
      case "UI":
        return "校";
      case "ST":
        return "梅";
      case "SI":
        return "东12";
      case "TI":
        return "韵";
      default:
        return "HUST";
    }
  })();

  const codeSafe = escapeHtml(code);

  // Eyes
  let leftEye = "";
  let rightEye = "";
  let mouth = "";
  let hair = "";
  let accessory = "";

  // Hair + face style per type
  switch (typeCode) {
    case "HU": // RUSH: angular & quick
      hair =
        '<path d="M 160 85 C 170 55, 190 50, 210 60 C 230 50, 250 55, 260 85 C 245 80, 175 80, 160 85 Z" fill="rgba(255,255,255,0.08)" stroke="' +
        accent +
        '" stroke-opacity="0.65" stroke-width="2"/>' +
        '<path d="M 175 80 L 168 62 L 182 70 Z" fill="' +
        accent +
        '" fill-opacity="0.14"/>' +
        '<path d="M 245 80 L 252 62 L 238 70 Z" fill="' +
        accent +
        '" fill-opacity="0.14"/>';
      leftEye = '<path d="M 176 96 L 190 96 L 186 101 Z" fill="' + accent + '" fill-opacity="0.9"/>';
      rightEye = '<path d="M 230 96 L 216 96 L 220 101 Z" fill="' + accent + '" fill-opacity="0.9"/>';
      mouth = '<path d="M 192 128 C 200 134, 220 134, 228 128" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "HS": // VIBE: warm & playful
      hair =
        '<path d="M 160 92 C 168 58, 190 50, 210 64 C 230 50, 252 58, 260 92 C 245 84, 175 84, 160 92 Z" fill="rgba(255,255,255,0.08)" stroke="' +
        accent +
        '" stroke-opacity="0.65" stroke-width="2"/>' +
        '<path d="M 180 70 C 175 65, 175 58, 182 56" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M 240 70 C 245 65, 245 58, 238 56" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>';
      leftEye = '<path d="M 176 98 C 184 90, 192 90, 196 98 C 190 104, 182 104, 176 98 Z" fill="' + accent + '" fill-opacity="0.22" stroke="' + accent + '" stroke-opacity="0.65" stroke-width="2"/>';
      rightEye = '<path d="M 244 98 C 236 90, 228 90, 224 98 C 230 104, 238 104, 244 98 Z" fill="' + accent + '" fill-opacity="0.22" stroke="' + accent + '" stroke-opacity="0.65" stroke-width="2"/>';
      mouth = '<path d="M 192 128 C 205 142, 215 142, 228 128" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "HT": // CALM: soft & steady
      hair =
        '<path d="M 162 92 C 170 60, 190 54, 210 64 C 230 54, 250 60, 258 92 C 244 86, 176 86, 162 92 Z" fill="rgba(255,255,255,0.07)" stroke="' +
        accent +
        '" stroke-opacity="0.6" stroke-width="2"/>' +
        '<path d="M 185 78 C 196 72, 208 72, 230 78" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>';
      leftEye = '<circle cx="188" cy="101" r="6" fill="none" stroke="' + accent + '" stroke-opacity="0.7" stroke-width="3"/>' +
        '<circle cx="188" cy="101" r="2.3" fill="' + accent + '" fill-opacity="0.9"/>';
      rightEye = '<circle cx="232" cy="101" r="6" fill="none" stroke="' + accent + '" stroke-opacity="0.7" stroke-width="3"/>' +
        '<circle cx="232" cy="101" r="2.3" fill="' + accent + '" fill-opacity="0.9"/>';
      mouth = '<path d="M 198 129 L 222 129" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-linecap="round"/>';
      break;
    case "HI": // WISE: neat & expressive
      hair =
        '<path d="M 165 94 C 172 66, 192 52, 210 60 C 228 52, 248 66, 255 94 C 242 86, 178 86, 165 94 Z" fill="rgba(255,255,255,0.08)" stroke="' +
        accent +
        '" stroke-opacity="0.65" stroke-width="2"/>' +
        '<path d="M 190 72 C 200 62, 220 62, 230 72" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.5" stroke-width="3" stroke-linecap="round"/>';
      leftEye = '<path d="M 176 104 C 186 92, 196 92, 206 104" fill="none" stroke="' + accent + '" stroke-width="3" stroke-linecap="round"/>';
      rightEye = '<path d="M 214 104 C 224 92, 234 92, 244 104" fill="none" stroke="' + accent + '" stroke-width="3" stroke-linecap="round"/>';
      mouth = '<path d="M 192 129 C 202 121, 218 121, 228 129" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "US": // DOCS: glasses + tidy
      hair =
        '<path d="M 162 92 C 170 62, 195 52, 210 62 C 225 52, 250 62, 258 92 C 242 86, 178 86, 162 92 Z" fill="rgba(255,255,255,0.07)" stroke="' +
        accent +
        '" stroke-opacity="0.62" stroke-width="2"/>';
      leftEye =
        '<rect x="168" y="93" width="28" height="20" rx="10" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.75" stroke-width="3"/>' +
        '<circle cx="182" cy="103" r="3.2" fill="' + accent + '" fill-opacity="0.9"/>';
      rightEye =
        '<rect x="224" y="93" width="28" height="20" rx="10" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.75" stroke-width="3"/>' +
        '<circle cx="238" cy="103" r="3.2" fill="' + accent + '" fill-opacity="0.9"/>';
      mouth = '<path d="M 192 130 C 202 137, 218 137, 228 130" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "UT": // HUST: cap + calm gear
      hair =
        '<path d="M 168 86 C 178 64, 202 56, 210 62 C 218 56, 242 64, 252 86 C 236 82, 184 82, 168 86 Z" fill="rgba(255,255,255,0.07)" stroke="' +
        accent +
        '" stroke-opacity="0.6" stroke-width="2"/>' +
        '<path d="M 145 92 C 185 60, 235 60, 275 92" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>';
      leftEye = '<circle cx="188" cy="102" r="6" fill="none" stroke="' + accent + '" stroke-opacity="0.7" stroke-width="3"/><circle cx="188" cy="102" r="2" fill="' + accent + '" fill-opacity="0.9"/>';
      rightEye = '<circle cx="232" cy="102" r="6" fill="none" stroke="' + accent + '" stroke-opacity="0.7" stroke-width="3"/><circle cx="232" cy="102" r="2" fill="' + accent + '" fill-opacity="0.9"/>';
      mouth = '<path d="M 200 129 L 220 129" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-linecap="round"/>';
      break;
    case "UI": // WEST: museum vibe (badge)
      hair =
        '<path d="M 162 90 C 170 60, 195 50, 210 62 C 225 50, 250 60, 258 90 C 242 84, 178 84, 162 90 Z" fill="rgba(255,255,255,0.07)" stroke="' +
        accent +
        '" stroke-opacity="0.6" stroke-width="2"/>' +
        '<path d="M 188 78 C 205 70, 215 70, 232 78" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>';
      leftEye = '<path d="M 176 105 C 187 92, 197 92, 206 105" fill="none" stroke="' + accent + '" stroke-width="3" stroke-linecap="round"/>';
      rightEye = '<path d="M 214 105 C 225 92, 235 92, 244 105" fill="none" stroke="' + accent + '" stroke-width="3" stroke-linecap="round"/>';
      mouth = '<path d="M 196 129 C 205 124, 215 124, 224 129" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "ST": // LOVE: soft hearts
      hair =
        '<path d="M 160 94 C 168 62, 192 52, 210 64 C 228 52, 252 62, 260 94 C 246 86, 174 86, 160 94 Z" fill="rgba(255,255,255,0.07)" stroke="' +
        accent +
        '" stroke-opacity="0.62" stroke-width="2"/>';
      leftEye =
        '<path d="M 182 101 C 176 96, 168 100, 172 108 C 176 114, 182 118, 188 112 C 192 108, 190 103, 182 101 Z" fill="' +
        accent +
        '" fill-opacity="0.28" stroke="' +
        accent +
        '" stroke-opacity="0.8" stroke-width="2" stroke-linejoin="round"/>';
      rightEye =
        '<path d="M 238 101 C 244 96, 252 100, 248 108 C 244 114, 238 118, 232 112 C 228 108, 230 103, 238 101 Z" fill="' +
        accent +
        '" fill-opacity="0.28" stroke="' +
        accent +
        '" stroke-opacity="0.8" stroke-width="2" stroke-linejoin="round"/>';
      mouth = '<path d="M 192 130 C 202 140, 218 140, 228 130" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "SI": // EAST: quiet & precise
      hair =
        '<path d="M 165 92 C 172 62, 196 52, 210 62 C 224 52, 248 62, 255 92 C 240 86, 180 86, 165 92 Z" fill="rgba(255,255,255,0.07)" stroke="' +
        accent +
        '" stroke-opacity="0.62" stroke-width="2"/>' +
        '<path d="M 188 78 C 200 72, 220 72, 232 78" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>';
      leftEye =
        '<rect x="168" y="93" width="30" height="18" rx="9" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.6" stroke-width="3"/>' +
        '<circle cx="184" cy="102" r="2.7" fill="' + accent + '" fill-opacity="0.9"/>';
      rightEye =
        '<rect x="222" y="93" width="30" height="18" rx="9" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.6" stroke-width="3"/>' +
        '<circle cx="238" cy="102" r="2.7" fill="' + accent + '" fill-opacity="0.9"/>';
      mouth = '<path d="M 192 129 C 205 124, 215 124, 228 129" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "TI": // FUCK: sharp & direct
      hair =
        '<path d="M 175 85 C 190 45, 230 45, 245 85 C 232 80, 188 80, 175 85 Z" fill="rgba(255,255,255,0.08)" stroke="' +
        accent +
        '" stroke-opacity="0.65" stroke-width="2"/>' +
        '<path d="M 198 70 L 190 90 L 208 80 Z" fill="' +
        accent +
        '" fill-opacity="0.18"/>';
      leftEye = '<path d="M 176 98 L 190 98 L 182 108 Z" fill="' + accent + '" fill-opacity="0.9"/>';
      rightEye = '<path d="M 244 98 L 230 98 L 238 108 Z" fill="' + accent + '" fill-opacity="0.9"/>';
      mouth = '<path d="M 192 132 L 228 132" stroke="rgba(255,255,255,0.65)" stroke-width="4" stroke-linecap="round"/>';
      break;
    default:
      leftEye = '<circle cx="188" cy="102" r="6" fill="' + accent + '" fill-opacity="0.6"/>';
      rightEye = '<circle cx="232" cy="102" r="6" fill="' + accent + '" fill-opacity="0.6"/>';
      mouth = '<path d="M 200 129 L 220 129" stroke="rgba(255,255,255,0.6)" stroke-width="4" stroke-linecap="round"/>';
      hair = '<path d="M 162 92 C 170 60, 195 50, 210 62 C 225 50, 250 60, 258 92" fill="rgba(255,255,255,0.07)" />';
  }

  // Accessory (per code)
  switch (code) {
    case "LOVE":
      accessory =
        '<path d="M 145 170 C 150 160, 160 160, 165 170 C 160 180, 150 180, 145 170 Z" fill="' +
        accent +
        '" fill-opacity="0.35"/>' +
        '<path d="M 255 170 C 260 160, 270 160, 275 170 C 270 180, 260 180, 255 170 Z" fill="' +
        accent +
        '" fill-opacity="0.35"/>';
      break;
    case "FUCK":
      accessory =
        '<path d="M 165 175 L 182 150 L 176 168 L 205 168 L 188 198 L 194 178 L 165 175 Z" fill="' +
        accent +
        '" fill-opacity="0.25" stroke="' +
        accent +
        '" stroke-opacity="0.7" stroke-width="2"/>';
      break;
    case "HUST":
      accessory =
        '<circle cx="160" cy="176" r="12" fill="rgba(255,255,255,0.04)" stroke="' +
        accent +
        '" stroke-opacity="0.7" stroke-width="2"/>' +
        '<circle cx="160" cy="176" r="4" fill="' + accent + '" fill-opacity="0.6"/>' +
        '<path d="M 160 154 L 160 160 M 160 192 L 160 198 M 142 176 L 148 176 M 172 176 L 178 176" stroke="' +
        accent +
        '" stroke-opacity="0.5" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "EAST":
      accessory =
        '<circle cx="150" cy="176" r="10" fill="' + accent + '" fill-opacity="0.18" stroke="' + accent + '" stroke-opacity="0.7" stroke-width="2"/>' +
        '<path d="M 150 157 L 150 162 M 150 190 L 150 195 M 132 176 L 137 176 M 163 176 L 168 176" stroke="' +
        accent +
        '" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "WEST":
      accessory =
        '<path d="M 272 176 C 262 166, 262 186, 272 176 Z" fill="' + accent + '" fill-opacity="0.22"/>' +
        '<path d="M 280 176 L 250 176 M 265 160 L 295 190" stroke="' +
        accent +
        '" stroke-opacity="0.6" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "RUSH":
      accessory =
        '<path d="M 150 176 L 120 160 L 150 158 Z" fill="' + accent + '" fill-opacity="0.2"/>' +
        '<path d="M 170 190 L 140 190" stroke="' + accent + '" stroke-opacity="0.55" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M 190 205 L 170 190" stroke="' + accent + '" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "CALM":
      accessory =
        '<path d="M 140 175 C 150 165, 170 165, 180 175 C 170 185, 150 185, 140 175 Z" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.55" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M 150 190 C 160 184, 170 184, 180 190" fill="none" stroke="' +
        accent +
        '" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "WISE":
      accessory =
        '<rect x="150" y="158" width="24" height="28" rx="6" fill="rgba(255,255,255,0.04)" stroke="' +
        accent +
        '" stroke-opacity="0.7" stroke-width="2"/>' +
        '<path d="M 156 170 L 168 170" stroke="' + accent + '" stroke-opacity="0.7" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M 160 178 L 172 178" stroke="' + accent + '" stroke-opacity="0.45" stroke-width="2" stroke-linecap="round"/>';
      break;
    case "DOCS":
      accessory =
        '<path d="M 150 160 L 176 160 L 170 204 L 150 196 Z" fill="rgba(255,255,255,0.04)" stroke="' +
        accent +
        '" stroke-opacity="0.7" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M 154 176 L 168 176" stroke="' + accent + '" stroke-opacity="0.6" stroke-width="3" stroke-linecap="round"/>';
      break;
    case "VIBE":
      accessory =
        '<circle cx="150" cy="175" r="5" fill="' + accent + '" fill-opacity="0.55"/>' +
        '<circle cx="172" cy="165" r="4" fill="' + accent + '" fill-opacity="0.45"/>' +
        '<circle cx="172" cy="187" r="4" fill="' + accent + '" fill-opacity="0.45"/>' +
        '<circle cx="192" cy="172" r="3.5" fill="' + accent + '" fill-opacity="0.35"/>';
      break;
    default:
      accessory = "";
  }

  const hairShadow = '<path d="M 150 120 C 170 140, 250 140, 270 120" fill="none" stroke="' + accent + '" stroke-opacity="0.18" stroke-width="10" stroke-linecap="round"/>';

  return `
    <svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="魔改人格角色图">
      <defs>
        <linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${base}" stop-opacity="1"/>
          <stop offset="1" stop-color="#081120" stop-opacity="1"/>
        </linearGradient>
        <filter id="pglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="8" y="8" width="404" height="224" rx="22" fill="url(#pbg)" stroke="rgba(255,255,255,0.12)"/>

      <text x="210" y="44" text-anchor="middle" font-size="28" font-weight="900" fill="${accent}">
        ${codeSafe}
      </text>

      <g filter="url(#pglow)">
        <circle cx="210" cy="105" r="48" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
        ${hair}
        ${leftEye}
        ${rightEye}
        ${mouth}
        ${hairShadow}
        <path d="M 145 190 C 160 160, 260 160, 275 190 L 145 190 Z" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
        ${accessory}
      </g>

      <g opacity="0.95">
        <circle cx="60" cy="206" r="12" fill="rgba(255,255,255,0.03)" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
        <text x="60" y="210" text-anchor="middle" font-size="12" font-weight="900" fill="${accent}" opacity="0.95">${escapeHtml(
          emblem
        )}</text>
      </g>

      <g opacity="0.7">
        <path d="M 80 92 C 105 70, 150 70, 175 92" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="5" stroke-linecap="round"/>
        <path d="M 245 92 C 270 70, 315 70, 340 92" fill="none" stroke="${accent}" stroke-opacity="0.22" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

function generateTypeArtSVG(typeCode, mbtiCode, buildingName) {
  // Legacy wrapper: keep old function name, but now generate "portrait" instead of "building".
  return generatePortraitSVG(typeCode, mbtiCode, buildingName);
  const theme = typeArtThemes[typeCode] || typeArtThemes.HU;
  const mbti = String(mbtiCode || "");
  const letters = mbti.padEnd(4, " ").split("").slice(0, 4);
  const [A, B, C, D] = letters; // E/I, S/N, T/F, J/P

  const isE = A === "E";
  const isS = B === "S";
  const isT = C === "T";
  const isJ = D === "J";

  const doorW = isE ? 62 : 42;
  const doorX = 210 - doorW / 2;
  const roofColor = isJ ? theme.accent : "rgba(255,255,255,0.55)";
  const strokeW = isT ? 3 : 2;

  // windows rows/cols
  const winCols = 4;
  const winRows = 3;
  const winW = isS ? 20 : 16;
  const winH = isS ? 16 : 16;

  const winRects = [];
  const sparkLines = [];

  for (let r = 0; r < winRows; r++) {
    for (let c = 0; c < winCols; c++) {
      const x = 120 + c * 52;
      const y = 120 + r * 30;
      const idSuffix = r * 10 + c;
      if (isS) {
        const rx = isT ? 2 : 6;
        winRects.push(
          `<rect x="${x}" y="${y}" width="${winW}" height="${winH}" rx="${rx}" fill="rgba(255,255,255,0.06)" stroke="${theme.accent}" stroke-opacity="0.55" stroke-width="1" />`
        );
        // inner light
        winRects.push(
          `<rect x="${x + 4}" y="${y + 4}" width="${winW - 8}" height="${winH - 8}" rx="${Math.max(
            1,
            rx - 1
          )}" fill="${theme.accent}" fill-opacity="${isT ? 0.22 : 0.16}" />`
        );
      } else {
        // abstract "N": star/spark window
        const cx = x + winW / 2;
        const cy = y + winH / 2;
        const size = isT ? 10 : 12;
        const op = isT ? 0.6 : 0.45;
        sparkLines.push(
          `<path d="M ${cx} ${cy - size} L ${cx + size} ${cy} L ${cx} ${
            cy + size
          } L ${cx - size} ${cy} Z" fill="none" stroke="${theme.accent}" stroke-opacity="${op}" stroke-width="2" stroke-linejoin="round" />`
        );
        sparkLines.push(
          `<circle cx="${cx}" cy="${cy}" r="${isT ? 2.5 : 3.5}" fill="${theme.accent}" fill-opacity="${isT ? 0.35 : 0.28}" />`
        );
      }
    }
  }

  const roofPath = isJ
    ? `M 140 88 L 210 42 L 280 88 Z`
    : `M 140 92 C 165 68, 190 104, 210 80 C 230 56, 255 98, 280 92 L 280 104 L 140 104 Z`;

  const roofHighlight = isJ
    ? `<path d="M 210 42 L 260 82" fill="none" stroke="${theme.accent}" stroke-opacity="0.45" stroke-width="2" />`
    : `<path d="M 150 98 C 180 70, 195 105, 210 82 C 225 60, 250 92, 270 100" fill="none" stroke="${theme.accent}" stroke-opacity="0.45" stroke-width="2" />`;

  const cornerMark = isE ? "E" : "I";
  const coreMark = isS ? "S" : "N";
  const funcMark = isT ? "T" : "F";
  const styleMark = isJ ? "J" : "P";

  const nameSafe = escapeHtml(buildingName || "");

  // Building scaffold differs slightly per typeCode (accent placement)
  const emblem =
    typeCode === "HU"
      ? "东"
      : typeCode === "HS"
        ? "紫"
        : typeCode === "HT"
          ? "西"
          : typeCode === "HI"
            ? "主"
            : typeCode === "US"
              ? "东区"
              : typeCode === "UT"
                ? "期末"
                : typeCode === "UI"
                  ? "校史"
                  : typeCode === "ST"
                    ? "梅园"
                    : typeCode === "SI"
                      ? "书架"
                      : "轴";

  return `
    <svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MBTI魔改楼宇插画">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${theme.base}" stop-opacity="1"/>
          <stop offset="1" stop-color="#081120" stop-opacity="1"/>
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <rect x="8" y="8" width="404" height="224" rx="22" fill="url(#bg)" stroke="rgba(255,255,255,0.12)"/>

      <text x="210" y="40" text-anchor="middle" font-size="28" font-weight="900" fill="${theme.accent}">
        ${escapeHtml(mbtiCode || "")}
      </text>

      <g opacity="0.95">
        <text x="60" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="rgba(255,255,255,0.72)">${escapeHtml(
          cornerMark
        )}</text>
        <text x="160" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="rgba(255,255,255,0.72)">${escapeHtml(
          coreMark
        )}</text>
        <text x="300" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="rgba(255,255,255,0.72)">${escapeHtml(
          funcMark
        )}</text>
        <text x="360" y="62" text-anchor="middle" font-size="14" font-weight="800" fill="rgba(255,255,255,0.72)">${escapeHtml(
          styleMark
        )}</text>
      </g>

      <g filter="url(#glow)">
        <path d="${roofPath}" fill="${roofColor}" fill-opacity="${isJ ? 0.15 : 0.12}" stroke="${theme.accent}" stroke-opacity="0.5" stroke-width="${strokeW}" />
        ${roofHighlight}
      </g>

      <rect x="90" y="92" width="240" height="128" rx="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>

      <!-- Door / entrance -->
      <rect x="${doorX}" y="138" width="${doorW}" height="82" rx="${isE ? 14 : 12}" fill="rgba(255,255,255,0.05)" stroke="${theme.accent}" stroke-opacity="0.55" stroke-width="${strokeW}"/>
      <circle cx="${doorX + doorW * 0.72}" cy="186" r="${isT ? 4 : 5}" fill="${theme.accent}" fill-opacity="0.5"/>

      <!-- Windows -->
      ${isS ? winRects.join("") : sparkLines.join("")}

      <!-- Emblem (school space vibe) -->
      <g>
        <circle cx="210" cy="232" r="10" fill="${theme.accent}" fill-opacity="0.12" stroke="${theme.accent}" stroke-opacity="0.55" stroke-width="2"/>
        <text x="210" y="237" text-anchor="middle" font-size="12" font-weight="900" fill="${theme.accent}" opacity="0.92">${escapeHtml(
          emblem
        )}</text>
      </g>

      <!-- Building name -->
      <text x="210" y="220" text-anchor="middle" font-size="13" font-weight="700" fill="rgba(184,199,224,0.95)">${nameSafe}</text>
    </svg>
  `;
}

function renderTypeArt(typeCode, profile) {
  if (!resultArt) return;
  const svg = generateTypeArtSVG(typeCode, profile.personalityCode, profile.name);
  resultArt.innerHTML = svg;
}

let currentIndex = 0;
let totals = createEmptyTotals();

function createEmptyTotals() {
  return { H: 0, U: 0, S: 0, T: 0, I: 0 };
}

function showScreen(screen) {
  introCard.classList.add("hidden");
  quizCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  screen.classList.remove("hidden");
}

function startQuiz() {
  currentIndex = 0;
  totals = createEmptyTotals();
  showScreen(quizCard);
  renderQuestion();
}

function restartQuiz() {
  showScreen(introCard);
}

function renderQuestion() {
  const question = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;

  questionCounter.textContent = `第 ${currentIndex + 1} / ${questions.length} 题`;
  questionTag.textContent = question.tag;
  questionTitle.textContent = question.title;
  questionSubtitle.textContent = question.subtitle;
  progressBar.style.width = `${progress}%`;

  optionsContainer.innerHTML = "";

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.innerHTML = `
      <span class="option-index">${String.fromCharCode(65 + optionIndex)}</span>
      <span class="option-text">${option.text}</span>
    `;
    button.addEventListener("click", () => selectOption(option.scores));
    optionsContainer.appendChild(button);
  });
}

function selectOption(scores) {
  Object.entries(scores).forEach(([trait, value]) => {
    totals[trait] += value;
  });

  currentIndex += 1;

  if (currentIndex >= questions.length) {
    renderResult();
    return;
  }

  renderQuestion();
}

function getSortedTraits() {
  return Object.entries(totals).sort((a, b) => {
    if (b[1] !== a[1]) {
      return b[1] - a[1];
    }

    return a[0].localeCompare(b[0]);
  });
}

function resolveTypeCode(sortedTraits) {
  const primary = sortedTraits[0][0];
  const secondary = sortedTraits[1][0];
  const candidate = `${primary}${secondary}`;
  const reverseCandidate = `${secondary}${primary}`;

  if (typeProfiles[candidate]) {
    return candidate;
  }

  if (typeProfiles[reverseCandidate]) {
    return reverseCandidate;
  }

  return "UI";
}

function renderTraits(sortedTraits) {
  const maxScore = sortedTraits[0][1] || 1;
  traitsList.innerHTML = "";

  sortedTraits.forEach(([trait, value]) => {
    const row = document.createElement("div");
    row.className = "trait-item";
    const percentage = Math.round((value / maxScore) * 100);

    row.innerHTML = `
      <span>${traitMeta[trait].short}</span>
      <div class="trait-bar">
        <div class="trait-bar-fill" style="width: ${percentage}%"></div>
      </div>
      <span>${value} 分</span>
    `;

    traitsList.appendChild(row);
  });
}

function drawRadar(valuesMap) {
  if (!radarCanvas) return;

  const ctx = radarCanvas.getContext("2d");
  const w = radarCanvas.width;
  const h = radarCanvas.height;
  ctx.clearRect(0, 0, w, h);

  const traitOrder = ["H", "U", "S", "T", "I"];
  const colors = {
    H: "rgba(111, 231, 255, 1)",
    U: "rgba(125, 140, 255, 1)",
    S: "rgba(255, 184, 112, 1)",
    T: "rgba(142, 241, 184, 1)",
    I: "rgba(203, 166, 255, 1)"
  };

  const maxScore = Math.max(...traitOrder.map((t) => valuesMap[t] || 0), 1);
  const cx = w / 2;
  const cy = h / 2;
  const radius = Math.min(w, h) * 0.38;
  const ringCount = 4;
  const angleOffset = -Math.PI / 2; // 顶部开始

  // rings
  ctx.lineWidth = 1;
  for (let r = 1; r <= ringCount; r++) {
    const scale = r / ringCount;
    ctx.beginPath();
    traitOrder.forEach((trait, i) => {
      const angle = angleOffset + (i * 2 * Math.PI) / traitOrder.length;
      const x = cx + Math.cos(angle) * radius * scale;
      const y = cy + Math.sin(angle) * radius * scale;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.10)";
    ctx.stroke();
  }

  // axes + labels
  ctx.font = "14px Noto Sans SC, sans-serif";
  ctx.fillStyle = "rgba(184, 199, 224, 0.95)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1;

  traitOrder.forEach((trait, i) => {
    const angle = angleOffset + (i * 2 * Math.PI) / traitOrder.length;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.stroke();

    // label position
    const labelX = cx + Math.cos(angle) * (radius + 18);
    const labelY = cy + Math.sin(angle) * (radius + 18);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(traitMeta[trait].short, labelX, labelY);
  });

  // data polygon
  const points = traitOrder.map((trait, i) => {
    const angle = angleOffset + (i * 2 * Math.PI) / traitOrder.length;
    const value = valuesMap[trait] || 0;
    const t = value / maxScore;
    return {
      x: cx + Math.cos(angle) * radius * t,
      y: cy + Math.sin(angle) * radius * t,
      trait
    };
  });

  // fill
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(111, 231, 255, 0.18)";
  ctx.fill();

  // stroke per segment (looks prettier)
  ctx.lineWidth = 2;
  points.forEach((p, i) => {
    const next = points[(i + 1) % points.length];
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(next.x, next.y);
    ctx.strokeStyle = colors[p.trait] || "rgba(111, 231, 255, 1)";
    ctx.stroke();
  });

  // points
  points.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = colors[p.trait] || "rgba(111, 231, 255, 1)";
    ctx.fill();
  });
}

function renderResult() {
  const sortedTraits = getSortedTraits();
  const typeCode = resolveTypeCode(sortedTraits);
  const profile = typeProfiles[typeCode];

  resultCode.textContent = `${profile.personalityCode} 型`;
  resultName.textContent = profile.name;
  resultSummary.textContent = profile.summary;
  campusDescription.textContent = profile.campus;
  keywords.textContent = profile.keywords;

  drawRadar(totals);
  renderTypeArt(typeCode, profile);

  if (buildingHint) {
    buildingHint.textContent = profile.buildingName || "图片待提供：请补充该建筑的真实图片URL";
  }

  if (buildingImage) {
    if (profile.buildingPhotoUrl) {
      buildingImage.src = profile.buildingPhotoUrl;
      buildingImage.style.display = "block";
    } else {
      buildingImage.style.display = "none";
      buildingImage.removeAttribute("src");
    }
  }
  renderTraits(sortedTraits);
  progressBar.style.width = "100%";
  showScreen(resultCard);
}

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);
retryBtn.addEventListener("click", startQuiz);

showScreen(introCard);
