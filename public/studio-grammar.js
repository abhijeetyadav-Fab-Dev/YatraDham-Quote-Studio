/* Deterministic travel spelling corrections shared by the editor and regression tests. */
const FIX = {
  // Gujarat & variants
  guarat: 'Gujarat',
  gujrat: 'Gujarat',
  gujarath: 'Gujarat',
  gujrath: 'Gujarat',
  gujurat: 'Gujarat',
  gujjrat: 'Gujarat',
  guajarat: 'Gujarat',
  gujart: 'Gujarat',
  gujaratt: 'Gujarat',
  gujarat: 'Gujarat',

  // Gujarat Cities & Pilgrimage Sites
  stewell: 'stepwell',
  kakaria: 'Kankaria',
  kankaria: 'Kankaria',
  kankariya: 'Kankaria',
  kankria: 'Kankaria',
  kankaira: 'Kankaria',
  sibabarmati: 'Sabarmati',
  sabarmathi: 'Sabarmati',
  sabarmti: 'Sabarmati',
  sabermati: 'Sabarmati',
  sabarmat: 'Sabarmati',
  adadalaj: 'Adalaj',
  adlaj: 'Adalaj',
  adalej: 'Adalaj',
  addalaj: 'Adalaj',
  akshardam: 'Akshardham',
  akshardhaam: 'Akshardham',
  aksardham: 'Akshardham',
  gandhinager: 'Gandhinagar',
  gandinagar: 'Gandhinagar',
  modhera: 'Modhera',
  patan: 'Patan',
  ranikivav: 'Rani ki Vav',
  statueofunity: 'Statue of Unity',
  kevadiya: 'Kevadia',
  kevadia: 'Kevadia',
  nageshwar: 'Nageshwar',
  nageswar: 'Nageshwar',
  betdwarka: 'Bet Dwarka',
  bet_dwarka: 'Bet Dwarka',
  beytdwarka: 'Bet Dwarka',
  porbander: 'Porbandar',
  porbandar: 'Porbandar',
  ahmedabd: 'Ahmedabad',
  ahimedabad: 'Ahmedabad',
  amedabad: 'Ahmedabad',
  ahmdabad: 'Ahmedabad',
  ahmedaad: 'Ahmedabad',
  ahamedbad: 'Ahmedabad',
  amdavad: 'Ahmedabad',
  ahamedabad: 'Ahmedabad',
  ahmadabad: 'Ahmedabad',
  ahemdabad: 'Ahmedabad',
  ahmedbad: 'Ahmedabad',
  dwaraka: 'Dwarka',
  dwarika: 'Dwarka',
  somanath: 'Somnath',
  somnat: 'Somnath',
  somnath: 'Somnath',
  sasangir: 'Sasan Gir',
  junagarh: 'Junagadh',
  junagad: 'Junagadh',
  junagadh: 'Junagadh',
  vadodra: 'Vadodara',
  baroda: 'Vadodara',
  rajkot: 'Rajkot',
  bhuj: 'Bhuj',
  kutch: 'Kutch',
  kachchh: 'Kachchh',
  ambaji: 'Ambaji',
  ambajee: 'Ambaji',
  palitana: 'Palitana',
  dakor: 'Dakor',
  pavagadh: 'Pavagadh',
  pavagarh: 'Pavagadh',
  champaner: 'Champaner',
  saputara: 'Saputara',
  mandvi: 'Mandvi',
  dholavira: 'Dholavira',

  // Other India States & Cities
  rajsthan: 'Rajasthan',
  rajasthan: 'Rajasthan',
  rajashthan: 'Rajasthan',
  jaipur: 'Jaipur',
  jaipure: 'Jaipur',
  udaipur: 'Udaipur',
  udaipure: 'Udaipur',
  jodhpur: 'Jodhpur',
  jaisalmer: 'Jaisalmer',
  pushkar: 'Pushkar',
  maharastra: 'Maharashtra',
  maharashrta: 'Maharashtra',
  maharashtra: 'Maharashtra',
  mumbai: 'Mumbai',
  bombay: 'Mumbai',
  shirdi: 'Shirdi',
  sirdi: 'Shirdi',
  shiridi: 'Shirdi',
  nasik: 'Nashik',
  nashik: 'Nashik',
  trimbakeshwar: 'Trimbakeshwar',
  uttarakhand: 'Uttarakhand',
  uttrakhand: 'Uttarakhand',
  uttaranchal: 'Uttarakhand',
  haridwaar: 'Haridwar',
  hardwar: 'Haridwar',
  haridwar: 'Haridwar',
  rishikesh: 'Rishikesh',
  rishikes: 'Rishikesh',
  kedarnth: 'Kedarnath',
  kedharnath: 'Kedarnath',
  kedarnath: 'Kedarnath',
  badrinth: 'Badrinath',
  badhrinath: 'Badrinath',
  badrinath: 'Badrinath',
  gangotri: 'Gangotri',
  yamunotri: 'Yamunotri',
  varanasi: 'Varanasi',
  banaras: 'Varanasi',
  benaras: 'Varanasi',
  kashi: 'Kashi',
  ayodhya: 'Ayodhya',
  ayodhaya: 'Ayodhya',
  ayodya: 'Ayodhya',
  prayagraj: 'Prayagraj',
  allahabad: 'Prayagraj',
  mathura: 'Mathura',
  vrindavan: 'Vrindavan',
  brindavan: 'Vrindavan',
  tirupathi: 'Tirupati',
  tirupati: 'Tirupati',
  rameshwaram: 'Rameswaram',
  rameswaram: 'Rameswaram',
  kanyakumari: 'Kanyakumari',
  madurai: 'Madurai',
  shimla: 'Shimla',
  shimala: 'Shimla',
  manalli: 'Manali',
  manali: 'Manali',
  dharamshala: 'Dharamshala',
  dehradoon: 'Dehradun',
  dehradun: 'Dehradun',
  amritsar: 'Amritsar',
  amritser: 'Amritsar',
  kolkatta: 'Kolkata',
  calcutta: 'Kolkata',
  kolkata: 'Kolkata',
  banglore: 'Bengaluru',
  bangalore: 'Bengaluru',
  bengaluru: 'Bengaluru',
  delhi: 'Delhi',
  dilli: 'Delhi',
  keral: 'Kerala',
  kairala: 'Kerala',
  kerala: 'Kerala',
  munnar: 'Munnar',
  alleppey: 'Alleppey',
  alappuzha: 'Alappuzha',
  kochi: 'Kochi',
  cochin: 'Kochi',

  // Common Travel Spellings
  accomodation: 'accommodation',
  accomadation: 'accommodation',
  acommodation: 'accommodation',
  transfered: 'transferred',
  transfering: 'transferring',
  seperate: 'separate',
  recieve: 'receive',
  recieved: 'received',
  sightseing: 'sightseeing',
  sight_seeing: 'sightseeing',
  itenary: 'itinerary',
  itinary: 'itinerary',
  iternary: 'itinerary',
  breakfst: 'breakfast',
  brekfast: 'breakfast',
  includs: 'includes',
  incldues: 'includes',
  excludes: 'excludes',
  excluding: 'excluding',
  arival: 'arrival',
  arrivel: 'arrival',
  departue: 'departure',
  depature: 'departure',
  complimentry: 'complimentary',
  complementary: 'complimentary',
  vehical: 'vehicle',
  vechicle: 'vehicle',
  vechile: 'vehicle',
  guarenteed: 'guaranteed',
  garanteed: 'guaranteed',
  occassion: 'occasion',
  definately: 'definitely',
  untill: 'until',
  hotell: 'hotel',
  teh: 'the',
  adn: 'and',
  hygenic: 'hygienic',
  darshn: 'darshan',
  darsan: 'darshan',
  passanger: 'passenger',
  passangers: 'passengers',
  cancallation: 'cancellation',
  cancllation: 'cancellation',
  // Common keyboard, transposition, omission & phonetic typos
  hte: 'the',
  taht: 'that',
  wiht: 'with',
  thier: 'their',
  whcih: 'which',
  becuase: 'because',
  beacuse: 'because',
  occured: 'occurred',
  accomodate: 'accommodate',
  acheive: 'achieve',
  belive: 'believe',
  calender: 'calendar',
  cancell: 'cancel',
  conferm: 'confirm',
  confimation: 'confirmation',
  confrimation: 'confirmation',
  conveniant: 'convenient',
  customr: 'customer',
  custmer: 'customer',
  destintion: 'destination',
  destinaton: 'destination',
  discunt: 'discount',
  documnt: 'document',
  duraton: 'duration',
  exculding: 'excluding',
  exculdes: 'excludes',
  facilites: 'facilities',
  facilties: 'facilities',
  famly: 'family',
  follwing: 'following',
  foriegn: 'foreign',
  freindly: 'friendly',
  guidence: 'guidance',
  hospitlity: 'hospitality',
  immidiately: 'immediately',
  immediatly: 'immediately',
  inculdes: 'includes',
  inculding: 'including',
  inlcudes: 'includes',
  inlcuding: 'including',
  infromation: 'information',
  infomation: 'information',
  insurence: 'insurance',
  internatinal: 'international',
  journery: 'journey',
  journy: 'journey',
  luggge: 'luggage',
  lugage: 'luggage',
  managment: 'management',
  mangement: 'management',
  mountian: 'mountain',
  musuem: 'museum',
  necesary: 'necessary',
  neccessary: 'necessary',
  nitght: 'night',
  nigt: 'night',
  nihgt: 'night',
  nigth: 'night',
  nigths: 'nights',
  nitghs: 'nights',
  packge: 'package',
  pakage: 'package',
  pacakge: 'package',
  packgae: 'package',
  paymnt: 'payment',
  payemnt: 'payment',
  perosn: 'person',
  persn: 'person',
  piligrimage: 'pilgrimage',
  pilgrimege: 'pilgrimage',
  pilgimage: 'pilgrimage',
  prefered: 'preferred',
  privte: 'private',
  privat: 'private',
  quotaton: 'quotation',
  qoutation: 'quotation',
  qutation: 'quotation',
  recommand: 'recommend',
  recomend: 'recommend',
  refreshement: 'refreshment',
  refeshment: 'refreshment',
  requried: 'required',
  requied: 'required',
  reqest: 'request',
  reuest: 'request',
  reservaton: 'reservation',
  resturant: 'restaurant',
  restarant: 'restaurant',
  retun: 'return',
  reutrn: 'return',
  schedul: 'schedule',
  shedule: 'schedule',
  schedual: 'schedule',
  servcie: 'service',
  serivce: 'service',
  servies: 'services',
  sightsing: 'sightseeing',
  sightseeng: 'sightseeing',
  sigthseeing: 'sightseeing',
  specail: 'special',
  spcial: 'special',
  staton: 'station',
  statoin: 'station',
  sufficent: 'sufficient',
  sugestion: 'suggestion',
  suport: 'support',
  temprature: 'temperature',
  temle: 'temple',
  templ: 'temple',
  tmple: 'temple',
  hav: 'have',
  hotl: 'hotel',
  hote: 'hotel',
  dwark: 'Dwarka',
  sudma: 'Sudama',
  gomt: 'Gomti',
  brkfst: 'breakfast',
  lunc: 'lunch',
  dinnr: 'dinner',
  evning: 'evening',
  eveng: 'evening',
  mornng: 'morning',
  morng: 'morning',
  ariv: 'arrive',
  arive: 'arrive',
  driv: 'drive',
  chek: 'check',
  retrn: 'return',
  throug: 'through',
  thruogh: 'through',
  tikcet: 'ticket',
  ticekt: 'ticket',
  timming: 'timing',
  tommorow: 'tomorrow',
  tomorow: 'tomorrow',
  touirst: 'tourist',
  turist: 'tourist',
  transpot: 'transport',
  tranport: 'transport',
  trnsport: 'transport',
  travle: 'travel',
  trevel: 'travel',
  travler: 'traveler',
  travller: 'traveler',
  varify: 'verify',
  visiter: 'visitor',
  vistor: 'visitor',
  welcom: 'welcome',
  wellcome: 'welcome'
};

const PHRASES = [
  [/\bGuarat\b/gi, 'Gujarat'],
  [/\bGujrat\b/gi, 'Gujarat'],
  [/\bGujarath\b/gi, 'Gujarat'],
  [/\bGujrath\b/gi, 'Gujarat'],
  [/\bGujurat\b/gi, 'Gujarat'],
  [/\bRajsthan\b/gi, 'Rajasthan'],
  [/\bMaharastra\b/gi, 'Maharashtra'],
  [/\bStatue of unity\b/gi, 'Statue of Unity'],
  [/\bRani ki vav\b/gi, 'Rani ki Vav'],
  [/\bBet dwarka\b/gi, 'Bet Dwarka'],
  [/\bBeyt dwarka\b/gi, 'Bet Dwarka'],
  [/\bSasan gir\b/gi, 'Sasan Gir'],
  [/\bsight[- ]seeing\b/gi, 'sightseeing'],
  [/\bcheck[- ]?in\b/gi, 'check-in'],
  [/\bcheck[- ]?out\b/gi, 'check-out'],
  [/\bover[- ]?night\b/gi, 'overnight'],
  [/\bdrop[- ]?off\b/gi, 'drop-off'],
  [/\ben[- ]?route\b/gi, 'en route'],
  [/\bperperson\b/gi, 'per person'],
  [/\bperday\b/gi, 'per day'],
  [/\bpernight\b/gi, 'per night'],
  [/\ballinclusive\b/gi, 'all-inclusive'],
  [/\bde\s+date\b/gi, 'due date'],
  [/\bform\s+(Ahmedabad|Dwarka|Somnath|Mumbai|Pune|Delhi|Jaipur|Haridwar|Rishikesh|Varanasi|Shirdi|the|your|our|this|airport|station|hotel)\b/gi, 'from $1'],
  [/\byou\s+(trip|tour|booking|package|hotel|stay|journey|travel|quotation|payment|deposit|flight|train|cab|driver|family|group|itinerary)\b/gi, 'your $1'],
  [/\b(must|will|may|can|should|to)\s+be\s+pay\b/gi, '$1 be paid'],
  [/\b(must|will|may|can|should|to)\s+be\s+cancel\b/gi, '$1 be cancelled'],
  [/\b(must|will|may|can|should|to)\s+be\s+(forfeit|confirm|book|accept|refund)\b/gi, '$1 be $2ed'],
  [/\bis\s+require\b/gi, 'is required'],
  [/\bat\s+leat\b/gi, 'at least'],
  [/\b(the|and|for|to|in|on|at|of|with|from|is|are|will|be|per|by)\s+\1\b/gi, '$1'],
  [/[ \t]{2,}/g, ' '],
  [/[ \t]+([,.;:!?])/g, '$1']
];

const CANONICAL = [
  'Ahmedabad', 'Gujarat', 'Maharashtra', 'Uttarakhand', 'Rajasthan', 'Dwarka', 'Somnath',
  'Junagadh', 'Porbandar', 'Vadodara', 'Rajkot', 'Gandhinagar', 'Sabarmati', 'Akshardham',
  'Kankaria', 'Nageshwar', 'Trimbakeshwar', 'Bhimashankar', 'Grishneshwar', 'Shingnapur',
  'Haridwar', 'Rishikesh', 'Kedarnath', 'Badrinath', 'Gangotri', 'Yamunotri', 'Varanasi',
  'Prayagraj', 'Ayodhya', 'Vrindavan', 'Mathura', 'Tirupati', 'Rameswaram', 'Kanyakumari',
  'Madurai', 'Amritsar', 'Dehradun', 'Bengaluru', 'Alappuzha', 'Dharamshala', 'Ujjain',
  'Omkareshwar', 'Mahabaleshwar', 'Lonavala', 'Bhavnagar', 'Jamnagar', 'Gandhidham',
  'Dholavira', 'Saputara', 'accommodation', 'sightseeing', 'itinerary', 'cancellation',
  'breakfast', 'quotation', 'confirmation', 'destination', 'departure', 'passenger',
  'complimentary', 'transportation', 'refreshment', 'reservation', 'restaurant',
  'pilgrimage', 'guaranteed', 'immediately', 'Dwarkadhish', 'Sudama', 'Gomti', 'Temple',
  'hotel', 'evening', 'morning', 'arrive', 'explore', 'return', 'approximately',
  'breakfast', 'refreshment', 'breaks', 'route', 'visit', 'darshan'
];
const CANON_SET = new Set(CANONICAL.map(w => w.toLowerCase()));
const SAFE_WORDS = new Set([
  'have', 'from', 'with', 'your', 'that', 'this', 'they', 'them', 'then', 'than', 'when',
  'what', 'were', 'will', 'been', 'more', 'most', 'some', 'many', 'such', 'only', 'also',
  'very', 'good', 'best', 'next', 'last', 'each', 'both', 'take', 'make', 'give', 'time',
  'date', 'plan', 'trip', 'tour', 'stay', 'room', 'meal', 'food', 'lunch', 'dinner',
  'night', 'days', 'city', 'lake', 'fort', 'gate', 'park', 'hill', 'road', 'area', 'near',
  'back', 'here', 'there', 'their', 'where', 'which', 'after', 'first', 'local', 'place',
  'guide', 'train', 'plane', 'taxi', 'water', 'route', 'ghat', 'setu', 'dham', 'yatra',
  'puja', 'aarti', 'arti', 'tirth', 'kund', 'form', 'work', 'word', 'walk', 'talk', 'call',
  'hall', 'mall', 'well', 'part', 'past', 'fast', 'east', 'west', 'rest', 'cost', 'lost',
  'post', 'just', 'must', 'hard', 'card', 'care', 'here', 'home', 'come', 'hope', 'note',
  'case', 'base', 'safe', 'cafe', 'save', 'line', 'fine', 'life', 'like', 'side', 'ride',
  'wide', 'five', 'live', 'love', 'move', 'over', 'even', 'open', 'item', 'idea', 'away',
  'play', 'early', 'hour', 'hours', 'drive', 'check', 'break'
]);

function osa(a, b) {
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function fuzzyMatch(wl) {
  if (wl.length < 4 || CANON_SET.has(wl) || SAFE_WORDS.has(wl)) return null;
  const maxD = wl.length >= 8 ? 2 : 1;
  let best = null, bestD = maxD + 1, tied = false;
  for (const c of CANONICAL) {
    const cl = c.toLowerCase();
    const firstSwap = wl.length >= 2 && cl.length >= 2 && wl[0] === cl[1] && wl[1] === cl[0];
    if (cl[0] !== wl[0] && !firstSwap) continue;
    const d = osa(wl, cl);
    if (d < bestD) { best = c; bestD = d; tied = false; }
    else if (d === bestD && best !== c) { tied = true; }
  }
  return !tied && bestD <= maxD ? best : null;
}

export const localFix = t => {
  if (typeof t !== 'string' || !t) return t;
  let out = t.replace(/[A-Za-z_]+/g, w => {
    const wl = w.toLowerCase();
    const r = FIX[wl] || fuzzyMatch(wl);
    if (!r || (r.toLowerCase() === wl && r === w)) return w;
    if (w === w.toUpperCase() && w.length > 1) return r.toUpperCase();
    if (w[0] === w[0].toLowerCase() && r[0] === r[0].toLowerCase()) return r;
    return w[0] === w[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r;
  });
  for (const [re, rep] of PHRASES) {
    out = out.replace(re, rep);
  }
  // Punctuation, spacing, article & sentence-case hygiene (safe for titles, dates, numbers, URLs, emails)
  out = out
    .replace(/,{2,}/g, ',')
    .replace(/([!?])\1+/g, '$1')
    .replace(/,\s*\./g, '.')
    .replace(/\.\s*,/g, '.')
    .replace(/([A-Za-z]),([A-Za-z])/g, '$1, $2')
    .replace(/\b([A-Za-z]{2,})\.([A-Za-z]{2,})\b/g, (m, a, b) =>
      b === b.toLowerCase() && /^(com|org|in|net|co|edu|gov|html|pdf|js|ts|io|app|dev)$/.test(b)
        ? m
        : `${a}. ${b[0].toUpperCase()}${b.slice(1)}`
    )
    .replace(/([.!?][ \t]+)([a-z])/g, (_, p, c) => p + c.toUpperCase())
    .replace(/\b(i)\b(?=[ \t]|['’]|$)/g, 'I')
    .replace(
      /\b(a)\s+(early|evening|afternoon|airport|ac|hour|honest|island|itinerary|excursion|included|overnight)\b/gi,
      (_, a, w) => (a[0] === 'A' ? 'An ' : 'an ') + w
    )
    .replace(
      /\b(an)\s+(hotel|house|hall|hill|holiday|historic|heritage|highway|hospital|unit|university|useful|unique)\b/gi,
      (_, a, w) => (a[0] === 'A' ? 'A ' : 'a ') + w
    );
  return out;
};

const LT_SKIP_RE = /^(MORFOLOGIK_RULE_|HUNSPELL_RULE)/;
const LT_KEEP_WORD = new Set([
  ...CANON_SET,
  ...SAFE_WORDS,
  'stepwell', 'darshan', 'aarti', 'arti', 'puja', 'prasad', 'mandir', 'tirth',
  'kund', 'sarovar', 'parikrama', 'bhavan', 'dharamshala', 'yatra', 'dham',
  'ghat', 'setu', 'ashram', 'jyotirlinga', 'saurashtra', 'kutch', 'kachchh',
  'kevadia', 'modhera', 'patan', 'adalaj', 'palitana', 'dakor', 'pavagadh',
  'champaner', 'mandvi', 'girnar', 'shirdi', 'nashik', 'shingnapur'
]);

export function applyLanguageTool(text, matches) {
  if (typeof text !== 'string' || !Array.isArray(matches) || !matches.length) return text;
  const sorted = [...matches].sort((a, b) => b.offset - a.offset);
  let out = text;
  let lastStart = out.length + 1;
  for (const m of sorted) {
    const off = m?.offset;
    const len = m?.length;
    const rep = m?.replacements?.[0]?.value;
    if (!Number.isInteger(off) || !Number.isInteger(len) || typeof rep !== 'string') continue;
    if (off < 0 || off + len > lastStart || off + len > out.length) continue;
    const orig = out.slice(off, off + len);
    const ruleId = String(m?.rule?.id || '');
    // Do not let generic English dictionaries overwrite capitalized Indian proper nouns or known travel terms.
    if (LT_SKIP_RE.test(ruleId)) {
      if ((orig && orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase()) || LT_KEEP_WORD.has(orig.toLowerCase())) {
        continue;
      }
    }
    out = out.slice(0, off) + rep + out.slice(off + len);
    lastStart = off;
  }
  return localFix(out);
}

export async function checkWithLanguageTool(text, opts = {}) {
  if (typeof text !== 'string' || text.length < 3 || text.length > 4000) return null;
  const endpoint = opts.url || 'https://api.languagetool.org/v2/check';
  const params = new URLSearchParams({
    text,
    language: opts.language || 'en-GB',
    enabledOnly: 'false'
  });
  if (opts.apiKey) params.set('apiKey', opts.apiKey);
  if (opts.username) params.set('username', opts.username);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), opts.timeoutMs || 4500);
  try {
    const r = await fetch(endpoint, {
      method: 'POST',
      signal: ctl.signal,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString()
    });
    if (!r.ok) return null;
    const data = await r.json();
    const corrected = applyLanguageTool(text, data?.matches || []);
    return { corrected, matches: data?.matches || [] };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
