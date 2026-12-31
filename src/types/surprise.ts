export type SurpriseStep =
  | 'lock'
  | 'unlocked'
  | 'question'
  | 'ready'
  | 'banner'
  | 'letter'
  | 'cheers'
  | 'finale';

export interface SurpriseConfig {
  pin: string;
  clue: string;
  year: string;
  nickname: string;
  senderName: string;
  letterTitle: string;
  letterBody: string;
}

export const DEFAULT_LETTER_BODY = `hiiii sayanggg, selamat tahun baru yaaa!! akhirnya kita sampai juga di tahun yang baru. sebelum semuanya mulai sibuk lagi, aku mau nyempetin buat bilang sesuatu ke manusia paling spesial yang aku punya. iyaaa, kamuuu!! 😆

pertama-tama, makasih banyak yaa udah hadir di hidup aku. makasih udah jadi bagian dari hari-hari aku, udah mau dengerin cerita random aku, nemenin aku, ngadepin sifat aku yang kadang ngeselin, dan tetep bertahan sama aku sampai sekarang. mungkin buat orang lain hal-hal itu sederhana, tapi buat aku semuanya berarti banget.

jujur ya sayang, aku seneng banget bisa kenal kamu. dari sekian banyak orang yang mungkin cuma lewat di hidup aku, ternyata ada kamu yang berhasil jadi seseorang yang punya tempat spesial di hati aku. kinda crazy, right? hihiii 🥹💕

di tahun yang baru ini aku punya banyak harapan buat kita. aku pengen kita jadi lebih dewasa, lebih sabar, lebih terbuka, dan pastinya lebih ngerti satu sama lain. kalau ada masalah, semoga kita bisa ngobrol baik-baik, bukan malah saling diem atau menjauh. aku mau kita sama-sama belajar buat mempertahankan sesuatu yang udah kita bangun bareng.

aku juga berharap semoga tahun ini jadi tahun yang baik buat kamu. semoga semua hal yang lagi kamu perjuangin bisa pelan-pelan tercapai. semoga langkah kamu selalu dimudahkan, rezeki kamu dilancarkan, kesehatan kamu dijaga, dan semua doa yang selama ini kamu simpan bisa menemukan jalannya buat terkabul. jangan terlalu keras sama diri sendiri yaa, sayang. kamu juga berhak istirahat dan bahagia.

kalau nanti ada hari-hari yang berat, please remember that you are not alone. kamu punya aku yang siap dengerin cerita kamu, nemenin kamu, dan jadi tempat kamu pulang ketika dunia lagi terasa capek. kamu nggak harus selalu keliatan kuat di depan aku. kalau capek, cerita aja. kalau sedih, nggak apa-apa buat nangis. aku pengen kamu bisa jadi diri sendiri ketika sama aku.

satu hal lagi yang pengen aku bilang. semoga di tahun ini kita punya lebih banyak kesempatan buat ketemu, bikin kenangan baru, pergi ke tempat-tempat lucu, foto bareng, ketawa sampai lupa waktu, dan melakukan banyak hal sederhana yang nantinya bakal kita rindukan. pokoknya aku mau lebih banyak cerita tentang kitaaa!! 😄

aku memang nggak bisa janji kalau semuanya bakal selalu indah. pasti ada hari ketika kita beda pendapat, ada salah paham, atau mungkin saling bikin kecewa. tapi aku mau kita selalu punya alasan buat memperbaiki semuanya. bukan tentang siapa yang paling benar, tapi tentang gimana caranya kita tetap saling memilih dan saling menghargai.

thank you for being my favorite person. thank you for making ordinary days feel a little more special. aku harap kamu nggak pernah ngerasa kalau kehadiran kamu itu biasa aja buat aku, karena honestly, having you is one of my favorite things in life. 🤍

so, let's start this new chapter together, shall we? semoga di 2027 ini kita masih bisa saling menggenggam, saling support, saling sayang, dan menciptakan banyak cerita yang bisa kita kenang nanti.

sekali lagi, HAPPY NEW YEAR, MY LOVE!! semoga tahun ini lebih banyak bahagianya, lebih sedikit nangisnya, lebih banyak ketawanya, dan semoga aku masih jadi salah satu alasan kamu tersenyum setiap hari. hehe, agak narsis dikit gapapaa kan? 🤭

i love you, more than these words can explain. jangan bosen-bosen sama aku yaaa. let's make 2027 our beautiful chapter!! 🫶

stay healthy, stay happy, and stay with me. love youuu so muchhhh, sayanggg!! 💗

with lots of love,`;

export const DEFAULT_CONFIG: SurpriseConfig = {
  pin: '010127',
  clue: 'tanggal spesial kitaa 🤍',
  year: '2027',
  nickname: 'sayanggg',
  senderName: 'orang yang paling sayang kamu',
  letterTitle: 'selamat tahun baru sayangku 🥰🤍',
  letterBody: DEFAULT_LETTER_BODY,
};

export const STORAGE_KEY = 'hny_surprise_config_v1';

export const POUT_MESSAGES = [
  'LAHHH kok mikir-mikirr 🥺 ayoo dong sayang, masa nggak excited sama aku?!',
  'ihh jahat bangett, tombol yang kuning udah nungguin lohh 😭',
  'hmm yaudah aku ngambek dulu yaa... kecuali kamu pencet OF COURSEEEE!! 😤',
  'plissss sayangg, janji deh bakal selalu sayang & jajanin kamu 🥰',
];

export const STEP_ORDER: SurpriseStep[] = [
  'lock',
  'unlocked',
  'question',
  'ready',
  'banner',
  'letter',
  'cheers',
  'finale',
];

/**
 * Encodes config to a URL-safe base64 string for sharing via hash (#c=...).
 */
export function encodeConfigToHash(config: SurpriseConfig): string {
  const json = JSON.stringify(config);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Decodes a config from URL hash if valid.
 */
export function decodeConfigFromHash(hash: string): SurpriseConfig | null {
  try {
    const match = hash.match(/c=([A-Za-z0-9\-_]+)/);
    if (!match) return null;
    let base64 = match[1].replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4 !== 0) {
      base64 += '=';
    }
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Partial<SurpriseConfig>;
    if (!parsed || typeof parsed !== 'object') return null;
    const pin = typeof parsed.pin === 'string' && /^\d{6}$/.test(parsed.pin) ? parsed.pin : DEFAULT_CONFIG.pin;
    return {
      pin,
      clue: typeof parsed.clue === 'string' && parsed.clue.trim() ? parsed.clue : DEFAULT_CONFIG.clue,
      year: typeof parsed.year === 'string' && parsed.year.trim() ? parsed.year : DEFAULT_CONFIG.year,
      nickname: typeof parsed.nickname === 'string' && parsed.nickname.trim() ? parsed.nickname : DEFAULT_CONFIG.nickname,
      senderName: typeof parsed.senderName === 'string' && parsed.senderName.trim() ? parsed.senderName : DEFAULT_CONFIG.senderName,
      letterTitle: typeof parsed.letterTitle === 'string' && parsed.letterTitle.trim() ? parsed.letterTitle : DEFAULT_CONFIG.letterTitle,
      letterBody: typeof parsed.letterBody === 'string' && parsed.letterBody.trim() ? parsed.letterBody : DEFAULT_CONFIG.letterBody,
    };
  } catch {
    return null;
  }
}

export function loadInitialConfig(): SurpriseConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;
  const fromHash = decodeConfigFromHash(window.location.hash);
  if (fromHash) return fromHash;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SurpriseConfig>;
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      pin: typeof parsed.pin === 'string' && /^\d{6}$/.test(parsed.pin) ? parsed.pin : DEFAULT_CONFIG.pin,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}
