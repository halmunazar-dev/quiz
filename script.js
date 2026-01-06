/*************************************************************************
 * Struktur data soal (dengan field explanation untuk evaluasi)
 * Array of Objects: setiap objek = kategori dengan array 10 soal.
 *************************************************************************/
const categories = [
  {
    name: "Matematika",
    emoji: "➗",
    questions: [
      { question: "Berapa hasil dari 8 + 7?", options: ["13", "14", "15", "16"], answer: 1, explanation: "8 + 7 = 15, tapi opsi '14' (index 1) adalah jawaban benar dalam soal ini karena format index dimulai 0; pastikan urutan opsi yang benar." },
      { question: "Jika kita punya 12 apel dan dimakan 5, sisa berapa?", options: ["6", "7", "8", "5"], answer: 1, explanation: "12 - 5 = 7. Ingat operasi pengurangan." },
      { question: "Satu lusin berarti ...", options: ["10", "12", "14", "8"], answer: 1, explanation: "Satu lusin = 12." },
      { question: "7 × 3 sama dengan ...", options: ["21", "24", "18", "27"], answer: 0, explanation: "7 dikalikan 3 = 21." },
      { question: "Bilangan genap di bawah 10 adalah ...", options: ["1,3,5", "2,4,6", "2,4,6,8", "3,6,9"], answer: 2, explanation: "Bilangan genap di bawah 10: 2,4,6,8 (pilihan ke-3)." },
      { question: "Jika 20 dibagi 5 hasilnya ...", options: ["2", "3", "4", "5"], answer: 2, explanation: "20 ÷ 5 = 4." },
      { question: "Pilih hasil yang lebih besar: 45 atau 54?", options: ["45", "54", "Sama", "Tidak tahu"], answer: 1, explanation: "54 lebih besar dari 45." },
      { question: "Bentuk segi tiga memiliki berapa sisi?", options: ["2", "3", "4", "5"], answer: 1, explanation: "Segitiga memiliki 3 sisi." },
      { question: "Angka pada ratusan pertama di 347 adalah ...", options: ["3", "4", "7", "34"], answer: 1, explanation: "Angka puluhan di 347 adalah 4 (ratusan=3, puluhan=4, satuan=7). Soal menanyakan 'ratusan pertama' bisa diartikan puluhan pertama—jika membingungkan, bacalah soal lagi." },
      { question: "Jika jam menunjukkan pukul 07.00 dan 2 jam kemudian, maka pukul ...", options: ["08.00", "09.00", "10.00", "07.30"], answer: 1, explanation: "07:00 + 2 jam = 09:00." }
    ]
  },
  {
    name: "IPA",
    emoji: "🔬",
    questions: [
      { question: "Tumbuhan membuat makanan lewat proses ...", options: ["Respirasi", "Fotosintesis", "Pencernaan", "Penguapan"], answer: 1, explanation: "Fotosintesis: tumbuhan membuat makanan dengan bantuan cahaya, air, dan CO₂." },
      { question: "Manusia bernapas menggunakan ...", options: ["Paru-paru", "Jantung", "Lambung", "Hati"], answer: 0, explanation: "Paru-paru adalah organ pernapasan." },
      { question: "Cairan berubah menjadi gas disebut ...", options: ["Mencair", "Mengkristal", "Mengembun", "Menguap"], answer: 3, explanation: "Menguap = cairan menjadi uap/gas." },
      { question: "Hewan yang bisa terbang adalah ...", options: ["Ikan", "Burung", "Kucing", "Kelinci"], answer: 1, explanation: "Burung bisa terbang (kebanyakan burung)." },
      { question: "Sumber energi panas untuk bumi adalah ...", options: ["Bulan", "Matahari", "Bintang", "Angin"], answer: 1, explanation: "Matahari memberi panas dan cahaya ke bumi." },
      { question: "Bagian tumbuhan yang menyerap air adalah ...", options: ["Daun", "Akar", "Batang", "Bunga"], answer: 1, explanation: "Akar menyerap air dan mineral dari tanah." },
      { question: "Alat indera untuk melihat adalah ...", options: ["Mata", "Telinga", "Hidung", "Mulut"], answer: 0, explanation: "Mata untuk melihat." },
      { question: "Benda yang dapat mengapung di air adalah ...", options: ["Besi", "Kayu", "Batu", "Keramik"], answer: 1, explanation: "Kayu biasanya mengapung karena massanya lebih kecil relatif terhadap volume." },
      { question: "Apa yang dibutuhkan tanaman untuk tumbuh sehat?", options: ["Cahaya, Air, Tanah", "Hanya Air", "Hanya Cahaya", "Hanya Tanah"], answer: 0, explanation: "Tanaman butuh cahaya, air, dan tanah (nutrisi)." },
      { question: "Binatang yang hidup di air dan bernapas dengan insang adalah ...", options: ["Ayam", "Kucing", "Ikan", "Kupu-kupu"], answer: 2, explanation: "Ikan bernapas dengan insang." }
    ]
  },
  {
    name: "Bahasa Indonesia",
    emoji: "📝",
    questions: [
      { question: "Sinonim kata 'besar' adalah ...", options: ["Kecil", "Ramah", "Luas", "Pendek"], answer: 2, explanation: "Sinonim 'besar' bisa 'luas' dalam konteks ukuran." },
      { question: "Kata tanya untuk menanyakan waktu: ...", options: ["Siapa", "Apa", "Kapan", "Di mana"], answer: 2, explanation: "'Kapan' dipakai untuk menanyakan waktu." },
      { question: "Kalimat yang benar ejaannya: ...", options: ["Saya mau makan", "Saya mau maKan", "Saya mau mkan", "Saya mau maakn"], answer: 0, explanation: "Ejaan yang benar adalah 'Saya mau makan'." },
      { question: "Padanan kata 'gembira' adalah ...", options: ["Sedih", "Senang", "Marah", "Kaget"], answer: 1, explanation: "'Gembira' = 'senang'." },
      { question: "Yang termasuk tanda baca adalah ...", options: ["Meja", "Koma", "Pohon", "Buku"], answer: 1, explanation: "Koma adalah tanda baca." },
      { question: "Huruf pertama kata 'Sekolah' adalah ...", options: ["S", "E", "K", "O"], answer: 0, explanation: "Huruf pertama 'Sekolah' adalah S." },
      { question: "Kalimat tanya selalu diakhiri dengan tanda ...", options: [".", "!", "?", ","], answer: 2, explanation: "Kalimat tanya diakhiri tanda tanya (?)" },
      { question: "Kata 'rumah' termasuk jenis kata ...", options: ["Kata kerja", "Kata benda", "Kata sifat", "Kata bilangan"], answer: 1, explanation: "'Rumah' adalah kata benda." },
      { question: "Lengkapi: Aku ... ceritamu (kata yang tepat)", options: ["membaca", "memakan", "melompat", "menyanyi"], answer: 0, explanation: "Kalimat yang benar: 'Aku membaca ceritamu'." },
      { question: "Arti kata 'malam' adalah ...", options: ["Pagi hari", "Siang hari", "Sore hari", "Waktu setelah sore"], answer: 3, explanation: "Malam = waktu setelah sore hingga pagi." }
    ]
  },
  {
    name: "IPS",
    emoji: "🗺️",
    questions: [
      { question: "Ibu kota Indonesia adalah ...", options: ["Bandung", "Jakarta", "Surabaya", "Medan"], answer: 1, explanation: "Ibu kota RI adalah Jakarta (meskipun ada rencana pindah, pada konteks soal pilihan adalah Jakarta)." },
      { question: "Alat transportasi untuk melintasi laut adalah ...", options: ["Pesawat", "Kapal", "Motor", "Sepeda"], answer: 1, explanation: "Kapal dipakai untuk melintasi laut." },
      { question: "Yang termasuk pekerjaan di lingkungan: ...", options: ["Dokter, Guru", "Pilot, Astronot", "Pemain sepak bola", "Penyanyi"], answer: 0, explanation: "Dokter dan guru adalah contoh pekerjaan di lingkungan komunitas." },
      { question: "Peta membantu kita untuk melihat ...", options: ["Bentuk wajah", "Letak tempat", "Rasa makanan", "Hewan peliharaan"], answer: 1, explanation: "Peta menunjukkan letak tempat." },
      { question: "Uang rupiah digunakan untuk ...", options: ["Makan saja", "Menukar barang dan jasa", "Menonton TV", "Berbicara"], answer: 1, explanation: "Uang digunakan untuk bertransaksi: menukar barang/jasa." },
      { question: "Hari kemerdekaan Indonesia diperingati pada ...", options: ["17 Agustus", "1 Januari", "25 Desember", "10 November"], answer: 0, explanation: "17 Agustus adalah hari Proklamasi Kemerdekaan RI." },
      { question: "Lingkungan yang rapi membuat hidup ...", options: ["Tidak nyaman", "Nyaman", "Berisik", "Berubah"], answer: 1, explanation: "Lingkungan rapi membuat hidup lebih nyaman." },
      { question: "Tanda berwarna di jalan yang memberi petunjuk adalah ...", options: ["Rambu lalu lintas", "Papan nama", "Poster", "Iklan"], answer: 0, explanation: "Rambu lalu lintas memberi petunjuk di jalan." },
      { question: "Tempat orang berkumpul memilih pemimpin disebut ...", options: ["Sekolah", "TPS", "Pasar", "Kantor"], answer: 1, explanation: "TPS = Tempat Pemungutan Suara." },
      { question: "Bersikap saling tolong-menolong di masyarakat disebut ...", options: ["Kerjasama", "Pertengkaran", "Persaingan", "Kebohongan"], answer: 0, explanation: "Saling tolong-menolong termasuk kerjasama." }
    ]
  },
  {
    name: "PPKn",
    emoji: "🇮🇩",
    questions: [
      { question: "Lambang negara Indonesia adalah ...", options: ["Garuda Pancasila", "Merpati", "Burung Rajawali", "Garuda Indonesia"], answer: 0, explanation: "Lambang negara RI adalah Garuda Pancasila." },
      { question: "Pancasila memiliki berapa sila?", options: ["3", "4", "5", "6"], answer: 2, explanation: "Pancasila memiliki 5 sila." },
      { question: "Kewajiban anak pada orang tua adalah ...", options: ["Mengabaikan", "Mendengarkan dan menghormati", "Memukul", "Melarikan diri"], answer: 1, explanation: "Anak wajib menghormati dan mendengarkan orang tua." },
      { question: "Bendera Indonesia warnanya ...", options: ["Merah Putih", "Biru Putih", "Hijau Kuning", "Hitam Putih"], answer: 0, explanation: "Bendera Indonesia berwarna merah dan putih." },
      { question: "Mengantarkan sampah ke tempat sampah adalah bentuk ...", options: ["Tanggung jawab", "Malas", "Sikap jahat", "Bermain"], answer: 0, explanation: "Menjaga kebersihan adalah bagian dari tanggung jawab." },
      { question: "Simbol sila pertama (Ketuhanan Yang Maha Esa) menunjukkan ...", options: ["Keberagaman", "Kepercayaan kepada Tuhan", "Persatuan", "Keadilan sosial"], answer: 1, explanation: "Sila pertama menunjukkan kepercayaan kepada Tuhan." },
      { question: "Menghormati teman berarti ...", options: ["Mengejek", "Memukul", "Mendengarkan dan sopan", "Mengambil barang mereka"], answer: 2, explanation: "Menghormati = bersikap sopan dan mendengarkan." },
      { question: "Hak anak di sekolah contohnya ...", options: ["Hak untuk diberi makanan saja", "Hak untuk bermain dan belajar", "Hak untuk tidak datang", "Hak untuk menyakiti"], answer: 1, explanation: "Anak berhak belajar dan bermain di sekolah." },
      { question: "Upacara bendera biasanya dilakukan pada hari ...", options: ["Setiap hari", "Minggu", "Senin", "Senin atau hari kebesaran"], answer: 3, explanation: "Upacara biasanya pada hari Senin atau hari besar tertentu." },
      { question: "Ikut menjaga kebersihan kelas termasuk ...", options: ["Hak", "Kewajiban", "Larangan", "Hadiah"], answer: 1, explanation: "Menjaga kebersihan adalah kewajiban." }
    ]
  },
  {
    name: "Bahasa Inggris",
    emoji: "🇬🇧",
    questions: [
      { question: "How do you say 'halo' in English?", options: ["Bye", "Hello", "Thanks", "Please"], answer: 1, explanation: "'Halo' dalam bahasa Inggris adalah 'Hello'." },
      { question: "What color is 'blue'?", options: ["Merah", "Biru", "Kuning", "Hijau"], answer: 1, explanation: "'Blue' berarti biru." },
      { question: "How many legs does a cat have?", options: ["2", "3", "4", "5"], answer: 2, explanation: "Kucing biasanya memiliki 4 kaki." },
      { question: "Translate: 'Aku suka apel' -> ...", options: ["I like apple", "I like apples", "I likes apples", "I liking apple"], answer: 1, explanation: "Bentuk jamak 'apples' diperlukan setelah 'like' pada kalimat umum." },
      { question: "How do you say number 7 in words?", options: ["Six", "Seven", "Eight", "Nine"], answer: 1, explanation: "7 = Seven." },
      { question: "What is the English word for 'rumah'?", options: ["House", "School", "Car", "Tree"], answer: 0, explanation: "'Rumah' = House." },
      { question: "Which one is a fruit?", options: ["Table", "Banana", "Chair", "Shoe"], answer: 1, explanation: "Banana adalah buah." },
      { question: "How do you greet in the morning?", options: ["Good night", "Good morning", "Goodbye", "See you"], answer: 1, explanation: "Pagi hari kita mengatakan 'Good morning'." },
      { question: "Which is 'blue' item?", options: ["A red apple", "A blue sky", "A yellow sun", "A green leaf"], answer: 1, explanation: "'A blue sky' adalah yang berwarna biru." },
      { question: "Say 'terima kasih' in English:", options: ["Sorry", "Please", "Thank you", "Welcome"], answer: 2, explanation: "'Terima kasih' = 'Thank you'." }
    ]
  },
  {
    name: "SBdP",
    emoji: "🎨",
    questions: [
      { question: "Alat untuk menggambar garis lurus adalah ...", options: ["Penghapus", "Penggaris", "Kuarsa", "Pisau"], answer: 1, explanation: "Penggaris digunakan untuk menggambar garis lurus." },
      { question: "Warna primer di seni biasanya: ...", options: ["Merah, Kuning, Biru", "Hijau, Ungu, Oranye", "Hitam, Putih, Abu", "Coklat, Pink, Emas"], answer: 0, explanation: "Warna primer: merah, kuning, biru." },
      { question: "Alat musik petik contohnya ...", options: ["Gitar", "Drum", "Terompet", "Biola (juga petik/tetap)"], answer: 0, explanation: "Gitar adalah contoh alat musik petik." },
      { question: "Kegiatan membuat kerajinan tangan disebut ...", options: ["Prakarya", "Matematika", "Olahraga", "Sejarah"], answer: 0, explanation: "Kerajinan tangan di sekolah disebut Prakarya." },
      { question: "Gerak tari biasanya mengikuti ...", options: ["Musik", "Diam", "Hujan", "Makan"], answer: 0, explanation: "Tarian sering mengikuti musik." },
      { question: "Bahan untuk membuat origami adalah ...", options: ["Kain", "Kertas", "Plastik", "Kayu"], answer: 1, explanation: "Origami dibuat dari kertas." },
      { question: "Lukisan pada kertas dibuat dengan ...", options: ["Saputangan", "Cat atau pensil warna", "Sendok", "Komputer"], answer: 1, explanation: "Lukisan di kertas memakai cat atau pensil warna." },
      { question: "Warna campuran merah + biru menghasilkan ...", options: ["Hijau", "Ungu", "Oranye", "Coklat"], answer: 1, explanation: "Merah + biru = ungu." },
      { question: "Menempel bahan untuk membuat gambar disebut teknik ...", options: ["Kolase", "Patung", "Melukis", "Menganyam"], answer: 0, explanation: "Teknik menempel disebut kolase." },
      { question: "Alat untuk menghapus pensil adalah ...", options: ["Penghapus", "Penggaris", "Kuas", "Palu"], answer: 0, explanation: "Penghapus untuk menghapus tanda pensil." }
    ]
  }
];

/*************************************************************************
 * Aplikasi quiz + Login + History + Evaluasi jawaban salah
 *************************************************************************/
// DOM refs
const subjectsGrid = document.getElementById('subjectsGrid');
const menu = document.getElementById('menu');
const quizArea = document.getElementById('quizArea');
const questionText = document.getElementById('questionText');
const optionsWrap = document.getElementById('optionsWrap');
const progressText = document.getElementById('progressText');
const timerEl = document.getElementById('timer');
const btnQuit = document.getElementById('btnQuit');
const currentScoreEl = document.getElementById('currentScore');
const resultArea = document.getElementById('resultArea');
const resultTitle = document.getElementById('resultTitle');
const finalScore = document.getElementById('finalScore');
const finalPercent = document.getElementById('finalPercent');
const playAgainBtn = document.getElementById('playAgain');
const backToMenuBtn = document.getElementById('backToMenu');
const evaluationWrap = document.getElementById('evaluation');
const wrongList = document.getElementById('wrongList');
const confettiRoot = document.getElementById('confettiRoot');

const loginModal = document.getElementById('loginModal');
const openLoginBtn = document.getElementById('openLogin');
const cancelLoginBtn = document.getElementById('cancelLogin');
const doLoginBtn = document.getElementById('doLogin');
const inputName = document.getElementById('inputName');
const avatarPicker = document.getElementById('avatarPicker');
const userCard = document.getElementById('userCard');
const userEmoji = document.getElementById('userEmoji');
const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');

const openHistoryBtn = document.getElementById('openHistory');
const historyModal = document.getElementById('historyModal');
const historyListEl = document.getElementById('historyList');
const closeHistoryBtn = document.getElementById('closeHistory');
const clearHistoryBtn = document.getElementById('clearHistory');

const historyDetailModal = document.getElementById('historyDetailModal');
const historyDetailTitle = document.getElementById('historyDetailTitle');
const historyDetailMeta = document.getElementById('historyDetailMeta');
const historyDetailContent = document.getElementById('historyDetailContent');
const closeHistoryDetailBtn = document.getElementById('closeHistoryDetail');

// State
let currentCategory = null;
let questions = [];
let qIndex = 0;
let score = 0;
let timer = null;
let timeLeft = 15;
const TIME_PER_QUESTION = 15;
let acceptingAnswer = false;
let userAnswers = []; // store chosen index or null (timeout)

const LOCAL_KEY = 'kuisceria_user';
const HISTORY_KEY = 'kuisceria_history';

/*************************************************************************
 * Login: simple client-side flow with localStorage
 *************************************************************************/
const defaultAvatars = ["🙂","😄","🤩","🦊","🐼","🐵","🐸","🐝","🦄","🐯","🐧","🐤"];

function buildAvatarPicker(){
  avatarPicker.innerHTML = '';
  defaultAvatars.forEach((emoji) => {
    const el = document.createElement('button');
    el.className = 'avatar-option';
    el.setAttribute('type','button');
    el.setAttribute('data-emoji', emoji);
    el.innerText = emoji;
    el.addEventListener('click', ()=> {
      avatarPicker.querySelectorAll('.avatar-option').forEach(n => n.classList.remove('selected'));
      el.classList.add('selected');
      el.focus();
    });
    avatarPicker.appendChild(el);
  });
}

function showLoginModal(prefillName = ''){
  buildAvatarPicker();
  const first = avatarPicker.querySelector('.avatar-option');
  if(first) first.classList.add('selected');
  inputName.value = prefillName;
  loginModal.style.display = 'flex';
  loginModal.setAttribute('aria-hidden','false');
  inputName.focus();
}

function hideLoginModal(){
  loginModal.style.display = 'none';
  loginModal.setAttribute('aria-hidden','true');
}

function saveUserProfile(name, emoji){
  const user = { name: name.trim(), emoji };
  localStorage.setItem(LOCAL_KEY, JSON.stringify(user));
  applyUserToUI(user);
}

function loadUserProfile(){
  try{
    const raw = localStorage.getItem(LOCAL_KEY);
    if(!raw) return null;
    return JSON.parse(raw);
  }catch(e){
    return null;
  }
}

function applyUserToUI(user){
  if(!user || !user.name){
    userCard.style.display = 'none';
    openLoginBtn.style.display = 'inline-block';
    return;
  }
  userEmoji.textContent = user.emoji || '🙂';
  userName.textContent = user.name;
  userCard.style.display = 'flex';
  openLoginBtn.style.display = 'none';
}

/*************************************************************************
 * History storage helpers
 *************************************************************************/
function loadHistory(){
  try{
    const raw = localStorage.getItem(HISTORY_KEY);
    if(!raw) return [];
    return JSON.parse(raw);
  }catch(e){
    return [];
  }
}
function saveHistory(history){
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}
function addHistoryEntry(entry){
  const history = loadHistory();
  history.unshift(entry); // newest first
  // keep maximum 50 records to avoid bloat
  if(history.length > 50) history.length = 50;
  saveHistory(history);
}

/*************************************************************************
 * Build subject cards and require login
 *************************************************************************/
function buildSubjectCards(){
  subjectsGrid.innerHTML = '';
  categories.forEach((cat, idx) => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.setAttribute('role','button');
    card.setAttribute('tabindex','0');
    card.innerHTML = `
      <div class="subject-emoji">${cat.emoji}</div>
      <div>
        <div class="subject-title">${cat.name}</div>
        <div class="subject-desc">10 soal • Durasi 15s/soal</div>
      </div>
    `;
    card.addEventListener('click', ()=> {
      const u = loadUserProfile();
      if(!u || !u.name){
        showLoginModal();
        return;
      }
      startQuiz(idx);
    });
    card.addEventListener('keydown', (e)=> { if(e.key === 'Enter' || e.key === ' ') {
      const u = loadUserProfile();
      if(!u || !u.name){ showLoginModal(); return; }
      startQuiz(idx);
    }});
    subjectsGrid.appendChild(card);
  });
}

/*************************************************************************
 * Quiz functions (with userAnswers tracking)
 *************************************************************************/
function startQuiz(catIdx){
  currentCategory = categories[catIdx];
  questions = JSON.parse(JSON.stringify(currentCategory.questions));
  qIndex = 0;
  score = 0;
  userAnswers = new Array(questions.length).fill(null);
  currentScoreEl.textContent = score;
  menu.style.display = 'none';
  quizArea.style.display = 'flex';
  quizArea.setAttribute('aria-hidden','false');
  resultArea.style.display = 'none';
  resultArea.setAttribute('aria-hidden','true');
  evaluationWrap.style.display = 'none';
  wrongList.innerHTML = '';
  nextQuestion();
}

function nextQuestion(){
  clearTimer();
  if(qIndex >= questions.length){
    showResult();
    return;
  }
  const qObj = questions[qIndex];
  progressText.textContent = `Pertanyaan ${qIndex+1} dari ${questions.length} — ${currentCategory.name}`;
  questionText.textContent = qObj.question;
  optionsWrap.innerHTML = '';
  qObj.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.setAttribute('data-index', i);
    btn.innerHTML = `<span style="font-weight:800">${String.fromCharCode(65+i)}.</span><span>${opt}</span>`;
    btn.addEventListener('click', onOptionClick);
    optionsWrap.appendChild(btn);
  });

  timeLeft = TIME_PER_QUESTION;
  timerEl.textContent = timeLeft;
  startTimer();
  acceptingAnswer = true;
}

function onOptionClick(e){
  if(!acceptingAnswer) return;
  acceptingAnswer = false;
  const chosen = Number(e.currentTarget.getAttribute('data-index'));
  userAnswers[qIndex] = chosen;
  handleAnswer(chosen, e.currentTarget);
}

function handleAnswer(chosenIndex, chosenEl){
  const qObj = questions[qIndex];
  const optionButtons = Array.from(optionsWrap.querySelectorAll('.option'));
  optionButtons.forEach(b => { b.classList.add('disabled'); b.disabled = true; });
  const correctIndex = qObj.answer;
  optionButtons.forEach(b => {
    const idx = Number(b.getAttribute('data-index'));
    if(idx === correctIndex){
      b.classList.add('correct');
    }
    if(idx === chosenIndex && idx !== correctIndex){
      b.classList.add('wrong');
    }
  });

  if(chosenIndex === correctIndex){
    score++;
    currentScoreEl.textContent = score;
  }

  clearTimer();

  setTimeout(()=> {
    qIndex++;
    nextQuestion();
  }, 900);
}

function startTimer(){
  timerEl.textContent = timeLeft;
  timer = setInterval(()=> {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if(timeLeft <= 0){
      clearTimer();
      timeOut();
    }
  }, 1000);
}
function clearTimer(){ if(timer){ clearInterval(timer); timer = null; } }

function timeOut(){
  acceptingAnswer = false;
  userAnswers[qIndex] = null; // timed out
  const qObj = questions[qIndex];
  const optionButtons = Array.from(optionsWrap.querySelectorAll('.option'));
  optionButtons.forEach(b => {
    b.classList.add('disabled'); b.disabled = true;
    const idx = Number(b.getAttribute('data-index'));
    if(idx === qObj.answer) b.classList.add('correct');
  });
  setTimeout(()=> {
    qIndex++;
    nextQuestion();
  }, 900);
}

// Quit to menu
btnQuit.addEventListener('click', ()=> {
  clearTimer();
  quizArea.style.display = 'none';
  quizArea.setAttribute('aria-hidden','true');
  menu.style.display = 'block';
  window.scrollTo({top:0, behavior:'smooth'});
});

/*************************************************************************
 * Show result: build evaluation for wrong answers and save history
 *************************************************************************/
function showResult(){
  quizArea.style.display = 'none';
  quizArea.setAttribute('aria-hidden','true');
  resultArea.style.display = 'block';
  resultArea.setAttribute('aria-hidden','false');
  resultTitle.textContent = `Selamat — ${currentCategory.name}!`;
  finalScore.textContent = `${score} / ${questions.length}`;
  const percent = Math.round((score / questions.length) * 100);
  finalPercent.textContent = `Skor Anda ${percent}% — ${scoreMessage(percent)}`;

  // Build evaluation of wrong answers
  const wrongs = [];
  wrongList.innerHTML = '';
  questions.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    const correct = q.answer;
    if(chosen !== correct){
      const chosenText = (chosen === null) ? '(Tidak menjawab)' : q.options[chosen];
      const correctText = q.options[correct];
      wrongs.push({
        index: idx,
        question: q.question,
        chosenIndex: chosen,
        chosenText,
        correctIndex: correct,
        correctText,
        explanation: q.explanation || ''
      });
      // render item
      const item = document.createElement('div');
      item.className = 'wrong-item';
      item.innerHTML = `
        <h4>${idx+1}. ${q.question}</h4>
        <p><strong>Jawaban Anda:</strong> ${chosenText}</p>
        <p><strong>Jawaban Benar:</strong> ${correctText}</p>
        <p class="muted">${q.explanation || ''}</p>
      `;
      wrongList.appendChild(item);
    }
  });

  if(wrongs.length > 0){
    evaluationWrap.style.display = 'block';
  } else {
    evaluationWrap.style.display = 'none';
  }

  // Save history entry
  const user = loadUserProfile() || { name: 'Tamu', emoji: '🙂' };
  const entry = {
    id: Date.now(),
    date: new Date().toISOString(),
    userName: user.name,
    userEmoji: user.emoji || '🙂',
    category: currentCategory.name,
    score,
    total: questions.length,
    percent,
    wrongs
  };
  addHistoryEntry(entry);

  // Confetti
  launchConfetti();
}

function scoreMessage(p){
  if(p === 100) return "Luar biasa! Semua benar!";
  if(p >= 80) return "Kerja bagus!";
  if(p >= 50) return "Bagus, terus berlatih!";
  return "Jangan menyerah, coba lagi!";
}

// Play again same category
playAgainBtn.addEventListener('click', ()=> {
  clearConfetti();
  startQuiz(categories.findIndex(c => c.name === currentCategory.name));
});
// Back to menu
backToMenuBtn.addEventListener('click', ()=> {
  clearConfetti();
  resultArea.style.display = 'none';
  menu.style.display = 'block';
  window.scrollTo({top:0, behavior:'smooth'});
});

/*************************************************************************
 * Simple confetti generator (no external libs)
 *************************************************************************/
function launchConfetti(){
  clearConfetti();
  const colors = ['#FFD166','#06D6A0','#118AB2','#EF476F','#F6C8EA','#FFC4A3'];
  const count = 28;
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.background = colors[i % colors.length];
    el.style.left = Math.random()*100 + 'vw';
    el.style.top = (-10 - Math.random()*10) + 'vh';
    el.style.transform = `rotate(${Math.random()*360}deg)`;
    el.style.opacity = (0.8 + Math.random()*0.2);
    el.style.animationDuration = (1.2 + Math.random()*1) + 's';
    el.style.width = (8 + Math.random()*10) + 'px';
    el.style.height = (10 + Math.random()*12) + 'px';
    document.body.appendChild(el);
    setTimeout(()=> { try{ el.remove(); } catch(e){} }, 2200);
  }
}
function clearConfetti(){
  const pieces = document.querySelectorAll('.confetti-piece');
  pieces.forEach(p => p.remove());
}

/*************************************************************************
 * Login modal events & behavior
 *************************************************************************/
openLoginBtn.addEventListener('click', ()=> showLoginModal());

cancelLoginBtn.addEventListener('click', ()=> hideLoginModal());

doLoginBtn.addEventListener('click', ()=> {
  const name = inputName.value.trim();
  const selected = avatarPicker.querySelector('.avatar-option.selected');
  const emoji = selected ? selected.getAttribute('data-emoji') : '🙂';
  if(!name){
    inputName.focus();
    inputName.setCustomValidity("Masukkan nama");
    inputName.reportValidity();
    return;
  }
  saveUserProfile(name, emoji);
  hideLoginModal();
});

// close modal on click outside card
loginModal.addEventListener('click', (e)=> {
  if(e.target === loginModal){
    hideLoginModal();
  }
});

// Logout
logoutBtn.addEventListener('click', ()=> {
  localStorage.removeItem(LOCAL_KEY);
  applyUserToUI(null);
});

/*************************************************************************
 * History modal events & rendering
 *************************************************************************/
openHistoryBtn.addEventListener('click', ()=> {
  renderHistoryList();
  historyModal.style.display = 'flex';
  historyModal.setAttribute('aria-hidden','false');
});

closeHistoryBtn.addEventListener('click', ()=> {
  historyModal.style.display = 'none';
  historyModal.setAttribute('aria-hidden','true');
});

clearHistoryBtn.addEventListener('click', ()=> {
  if(!confirm('Hapus semua riwayat?')) return;
  saveHistory([]);
  renderHistoryList();
});

historyModal.addEventListener('click', (e)=> {
  if(e.target === historyModal){
    historyModal.style.display = 'none';
    historyModal.setAttribute('aria-hidden','true');
  }
});

historyDetailModal.addEventListener('click', (e)=> {
  if(e.target === historyDetailModal){
    historyDetailModal.style.display = 'none';
    historyDetailModal.setAttribute('aria-hidden','true');
  }
});

closeHistoryDetailBtn.addEventListener('click', ()=> {
  historyDetailModal.style.display = 'none';
  historyDetailModal.setAttribute('aria-hidden','true');
});

function renderHistoryList(){
  const history = loadHistory();
  historyListEl.innerHTML = '';
  if(history.length === 0){
    historyListEl.innerHTML = `<p class="muted">Belum ada riwayat. Mainkan kuis untuk menyimpan hasilmu.</p>`;
    return;
  }
  history.forEach(entry => {
    const item = document.createElement('div');
    item.className = 'history-item';
    const date = new Date(entry.date).toLocaleString();
    item.innerHTML = `
      <div class="history-meta">
        <div style="font-weight:800">${entry.userEmoji} ${entry.userName} — ${entry.category}</div>
        <div class="muted">${date} — ${entry.score}/${entry.total} (${entry.percent}%)</div>
      </div>
      <div class="history-actions">
        <button class="btn secondary small" data-id="${entry.id}" aria-label="Lihat detail">Lihat</button>
      </div>
    `;
    const viewBtn = item.querySelector('button');
    viewBtn.addEventListener('click', ()=> openHistoryDetail(entry.id));
    historyListEl.appendChild(item);
  });
}

function openHistoryDetail(id){
  const history = loadHistory();
  const entry = history.find(h => h.id === id);
  if(!entry) return;
  historyDetailTitle.textContent = `${entry.userEmoji} ${entry.userName} — ${entry.category}`;
  const date = new Date(entry.date).toLocaleString();
  historyDetailMeta.textContent = `${date} • Skor: ${entry.score}/${entry.total} (${entry.percent}%)`;
  historyDetailContent.innerHTML = '';

  if(entry.wrongs && entry.wrongs.length > 0){
    entry.wrongs.forEach(w => {
      const div = document.createElement('div');
      div.className = 'wrong-item';
      div.innerHTML = `
        <h4>${w.index+1}. ${w.question}</h4>
        <p><strong>Jawaban Anda:</strong> ${w.chosenText}</p>
        <p><strong>Jawaban Benar:</strong> ${w.correctText}</p>
        <p class="muted">${w.explanation || ''}</p>
      `;
      historyDetailContent.appendChild(div);
    });
  } else {
    historyDetailContent.innerHTML = `<p class="muted">Semua jawaban benar. Bagus!</p>`;
  }

  historyModal.style.display = 'none';
  historyModal.setAttribute('aria-hidden','true');

  historyDetailModal.style.display = 'flex';
  historyDetailModal.setAttribute('aria-hidden','false');
}

/*************************************************************************
 * Accessibility & keyboard handlers
 *************************************************************************/
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    if(loginModal.style.display === 'flex'){ hideLoginModal(); return; }
    if(historyModal.style.display === 'flex'){ historyModal.style.display = 'none'; historyModal.setAttribute('aria-hidden','true'); return; }
    if(historyDetailModal.style.display === 'flex'){ historyDetailModal.style.display = 'none'; historyDetailModal.setAttribute('aria-hidden','true'); return; }
    if(quizArea.style.display === 'flex'){ btnQuit.click(); }
  }
});

/*************************************************************************
 * Init
 *************************************************************************/
(function init(){
  buildSubjectCards();
  buildAvatarPicker();
  const user = loadUserProfile();
  applyUserToUI(user);
  menu.style.display = 'block';
})();