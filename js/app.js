// js/app.js - Core application logic
const App = {
  currentView: 'cover',
  currentQuestion: 0,
  answers: [],
  scores: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 },

  init() {
    this.renderCover();
    this.bindEvents();
  },

  showView(viewName) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    var el = document.getElementById('page-' + viewName);
    if (el) el.classList.add('active');
    this.currentView = viewName;
  },

  renderCover() {
    var cover = document.getElementById('page-cover');
    cover.innerHTML = [
      '<div class="cover">',
      '  <div class="cover-icon">☁</div>',
      '  <h1 class="cover-title">非人哉</h1>',
      '  <div class="cover-divider"></div>',
      '  <p class="cover-subtitle">MBTI 人格测试</p>',
      '  <p class="cover-desc">25 道题目 · 寻找属于你的<br>《非人哉》角色</p>',
      '  <button class="btn-start" id="btn-start">开始测试</button>',
      '  <p class="disclaimer">本测试仅供娱乐参考，非人哉角色及名称版权归原作者所有</p>',
      '</div>'
    ].join('\n');
  },

  renderQuiz() {
    var quiz = document.getElementById('page-quiz');
    var q = QUESTIONS[this.currentQuestion];
    var progress = this.currentQuestion / QUESTIONS.length * 100;
    var labels = ['非常不同意', '不同意', '中立', '同意', '非常同意'];
    var selectedIdx = this.answers[this.currentQuestion] ? this.answers[this.currentQuestion] - 1 : -1;
    var opts = '';
    for (var i = 0; i < labels.length; i++) {
      var sel = i === selectedIdx ? ' selected' : '';
      opts += '<div class="option-item' + sel + '" data-value="' + (i + 1) + '"><div class="option-radio"></div><span class="option-label">' + labels[i] + '</span></div>';
    }
    var btnText = this.currentQuestion < QUESTIONS.length - 1 ? '下一题' : '查看结果';
    var btnActive = selectedIdx >= 0 ? ' active' : '';
    quiz.innerHTML = [
      '<div class="quiz-header">',
      '  <span class="quiz-progress-label">第 ' + (this.currentQuestion + 1) + ' 题</span>',
      '  <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:' + progress + '%"></div></div>',
      '  <span class="quiz-progress-total">/ ' + QUESTIONS.length + '</span></div>',
      '<div class="question-card"><p class="question-text">' + q.text + '</p></div>',
      '<div class="options-list">' + opts + '</div>',
      '<div class="quiz-footer"><button class="btn-next' + btnActive + '" id="btn-next">' + btnText + '</button></div>'
    ].join('\n');
  },

  renderResult() {
    var result = document.getElementById('page-result');
    var type = this.calculateType();
    var ch = CHARACTERS[type];
    var types = Object.keys(CHARACTERS);
    var typeIdx = types.indexOf(type);

    var dims = [
      { l:'E', r:'I', lv:this.scores.E, rv:this.scores.I },
      { l:'S', r:'N', lv:this.scores.S, rv:this.scores.N },
      { l:'T', r:'F', lv:this.scores.T, rv:this.scores.F },
      { l:'J', r:'P', lv:this.scores.J, rv:this.scores.P }
    ];
    var dimHtml = '';
    for (var d = 0; d < dims.length; d++) {
      var di = dims[d];
      var tot = di.lv + di.rv;
      var lp = tot > 0 ? (di.lv/tot*100) : 50;
      var rp = 100 - lp;
      var sty = lp >= rp ? 'width:' + lp + '%;margin-right:auto' : 'width:' + rp + '%;margin-left:auto';
      dimHtml += '<div class="dimension-row"><div class="dimension-labels"><span>' + di.l + ' ' + Math.round(lp) + '%</span><span>' + di.r + ' ' + Math.round(rp) + '%</span></div><div class="dimension-bar"><div class="dimension-fill" style="' + sty + '"></div></div></div>';
    }
    var tagsHtml = '';
    for (var t = 0; t < ch.tags.length; t++) tagsHtml += '<span class="result-tag">' + ch.tags[t] + '</span>';

    result.innerHTML = [
      '<div style="text-align:center;"><span class="result-type-badge">' + ch.type + '</span></div>',
      '<div class="result-type">' + ch.type + '</div>',
      '<p class="result-type-name">' + ch.typeName + ' ─ ' + ch.name + '</p>',
      '<div class="result-card" style="padding-top:24px;">',
      '  <img src="assets/images/' + type + '.png" class="result-character-img" alt="' + ch.name + '">',
      '  <h2 class="result-character-name">' + ch.name + '</h2>',
      '  <p class="result-character-title">' + ch.title + '</p>',
      '  <div class="result-tags">' + tagsHtml + '</div>',
      '  <p class="result-description">' + ch.description + '</p>',
      '</div>',
      '<div class="dimension-section"><p class="dimension-title">四维度分析</p>' + dimHtml + '</div>',
      '<button class="btn-restart" id="btn-restart">重新测试</button>'
    ].join('\n');
    var app = this;
    setTimeout(function() { app.drawCharacter(typeIdx, ch.color); }, 50);
  },

  drawCharacter(idx, color) {
    var c = document.getElementById('pixel-canvas');
    if (!c) return;
    var ctx = c.getContext('2d');
    var w=120, h=130, cx=60;
    var r=parseInt(color.substr(1,2),16), g=parseInt(color.substr(3,2),16), b=parseInt(color.substr(5,2),16);
    var lt='rgb('+Math.min(255,r+50)+','+Math.min(255,g+50)+','+Math.min(255,b+50)+')';
    var dk='rgb('+Math.max(0,r-50)+','+Math.max(0,g-50)+','+Math.max(0,b-50)+')';
    var bg='rgba('+r+','+g+','+b+',0.1)';
    ctx.clearRect(0,0,w,h);
    // Background circle
    ctx.fillStyle=bg; ctx.beginPath(); ctx.arc(60,62,52,0,Math.PI*2); ctx.fill();
    // Legs
    ctx.fillStyle=dk; roundRect(ctx,cx-10,102,8,16,3); roundRect(ctx,cx+2,102,8,16,3);
    // Body
    ctx.fillStyle=color; roundRect(ctx,cx-16,58,32,46,8);
    // Arms
    ctx.fillStyle=lt; roundRect(ctx,cx-26,62,8,24,4); roundRect(ctx,cx+18,62,8,24,4);
    // Head
    ctx.fillStyle=lt; ctx.beginPath(); ctx.arc(cx,32,22,0,Math.PI*2); ctx.fill();
    // Accessories
    this.drawAccessories(ctx, idx, cx, color, lt, dk);
    // Eyes
    ctx.fillStyle='#4a4a44'; ctx.beginPath(); ctx.arc(cx-7,29,2,0,Math.PI*2); ctx.arc(cx+7,29,2,0,Math.PI*2); ctx.fill();
    // Blush
    ctx.fillStyle='rgba(255,120,120,0.25)'; ctx.beginPath(); ctx.arc(cx-13,35,4,0,Math.PI*2); ctx.arc(cx+13,35,4,0,Math.PI*2); ctx.fill();
    // Smile
    ctx.strokeStyle='#5a5a52'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(cx,36,4,0.15,Math.PI-0.15); ctx.stroke();
  },

  drawAccessories(ctx, idx, cx, color, lt, dk) {
    var t = idx % 8;
    if (t === 0) { // Fox ears
      ctx.fillStyle=color;
      ctx.beginPath(); ctx.moveTo(cx-18,18); ctx.lineTo(cx-12,-4); ctx.lineTo(cx-2,16); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx+18,18); ctx.lineTo(cx+12,-4); ctx.lineTo(cx+2,16); ctx.closePath(); ctx.fill();
    } else if (t === 1) { // Dragon horns
      ctx.fillStyle=dk;
      ctx.beginPath(); ctx.moveTo(cx-14,16); ctx.lineTo(cx-16,-6); ctx.lineTo(cx-6,14); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx+14,16); ctx.lineTo(cx+16,-6); ctx.lineTo(cx+6,14); ctx.closePath(); ctx.fill();
    } else if (t === 2) { // Rabbit ears
      ctx.fillStyle=lt;
      roundRect(ctx,cx-10,0,6,28,3); roundRect(ctx,cx+4,0,6,28,3);
    } else if (t === 3) { // Dog ears
      ctx.fillStyle=dk;
      ctx.beginPath(); ctx.ellipse(cx-15,14,8,12,-0.2,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx+15,14,8,12,0.2,0,Math.PI*2); ctx.fill();
    } else if (t === 4) { // Lotus
      for(var p=0;p<5;p++){var a=p/5*Math.PI*2-Math.PI/2;ctx.fillStyle=p%2===0?'#fbc':'#fee';
      ctx.beginPath();ctx.ellipse(cx+Math.cos(a)*12,12+Math.sin(a)*8,4,8,a,0,Math.PI*2);ctx.fill();}
    } else if (t === 5) { // Crown
      ctx.fillStyle=color; roundRect(ctx,cx-12,2,24,10,3);
      ctx.fillStyle=dk;
      ctx.beginPath();ctx.moveTo(cx-10,2);ctx.lineTo(cx-6,-5);ctx.lineTo(cx-2,2);ctx.lineTo(cx,-6);ctx.lineTo(cx+2,2);ctx.lineTo(cx+6,-5);ctx.lineTo(cx+10,2);ctx.closePath();ctx.fill();
    } else if (t === 6) { // Wings
      ctx.fillStyle=lt;
      ctx.beginPath();ctx.moveTo(cx-20,52);ctx.quadraticCurveTo(cx-36,36,cx-24,24);ctx.quadraticCurveTo(cx-12,34,cx-18,52);ctx.fill();
      ctx.beginPath();ctx.moveTo(cx+20,52);ctx.quadraticCurveTo(cx+36,36,cx+24,24);ctx.quadraticCurveTo(cx+12,34,cx+18,52);ctx.fill();
    } else { // Forehead mark
      ctx.fillStyle=lt; ctx.beginPath(); ctx.arc(cx,14,3.5,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=color; ctx.beginPath(); ctx.arc(cx,14,1.8,0,Math.PI*2); ctx.fill();
    }
  },

  bindEvents() {
    document.addEventListener('click', function(e) {
      var t = e.target;
      var o = t.closest('.option-item');
      if (o) { App.selectOption(parseInt(o.getAttribute('data-value'),10)); return; }
      var id = t.closest('[id]');
      if (!id) return;
      var idv = id.id;
      if (idv === 'btn-start') App.startQuiz();
      else if (idv === 'btn-next') App.nextQuestion();
      else if (idv === 'btn-restart') App.restart();
    });
  },

  startQuiz() {
    this.currentQuestion=0; this.answers=[]; this.scores={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};
    this.showView('quiz'); this.renderQuiz();
  },

  selectOption(v) {
    this.answers[this.currentQuestion]=v;
    var btn=document.getElementById('btn-next'); if(btn) btn.classList.add('active');
    var items=document.querySelectorAll('.option-item');
    for(var i=0;i<items.length;i++) items[i].classList.toggle('selected',parseInt(items[i].getAttribute('data-value'),10)===v);
  },

  nextQuestion() {
    var v=this.answers[this.currentQuestion]; if(!v) return;
    this.applyScore(QUESTIONS[this.currentQuestion],v);
    if(this.currentQuestion<QUESTIONS.length-1){this.currentQuestion++;this.renderQuiz();}
    else{this.showView('result');this.renderResult();}
  },

  applyScore(q,s){var d=q.dimension;var r=(s-3)*q.direction;if(r>0){if(d==='EI')this.scores.E+=r;else if(d==='SN')this.scores.N+=r;else if(d==='TF')this.scores.T+=r;else if(d==='JP')this.scores.J+=r;}else{r=Math.abs(r);if(d==='EI')this.scores.I+=r;else if(d==='SN')this.scores.S+=r;else if(d==='TF')this.scores.F+=r;else if(d==='JP')this.scores.P+=r;}},

  calculateType(){return(this.scores.E>=this.scores.I?'E':'I')+(this.scores.N>=this.scores.S?'N':'S')+(this.scores.T>=this.scores.F?'T':'F')+(this.scores.J>=this.scores.P?'J':'P');},
  restart(){this.showView('cover');this.renderCover();}
};

function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}

document.addEventListener('DOMContentLoaded',function(){App.init();});



