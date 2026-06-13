// js/questions.js
// 25 questions for the MBTI personality test
// Each question contributes to a dimension (EI/SN/TF/JP)
// direction: +1 means agreement pushes toward first letter, -1 means toward second

const QUESTIONS = [
  // === E/I (Extraversion vs Introversion) - 6 questions ===
  {
    id: 1,
    text: "在聚会或社交场合中，你通常是主动与人交谈的那个",
    dimension: "EI",
    direction: 1
  },
  {
    id: 2,
    text: "独处的时光让你感到充电和恢复精力",
    dimension: "EI",
    direction: -1
  },
  {
    id: 3,
    text: "你更喜欢和一两个好友深入聊天，而不是一大群人热闹",
    dimension: "EI",
    direction: -1
  },
  {
    id: 4,
    text: "在团队讨论中，你常常是表达观点最多的那个人",
    dimension: "EI",
    direction: 1
  },
  {
    id: 5,
    text: "认识新朋友让你感到兴奋而非疲惫",
    dimension: "EI",
    direction: 1
  },
  {
    id: 6,
    text: "你习惯先思考再开口，而不是边想边说",
    dimension: "EI",
    direction: -1
  },

  // === S/N (Sensing vs Intuition) - 6 questions ===
  {
    id: 7,
    text: "你更关注具体的事实和细节，而非抽象的概念",
    dimension: "SN",
    direction: -1
  },
  {
    id: 8,
    text: "你喜欢思考未来的各种可能性",
    dimension: "SN",
    direction: 1
  },
  {
    id: 9,
    text: "你更喜欢按部就班地做事，而不是即兴发挥",
    dimension: "SN",
    direction: -1
  },
  {
    id: 10,
    text: "你经常有天马行空的想象和创意",
    dimension: "SN",
    direction: 1
  },
  {
    id: 11,
    text: "你相信眼见为实，不太信直觉",
    dimension: "SN",
    direction: -1
  },
  {
    id: 12,
    text: "你更倾向于从整体把握事物，而非纠结细节",
    dimension: "SN",
    direction: 1
  },

  // === T/F (Thinking vs Feeling) - 7 questions ===
  {
    id: 13,
    text: "做重要决定时，你更多依赖逻辑而非情感",
    dimension: "TF",
    direction: 1
  },
  {
    id: 14,
    text: "你很在意他人的感受和需求",
    dimension: "TF",
    direction: -1
  },
  {
    id: 15,
    text: "即使可能会伤害感情，你也坚持说真话",
    dimension: "TF",
    direction: 1
  },
  {
    id: 16,
    text: "你非常看重人际关系的和谐",
    dimension: "TF",
    direction: -1
  },
  {
    id: 17,
    text: "面对问题时，你倾向于客观分析而非考虑人情",
    dimension: "TF",
    direction: 1
  },
  {
    id: 18,
    text: "朋友的伤心事会让你感同身受，甚至比他们还难过",
    dimension: "TF",
    direction: -1
  },
  {
    id: 19,
    text: "你认为公平比仁慈更重要",
    dimension: "TF",
    direction: 1
  },

  // === J/P (Judging vs Perceiving) - 6 questions ===
  {
    id: 20,
    text: "你喜欢提前制定详细的计划",
    dimension: "JP",
    direction: 1
  },
  {
    id: 21,
    text: "你更喜欢随遇而安，而不是被计划束缚",
    dimension: "JP",
    direction: -1
  },
  {
    id: 22,
    text: "你的桌面或房间通常保持整洁有序",
    dimension: "JP",
    direction: 1
  },
  {
    id: 23,
    text: "你经常在最后一刻才赶着完成任务",
    dimension: "JP",
    direction: -1
  },
  {
    id: 24,
    text: "你更喜欢事情有明确的结论和结果",
    dimension: "JP",
    direction: 1
  },
  {
    id: 25,
    text: "你享受灵活应对各种突发状况",
    dimension: "JP",
    direction: -1
  }
];
