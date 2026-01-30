// シンプルなフロー制御と算定ロジック
const BASE_SCORE = 30;

const questions = [
  { text: '今日、朝ちゃんと起きましたか？', yes: 2, no: -1 },
  { text: '遅刻せず登校できましたか？', yes: 3, no: -1 },
  { text: 'スマホを見ずにやることを終わらせましたか？', yes: 3, no: -3 },
  { text: 'スマホを30分以上触り続けていませんか？', yes: 3, no: -3 },
  { text: 'テストで100点を取りましたか？', yes: 10, no: 0 },
  { text: '課題を期限内に提出しましたか？', yes: 6, no: -2 },
  { text: '同級生をサポートしましたか？', yes: 3, no: 0 },
  { text: '授業中に集中できましたか？', yes: 3, no: -2 },
  { text: '今日の約束を守れましたか？', yes: 2, no: -2 },
  { text: 'SNSで不用意な発言を控えましたか？', yes: 2, no: -4 },
];

const introSection = document.getElementById('intro');
const quizSection = document.getElementById('quiz');
const resultSection = document.getElementById('result');
const questionText = document.getElementById('questionText');
const progress = document.getElementById('progress');
const finalScoreField = document.getElementById('finalScore');
const restrictionsList = document.getElementById('restrictions');
const finalQuestionField = document.getElementById('finalQuestion');
const alertBox = document.getElementById('alertBox');
const finalOverlay = document.getElementById('finalOverlay');
const closeOverlay = document.getElementById('closeOverlay');
const blackout = document.getElementById('blackout');

let currentIndex = 0;
let score = BASE_SCORE;

function showQuestion(index) {
  const q = questions[index];
  questionText.textContent = q.text;
  progress.textContent = `Q${index + 1} / ${questions.length}`;
}

function applyRestriction(total) {
  let lines;
  if (total >= 50) {
    lines = ['公共交通機関 利用可能', '都市部居住エリア 居住可'];
  } else if (total >= 30) {
    lines = ['通勤・通学時間帯の交通利用制限あり', '郊外居住エリアのみ'];
  } else {
    lines = ['公共交通機関 利用不可', '最低限の生活区域のみ移動可能'];
  }
  restrictionsList.innerHTML = lines.map(line => `<li>${line}</li>`).join('');

  // 危険レベルのアラート表示
  if (total < 30) {
    // 画面を一時的に真っ暗にして「壊れた？」感を演出
    blackout.classList.remove('hidden');
    requestAnimationFrame(() => blackout.classList.add('show'));
    setTimeout(() => {
      blackout.classList.remove('show');
      blackout.classList.add('hidden');
    }, 1800);

    alertBox.textContent = '';
    alertBox.classList.add('hidden');
    alertBox.classList.remove('flash');
  } else if (total < 40) {
    alertBox.textContent = 'CAUTION // 移動制限レベル2: 要監視';
    alertBox.classList.remove('hidden');
    alertBox.classList.remove('flash');
  } else {
    alertBox.textContent = '';
    alertBox.classList.add('hidden');
    alertBox.classList.remove('flash');
  }
}

function finish() {
  finalScoreField.textContent = `${score} pt`;
  applyRestriction(score);
  // 問いは3秒後にポップアップ風にフェードイン
  finalQuestionField.textContent = '';
  finalQuestionField.classList.remove('show');
  setTimeout(() => {
    finalQuestionField.textContent = '本当に他者からの頑張りだけが、自分の存在意義を決めるものなのでしょうか？';
    requestAnimationFrame(() => finalQuestionField.classList.add('show'));
    // 画面全体のオーバーレイも同期表示
    finalOverlay.classList.remove('hidden');
    requestAnimationFrame(() => finalOverlay.classList.add('show'));
  }, 3000);
  quizSection.classList.add('hidden');
  resultSection.classList.remove('hidden');
}

function handleAnswer(type) {
  const q = questions[currentIndex];
  score += type === 'yes' ? q.yes : q.no;

  currentIndex += 1;
  if (currentIndex < questions.length) {
    showQuestion(currentIndex);
  } else {
    finish();
  }
}

// イベント設定
document.getElementById('start').addEventListener('click', () => {
  introSection.classList.add('hidden');
  quizSection.classList.remove('hidden');
  // 初期化
  currentIndex = 0;
  score = BASE_SCORE;
  showQuestion(currentIndex);
});

document.querySelectorAll('.choice').forEach(btn => {
  btn.addEventListener('click', () => handleAnswer(btn.dataset.answer));
});

document.getElementById('restart').addEventListener('click', () => {
  resultSection.classList.add('hidden');
  introSection.classList.remove('hidden');
  score = BASE_SCORE;
  currentIndex = 0;
  finalQuestionField.textContent = '';
  finalQuestionField.classList.remove('show');
  alertBox.textContent = '';
  alertBox.classList.add('hidden');
  alertBox.classList.remove('flash');
  finalOverlay.classList.add('hidden');
  finalOverlay.classList.remove('show');
  blackout.classList.add('hidden');
  blackout.classList.remove('show');
});

// オーバーレイを閉じる
closeOverlay.addEventListener('click', () => {
  finalOverlay.classList.add('hidden');
  finalOverlay.classList.remove('show');
});

// 初期表示
showQuestion(currentIndex);
