{
/* ---------- English strings (Hebrew lives in the HTML) ---------- */
const EN = {
  menu: 'Menu', sideSub: 'Digital brand guideline',
  heroTitle: 'Brand Guideline', heroLead: 'Everything you need to work with the Ambar brand: logo, colors, typography, icons, imagery, presentation templates and downloadable files.',
  logoT: 'Logo', logoL: 'The Ambar logo has two parts: the symbol, born from three silos, and the company name. It comes in Hebrew and English, in horizontal and vertical layouts.',
  markT: 'The symbol: from silo to mark', markL: 'Three silos, a familiar sight on every farm, became a simple graphic shape and then a symbol. The diagonal cuts give it movement and a forward direction.',
  primT: 'Primary logo', consT: 'Logo construction', consL: 'The logo is built on a grid of horizontal lines and identical diagonal angles shared by the letters and the symbol. Do not change the proportions between the parts.',
  libT: 'Logo library and color versions', libL: 'Choose a layout. Each version downloads as SVG for digital work and as a transparent PNG. The original AI files (including CMYK for print) are in the download packages.',
  colT: 'Colors', colL: 'Ambar\u2019s palette comes from the field: the yellow of sunflowers and corn, the green of crops and pasture. Yellow and green are the main colors, supported by three secondary colors.',
  colSpecT: 'Color values', colCopy: 'Click a row to copy its value.', colUseT: 'Recommended combinations', colUseL: 'The logo and text appear on backgrounds from the palette only. These are the combinations the brand book uses:',
  typT: 'Typography', typL: 'Ambar\u2019s typeface is Almoni (Almoni ML v5 AAA) by the AlefAlefAlef foundry. It is used for both Hebrew and English, keeping one voice across languages.',
  typFam: 'Hebrew and English · Light, Regular, Bold', wtT: 'Weights', hierT: 'Hierarchy', hierL: 'Headlines in Bold, running text in Regular or Light. The brand book itself also uses the family\u2019s Medium and Black weights.',
  tzarT: 'Almoni Tzar (condensed)', tzarL: 'A condensed Hebrew-only version of Almoni for long headlines and tight spaces. It has no Latin letters.',
  fontNote: 'The typeface is licensed. To order a license:',
  icoT: 'Icons', icoL: 'A line style with an even stroke, rounded corners, yellow fill and dark green outline. The wheat ear repeats as a motif across the family.', icoHint: 'Click an icon to download it as SVG.',
  proT: 'Brand promise', proL: '\u201cGedolim gam bapratim haktanim\u201d \u2013 big, even in the small details. Ambar is Israel\u2019s largest producer of livestock feed, and still cares about every detail: raw materials, nutrition and service.',
  proTr: 'The promise exists in Hebrew only. Working translation: \u201cBig, even in the small details.\u201d', proBgT: 'On palette backgrounds', dlPromise: 'Download brand promise (SVG)',
  imgT: 'Brand imagery', imgL: 'Warm macro photography of sunflower, wheat and corn in yellow and golden tones. The photo always sits on one side, with text on a clean area on the other.',
  imgYT: 'Full yellow', imgWT: 'Fade to white, with logo', imgRawT: 'The photographs', dlImages: 'Download photographs (JPG)',
  grT: 'Graphic element', grL: 'The farm line: silos, a feed truck, hay bales, a tractor, houses and trees on flowing field lines. It sits at the bottom of slides, documents and envelopes, telling the story from field to farm.',
  grUse: 'The line appears in green, dark green or light green, depending on the background. A thin, reduced version is used at the bottom of content slides.', dlGraphic: 'Download graphic elements',
  appT: 'Applications', appL: 'How the brand looks in the world: stationery, envelopes, email signature and vehicle branding.',
  a1: 'Letterhead and business cards', a1d: 'A4 letterhead (21×29.7 cm) with the farm line at the bottom. Two-sided business card: white with details, and green with the brand promise or the English logo.',
  a2: 'Envelopes', a2d: 'Three sizes: 11×23, 18×25 and 24×34 cm. Logo in the top corner, contact details and the farm line at the bottom.',
  a3: 'Email signature', a3d: 'Name and title in green, contact details and website, with the logo below.',
  a4: 'Car sticker', a4d: 'On light cars: the full-color logo. On dark cars: the yellow version, which keeps contrast.',
  pptT: 'Presentation templates', pptL: 'Official PowerPoint templates in Hebrew and English: cover slides with brand imagery, content slides, section dividers and a closing slide.',
  tipsT: 'Working with the template',
  t1: 'Moving slides from an old deck', t1d: 'Copy the slides, paste them into the template\u2019s slide panel, and choose the paste option \u201cUse Destination Theme\u201d.',
  t2: 'Reset the design', t2d: 'Select the pasted slides, right-click and choose \u201cReset Slide\u201d. The layout follows the template; small manual fixes may be needed.',
  t3: 'Consistent font', t3d: 'The templates use Calibri so they work on any computer. On the Home tab choose Replace \u203a Replace Fonts and replace any other font with Calibri.',
  filT: 'Downloads', filL: 'All brand files in one place.', dlNa: 'Downloads are available when the page is opened in Claude.',
  foot: 'Ambar brand guideline · 2022',
  dlOk: 'Download started', dlNo: 'Download canceled', dlErr: 'Could not download the file', copied: 'Copied',
};
const HE = { dlOk: 'ההורדה התחילה', dlNo: 'ההורדה בוטלה', dlErr: 'לא הצלחנו להוריד את הקובץ', copied: 'הועתק' };

let lang = 'he';
const t = (k) => (lang === 'en' ? EN[k] : HE[k]) ?? k;
const L = (o) => (lang === 'en' ? o.en : o.he);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- data ---------- */
const NAV = [
  ['cover', 'פתיחה', 'Intro'], ['logo', 'לוגו', 'Logo'], ['colors', 'צבעים', 'Colors'], ['typography', 'טיפוגרפיה', 'Typography'],
  ['icons', 'אייקונים', 'Icons'], ['promise', 'הבטחת המותג', 'Brand promise'], ['imagery', 'תמונות מותג', 'Brand imagery'],
  ['graphic', 'אלמנט גרפי', 'Graphic element'], ['presentations', 'תבניות מצגת', 'Presentations'],
  ['files', 'קבצים להורדה', 'Downloads'],
];

const LOGO_FAMILIES = [
  { id: 'he-h', he: 'עברית · אופקי', en: 'Hebrew · horizontal' },
  { id: 'he-v', he: 'עברית · אנכי', en: 'Hebrew · vertical' },
  { id: 'en-h', he: 'אנגלית · אופקי', en: 'English · horizontal' },
  { id: 'en-v', he: 'אנגלית · אנכי', en: 'English · vertical' },
  { id: 'symbol', he: 'סמל', en: 'Symbol' },
];
const LOGO_VARS = [
  { id: 'full', he: 'צבעים מלאים', en: 'Full color', bg: '#ffffff' },
  { id: 'green', he: 'ירוק', en: 'Green', bg: '#ffffff' },
  { id: 'yellow', he: 'צהוב', en: 'Yellow', bg: '#008248' },
  { id: 'dark', he: 'ירוק כהה', en: 'Dark green', bg: '#FAF0AA' },
  { id: 'white', he: 'לבן', en: 'White', bg: '#003C23' },
  { id: 'black', he: 'שחור', en: 'Black', bg: '#ffffff' },
];
const PACKS = [
  { f: 'Ambar_Logo_Hebrew.zip', he: 'לוגו עברית', en: 'Hebrew logo', d: { he: 'AI, SVG, PNG · אופקי ואנכי', en: 'AI, SVG, PNG · horizontal and vertical' }, k: 'ZIP' },
  { f: 'Ambar_Logo_English.zip', he: 'לוגו אנגלית', en: 'English logo', d: { he: 'AI (RGB + CMYK), SVG, PNG', en: 'AI (RGB + CMYK), SVG, PNG' }, k: 'ZIP' },
  { f: 'Ambar_Logo_Symbol.zip', he: 'סמל', en: 'Symbol', d: { he: 'AI (RGB + CMYK), SVG, PNG', en: 'AI (RGB + CMYK), SVG, PNG' }, k: 'ZIP' },
  { f: 'Ambar_Logos_All.zip', he: 'כל הלוגואים', en: 'All logos', d: { he: 'כל התצורות והגרסאות', en: 'Every layout and version' }, k: 'ZIP' },
];

const COLORS = [
  { n: { he: 'צהוב', en: 'Yellow' }, hex: '#FFCD00', rgb: '255 205 0', cmyk: '0 15 100 0', pms: '116', ink: '#003C23', main: 1 },
  { n: { he: 'ירוק', en: 'Green' }, hex: '#008248', rgb: '0 130 72', cmyk: '100 0 94 24', pms: '348', ink: '#ffffff', main: 1 },
  { n: { he: 'צהוב בהיר', en: 'Light yellow' }, hex: '#FAF0AA', rgb: '250 240 170', cmyk: '0 4 50 0', pms: '600', ink: '#003C23' },
  { n: { he: 'ירוק כהה', en: 'Dark green' }, hex: '#003C23', rgb: '0 60 35', cmyk: '100 0 94 60', pms: '7734', ink: '#FFCD00' },
  { n: { he: 'ירוק בהיר', en: 'Light green' }, hex: '#82BE50', rgb: '130 190 80', cmyk: '63 0 79 0', pms: '360', ink: '#003C23' },
];
const PAIRS = [['#008248', '#FFCD00'], ['#003C23', '#FFCD00'], ['#FFCD00', '#003C23'], ['#ffffff', '#008248'], ['#82BE50', '#003C23'], ['#FAF0AA', '#008248']];

const SAMPLE = {
  he: 'אמבר מובילה את תחום המזון למשק החי מעל 60 שנה.',
  en: 'Ambar is the largest and leading producer of livestock foodstuffs in Israel.',
};
const WEIGHTS = [[300, 'Light'], [400, 'Regular'], [700, 'Bold']];
const SCALE = [
  { k: { he: 'כותרת ראשית · Bold', en: 'Headline · Bold' }, s: 'font-size:clamp(34px,4.5vw,52px);font-weight:700;line-height:1.05', tx: { he: 'גדולים גם בפרטים הקטנים', en: 'Leading in quality, service and innovation' } },
  { k: { he: 'כותרת משנה · Bold', en: 'Subhead · Bold' }, s: 'font-size:26px;font-weight:700;color:var(--head)', tx: { he: 'פתרונות תזונה לבקר, לצאן ולעופות', en: 'Nutrition solutions for cattle, sheep and poultry' } },
  { k: { he: 'טקסט רץ · Regular', en: 'Body · Regular' }, s: 'font-size:18px', tx: { he: 'אמבר הוקמה בראשית שנות ה-60 של המאה ה-20, ובמשך כ-50 שנה היו בעליה 39 קיבוצים ומושבים שיתופיים.', en: 'Ambar is committed to the highest standards in product quality and customer service.' } },
  { k: { he: 'הערה · Light', en: 'Caption · Light' }, s: 'font-size:15px;font-weight:300;color:var(--mute)', tx: { he: 'המחירים מתעדכנים מדי חודש ואינם כוללים מע״מ.', en: 'Prices are updated monthly and exclude VAT.' } },
];

const ICONS = {
  values: { he: 'ערכים', en: 'Values', zip: 'Ambar_Icons_Values.zip', vars: ['yellow', 'white', 'lightgreen'],
    items: [['quality', 'אחראים לאיכות', 'Responsible for quality'], ['service', 'אחראים לשירות', 'Responsible for service'], ['growth', 'אחראים לצמיחה', 'Responsible for growth']] },
  animals: { he: 'בעלי חיים', en: 'Animals', zip: 'Ambar_Icons_Animals.zip', vars: ['yellow', 'white'],
    items: [['cow', 'פרה', 'Cow'], ['chicken', 'תרנגולת', 'Chicken'], ['turkey', 'הודו', 'Turkey'], ['sheep', 'כבשה', 'Sheep'], ['goat', 'עז', 'Goat'], ['pig', 'חזיר', 'Pig'], ['horse', 'סוס', 'Horse'], ['fish', 'דג', 'Fish'], ['rabbit', 'ארנב', 'Rabbit'], ['chick', 'אפרוח', 'Chick'], ['mix', 'חיות משק', 'Farm animals']] },
  more: { he: 'סוגים נוספים', en: 'More types', zip: 'Ambar_Icons_More_Types.zip', vars: ['white', 'lightgreen'],
    items: [['about', 'אודות אמבר', 'About Ambar'], ['vision', 'חזון וערכים', 'Vision and values'], ['team', 'הנהלה | צוות', 'Management | Team'], ['quality', 'איכות', 'Quality'], ['sustainability', 'קיימות', 'Sustainability'], ['innovation', 'חדשנות', 'Innovation']] },
};
const VAR_NAMES = { yellow: { he: 'מילוי צהוב', en: 'Yellow fill' }, white: { he: 'מילוי לבן', en: 'White fill' }, lightgreen: { he: 'שיבולת ירוקה', en: 'Green wheat' } };

const PHOTOS = ['sunflower', 'wheat', 'corn'];

const PPT = [
  { l: 'he', n: 12, f: 'Ambar_PPT_Template_HE.zip', fmt: 'POTX', he: 'תבנית מצגת בעברית', en: 'Hebrew template',
    d: { he: '12 שקפים · קובץ תבנית ‎.potx בתוך ZIP', en: '12 slides · .potx template file in a ZIP' } },
  { l: 'en', n: 11, f: 'Ambar_PPT_Template_EN.pptx', fmt: 'PPTX', he: 'תבנית מצגת באנגלית', en: 'English template',
    d: { he: '11 שקפים · קובץ ‎.pptx', en: '11 slides · .pptx file' } },
];

const FILES = [
  ...PACKS,
  { f: 'Ambar_Icons_All.zip', he: 'כל האייקונים', en: 'All icons', d: { he: 'SVG · ערכים, בעלי חיים, סוגים נוספים', en: 'SVG · values, animals, more types' }, k: 'SVG' },
  { f: 'Ambar_Brand_Promise.zip', he: 'הבטחת המותג', en: 'Brand promise', d: { he: 'SVG · 4 גרסאות רקע', en: 'SVG · 4 background versions' }, k: 'SVG' },
  { f: 'Ambar_Brand_Images.zip', he: 'תמונות מותג', en: 'Brand images', d: { he: 'JPG · חמניה, חיטה, תירס', en: 'JPG · sunflower, wheat, corn' }, k: 'JPG' },
  { f: 'Ambar_Graphic_Elements.zip', he: 'אלמנטים גרפיים', en: 'Graphic elements', d: { he: 'קו הכפר, משאית, שיבולת', en: 'Farm line, truck, wheat ear' }, k: 'PNG' },
  { f: 'Ambar_PPT_Template_HE.zip', he: 'תבנית מצגת · עברית', en: 'Presentation · Hebrew', d: { he: 'PowerPoint ‎.potx', en: 'PowerPoint .potx' }, k: 'PPT' },
  { f: 'Ambar_PPT_Template_EN.pptx', he: 'תבנית מצגת · אנגלית', en: 'Presentation · English', d: { he: 'PowerPoint ‎.pptx', en: 'PowerPoint .pptx' }, k: 'PPT' },
];

/* ---------- helpers ---------- */
const BLOB = {}; // on GitHub Pages the packages are served from assets/downloads
const dp = (f) => BLOB[f] || 'assets/downloads/' + f;
const DL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14"/></svg>';
const dlBtn = (path, name, label, ghost) => `<a class="dl${ghost ? ' ghost' : ''}" href="${path}" data-name="${name}">${DL_ICON}<span>${label}</span></a>`;

let toastT;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2400);
}

const svgCache = {};
async function inlineSvgs(root = document) {
  for (const el of $$('[data-svg]', root)) {
    if (el.dataset.done) continue;
    const url = el.dataset.svg;
    try {
      svgCache[url] ??= fetch(url).then((r) => r.text());
      el.innerHTML = await svgCache[url];
      el.dataset.done = 1;
    } catch (e) { /* leave empty */ }
  }
}

/* ---------- renderers ---------- */
function renderNav() {
  $('#nav').innerHTML = NAV.map(([id, he, en], i) => `<a href="#${id}" data-id="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${lang === 'en' ? en : he}</a>`).join('');
}

function renderPrimary() {
  const h = lang === 'en' ? 'en' : 'he';
  $('#primLogos').innerHTML = `
    <div class="card" style="background:#fff"><img src="assets/logos/ambar-${h}-h-full.svg" alt="" style="width:min(520px,100%)"><span class="cap">${lang === 'en' ? 'Horizontal · primary' : 'אופקי · ראשי'}</span></div>
    <div class="card" style="background:#fff"><img src="assets/logos/ambar-${h}-v-full.svg" alt="" style="height:170px;width:auto"><span class="cap">${lang === 'en' ? 'Vertical' : 'אנכי'}</span></div>`;
}

let logoFam = 'he-h';
function renderLogos() {
  $('#logoTabs').innerHTML = LOGO_FAMILIES.map((f) => `<button role="tab" aria-selected="${f.id === logoFam}" data-fam="${f.id}">${L(f)}</button>`).join('');
  $('#logoGrid').innerHTML = LOGO_VARS.map((v) => {
    const base = `assets/logos/ambar-${logoFam}-${v.id}`;
    const nm = `Ambar_Logo_${logoFam}_${v.id}`;
    return `<div class="card"><div class="stage" style="background:${v.bg}"><img src="${base}.svg" alt="${L(v)}"></div>
      <div class="pad"><b>${L(v)}</b><div class="btns">${dlBtn(base + '.svg', nm + '.svg', 'SVG', 1)}${dlBtn(base + '.png', nm + '.png', 'PNG', 1)}</div></div></div>`;
  }).join('');
  $('#logoPacks').innerHTML = PACKS.map((p) => dlBtn(dp(p.f), p.f, L(p))).join('');
}

function renderColors() {
  const by = (h) => COLORS.find((c) => c.hex === h);
  const main = (h, lab) => { const c = by(h); return `<div class="sq big" style="background:${c.hex};color:${c.ink}">${lab}<br>${L(c.n)}</div>`; };
  const sm = (h) => { const c = by(h); return `<div class="sm"><div class="sq" style="background:${c.hex}"></div>${lang === 'en' ? 'Secondary' : 'משני'}<br>${L(c.n)}</div>`; };
  const M = lang === 'en' ? 'Main' : 'ראשי';
  $('#colOv').innerHTML = main('#FFCD00', M) + main('#008248', M) + sm('#FAF0AA') + sm('#003C23') + sm('#82BE50');
  const order = ['#FAF0AA', '#FFCD00', '#82BE50', '#008248', '#003C23'];
  $('#colSpecs').innerHTML = order.map((h) => {
    const c = by(h);
    const [C, Mg, Y, K] = c.cmyk.split(' ');
    const [R, G, B] = c.rgb.split(' ');
    const row = (copy, html) => `<li><button data-copy="${copy}" aria-label="${copy}">${html}</button></li>`;
    return `<div><div class="sq" style="background:${c.hex}${c.hex === '#FAF0AA' ? ';box-shadow:inset 0 0 0 1px rgba(0,0,0,.04)' : ''}" title="${L(c.n)}"></div><ul>
      ${row('PANTONE ' + c.pms, 'PANTONE ' + c.pms)}
      ${row(`C${C} M${Mg} Y${Y} K${K}`, `<span>C=${C}</span><span>M=${Mg}</span><span>Y=${Y}</span><span>K=${K}</span>`)}
      ${row(`${R}, ${G}, ${B}`, `<span>R=${R}</span><span>G=${G}</span><span>B=${B}</span>`)}
      ${row(c.hex, c.hex)}</ul></div>`;
  }).join('');
  $('#pairs').innerHTML = PAIRS.map(([b, f]) => `<div style="background:${b};color:${f}">${lang === 'en' ? 'Ambar' : 'אמבר'}</div>`).join('');
}

function renderType() {
  $('#weights').innerHTML = WEIGHTS.map(([w, n]) => `<div class="wt" style="font-weight:${w}"><div class="k" style="font-weight:400"><b>${n}</b>${w}</div><div lang="he" dir="rtl" style="font-size:22px">${SAMPLE.he}</div><div class="en" lang="en" style="font-size:22px">${SAMPLE.en}</div></div>`).join('');
  $('#scale').innerHTML = SCALE.map((r) => `<div><div class="k">${L(r.k)}</div><div style="${r.s}">${L(r.tx)}</div></div>`).join('');
}

let icoSet = 'values', icoVar = 'yellow';
function renderIcons() {
  const set = ICONS[icoSet];
  if (!set.vars.includes(icoVar)) icoVar = set.vars[0];
  $('#icoTabs').innerHTML = Object.entries(ICONS).map(([k, s]) => `<button role="tab" aria-selected="${k === icoSet}" data-set="${k}">${L(s)} <small style="opacity:.7">${s.items.length}</small></button>`).join('');
  $('#icoVars').innerHTML = set.vars.map((v) => `<button aria-selected="${v === icoVar}" data-var="${v}">${L(VAR_NAMES[v])}</button>`).join('');
  $('#icoGrid').innerHTML = set.items.map(([id, he, en]) => {
    const p = `assets/icons/${icoSet}/${id}-${icoVar}.svg`;
    return `<button class="dl-ico" data-path="${p}" data-name="Ambar_Icon_${icoSet}_${id}_${icoVar}.svg"><img src="${p}" alt=""><span>${lang === 'en' ? en : he}</span><small>SVG</small></button>`;
  }).join('');
  $('#icoPacks').innerHTML = dlBtn(dp(set.zip), set.zip, (lang === 'en' ? 'Download set: ' : 'הורדת הסט: ') + L(set)) + dlBtn(dp('Ambar_Icons_All.zip'), 'Ambar_Icons_All.zip', lang === 'en' ? 'All icons' : 'כל האייקונים', 1);
}

function renderImagery() {
  const logo = lang === 'en' ? 'en' : 'he';
  $('#biY').innerHTML = PHOTOS.map((p) => `<div class="ban y" style="--img:url(assets/img/${p}-1200.jpg)"><div class="stack"><div class="promise" data-svg="assets/promise/promise.svg"></div></div></div>`).join('');
  $('#biW').innerHTML = PHOTOS.map((p) => `<div class="ban w" style="--img:url(assets/img/${p}-1200.jpg)"><div class="stack"><div class="promise" data-svg="assets/promise/promise.svg"></div><img src="assets/logos/ambar-${logo}-h-full.svg" alt=""></div></div>`).join('');
}

function renderPPT() {
  $('#ppt').innerHTML = PPT.map((p) => {
    const thumbs = Array.from({ length: p.n }, (_, i) => `<img src="assets/apps/ppt/${p.l}-${String(i + 1).padStart(2, '0')}.jpg" alt="">`).join('');
    return `<div class="card"><img class="cover" src="assets/apps/ppt/${p.l}-02.jpg" alt="">
      <div class="pad meta"><div><h4>${L(p)}</h4><small>${L(p.d)}</small></div>${dlBtn(dp(p.f), p.f, (lang === 'en' ? 'Download ' : 'הורדה ') + p.fmt)}</div>
      <div class="strip" tabindex="0" aria-label="${L(p)}">${thumbs}</div></div>`;
  }).join('');
}

function renderFiles() {
  $('#fileList').innerHTML = FILES.map((f) => `<a class="dl-file" href="${dp(f.f)}" data-name="${f.f}"><i>${f.k}</i><span><b>${L(f)}</b><small>${L(f.d)}</small></span></a>`).join('');
}

function fixStatic() { for (const a of $$('a.dl[data-name]')) if (BLOB[a.dataset.name]) a.setAttribute('href', BLOB[a.dataset.name]); }
function addIcons() { fixStatic(); for (const a of $$('a.dl')) if (!a.querySelector('svg')) a.insertAdjacentHTML('afterbegin', DL_ICON); }
function renderAll() {
  renderNav(); renderPrimary(); renderLogos(); renderColors(); renderType(); renderIcons(); renderImagery(); renderPPT(); renderFiles();
  inlineSvgs(); addIcons();
  markActive();
}

/* ---------- language ---------- */
const heText = new Map();
function setLang(l) {
  lang = l;
  const root = document.documentElement;
  root.lang = l; root.dir = l === 'en' ? 'ltr' : 'rtl';
  for (const el of $$('[data-t]')) {
    if (!heText.has(el)) heText.set(el, el.textContent);
    el.textContent = l === 'en' ? (EN[el.dataset.t] ?? heText.get(el)) : heText.get(el);
  }
  for (const el of $$('.lg-he')) el.hidden = l === 'en';
  for (const el of $$('.lg-en')) el.hidden = l !== 'en';
  for (const b of $$('.lang button')) b.setAttribute('aria-pressed', b.dataset.lang === l);
  const lt = $('#langTop'); lt.dataset.lang = l === 'en' ? 'he' : 'en'; lt.textContent = l === 'en' ? 'עברית' : 'English'; lt.lang = l === 'en' ? 'he' : 'en';
  if (l === 'en' && logoFam.startsWith('he')) logoFam = logoFam.replace('he', 'en');
  if (l === 'he' && logoFam.startsWith('en')) logoFam = logoFam.replace('en', 'he');
  try { localStorage.setItem('ambar-lang', l); } catch (e) { /* no storage */ }
  renderAll();
}

/* ---------- active nav ---------- */
let current = 'cover';
function markActive() { for (const a of $$('#nav a')) a.classList.toggle('on', a.dataset.id === current); }
const io = new IntersectionObserver((ents) => {
  for (const e of ents) if (e.isIntersecting) { current = e.target.id; markActive(); }
}, { rootMargin: '-40% 0px -55% 0px' });
for (const s of $$('main > section')) io.observe(s);

/* ---------- downloads ---------- */
let downloads = null;
const dlReady = (window.claude && window.claude.use) ? window.claude.use('downloads').then((d) => { downloads = d; return d; }).catch(() => null) : Promise.resolve(null);
/* outside Claude the files download directly */

async function save(path, name) {
  if (!downloads) { const a = document.createElement('a'); a.href = path; a.download = name; document.body.appendChild(a); a.click(); a.remove(); return; }
  try {
    const blob = await (await fetch(path)).blob();
    await downloads.save({ filename: name, data: blob });
    toast(t('dlOk'));
  } catch (e) {
    toast(e && e.code === 'declined' ? t('dlNo') : t('dlErr'));
  }
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a.dl, a.dl-file');
  if (a) { e.preventDefault(); save(a.getAttribute('href'), a.dataset.name); return; }
  const ic = e.target.closest('.dl-ico');
  if (ic) { save(ic.dataset.path, ic.dataset.name); return; }
  const cp = e.target.closest('[data-copy]');
  if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).then(() => toast(t('copied') + ' · ' + cp.dataset.copy)).catch(() => {}); return; }
  const fam = e.target.closest('[data-fam]');
  if (fam) { logoFam = fam.dataset.fam; renderLogos(); return; }
  const set = e.target.closest('[data-set]');
  if (set) { icoSet = set.dataset.set; renderIcons(); return; }
  const v = e.target.closest('[data-var]');
  if (v) { icoVar = v.dataset.var; renderIcons(); return; }
  const lb = e.target.closest('[data-lang]');
  if (lb) { setLang(lb.dataset.lang); return; }
  if (e.target.closest('#nav a')) closeMenu();
});

/* ---------- mobile menu ---------- */
const menuBtn = $('#menuBtn');
function closeMenu() { document.body.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => {
  const open = document.body.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
document.addEventListener('click', (e) => { if (document.body.classList.contains('open') && !e.target.closest('#side, #menuBtn')) closeMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

/* ---------- start ---------- */
let saved = 'he';
try { saved = localStorage.getItem('ambar-lang') || 'he'; } catch (e) { /* no storage */ }
setLang(saved);
}
