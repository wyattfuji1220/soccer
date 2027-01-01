import type { SeasonStat } from "@/lib/types";

/**
 * このファイルは scripts/generate-season-stats.mjs が生成する。直接編集しないこと。
 *
 * 2026-27 シーズンのリーグ戦の記録。英語版Wikipediaの選手記事にある
 * 「Career statistics」表から、今季の行だけを取り出している。
 * カップ戦・欧州カップ・代表戦は含まない。
 *
 * updatedAt はその表が自己申告している更新時点。載っていない選手は、
 * まだ今季の行が書かれていないということで、0試合という意味ではない。
 */
export const season = "2026-27";
export const seasonTakenAt = "2027-01-01";

export const seasonStats: SeasonStat[] = [
  { slug: "yuito-suzuki", apps: 12, goals: 7, division: "Bundesliga", updatedAt: "2026-12-20", source: "Yuito Suzuki" },
  { slug: "kuryu-matsuki", apps: 24, goals: 5, division: "Championship", updatedAt: "2027-01-01", source: "Kuryu Matsuki" },
  { slug: "tatsuhiro-sakamoto", apps: 12, goals: 3, division: "Premier League", updatedAt: "2026-12-19", source: "Tatsuhiro Sakamoto" },
  { slug: "taichi-hara", apps: 9, goals: 3, division: "2. Bundesliga", updatedAt: "2026-10-23", source: "Taichi Hara" },
  { slug: "ayase-ueda", apps: 4, goals: 3, division: "Eredivisie", updatedAt: "2026-12-20", source: "Ayase Ueda" },
  { slug: "junya-ito", apps: 14, goals: 2, division: "Belgian Pro League", updatedAt: "2026-12-12", source: "Junya Itō" },
  { slug: "keisuke-goto", apps: 13, goals: 2, division: "Bundesliga", updatedAt: "2026-12-20", source: "Keisuke Gotō" },
  { slug: "daiki-matsuoka", apps: 11, goals: 2, division: "Slovak First Football League", updatedAt: "2026-10-31", source: "Daiki Matsuoka" },
  { slug: "ryuya-morishita", apps: 11, goals: 2, division: "Championship", updatedAt: "2026-10-17", source: "Ryōya Morishita" },
  { slug: "shuto-machino", apps: 11, goals: 2, division: "Bundesliga", updatedAt: "2026-12-12", source: "Shūto Machino" },
  { slug: "kodai-sano", apps: 10, goals: 2, division: "Eredivisie", updatedAt: "2026-11-04", source: "Kodai Sano (footballer)" },
  { slug: "atsuki-ito", apps: 4, goals: 2, division: "EFL Championship", updatedAt: "2026-10-13", source: "Atsuki Itō" },
  { slug: "koji-miyoshi", apps: 4, goals: 2, division: null, updatedAt: "2026-08-28", source: "Kōji Miyoshi" },
  { slug: "tomoki-iwata", apps: 24, goals: 1, division: "Championship", updatedAt: "2026-12-29", source: "Tomoki Iwata" },
  { slug: "daichi-kamada", apps: 17, goals: 1, division: "Premier League", updatedAt: "2026-12-27", source: "Daichi Kamada" },
  { slug: "kazunari-kita", apps: 16, goals: 1, division: "Segunda División", updatedAt: "2026-12-28", source: "Kazunari Kita" },
  { slug: "koki-saito", apps: 16, goals: 1, division: "EFL Championship", updatedAt: "2026-12-26", source: "Kōki Saitō (footballer)" },
  { slug: "sota-nakamura", apps: 12, goals: 1, division: "Ligue 1", updatedAt: "2026-12-12", source: "Sōta Nakamura" },
  { slug: "takefusa-kubo", apps: 12, goals: 1, division: "La Liga", updatedAt: "2026-12-19", source: "Takefusa Kubo" },
  { slug: "kento-shiogai", apps: 11, goals: 1, division: "2. Bundesliga", updatedAt: "2026-12-27", source: "Kento Shiogai" },
  { slug: "yuki-kobayashi", apps: 11, goals: 1, division: "Ekstraklasa", updatedAt: "2026-12-16", source: "Yuki Kobayashi (footballer, born 2000)" },
  { slug: "sota-kitano", apps: 9, goals: 1, division: "Austrian Bundesliga", updatedAt: "2026-12-13", source: "Sōta Kitano" },
  { slug: "yuki-ohashi", apps: 9, goals: 1, division: "Championship", updatedAt: "2026-12-08", source: "Yūki Ōhashi" },
  { slug: "ayumu-yokoyama", apps: 8, goals: 1, division: "Belgian Pro League", updatedAt: "2026-10-25", source: "Ayumu Yokoyama" },
  { slug: "keito-nakamura", apps: 8, goals: 1, division: "Ligue 1", updatedAt: "2026-11-29", source: "Keito Nakamura" },
  { slug: "daizen-maeda", apps: 7, goals: 1, division: "Premier League", updatedAt: "2026-10-17", source: "Daizen Maeda" },
  { slug: "joel-chima-fujita", apps: 7, goals: 1, division: "2. Bundesliga", updatedAt: "2026-10-23", source: "Joel Chima Fujita" },
  { slug: "nelson-yuichiro-ishiwatari", apps: 7, goals: 1, division: "Belgian Pro League", updatedAt: "2026-10-11", source: "Nelson Ishiwatari" },
  { slug: "ryotaro-araki", apps: 6, goals: 1, division: "Belgian Pro League", updatedAt: "2026-10-11", source: "Ryōtarō Araki" },
  { slug: "koki-ando", apps: 5, goals: 1, division: "Belgian Division 2", updatedAt: "2026-10-11", source: "Koki Ando (footballer)" },
  { slug: "yu-hirakawa", apps: 5, goals: 1, division: "EFL Championship", updatedAt: "2026-09-05", source: "Yū Hirakawa" },
  { slug: "anrie-chase", apps: 3, goals: 1, division: "Austrian Bundesliga", updatedAt: "2026-12-13", source: "Anrie Chase" },
  { slug: "yuta-nakayama", apps: 3, goals: 1, division: "J1 League", updatedAt: "2026-10-15", source: "Yūta Nakayama" },
  { slug: "zion-suzuki", apps: 17, goals: 0, division: "Premier League", updatedAt: "2026-12-30", source: "Zion Suzuki" },
  { slug: "mio-backhaus", apps: 14, goals: 0, division: "Bundesliga", updatedAt: "2026-12-20", source: "Mio Backhaus" },
  { slug: "kaishu-sano", apps: 13, goals: 0, division: "Bundesliga", updatedAt: "2026-12-13", source: "Kaishū Sano" },
  { slug: "shinnosuke-fukuda", apps: 13, goals: 0, division: "J1 100 Year Vision League", updatedAt: "2026-08-29", source: "Shinnosuke Fukuda" },
  { slug: "ao-tanaka", apps: 12, goals: 0, division: "Premier League", updatedAt: "2026-12-02", source: "Ao Tanaka" },
  { slug: "ayumu-seko", apps: 12, goals: 0, division: null, updatedAt: "2026-12-12", source: "Ayumu Seko" },
  { slug: "koki-machida", apps: 12, goals: 0, division: "Bundesliga", updatedAt: "2026-12-20", source: "Kōki Machida" },
  { slug: "ritsu-doan", apps: 12, goals: 0, division: "Bundesliga", updatedAt: "2026-12-19", source: "Ritsu Dōan" },
  { slug: "kaito-mizuta", apps: 11, goals: 0, division: "Ligue 1", updatedAt: "2026-12-19", source: "Kaito Mizuta" },
  { slug: "satoshi-tanaka", apps: 11, goals: 0, division: "Bundesliga", updatedAt: "2026-12-20", source: "Satoshi Tanaka" },
  { slug: "sho-fukuda", apps: 11, goals: 0, division: "Danish Superliga", updatedAt: "2026-12-01", source: "Shō Fukuda" },
  { slug: "junnosuke-suzuki", apps: 10, goals: 0, division: "Danish Superliga", updatedAt: "2026-10-29", source: "Junnosuke Suzuki" },
  { slug: "zento-uno", apps: 10, goals: 0, division: "Bundesliga", updatedAt: "2026-12-20", source: "Zento Uno" },
  { slug: "keigo-tsunemoto", apps: 9, goals: 0, division: "Swiss Super League", updatedAt: "2026-10-02", source: "Keigo Tsunemoto" },
  { slug: "keita-kosugi", apps: 9, goals: 0, division: "Bundesliga", updatedAt: "2026-12-19", source: "Keita Kosugi" },
  { slug: "tobias-storm", apps: 9, goals: 0, division: "Eredivisie", updatedAt: "2026-10-25", source: "Tobias Storm" },
  { slug: "tsuyoshi-watanabe", apps: 9, goals: 0, division: "Eredivisie", updatedAt: "2026-11-03", source: "Tsuyoshi Watanabe" },
  { slug: "kou-itakura", apps: 8, goals: 0, division: "Bundesliga", updatedAt: "2026-12-20", source: "Kō Itakura" },
  { slug: "nikki-havenaar", apps: 7, goals: 0, division: "Belgian Pro League", updatedAt: "2026-10-25", source: "Nikki Havenaar" },
  { slug: "taiga-hata", apps: 7, goals: 0, division: "Belgian Pro League", updatedAt: "2026-09-20", source: "Taiga Hata" },
  { slug: "takumi-minamino", apps: 7, goals: 0, division: "Ligue 1", updatedAt: "2026-12-20", source: "Takumi Minamino" },
  { slug: "daiki-hashioka", apps: 6, goals: 0, division: "Bundesliga", updatedAt: "2026-10-31", source: "Daiki Hashioka" },
  { slug: "takuya-ogiwara", apps: 6, goals: 0, division: "Belgian Pro League", updatedAt: "2026-10-11", source: "Takuya Ogiwara" },
  { slug: "hiroki-ito", apps: 5, goals: 0, division: "Bundesliga", updatedAt: "2026-12-18", source: "Hiroki Itō (footballer, born 1999)" },
  { slug: "seiya-maikuma", apps: 5, goals: 0, division: "Eredivisie", updatedAt: "2026-10-22", source: "Seiya Maikuma" },
  { slug: "shunsuke-mito", apps: 5, goals: 0, division: "Eredivisie", updatedAt: "2026-09-04", source: "Shunsuke Mito" },
  { slug: "tomoya-ando", apps: 5, goals: 0, division: "2. Bundesliga", updatedAt: "2026-09-20", source: "Tomoya Ando" },
  { slug: "genki-haraguchi", apps: 4, goals: 0, division: "Challenger Pro League", updatedAt: "2026-09-06", source: "Genki Haraguchi" },
  { slug: "gaku-nawata", apps: 3, goals: 0, division: "J1 League", updatedAt: "2026-10-11", source: "Gaku Nawata" },
  { slug: "rihito-yamamoto", apps: 3, goals: 0, division: "Bundesliga", updatedAt: "2026-12-17", source: "Rihito Yamamoto" },
  { slug: "takehiro-tomiyasu", apps: 3, goals: 0, division: "Premier League", updatedAt: "2026-12-10", source: "Takehiro Tomiyasu" },
  { slug: "rion-ichihara", apps: 1, goals: 0, division: "Eredivisie", updatedAt: "2026-10-22", source: "Rion Ichihara" },
  { slug: "hidemasa-morita", apps: 0, goals: 0, division: "Premier League", updatedAt: "2026-08-25", source: "Hidemasa Morita" },
  { slug: "kaoru-mitoma", apps: 0, goals: 0, division: "Premier League", updatedAt: "2026-05-09", source: "Kaoru Mitoma" },
  { slug: "kota-takai", apps: 0, goals: 0, division: "Belgian Pro League", updatedAt: "2026-04-25", source: "Kōta Takai" },
  { slug: "reo-hatate", apps: 0, goals: 0, division: null, updatedAt: "2026-12-19", source: "Reo Hatate" },
  { slug: "ryunosuke-sato", apps: 0, goals: 0, division: "La Liga", updatedAt: "2026-03-06", source: "Ryūnosuke Satō" },
  { slug: "shiou-fukuda", apps: 0, goals: 0, division: "2. Bundesliga", updatedAt: "2026-05-17", source: "Shiō Fukuda" },
  { slug: "sota-kawasaki", apps: 0, goals: 0, division: "Bundesliga", updatedAt: "2026-10-27", source: "Sōta Kawasaki" },
  { slug: "yukinari-sugawara", apps: 0, goals: 0, division: "Championship", updatedAt: "2026-12-20", source: "Yukinari Sugawara" },
];

export const seasonStatMap = Object.fromEntries(seasonStats.map((s) => [s.slug, s]));
