// 지난 호(editions/*.js)를 모아 archive.js를 만듭니다. 사용법: node build.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'editions');
const load = f => { const w = {}; new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(w); return w.EDITION; };

const CATS = ['KOICA', '한국·파라과이', '정치·외교', '경제·금융', '보건·교육·사회', '인프라·디지털', '공여기관', '생활·일정'];
const rules = [
  ['KOICA', /koica|코이카|봉사단|연수생/i],
  ['한국·파라과이', /한국|한-파|한·파|corea|korea|ksp|edcf|대사관/i],
  ['공여기관', /jica|bid|idb|세계은행|world bank|eu |유럽연합|pnud|undp|paho|범미보건|caf|공여/i],
  ['생활·일정', /공휴일|연휴|파업|날씨|폭염|폭우|경보|축제|생활|일정|교통 통제/i],
  ['보건·교육·사회', /보건|의료|병원|뎅기|감염|교육|학교|대학|사회|복지|mec|ips/i],
  ['인프라·디지털', /도로|철도|교통|인프라|회랑|digital|디지털|mitic|전자정부|에너지|이타이푸|수력|ict/i],
  ['경제·금융', /경제|금융|은행|예금|중앙은행|bcp|재정|예산|수출|무역|통상|관세|쿼터|쇠고기|투자|물가/i],
  ['정치·외교', /정치|외교|대통령|장관|각료|인사|상원|하원|의회|선거|탄핵|메르코수르|mercosur/i]
];
const catOf = it => {
  if (it.cat && CATS.includes(it.cat)) return it.cat;
  const t = [it.tag, it.title].join(' ');
  for (const [c, re] of rules) if (re.test(it.tag || '')) return c;
  for (const [c, re] of rules) if (re.test(t)) return c;
  return '정치·외교';
};

const files = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.js$/.test(f)).sort();
const issues = files.map(f => {
  const E = load(f);
  const news = [];
  if (E.lead) news.push({ kind: 'lead', tag: E.lead.tag, cat: E.lead.cat, date: E.lead.date, title: E.lead.title, summary: E.lead.summary, url: (E.lead.sources || [])[0]?.url, src: (E.lead.sources || [])[0]?.name });
  (E.briefs || []).forEach(b => news.push({ kind: 'brief', tag: b.tag, cat: b.cat, date: b.date, title: b.title, summary: b.summary, url: b.source?.url, src: b.source?.name }));
  news.forEach(n => n.cat = catOf(n));
  return {
    issue: E.issue, date: E.date, note: E.note || '',
    news,
    context: (E.context || []).map(c => ({ title: c.title, text: c.text, url: c.source?.url, src: c.source?.name })),
    theme: E.phrases?.theme || '',
    phrases: (E.phrases?.items || []).map(p => ({ es: p.es, en: p.en, ko: p.ko, when: p.when, kind: p.kind || '' })),
    guarani: E.guarani ? { word: E.guarani.word, meaning: E.guarani.meaning } : null
  };
}).reverse();

// 표현 DB: 모든 호의 오늘의 표현 + 각 호 review 에 남은 표현(원문 호가 없는 날짜 포함)을 문장 단위로 합침
const db = new Map(), themeOf = {}, guaDb = new Map();
files.forEach(f => {
  const E = load(f);
  themeOf[E.date] = E.phrases?.theme || '';
  if (E.guarani && !guaDb.has(E.guarani.word)) guaDb.set(E.guarani.word, { word: E.guarani.word, say: E.guarani.say, meaning: E.guarani.meaning, d: E.date });
  (E.phrases?.items || []).forEach(p => db.set(p.es, { es: p.es, en: p.en, ko: p.ko, when: p.when, tip: p.tip || '', kind: p.kind || '', d: E.date }));
});
files.forEach(f => (load(f).review || []).forEach(p => { if (p && p.es && !db.has(p.es)) db.set(p.es, { es: p.es, en: p.en, ko: p.ko, when: p.when, tip: p.tip || '', kind: p.kind || '', d: p.d || '' }); }));
const dbList = [...db.values()].map(p => ({ ...p, theme: themeOf[p.d] || '' })).sort((a, b) => (b.d || '').localeCompare(a.d || ''));

fs.writeFileSync(path.join(__dirname, 'archive.js'), 'window.ARCHIVE = ' + JSON.stringify({ cats: CATS, issues, db: dbList, gua: [...guaDb.values()].reverse() }, null, 1) + ';\n');
// 최신 호를 edition.js로 복사 (index.html 기본 표시용)
if (files.length) fs.copyFileSync(path.join(dir, files[files.length - 1]), path.join(__dirname, 'edition.js'));
console.log('archive.js: ' + issues.length + '개 호, 최신 ' + (issues[0]?.date || '-'));
