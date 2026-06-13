# 《非人哉》MBTI 人格测试 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page web app for the <非人哉> MBTI personality test with 25 Likert-scale questions, scoring logic, and character-based result display.

**Architecture:** Pure front-end SPA using vanilla HTML/CSS/JavaScript. All logic runs client-side. Three views (cover, quiz, result) are managed via a simple state machine in a single-page app. Data (questions, character mappings, scoring) is separated from UI logic.

**Tech Stack:** HTML5, CSS3 (no frameworks), Vanilla JavaScript (ES6), System serif fonts

---

## File Structure

```
非人哉MBTI人格测试/
├── index.html              # Entry point - shell with three view containers
├── css/
│   └── style.css           # All visual styling (ink-wash theme)
├── js/
│   ├── app.js              # State machine, DOM management, scoring, results
│   ├── questions.js        # 25 questions with dimension weights
│   └── characters.js       # 16 characters with MBTI mappings
```

Key design decisions:
- All 16 MBTI types map to one character each
- Questions use a 5-point Likert scale (1-5 scoring)
- Score accumulation tracks 4 dimensions (E/I, S/N, T/F, J/P)
- Result determines type by whichever pole has higher score in each dimension

---

### Task 1: Create character data (characters.js)

**Files:**
- Create: `js/characters.js`

- [ ] **Step 1: Create characters.js with all 16 character entries**

```javascript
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
```

---

### Task 2: Create questions data (questions.js)

**Files:**
- Create: `js/questions.js`

- [ ] **Step 1: Create questions.js with all 25 questions**

```javascript
// js/questions.js
// 25 questions for the MBTI personality test
// Each question has: id, text (Chinese), dimension, direction
// direction: +1 means agreement pushes toward first letter, -1 means toward second letter
// Example: dimension "EI", direction +1 means "agree" = E, direction -1 means "agree" = I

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
```

---

### Task 3: Create CSS styles (style.css)

**Files:**
- Create: `css/style.css`

- [ ] **Step 1: Create style.css with full ink-wash theme**

```css
/* css/style.css */
/* 非人哉 MBTI 人格测试 - 灰墨水点缀 · 传统水墨风 */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Noto Serif SC", "Source Han Serif SC", serif;
  background: #f5f3ef;
  color: #3a3a34;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ===== Container ===== */
.container {
  width: 100%;
  max-width: 520px;
  padding: 20px;
  position: relative;
}

/* ===== Ink Splash Background ===== */
.ink-splash {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.ink-splash-1 {
  top: -60px;
  right: -60px;
  width: 280px;
  height: 280px;
  background: radial-gradient(circle, rgba(130,125,115,0.08) 0%, transparent 65%);
}
.ink-splash-2 {
  bottom: 80px;
  left: -80px;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(140,135,125,0.06) 0%, transparent 65%);
}
.ink-splash-3 {
  top: 40%;
  left: 50%;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(130,125,115,0.05) 0%, transparent 65%);
}

/* ===== Page Views ===== */
.page {
  display: none;
  position: relative;
  z-index: 1;
}
.page.active {
  display: block;
}

/* ===== Cover Page ===== */
.cover {
  text-align: center;
  padding: 60px 20px;
}
.cover-icon {
  font-size: 56px;
  margin-bottom: 20px;
  opacity: 0.8;
}
.cover-title {
  font-size: 32px;
  color: #4a4a44;
  letter-spacing: 8px;
  margin-bottom: 12px;
}
.cover-divider {
  width: 60px;
  height: 2px;
  background: #888880;
  margin: 0 auto 16px;
}
.cover-subtitle {
  font-size: 18px;
  color: #6a6a62;
  letter-spacing: 4px;
  font-weight: 300;
  margin-bottom: 40px;
}
.cover-desc {
  font-size: 13px;
  color: #888880;
  line-height: 1.8;
  margin-bottom: 40px;
}
.btn-start {
  display: inline-block;
  background: #787872;
  color: #fff;
  padding: 14px 52px;
  border-radius: 99px;
  font-size: 15px;
  letter-spacing: 3px;
  cursor: pointer;
  border: none;
  font-family: inherit;
  transition: all 0.25s ease;
}
.btn-start:hover {
  background: #6a6a62;
  transform: translateY(-1px);
}
.btn-start:active {
  transform: translateY(0);
}

/* ===== Quiz Page ===== */
.quiz-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
}
.quiz-progress-label {
  font-size: 12px;
  color: #8a8a82;
  letter-spacing: 1px;
  white-space: nowrap;
}
.quiz-progress-bar {
  flex: 1;
  background: #e0dcd4;
  height: 4px;
  border-radius: 99px;
  overflow: hidden;
}
.quiz-progress-fill {
  background: #787872;
  height: 100%;
  border-radius: 99px;
  transition: width 0.4s ease;
}
.quiz-progress-total {
  font-size: 12px;
  color: #8a8a82;
  white-space: nowrap;
}

.question-card {
  background: #fff;
  border-radius: 16px;
  padding: 28px 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
}
.question-text {
  font-size: 16px;
  color: #3a3a34;
  line-height: 1.7;
  text-align: center;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.option-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border: 1px solid #e0dcd4;
  border-radius: 99px;
  padding: 12px 18px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.option-item:hover {
  border-color: #b8b4aa;
  background: #faf9f6;
}
.option-item.selected {
  border-color: #787872;
  background: #f0eee8;
}
.option-radio {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid #b8b4aa;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.option-item.selected .option-radio {
  border-color: #787872;
}
.option-item.selected .option-radio::after {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #787872;
}
.option-label {
  font-size: 14px;
  color: #5a5a52;
  letter-spacing: 0.5px;
}

.quiz-footer {
  text-align: center;
  margin-top: 24px;
}
.btn-next {
  display: inline-block;
  background: #787872;
  color: #fff;
  padding: 12px 44px;
  border-radius: 99px;
  font-size: 14px;
  letter-spacing: 2px;
  cursor: pointer;
  border: none;
  font-family: inherit;
  transition: all 0.25s ease;
  opacity: 0.4;
  pointer-events: none;
}
.btn-next.active {
  opacity: 1;
  pointer-events: auto;
}
.btn-next.active:hover {
  background: #6a6a62;
  transform: translateY(-1px);
}

/* ===== Result Page ===== */
.result {
  text-align: center;
  padding: 20px 0;
}
.result-type-badge {
  display: inline-block;
  background: #787872;
  color: #fff;
  padding: 8px 24px;
  border-radius: 99px;
  font-size: 14px;
  letter-spacing: 2px;
  margin-bottom: 8px;
}
.result-type {
  font-size: 48px;
  color: #4a4a44;
  letter-spacing: 4px;
  margin-bottom: 4px;
}
.result-type-name {
  font-size: 15px;
  color: #6a6a62;
  margin-bottom: 24px;
}

.result-card {
  background: #fff;
  border-radius: 16px;
  padding: 32px 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
}
.result-character-icon {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  border: 2px solid #e0dcd4;
}
.result-character-name {
  font-size: 22px;
  color: #3a3a34;
  margin-bottom: 4px;
}
.result-character-title {
  font-size: 13px;
  color: #888880;
  margin-bottom: 16px;
}
.result-tags {
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.result-tag {
  background: #f0eee8;
  padding: 4px 14px;
  border-radius: 99px;
  font-size: 12px;
  color: #5a5a52;
}
.result-description {
  font-size: 13px;
  color: #5a5a52;
  line-height: 1.8;
  text-align: left;
}

.dimension-section {
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.03);
  text-align: left;
}
.dimension-title {
  font-size: 13px;
  color: #888880;
  margin-bottom: 16px;
  text-align: center;
  letter-spacing: 1px;
}
.dimension-row {
  margin-bottom: 14px;
}
.dimension-row:last-child {
  margin-bottom: 0;
}
.dimension-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #6a6a62;
  margin-bottom: 6px;
}
.dimension-bar {
  height: 6px;
  background: #e0dcd4;
  border-radius: 99px;
  position: relative;
  overflow: hidden;
}
.dimension-fill {
  height: 100%;
  background: #787872;
  border-radius: 99px;
  transition: width 0.8s ease;
}
.dimension-values {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #8a8a82;
  margin-top: 4px;
}

.btn-restart {
  display: inline-block;
  background: transparent;
  color: #787872;
  padding: 12px 44px;
  border-radius: 99px;
  font-size: 13px;
  letter-spacing: 2px;
  cursor: pointer;
  border: 1px solid #d8d4cc;
  font-family: inherit;
  transition: all 0.25s ease;
}
.btn-restart:hover {
  border-color: #787872;
  background: #faf9f6;
}

/* ===== Animations ===== */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.page.active {
  animation: fadeInUp 0.4s ease;
}
```

---

### Task 4: Create application logic (app.js)

**Files:**
- Create: `js/app.js`

- [ ] **Step 1: Create app.js with state management, scoring, and UI rendering**

```javascript
// js/app.js
// Core application logic for 非人哉 MBTI personality test

const App = {
  // State
  currentView: 'cover',
  currentQuestion: 0,
  answers: [], // array of scores (1-5) for each question
  scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 },

  // Initialize the app
  init() {
    this.renderCover();
    this.bindEvents();
  },

  // ===== View Rendering =====
  showView(viewName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${viewName}`).classList.add('active');
    this.currentView = viewName;
  },

  renderCover() {
    const cover = document.getElementById('page-cover');
    cover.innerHTML = `
      <div class="cover">
        <div class="cover-icon">☁</div>
        <h1 class="cover-title">非人哉</h1>
        <div class="cover-divider"></div>
        <p class="cover-subtitle">MBTI 人格测试</p>
        <p class="cover-desc">
          25 道题目 · 寻找属于你的<br>
          《非人哉》角色
        </p>
        <button class="btn-start" id="btn-start">开始测试</button>
      </div>
    `;
  },

  renderQuiz() {
    const quiz = document.getElementById('page-quiz');
    const q = QUESTIONS[this.currentQuestion];
    const progress = ((this.currentQuestion) / QUESTIONS.length * 100);

    const optionLabels = ['非常不同意', '不同意', '中立', '同意', '非常同意'];
    const selectedIndex = this.answers[this.currentQuestion]
      ? this.answers[this.currentQuestion] - 1
      : -1;

    let optionsHtml = '';
    optionLabels.forEach((label, i) => {
      const selected = i === selectedIndex ? ' selected' : '';
      optionsHtml += `
        <div class="option-item${selected}" data-value="${i + 1}">
          <div class="option-radio"></div>
          <span class="option-label">${label}</span>
        </div>
      `;
    });

    quiz.innerHTML = `
      <div class="quiz-header">
        <span class="quiz-progress-label">第 ${this.currentQuestion + 1} 题</span>
        <div class="quiz-progress-bar">
          <div class="quiz-progress-fill" style="width:${progress}%"></div>
        </div>
        <span class="quiz-progress-total">/ ${QUESTIONS.length}</span>
      </div>
      <div class="question-card">
        <p class="question-text">${q.text}</p>
      </div>
      <div class="options-list">
        ${optionsHtml}
      </div>
      <div class="quiz-footer">
        <button class="btn-next${selectedIndex >= 0 ? ' active' : ''}" id="btn-next">
          ${this.currentQuestion < QUESTIONS.length - 1 ? '下一题' : '查看结果'}
        </button>
      </div>
    `;
  },

  renderResult() {
    const result = document.getElementById('page-result');
    const type = this.calculateType();
    const character = CHARACTERS[type];

    const dims = [
      { name: 'E/I', left: 'E', right: 'I', leftVal: this.scores.E, rightVal: this.scores.I },
      { name: 'S/N', left: 'S', right: 'N', leftVal: this.scores.S, rightVal: this.scores.N },
      { name: 'T/F', left: 'T', right: 'F', leftVal: this.scores.T, rightVal: this.scores.F },
      { name: 'J/P', left: 'J', right: 'P', leftVal: this.scores.J, rightVal: this.scores.P }
    ];

    let dimHtml = '';
    dims.forEach(d => {
      const total = d.leftVal + d.rightVal;
      const leftPct = total > 0 ? (d.leftVal / total * 100) : 50;
      const rightPct = 100 - leftPct;
      const higherPct = Math.max(leftPct, rightPct);
      dimHtml += `
        <div class="dimension-row">
          <div class="dimension-labels">
            <span>${d.left} ${Math.round(leftPct)}%</span>
            <span>${d.right} ${Math.round(rightPct)}%</span>
          </div>
          <div class="dimension-bar">
            <div class="dimension-fill" style="width:${higherPct}%;${leftPct > rightPct ? 'margin-right:auto' : 'margin-left:auto'}"></div>
          </div>
        </div>
      `;
    });

    const tagsHtml = character.tags.map(t => `<span class="result-tag">${t}</span>`).join('');

    result.innerHTML = `
      <div class="result">
        <div class="result-type-badge">${character.type}</div>
        <div class="result-type">${character.type}</div>
        <p class="result-type-name">${character.typeName} · ${character.name}</p>

        <div class="result-card">
          <div class="result-character-icon" style="border-color:${character.color}30;color:${character.color}">
            ${character.name[0]}
          </div>
          <h2 class="result-character-name">${character.name}</h2>
          <p class="result-character-title">${character.title}</p>
          <div class="result-tags">${tagsHtml}</div>
          <p class="result-description">${character.description}</p>
        </div>

        <div class="dimension-section">
          <p class="dimension-title">四维度分析</p>
          ${dimHtml}
        </div>

        <button class="btn-restart" id="btn-restart">重新测试</button>
      </div>
    `;
  },

  // ===== Events =====
  bindEvents() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[id]');
      if (!target) return;

      if (target.id === 'btn-start') {
        this.startQuiz();
      } else if (target.id === 'btn-next') {
        this.nextQuestion();
      } else if (target.id === 'btn-restart') {
        this.restart();
      } else if (target.closest('.option-item')) {
        const item = target.closest('.option-item');
        const value = parseInt(item.dataset.value, 10);
        this.selectOption(value);
      }
    });
  },

  // ===== Quiz Logic =====
  startQuiz() {
    this.currentQuestion = 0;
    this.answers = [];
    this.scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    this.showView('quiz');
    this.renderQuiz();
  },

  selectOption(value) {
    this.answers[this.currentQuestion] = value;
    // Update button state
    const btn = document.getElementById('btn-next');
    if (btn) btn.classList.add('active');
    // Update visual selection
    document.querySelectorAll('.option-item').forEach(el => {
      el.classList.toggle('selected', parseInt(el.dataset.value, 10) === value);
    });
  },

  nextQuestion() {
    const value = this.answers[this.currentQuestion];
    if (!value) return;

    // Apply scores
    const q = QUESTIONS[this.currentQuestion];
    this.applyScore(q, value);

    if (this.currentQuestion < QUESTIONS.length - 1) {
      this.currentQuestion++;
      this.renderQuiz();
    } else {
      this.showView('result');
      this.renderResult();
    }
  },

  applyScore(question, score) {
    const dim = question.dimension;
    const dir = question.direction;
    // Convert 5-pt scale to -2 to +2 range, adjusted by direction
    const raw = (score - 3) * dir;

    if (dim === 'EI') {
      if (raw > 0) { this.scores.E += raw; } else { this.scores.I += Math.abs(raw); }
    } else if (dim === 'SN') {
      if (raw > 0) { this.scores.N += raw; } else { this.scores.S += Math.abs(raw); }
    } else if (dim === 'TF') {
      if (raw > 0) { this.scores.T += raw; } else { this.scores.F += Math.abs(raw); }
    } else if (dim === 'JP') {
      if (raw > 0) { this.scores.J += raw; } else { this.scores.P += Math.abs(raw); }
    }
  },

  calculateType() {
    const e = this.scores.E >= this.scores.I ? 'E' : 'I';
    const n = this.scores.N >= this.scores.S ? 'N' : 'S';
    const t = this.scores.T >= this.scores.F ? 'T' : 'F';
    const j = this.scores.J >= this.scores.P ? 'J' : 'P';
    return e + n + t + j;
  },

  restart() {
    this.showView('cover');
    this.renderCover();
  }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
```

---

### Task 5: Create index.html entry point

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create index.html with three page containers**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>非人哉 MBTI 人格测试</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <!-- Ink splash background decorations -->
  <div class="ink-splash ink-splash-1"></div>
  <div class="ink-splash ink-splash-2"></div>
  <div class="ink-splash ink-splash-3"></div>

  <div class="container">
    <!-- Cover Page -->
    <div class="page active" id="page-cover"></div>

    <!-- Quiz Page -->
    <div class="page" id="page-quiz"></div>

    <!-- Result Page -->
    <div class="page" id="page-result"></div>
  </div>

  <script src="js/questions.js"></script>
  <script src="js/characters.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
```

---

### Task 6: Verify the complete application works

- [ ] **Step 1: Open the HTML file in a browser and verify:**
  1. Cover page renders with title, description, and start button
  2. Clicking "开始测试" shows first question
  3. Selecting an option enables the "下一题" button
  4. Progress bar updates as questions progress
  5. After 25 questions, "查看结果" shows the result page
  6. Result page shows character, MBTI type, dimensions, and restart button
  7. "重新测试" returns to cover page
  8. All visual styling matches the ink-wash design spec
