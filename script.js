const translations = {
  zh: {
    navAbout:'關於', navWorks:'經歷', navContact:'聯絡', heroEyebrow:'TAIPEI · TAIWAN / MEDICAL STUDENT', heroName1:'林沅鋒', heroName2:'Yuan Fong.', heroDescription:'安靜觀察世界，也在熟悉之後，真誠地與人靠近。', heroCta:'開始對話', heroMore:'認識更多 ↓', cardRole:'醫學生／安靜的探索者', cardStatus:'北醫醫學系一年級', scroll:'向下探索',
    aboutEyebrow:'01 / 關於我', aboutTitle:'慢慢熟悉以後，<br />就是很好的朋友。', aboutCopy:'我是沅鋒，臺北醫學大學醫學系一年級學生。面對陌生環境時，我習慣先安靜觀察；熟悉以後，喜歡用真誠的對話與人相處。', fact1:'醫學系第一年', fact2:'高中科展經驗', fact3:'數學能力競賽參與',
    worksEyebrow:'02 / 學習軌跡', worksTitle:'從好奇出發的<br />幾個小篇章。', work1Label:'現在進行式', work1Title:'醫學系新生生活', work1Text:'在實驗室、講堂與自習室之間，建立紮實的基礎，也練習和龐大的知識和平相處。', work2Label:'高中科學展覽', work2Title:'把問題做成實驗', work2Text:'從發想題目、設計實驗到整理成果，學會在反覆嘗試裡找到答案，也享受與夥伴合作的過程。', work3Label:'數學能力競賽', work3Title:'在推理中保持專注', work3Text:'喜歡數學清晰的邏輯感；每一次解題，都是耐心拆解問題、一步步靠近答案的練習。', days:'步',
    interestsEyebrow:'03 / 課堂以外', interestsTitle:'安靜的時間裡，<br />我喜歡走進故事。', interest1:'日本動畫', interest2:'小說閱讀', interest3:'電影欣賞', interest4:'探索新故事', contactEyebrow:'04 / 保持聯繫', contactTitle:'如果剛好有話想說，<br /><em>很高興認識你。</em>', contactLocation:'就讀於臺北醫學大學，現居台北。', footer:'安靜地前行，也真誠地相遇'
  },
  en: {
    navAbout:'ABOUT', navWorks:'EXPERIENCE', navContact:'CONTACT', heroEyebrow:'TAIPEI · TAIWAN / MEDICAL STUDENT', heroName1:'Yuan Fong', heroName2:'Lin.', heroDescription:'Quietly observing the world, then connecting with sincerity once I feel at home.', heroCta:'Start a conversation', heroMore:'Discover more ↓', cardRole:'Medical student / Quiet explorer', cardStatus:'First-year, TMU School of Medicine', scroll:'SCROLL TO EXPLORE',
    aboutEyebrow:'01 / ABOUT ME', aboutTitle:'Take a little time,<br />and we’ll get along well.', aboutCopy:'I am Yuan Fong, a first-year medical student at Taipei Medical University. In unfamiliar places, I tend to observe quietly at first. Once I settle in, I enjoy building genuine connections through conversation.', fact1:'first year of medicine', fact2:'high-school science fair', fact3:'math competition experience',
    worksEyebrow:'02 / LEARNING PATH', worksTitle:'A few chapters<br />born from curiosity.', work1Label:'IN PROGRESS', work1Title:'First-year Medical Life', work1Text:'Between labs, lecture halls, and study rooms, I am building strong foundations and learning to make peace with a vast body of knowledge.', work2Label:'HIGH-SCHOOL SCIENCE FAIR', work2Title:'Turning Questions into Experiments', work2Text:'From finding a topic to designing experiments and sharing results, I learned to find answers through iteration and teamwork.', work3Label:'MATHEMATICS COMPETITIONS', work3Title:'Focus Through Reasoning', work3Text:'I enjoy the clean logic of mathematics. Every problem is an exercise in patience, breaking things down, and moving step by step toward an answer.', days:'STEPS',
    interestsEyebrow:'03 / OFF CAMPUS', interestsTitle:'In quiet moments,<br />I like entering stories.', interest1:'Japanese anime', interest2:'Novels', interest3:'Films', interest4:'New stories', contactEyebrow:'04 / LET\'S CONNECT', contactTitle:'If you have something to share,<br /><em>it’s nice to meet you.</em>', contactLocation:'Studying at Taipei Medical University, based in Taipei.', footer:'QUIETLY MOVING FORWARD, SINCERELY CONNECTING'
  }
};

let language = localStorage.getItem('yt-language') || 'zh';
const languageButton = document.querySelector('#languageToggle');
function setLanguage(lang) {
  language = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => el.innerHTML = translations[lang][el.dataset.i18n]);
  languageButton.textContent = lang === 'zh' ? 'EN' : '中';
  localStorage.setItem('yt-language', lang);
}
setLanguage(language);
languageButton.addEventListener('click', () => {
  setLanguage(language === 'zh' ? 'en' : 'zh');
  if (window.gsap) gsap.fromTo('[data-i18n]', {opacity:.2, y:7}, {opacity:1, y:0, duration:.45, stagger:.012});
});

const themeButton = document.querySelector('#themeToggle');
if (localStorage.getItem('yt-theme') === 'light') document.documentElement.classList.add('light');
themeButton.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  const light = document.documentElement.classList.contains('light');
  themeButton.querySelector('span').textContent = light ? '◐' : '☼';
  localStorage.setItem('yt-theme', light ? 'light' : 'dark');
});

document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    gsap.to(el, {x:(e.clientX-r.left-r.width/2)*.16, y:(e.clientY-r.top-r.height/2)*.16, duration:.35, ease:'power2.out'});
  });
  el.addEventListener('mouseleave', () => gsap.to(el, {x:0, y:0, duration:.6, ease:'elastic.out(1,.35)'}));
});
window.addEventListener('pointermove', e => gsap.to('.cursor-glow', {x:e.clientX, y:e.clientY, duration:.8, ease:'power2.out'}));

if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline({defaults:{ease:'power4.out'}})
    .from('.site-header', {y:-30, opacity:0, duration:.8})
    .from('.reveal-line', {y:130, opacity:0, stagger:.12, duration:1.15}, '-=.35')
    .from('.hero-copy .reveal', {y:22, opacity:0, stagger:.12, duration:.7}, '-=.55')
    .from('.hero-art', {scale:.8, opacity:0, rotate:-8, duration:1.25}, '-=1');
  gsap.utils.toArray('.section-heading, .large-copy, .fact-grid, .timeline-item, .interest, .contact > *').forEach(el => gsap.from(el, {scrollTrigger:{trigger:el, start:'top 88%'}, y:38, opacity:0, duration:.8, ease:'power3.out'}));
  gsap.to('.sphere', {scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:1}, y:140, rotate:120});
}
