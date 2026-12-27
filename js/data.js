// Every repository of both GitHub accounts: language, month created, name.
// "-" is a private repository, "+" a public one shown without its name.
const RAW = `ts 2026-11 -|php 2026-09 -|py 2026-11 -|php 2026-09 -|ts 2026-11 -|py 2026-09 -|java 2026-11 -|js 2026-10 -|js 2026-09 litewms_electron|js 2026-09 -|php 2026-10 litewms_chat|php 2026-10 -|other 2026-10 litewms_sup|cs 2026-10 windows_sitewatch|other 2026-10 litewms_landing|js 2026-10 -|php 2026-09 -|py 2026-10 Debian|py 2026-09 -|php 2026-09 messenger|sh 2026-09 ubuntu|go 2026-08 go_ai_instaviewer|php 2026-06 twitrix|php 2026-07 aravay1.ru|other 2026-07 +|other 2026-07 -|php 2026-06 -|other 2022-11 ahilespelid.github.io|php 2024-08 functions|php 2026-05 +|php 2026-05 -|php 2024-07 -|php 2019-02 teptar|php 2025-11 komplektoff.ru|php 2024-10 -|php 2026-03 -|py 2026-02 -|sh 2026-02 windows_flatten_folder|cs 2026-02 +|ts 2025-03 -|php 2025-12 php_yii_mina_mursalova|ts 2025-10 -|php 2025-08 web-php|php 2025-07 +|sh 2025-04 lunix_create_laravel_react_inertia|other 2025-04 php_bitrix_local_init|js 2025-04 javascript_freez_element|php 2025-04 php_bitrix_delivery_esey-bulky|php 2025-04 php_bitrix_delivery_restricted_by_product_in_store|php 2024-06 php_bitrix_wiki|php 2025-02 php_testwork_sam-sam|php 2024-06 -|php 2024-11 php_bitrix_d7_crm_payment_add_paykeeper|other 2024-09 lady-president.ru|php 2024-09 -|php 2024-08 -|php 2023-04 php_bitrix24_courtcenter|php 2024-08 -|php 2024-08 +|php 2024-08 -|php 2024-07 -|php 2024-08 php_xhprof|php 2024-08 php_bitrix_service_smsc.ru|php 2024-06 -|php 2024-06 isTestJobOne|php 2023-12 -|php 2024-03 -|php 2024-02 -|php 2024-02 -|other 2024-02 +|other 2024-02 courtcenter|php 2024-02 ShovdanYist|php 2023-07 muz|php 2024-02 -|php 2024-02 -|php 2024-02 arhirektor.ru|other 2024-02 freepbx|php 2022-08 skidkimira.ru|php 2023-06 -|cs 2023-11 Woodmaker_Snake_Game|php 2022-11 -|php 2023-07 -|php 2023-06 dadata|php 2023-06 bitrix24LocMusbookingCom|php 2023-06 -|php 2023-05 tgBotParsHistoryVk|php 2023-05 ukcrm.ahilespelid.ru|php 2023-05 -|php 2023-04 +|php 2022-12 -|other 2023-01 -|php 2023-04 timny.ru|php 2023-04 flosman.ru_chrome-php|other 2023-03 -|sh 2023-02 CentOS-util-Parser|php 2023-03 yii2|js 2022-11 +|php 2023-03 online|php 2023-02 +|other 2023-01 js_labirint|other 2022-10 -|cs 2023-01 +|other 2023-01 marketOzon|other 2022-12 -|sh 2022-12 csharp|php 2022-12 iosmods.ru|php 2022-12 wozy.ru|ts 2022-11 atlant|php 2022-10 linguachain.ru|php 2022-09 apply-marine.ru|other 2022-09 -|go 2024-09 +|js 2023-02 react-native-nfc-demo|php 2026-09 -|ts 2026-10 market_combat_mobile|php 2026-09 westbocascreens.com|py 2026-09 -|php 2026-03 +|other 2026-09 +|other 2023-12 ggpromarket|cs 2023-11 ciharp`;

export const COLUMNS = [
  { key: 'java', name: 'Java', short: 'Java' },
  { key: 'go', name: 'Go', short: 'Go' },
  { key: 'sh', name: 'Shell', short: 'Sh' },
  { key: 'cs', name: 'C#', short: 'C#' },
  { key: 'py', name: 'Python', short: 'Py' },
  { key: 'ts', name: 'TypeScript', short: 'TS' },
  { key: 'js', name: 'JavaScript', short: 'JS' },
  { key: 'other', name: '', short: '…' },
  { key: 'php', name: 'PHP', short: 'PHP' },
];

export const REPOS = RAW.split('|').map((line, id) => {
  const [lang, month, name] = line.split(' ');
  const c = COLUMNS.findIndex((x) => x.key === lang);
  const [y, m] = month.split('-').map(Number);
  return { id, c, lang: COLUMNS[c].name, year: y, t: y * 12 + m + id / 1000, name: name === '-' || name === '+' ? '' : name, open: name !== '-' };
});

export const YEARS = [2022, 2023, 2024, 2025, 2026].map((y) => [y, REPOS.filter((r) => r.year === y).length]);

// In how many repositories a technology is used. Forks and vendored code are not counted.
export const STACK = [
  ['Laravel', 26], ['Docker', 22], ['1C-Bitrix', 20], ['Tailwind CSS', 11], ['React, React Native', 8], ['GitHub Actions', 7],
  ['Vue', 6], ['PostgreSQL', 6], ['WebSocket', 6], ['FastAPI', 5], ['WordPress', 4], ['OpenCart', 3], ['Electron', 3],
];
