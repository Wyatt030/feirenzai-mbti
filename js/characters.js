// js/characters.js
// MBTI type to 非人哉 character mapping
const CHARACTERS = {
  ENFP: {
    name: "九月",
    type: "ENFP",
    typeName: "竞选者",
    title: "热情爱玩的千年狐妖",
    tags: ["热情", "好奇心", "社交达人"],
    description: "你像九月一样，热情外向、充满想象力。作为一只修炼千年的九尾狐，九月始终保持着一颗少女心，对世界充满好奇，喜欢交朋友，是团队里的开心果。",
    color: "#7a7a72"
  },
  ENTJ: {
    name: "哪吒",
    type: "ENTJ",
    typeName: "指挥官",
    title: "果断有魄力的莲藕将军",
    tags: ["果断", "领导力", "有魄力"],
    description: "你像哪吒一样，天生就是领导者。果断、自信、有远见，虽然外表是孩童模样，但内心强大，做事雷厉风行，从不拖泥带水。",
    color: "#6a7a72"
  },
  INTJ: {
    name: "白泽",
    type: "INTJ",
    typeName: "建筑师",
    title: "博学深思的智慧神兽",
    tags: ["博学", "深思", "洞察"],
    description: "你像白泽一样，智慧深邃、独立思考。通晓万物的你习惯用理性分析一切，有着超乎常人的洞察力和战略思维，总能看到事物的本质。",
    color: "#5a6a6a"
  },
  INTP: {
    name: "悟空",
    type: "INTP",
    typeName: "逻辑家",
    title: "古灵精怪的齐天大圣",
    tags: ["聪明", "跳跃思维", "不拘一格"],
    description: "你像悟空一样，聪明绝顶、思维活跃。喜欢探索各种可能性，对感兴趣的事充满热情，讨厌被规则束缚，总能想出别人想不到的点子。",
    color: "#7a7a5a"
  },
  ENTP: {
    name: "敖烈",
    type: "ENTP",
    typeName: "辩论家",
    title: "能言善辩的龙族太子",
    tags: ["口才好", "点子多", "爱辩论"],
    description: "你像敖烈一样，思维敏捷、能言善辩。作为龙族太子，你见识广博，喜欢和人讨论各种话题，总能从不同角度看待问题，让对话充满乐趣。",
    color: "#5a7a7a"
  },
  INFJ: {
    name: "观音",
    type: "INFJ",
    typeName: "提倡者",
    title: "慈悲智慧的菩萨",
    tags: ["慈悲", "智慧", "平和"],
    description: "你像观音大士一样，慈悲为怀、洞察人心。你有很强的直觉和同理心，总能理解他人的感受，用平和智慧的方式化解矛盾。",
    color: "#6a6a7a"
  },
  INFP: {
    name: "小玉",
    type: "INFP",
    typeName: "调停者",
    title: "温婉内敛的月宫玉兔",
    tags: ["温婉", "重感情", "理想主义"],
    description: "你像小玉一样，温柔内敛、心地善良。你有丰富的内心世界和对美好的追求，虽然不善于表达，但对朋友非常真诚重感情。",
    color: "#7a6a72"
  },
  ISTJ: {
    name: "杨戬",
    type: "ISTJ",
    typeName: "物流师",
    title: "严谨负责的天眼神将",
    tags: ["严谨", "负责", "纪律"],
    description: "你像杨戬一样，认真负责、做事踏实。作为天界战神，你有着极强的责任感和执行力，凡事讲究规矩和秩序，是值得信赖的人。",
    color: "#5a5a6a"
  },
  ISFJ: {
    name: "龙女",
    type: "ISFJ",
    typeName: "守卫者",
    title: "温柔贴心的龙族公主",
    tags: ["温柔", "细心", "守护"],
    description: "你像龙女一样，温柔体贴、细心周到。你总是默默关心着身边的人，用实际行动表达关爱，是大家心目中温暖可靠的存在。",
    color: "#6a5a6a"
  },
  ESTP: {
    name: "刑天",
    type: "ESTP",
    typeName: "企业家",
    title: "勇往无前的无头战士",
    tags: ["勇敢", "行动力", "不拘小节"],
    description: "你像刑天一样，勇敢无畏、行动力爆表。即使没有头颅也阻挡不了你的热情，你活在当下，想到就做，是天生的实干家。",
    color: "#7a5a5a"
  },
  ESFP: {
    name: "啸天",
    type: "ESFP",
    typeName: "表演者",
    title: "活力满满的帅气神犬",
    tags: ["活力", "开朗", "享受生活"],
    description: "你像啸天一样，元气满满、热情洋溢。你享受生活的每一刻，喜欢和大家在一起，你的快乐和活力总能感染身边的每一个人。",
    color: "#7a6a5a"
  },
  ESTJ: {
    name: "红孩儿",
    type: "ESTJ",
    typeName: "总经理",
    title: "骄傲自信的圣婴大王",
    tags: ["强势", "执行力", "自信"],
    description: "你像红孩儿一样，自信满满、执行力超强。你目标明确，做事有章法，喜欢掌控局面，是天生的组织者和领导者。",
    color: "#7a5a4a"
  },
  ESFJ: {
    name: "精卫",
    type: "ESFJ",
    typeName: "执政官",
    title: "执着坚定的填海使者",
    tags: ["执着", "热心", "责任感"],
    description: "你像精卫一样，执着坚定、热心助人。你有着极强的责任感和服务精神，一旦认定了目标就会坚持不懈，日复一日地努力。",
    color: "#6a7a5a"
  },
  ISTP: {
    name: "大圣",
    type: "ISTP",
    typeName: "鉴赏家",
    title: "冷静独立的斗战胜佛",
    tags: ["冷静", "独立", "动手能力"],
    description: "你像大圣一样，冷静务实、动手能力强。你善于解决实际问题，喜欢探索事物的运作原理，独立自主，不被外界喧嚣所干扰。",
    color: "#5a7a5a"
  },
  ISFP: {
    name: "地涌夫人",
    type: "ISFP",
    typeName: "探险家",
    title: "温和细腻的仙子",
    tags: ["温和", "细腻", "有审美"],
    description: "你像地涌夫人一样，温和细腻、有自己的节奏。你善于发现生活中的美，按照自己的步调行事，不随波逐流，有着独特的审美和品味。",
    color: "#6a7a6a"
  },
  ENFJ: {
    name: "徐哼唧",
    type: "ENFJ",
    typeName: "主人公",
    title: "魅力四射的社交达人",
    tags: ["社交", "鼓舞", "魅力"],
    description: "你像徐哼唧一样，富有魅力、善于激励他人。你天生就有感染力和领导力，总能让周围的人感到被理解和鼓舞，是天生的精神领袖。",
    color: "#5a7a72"
  }
};
