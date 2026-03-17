// ニュースデータ
// 管理者はここに記事を追加するだけでindex.html（最新10件）とNews.html（全件）に自動反映されます。
// 最新の記事を配列の先頭に追加してください。

export type NewsItem = {
  /** machine-readable date (datetime属性) */
  datetime: string;
  /** 表示用日付テキスト (例: "2026.3.26") */
  date: string;
  /** カテゴリ (例: "論文", "学会", "受賞", "その他") */
  category: string;
  /** 本文HTML文字列（リンクを含む場合はHTMLで記述） */
  html: string;
  /** 過去形HTML（省略時は自動変換）。自動変換で対応できない場合に指定 */
  htmlPast?: string;
};

export const newsItems: NewsItem[] = [
  // ===== 2026年 =====
  {
    datetime: "2026-3-26",
    date: "2026.3.26",
    category: "その他",
    html: `軽金属学会「6000系アルミニウム合金の相変態挙動および材料物性に関する研究部会」<a href="https://www.jilm.or.jp/symposium/view?id=138">公開セミナー</a>　参加者募集`,
  },
  {
    datetime: "2026-3-9",
    date: "2026.3.9",
    category: "その他",
    html: `<a href="https://www.jilm.or.jp/symposium/view?id=136">軽金属セミナー「アルミニウム合金の組織―中級編（時効析出）」（於 東京 要参加申込）</a>で講師を務めます（廣澤）`,
  },
  {
    datetime: "2026-2-21",
    date: "2026.2.21-23",
    category: "学会",
    html: `The 11th International Symposium on Advanced Functional Materials Between Yokohama National University and Changwon National University（ 於 韓国昌原 ）で口頭発表（D1：森野）、ポスター発表（M1：近藤、中島)します<a href="album/202603140241/main.html">アルバム</a>`,
  },
  {
    datetime: "2026-2-3",
    date: "2026.2.3",
    category: "その他",
    html: `小磯氏の博士論文公聴会が開催されました　<a href="http://www.materep.ynu.ac.jp/archives/info/20260203">リンク</a>`,
  },
  {
    datetime: "2026-1-23",
    date: "2026.1.23",
    category: "論文",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2026/01/76mokuji.pdf">軽金属誌に受理された学術論文</a>が公開されました`,
  },
  // ===== 2025年 =====
  {
    datetime: "2025-12-3",
    date: "2025.12.3",
    category: "学会",
    html: `<a href="https://www.jlwa.or.jp/info/files/info_20250514.pdf">軽金属溶接協会研究成果発表会（オンライン）</a>で口頭発表し、優秀発表賞を受賞しました（M1：西尾）<a href="album/202601091324/main.html">アルバム</a>`,
  },
  {
    datetime: "2025-11-12",
    date: "2025.11.12",
    category: "その他",
    html: `研究室にROUTE学生として新メンバーを迎えました（B1：安島）`,
  },
  {
    datetime: "2025-11-8",
    date: "2025.11.8",
    category: "その他",
    html: `第149回軽金属学会秋期大会（於：横浜国大　オンライン参加は要申込）で開催された<a href="https://www.youtube.com/watch?v=X0h_bAPbPcc">第13回男⼥共同参画セッション「未来の研究者たちへ ～博士学⽣の今と未来～」</a>で講演しました（D1：森野）`,
  },
  {
    datetime: "2025-11-8",
    date: "2025.11.8",
    category: "その他",
    html: `<a href="https://www.shamitsuaoi.com/">第149回軽金属学会秋期大会懇親会（於：横浜国大 要参加申込）</a>で、津軽三味線佐々木光儀流 二代目家元 佐々木光儀さんが演奏しました`,
  },
  {
    datetime: "2025-11.7-9",
    date: "2025.11.7-9",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/convention/index">第149回軽金属学会秋期大会（於：横浜国大）</a>で口頭発表（D3：小磯、M2：近藤、中野）しました`,
  },
  {
    datetime: "2025-11-1",
    date: "2025.11.1",
    category: "論文",
    html: `「プレス技術」誌に解説「短時間加熱ホットスタンピングを用いた高Si 含有リサイクルアルミニウム合金の成形性の向上」が掲載されました（廣澤）<a href="https://pub.nikkan.co.jp/book/b10151929.html">リンク</a>`,
  },
  {
    datetime: "2025-10-15",
    date: "2025.10.15",
    category: "論文",
    html: `軽金属誌に受理された学術論文が公開されました<a href="https://www.jstage.jst.go.jp/article/jilm/75/10/75_7510-T03/_article/-char/ja">リンク</a>`,
  },
  {
    datetime: "2025-9-22",
    date: "2025.9.22",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2025/07/kanto20250922.pdf">軽金属学会関東支部　第11回若手研究者ポスター発表会（於 水戸）</a>でポスター発表し、最優秀ポスター発表賞（M2：中島）、優秀ポスター発表賞（M2：中野）を受賞しました。<a href="./album/202509231926/main.html">アルバム</a>`,
  },
  {
    datetime: "2025-9-18",
    date: "2025.9.18",
    category: "その他",
    html: `<a href="https://www.ynu.ac.jp/hus/kenkyu/34063/detail.html">JST戦略的創造研究推進事業（ACT-X）</a>に採択されました（D1：森野）`,
  },
  {
    datetime: "2025-9-18",
    date: "2025.9.18",
    category: "学会",
    html: `<a href="https://www.isij.or.jp/meeting/index.html">第190回日本鉄鋼協会秋期大会（於 北海道大）</a>で口頭発表しました（D1：森野）`,
  },
  {
    datetime: "2025-9-17",
    date: "2025.9.17-19",
    category: "学会",
    html: `<a href="https://pub.confit.atlas.jp/ja/event/jimm2025autumn">第177回日本金属学会秋期大会(於 北海道大)</a>で基調講演（廣澤）、口頭発表（M2：橋本）しました`,
  },
  {
    datetime: "2025-8-25",
    date: "2025.8.25",
    category: "論文",
    html: `Materials Transactions誌に受理された学術論文が公開されました<a href="https://www.jstage.jst.go.jp/article/matertrans/66/9/66_MT-L2025001/_article/-char/ja">リンク</a>`,
  },
  {
    datetime: "2025-8-6",
    date: "2025.8.6",
    category: "受賞",
    html: `<a href="https://www.ynu.ac.jp/hus/kyomu/33911/detail.html">令和6年度ベストティーチャー賞を受賞しました（廣澤）</a>`,
  },
  {
    datetime: "2025-7-15",
    date: "2025.7.15",
    category: "論文",
    html: `<a href="https://doi.org/10.1038/s41467-025-61246-7">Nature Communications誌に受理された学術論文</a>が公開されました （<a href="https://www.ynu.ac.jp/hus/koho/33820/detail.html">国内プレスリリース</a>、<a href="https://www.eurekalert.org/news-releases/1091201?language=japanese">日本語版EurekAlert!</a>、<a href="https://www.eurekalert.org/news-releases/1091201">英語版EurekAlert!</a>、<a href="https://www.asiaresearchnews.com/content/novel-approach-reduces-alloy-microstructure-prediction-years-minutes">Asia Research News</a>）`,
  },
  {
    datetime: "2025-6-30",
    date: "2025.6.30",
    category: "論文",
    html: `<a href="https://thermec2025.sciencesconf.org/data/pages/THERMEC2025_Program_Update_30.06.2025.pdf">THERMEC'2025 International Conference on processing & manufacturing of advanced materials</a>（於 フランス・トゥール）のAluminum Alloysセッションで招待講演しました（廣澤）`,
  },
  {
    datetime: "2025-6-17",
    date: "2025.6.17",
    category: "論文",
    html: `<a href="https://www.jstage.jst.go.jp/article/jinstmet/advpub/0/advpub_J202519/_article/-char/ja/">日本金属学会誌に受理された学術論文</a>が早期公開されました`,
  },
  {
    datetime: "2025-6-16",
    date: "2025.6.16",
    category: "学会",
    html: `<a href="https://gcim2025.org/index.php?GP=pro/spk_keynote">The 3rd Global Conference on Innovative Materials (GCIM2025)</a>（於 韓国済州島）のAdvanced Structural Materialsセッションでキーノート講演しました（廣澤）`,
  },
  {
    datetime: "2025-6",
    date: "2025.6 始動",
    category: "その他",
    html: `軽金属学会「6000系アルミニウム合金の相変態挙動および材料物性に関する研究部会」<a href="https://www.jilm.or.jp/uploads_content/2025/03/bukai6000.pdf">参加委員募集</a>`,
  },
  {
    datetime: "2025-6-21",
    date: "2025.6.21",
    category: "その他",
    html: `オープンキャンパスで研究室の見学ツアーを担当します<a href="album/202506101723/1.pdf">スケジュール</a>`,
  },
  {
    datetime: "2025-6-4",
    date: "2025.6.4",
    category: "学会",
    html: `<a href="https://www.icsma20.com/">The 20th International Conference on Strength of Materials (ICSMA20)（於 京都）</a>で口頭発表（廣澤）、ポスター発表（D2：篠崎）しました`,
  },
  {
    datetime: "2025-5-23",
    date: "2025.5.23",
    category: "学会",
    html: `<a href="https://www.jsae.or.jp/assoc/event/gakkai/forum/2025ver/prog_25-Y16/">自動車技術会フォーラム「モビリティの未来に挑戦する革新的材料技術 II（軽金属・化成品）」</a>で講演しました（廣澤）`,
  },
  {
    datetime: "2025-5-16-18",
    date: "2025.5.16-18",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/convention/index">第148回軽金属学会春期大会(於 北九州国際会議場)</a>で口頭発表（M2：中島）、ポスター発表（M1：小野寺、西尾、吉池）し、小野寺君と吉池君が優秀ポスター発表賞を受賞しました<a href="album/202505201745/main.html">アルバム</a>`,
  },
  {
    datetime: "2025-4-14",
    date: "2025.4.14",
    category: "その他",
    html: `研究室にROUTE学生として新メンバーを迎えました（B2：淺井）`,
  },
  {
    datetime: "2025-4-7",
    date: "2025.4.7",
    category: "その他",
    html: `研究室に新メンバーを迎えました（M2：橋本、M1：岩瀬、B4：浜田、長谷川、二ッ森）`,
  },
  {
    datetime: "2024-3-25",
    date: "2024.3.25",
    category: "受賞",
    html: `名教就美会同窓会賞 (B4：小野寺)を受賞しました<a href="album/202504022056/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-3-25",
    date: "2024.3.25",
    category: "その他",
    html: `研究室から新たな世界にはばたくメンバーを送り出しました(M2：川名、楠本、B4：須長)<a href="album/202504022047/main.html">アルバム</a>`,
  },
  {
    datetime: "2025-3-11-13",
    date: "2025.3.11-13",
    category: "学会",
    html: `<a href="https://www.ickem.org/">The 15th International Conference on Key Engineering Materials（於 ポルトガル）</a>で口頭発表し、<a href="./image/20250323_morino_award.pdf">Best Presentation Award</a>を受賞しました（M2：森野）<a href="album/202503232117/main.html">アルバム</a>`,
  },
  {
    datetime: "2025-3-4",
    date: "2025.3.4",
    category: "セミナー",
    html: `<a href="https://www.jilm.or.jp/page-event09">軽金属セミナー「アルミニウム合金の組織―中級編（時効析出）」（於 東京 要参加申込）</a>で講師を務めました（廣澤）`,
  },
  {
    datetime: "2025-3-3-4",
    date: "2025.3.3-4",
    category: "学会",
    html: `<a href="https://www.nims.go.jp/project/ext/comptd-jimm/WS2_Program_Posters.pdf">日本金属学会状態図・計算熱力学研究会ワークショップ「現代に適応するデータベース」（於 豊田理化学研究所）</a>でポスター発表しました（M2: 森野）`,
  },
  {
    datetime: "2025-2-20",
    date: "2025.2.20",
    category: "その他",
    html: `<a href="./image/20250108_ynu_simposium（最終）.pdf">横浜国立大学博士学生支援シンポジウム「一体、何のメリットがあって博士課程に進学するのか ～武田先生と考える Z 世代の博士進学とキャリア形成～」（於 中央図書館メディアホール 参加無料 ）</a>にパネリストとして登場しました（M2: 森野）<a href="album/202503031135/main.html">アルバム</a>`,
  },
  {
    datetime: "2025-2-18",
    date: "2025.2.18",
    category: "受賞",
    html: `<a href="./image/20250312_kawana_award.pdf">自動車技術会大学院研究奨励賞</a>を受賞しました (M2：川名)`,
  },
  {
    datetime: "2025-1-7",
    date: "2025.1.7",
    category: "論文",
    html: `<a href="https://www.jstage.jst.go.jp/article/jinstmet/89/1/89_JD202411/_article/-char/ja">日本金属学会誌に受理された学術論文</a>が公開されました`,
  },
  // ===== 2024年 =====
  {
    datetime: "2024-12-28",
    date: "2024.12.28",
    category: "論文",
    html: `「熱処理」誌に<a href="https://jsht.or.jp/wp-content/uploads/2025/01/Netsushori_vol.64_no1-6index.pdf">技術解説「アルミニウム合金の熱処理」</a>が掲載されました（廣澤）`,
  },
  {
    datetime: "2024-12-27",
    date: "2024.12.27",
    category: "その他",
    html: `横浜国立大学 YouTube公式チャンネルで <a href="https://www.youtube.com/watch?v=JH8I8Qg-2Vs">「研究者の明るい未来とは　学生視点で理化学研究所へ突撃！！」</a>が公開されました`,
  },
  {
    datetime: "2024-12-20",
    date: "2024.12.20",
    category: "論文",
    html: `共著者となっているReview論文がJournal of Alloys and Compounds誌の<a href="./image/20241220_Best Paper Awards 2024.pdf">Best Paper Awards 2024</a>に選出されました`,
  },
  {
    datetime: "2024-12-3",
    date: "2024.12.3および6",
    category: "セミナー",
    html: `<a href="https://www.kistec.jp/learn/aluminum/">神奈川県立産業技術総合研究所「アルミニウム合金の基礎と応用セミナー」（オンライン 要参加申込）</a>で講師を務めました（廣澤）`,
  },
  {
    datetime: "2024-12-3",
    date: "2024.12.3",
    category: "学会",
    html: `軽金属溶接協会研究成果発表会（オンライン）で口頭発表し、<a href="./image/20241220_kusumoto_award.pdf">優秀発表賞</a>を受賞しました（M2：楠元）`,
  },
  {
    datetime: "2024-11-20",
    date: "2024.11.20 申込締切",
    category: "学会",
    html: `<a href="https://thermec2025.sciencesconf.org/resource/page/id/12">THERMEC'2025国際会議（2025年6月 於 フランス・トゥール）</a>で「Al Alloys」セッション を主宰します（廣澤）`,
  },
  {
    datetime: "2024-11-15",
    date: "2024.11.15 申込締切",
    category: "学会",
    html: `<a href="https://www.icsma20.com/">ICSMA20国際会議（2025年6月 於 京都）</a>の国内組織委員を務めます（廣澤）`,
  },
  {
    datetime: "2024-11-8-10",
    date: "2024.11.8-10",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/convention/index">第147回軽金属学会秋期大会（於 群馬大）</a>で口頭発表しました（廣澤、M2：川名、楠元）`,
  },
  {
    datetime: "2024-10-25",
    date: "2024.10.25",
    category: "イベント",
    html: `第２回３研究室合同研究会（於 横浜国大）を開催しました<a href="album/202411180623/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-9-19",
    date: "2024.9.19",
    category: "学会",
    html: `<a href="https://www.isij.or.jp/meeting/2024autumn/index.html#about">第188回日本鉄鋼協会秋期大会（於 大阪大）</a>で口頭発表しました（M2：森野）`,
  },
  {
    datetime: "2024-9-15-18",
    date: "2024.9.15-18",
    category: "学会",
    html: `<a href="https://metalforming.agh.edu.pl/">Metal Forming 2024国際会議（於 ポーランド・クラクフ）</a>で口頭発表しました（M2：川名）<br><a href="https://mrforum.com/wp-content/uploads/open_access/9781644903254/39.pdf">アブストラクト</a>は<a href="https://mrforum.com/wp-content/uploads/open_access/9781644903254/25.pdf">こちら</a>`,
  },
  {
    datetime: "2024-9-4",
    date: "2024.9.4",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2024/06/kantoposter2024.pdf">軽金属学会関東支部　第10回若手研究者ポスター発表会（於 工学院大）</a>でポスター発表しました（M1：中島）`,
  },
  {
    datetime: "2024-9-1",
    date: "2024.9.1",
    category: "論文",
    html: `<a href="https://www.jstage.jst.go.jp/article/matertrans/65/9/65_MT-M2024071/_pdf/-char/ja">Materials Transactions誌に受理された解説記事</a>が公開されました`,
  },
  {
    datetime: "2024-7-17-19",
    date: "2024.7.17-19",
    category: "学会",
    html: `<a href="http://www.materep.ynu.ac.jp/isafm2024">The 10th International Symposium on Advanced Functional Materials Between Yokohama National University and Changwon National University（ 於 横浜国大 ）</a>でポスター発表し（M1：近藤、中野)、近藤君が<a href="./image/20240802_kondou_award.pdf">Excellent Poster Award</a>を受賞しました<a href="album/202407201913/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-7-11",
    date: "2024.7.11 申込締切",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/convention/index">第147回軽金属学会秋期大会（群馬大）</a>でテーマセッション 「6000系アルミニウム合金の相変態挙動と材料特性」を主宰します（廣澤）`,
  },
  {
    datetime: "2024-6-23-27",
    date: "2024.6.23-27",
    category: "学会",
    html: `<a href="https://icaa19.org/">The 19th International Conference on Aluminium Alloys（於 米国アトランタ）</a>で口頭発表（廣澤、D3：馬、D2：小磯）しました<a href="album/202407101439/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-6-10",
    date: "2024.6.10",
    category: "論文",
    html: `<a href="https://journals.aps.org/pre/abstract/10.1103/PhysRevE.109.065303">PHYSICAL REVIEW E誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2024-5-19",
    date: "2024.5.19-23",
    category: "学会",
    html: `<a href="https://pf24.dataee.net/">The 5th International Symposium on Phase-Field Modelling in Materials Science（於 中国抗州）</a>で口頭発表（M2：森野）しました<a href="album/202405241025/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-5-10",
    date: "2024.5.10-12",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/convention/index">第146回軽金属学会春期大会(名古屋大＋オンライン)</a>で口頭発表（廣澤、D3：馬、D2：小磯、D1：篠﨑）、ポスター発表（M1：近藤、中島、中野）しました`,
  },
  {
    datetime: "2024-5-10",
    date: "2024.5.10",
    category: "その他",
    html: `<a href="https://www.fse.ynu.ac.jp/">理工学府のホームページ</a>で「リケジョの部屋」が公開されました。新作動画２本 「博士女子が産総研に潜入！女性博士ライフ＆キャリアの真実に迫る！」、「博士女子が聞いてみた‼女性研究者の活躍にとって大事なことって？」がご覧頂けます。`,
  },
  {
    datetime: "2024-5-9",
    date: "2024.5.9",
    category: "論文",
    html: `<a href="https://www.sciencedirect.com/science/article/pii/S0925838824012544?via%3Dihub">共著者となっているReview論文</a>がJournal of Alloys and Compounds誌で公開されました`,
  },
  {
    datetime: "2023-4-19",
    date: "2024.4.19",
    category: "セミナー",
    html: `<a href="https://www.rdsc.co.jp/seminar/2404105">R&D支援セミナー「アルミニウムおよびアルミニウム合金の基礎」（オンライン 要参加申込）</a>で講師を務めました (廣澤)`,
  },
  {
    datetime: "2024-4-5",
    date: "2024.4.5",
    category: "研究室",
    html: `研究室に新メンバーを迎えました（D1：篠﨑、B4：須長、小野寺、西尾、吉池）`,
  },
  {
    datetime: "2024-3-25",
    date: "2024.3.25",
    category: "受賞",
    html: `<a href="./image/20240802_nakano_award.pdf">日本金属学会・日本鉄鋼協会奨学賞</a>(B4：中野)、名教就美会同窓会賞 (B4：中島)を受賞しました<a href="album/202403281213/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-3-25",
    date: "2024.3.25",
    category: "その他",
    html: `研究室から新たな世界にはばたくメンバーを送り出しました(M2：井上、温、片岡、B4：橋本)<a href="album/202403271115/main.html">アルバム</a>`,
  },
  {
    datetime: "2024-3-13",
    date: "2024.3.13-15",
    category: "学会",
    html: `<a href="https://www.isij.or.jp/meeting/2024spring/participation.html#participation">第187回日本鉄鋼協会春期大会（於 東京理科大）</a>で口頭発表しました（M1: 森野）`,
  },
  {
    datetime: "2024-3-9",
    date: "2024.3.9",
    category: "セミナー",
    html: `<a href="https://www.jilm.or.jp/page-society6000active#title09">軽金属学会「6000系アルミニウム合金の相変態挙動研究部会」公開セミナー（オンライン 参加無料）</a>参加者募集`,
  },
  {
    datetime: "2024-2-29",
    date: "2024.2.29",
    category: "その他",
    html: `横浜国立大学 YouTube公式チャンネルで <a href="https://youtu.be/Cam0LXgI_Xc?si=agYLyY8vVqC-_Ocb">「教えて！女性博士のライフ＆キャリア OG×現役学生生対談」</a>が公開されました`,
  },
  {
    datetime: "2024-2-27",
    date: "2024.2.27",
    category: "イベント",
    html: `ダイバーシティ推進シンポジウム「女性研究者の未来を拓く」（於 中央図書館メディアホール 参加無料）を開催しました <a href="image/202402021315.pdf">チラシ１</a> <a href="image/202402021316.pdf">チラシ２</a>`,
  },
  {
    datetime: "2024-1-22",
    date: "2024.1.22",
    category: "受賞",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2024/01/r5kibounohoshi.pdf">軽金属希望の星賞</a>を受賞しました（ M2：片岡 ）`,
  },
  // ===== 2023年 =====
  {
    datetime: "2023-12-19",
    date: "2023.12.19",
    category: "セミナー",
    html: `<a href="https://www.jilm.or.jp/symposium/view?id=95">軽金属セミナー「アルミニウム合金の組織―中級編（時効析出）」（オンライン 要参加申込）</a>で講師を務めました（廣澤）`,
  },
  {
    datetime: "2023-12-15",
    date: "2023.12.15",
    category: "論文",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2023/12/mokuji7312.pdf">軽金属誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-12-9",
    date: "2023.12.9",
    category: "その他",
    html: `第二回廣澤研OB会（於 横浜）が開催されました <a href="./album/202312181219/main.html">アルバム</a>`,
  },
  {
    datetime: "2023-12-1",
    date: "2023.12.1および5",
    category: "セミナー",
    html: `<a href="https://www.kistec.jp/learn/aluminumseminar/">神奈川県立産業技術総合研究所「アルミニウム合金の基礎と応用セミナー」（オンライン 要参加申込）</a>で講師を務めました（廣澤）`,
  },
  {
    datetime: "2023-11-27",
    date: "2023.11.27-28",
    category: "学会",
    html: `<a href="image/20231127_info_20231107.pdf">軽金属溶接協会研究成果発表会（オンライン）</a>で口頭発表しました（M1：楠元）`,
  },
  {
    datetime: "2023-11-19",
    date: "2023.11.19-23",
    category: "学会",
    html: `<a href="https://pricm11.org/index.php">The 11th Pacific Rim International Conference on Advanced Materials and Processing (PRICM11)（於 韓国済州島）</a>で招待講演（廣澤）、口頭発表（M1：川名、楠元、森野）しました <a href="./album/202311271510/main.html">アルバム</a>`,
  },
  {
    datetime: "2023-11-13",
    date: "2023.11.13-16",
    category: "学会",
    html: `<a href="https://jsht.or.jp/ifhtse2023/index.html">The 28th IFHTSE2023 congress（於 横浜）</a>で口頭発表（廣澤、M1：川名、楠元、森野）しました<a href="./album/202311161719/main.html">アルバム</a>`,
  },
  {
    datetime: "2023-11-10",
    date: "2023.11.10-12",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/page-convention01145hybrid">第145回軽金属学会秋期大会（於 東京都立大）</a>で口頭発表しました（M2：片岡）`,
  },
  {
    datetime: "2023-10-25",
    date: "2023.10.25",
    category: "論文",
    html: `<a href="image/202311161717_aging.pdf">「ぷらすとす」誌10月号に解説「熱処理型アルミニウム合金の微視的組織と析出強化」</a>が掲載されました（廣澤）`,
  },
  {
    datetime: "2023-10-20",
    date: "2023.10.20",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2023/07/kanto20231020.pdf">軽金属学会関東支部　第9回若手研究者ポスター発表会（於 群馬大）</a>でポスター発表しました（M2：片岡、M1：楠元）`,
  },
  {
    datetime: "2023-10-18",
    date: "2023.10.18",
    category: "研究室",
    html: `研究室に<a href="http://es-route.ynu.ac.jp/">ROUTE学生</a>として新メンバーを迎えました（B1：日野）`,
  },
  {
    datetime: "2023-10-13",
    date: "2023.10.13",
    category: "学会",
    html: `<a href="./image/20231013.pdf">第１回３研究室合同研究会（於 芝浦工大）</a>を開催しました　<a href="./album/202310191037/202310191037.html">アルバム</a>`,
  },
  {
    datetime: "2023-09-26",
    date: "2023.9.26",
    category: "研究室",
    html: `<a href="./album/2023092601/2023092601.html">研究室から新たな世界にはばたくメンバーを送り出しました(D3：許)</a>`,
  },
  {
    datetime: "2023-9-19",
    date: "2023.9.19-22",
    category: "学会",
    html: `<a href="https://confit.atlas.jp/guide/event/jim2023autumn/top">第173回日本金属学会秋期大会(於 富山)</a>で口頭発表（D3：許、M1: 川名、森野）しました`,
  },
  {
    datetime: "2023-8-1",
    date: "2023.8.1",
    category: "その他",
    html: `<a href="https://www.ynu.ac.jp/hus/sangaku/30543/detail.html">東芝マテリアル株式会社との包括連携</a>が締結されました`,
  },
  {
    datetime: "2023-07-24",
    date: "2023.7.24",
    category: "研究室",
    html: `許君の<a href="https://www.fse.ynu.ac.jp/students/others/defense/docs/defense_schedule.pdf?230704">博士論文発表会（公聴会）</a>が開催されました`,
  },
  {
    datetime: "2023-07-13",
    date: "2023.7.13",
    category: "論文",
    html: `<a href="https://www.sciencedirect.com/science/article/pii/S0042207X23005948?dgcid=coauthor">Vacuum誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-06-19",
    date: "2023.6.19",
    category: "学会",
    html: `<a href="./image/20230619_研究部会紹介.pdf">軽金属学会「6000系アルミニウム合金の相変態挙動研究部会」の紹介記事</a>が軽金属誌で公開されました`,
  },
  {
    datetime: "2023-06-15",
    date: "2023.6.15",
    category: "論文",
    html: `<a href="https://www.jstage.jst.go.jp/article/isijinternational/63/6/63_ISIJINT-2022-562/_article/-char/en">ISIJ International誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-05-31",
    date: "2023.5.31申込締切",
    category: "学会",
    html: `<a href="https://pricm11.org/index.php">PRICM11国際会議(於 韓国済州島)</a>でSymposium D "Light Metals and Alloys"を主宰します（廣澤）`,
  },
  {
    datetime: "2023-05-25",
    date: "2023.5.25",
    category: "論文",
    html: `<a href="https://www.sciencedirect.com/science/article/pii/S1359646223002282">Scripta Materialia誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-05-19",
    date: "2023.5.19",
    category: "論文",
    html: `<a href="https://www.jstage.jst.go.jp/article/matertrans/advpub/0/advpub_MT-MF2022047/_article/-char/en">Materials Transactions誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-05-12",
    date: "2023.5.12-14",
    category: "学会",
    html: `第144回軽金属学会春期大会(香川大＋オンライン)で口頭発表（廣澤）、ポスター発表（M1：楠元）し、楠元君が<a href="./image/20230519_kusumoto_award.pdf">軽金属溶接協会優秀ポスター賞</a>を受賞しました`,
  },
  {
    datetime: "2023-04-21",
    date: "2023.4.21",
    category: "研究室",
    html: `研究室に<a href="http://es-route.ynu.ac.jp/">ROUTE学生</a>として新メンバーを迎えました（B2：須藤）`,
  },
  {
    datetime: "2023-04-14",
    date: "2023.4.14-15",
    category: "講演",
    html: `<a href="./image/20230412_program.pdf">INPART workshop (於 東工大)</a>で口頭発表しました (廣澤)`,
  },
  {
    datetime: "2023-04-10",
    date: "2023.4.10",
    category: "研究室",
    html: `研究室に新メンバーを迎えました（D1：小磯、B4：近藤、中島、中野、橋本）`,
  },
  {
    datetime: "2023-03-27",
    date: "2023.3.27",
    category: "講演",
    html: `<a href="https://www.jilm.or.jp/symposium/view?id=82">軽金属学会シンポジウム「軽金属材料の高強度化の最前線」(東京 要参加申込 )</a>で講師を務めました (廣澤)`,
  },
  {
    datetime: "2023-03-23",
    date: "2023.3.23",
    category: "研究室",
    html: `研究室から新たな世界にはばたくメンバーを送り出しました(M2：萱沼、須向、中村、B4：春日、長)`,
  },
  {
    datetime: "2023-03-23",
    date: "2023.3.23",
    category: "受賞",
    html: `<a href="./image/20230412_award.jpeg">日本金属学会・日本鉄鋼協会奨学賞</a>(B4：川名)、名教就美会同窓会賞 (B4：楠元)を受賞しました`,
  },
  {
    datetime: "2023-03-10",
    date: "2023.3.10",
    category: "学会",
    html: `<a href="https://confit.atlas.jp/guide/event/jim2023spring/session/4B04-08/tables?AZhyHGIZJj">日本金属学会2023年春期講演大会（於 東京大学駒場キャンパス）</a>で企画シンポジウム「工業製品における材料選択とマルチマテリアル構造～自動車ボディ～」を開催しました`,
  },
  {
    datetime: "2023-02-18",
    date: "2023.2.18",
    category: "学会",
    html: `<a href="https://jimm.jp/event/symposium/contents/symposium_002.html">日本金属学会シンポジウム「ミルフィーユ構造の創製とキンク強化：新強化原理として見えてきたこと」（東京 要参加申込）</a>が開催されました`,
  },
  {
    datetime: "2023-02-16",
    date: "2023.2.16",
    category: "論文",
    html: `<a href="https://www.sciencedirect.com/science/article/pii/S0927025623000666?dgcid=coauthor">Computational Materials Science誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-01-27",
    date: "2023.1.27",
    category: "講演",
    html: `<a href="https://www.jilm.or.jp/symposium/view?id=73">軽金属セミナー「アルミニウム合金の組織―中級編（時効析出）」（オンライン 要参加申込）</a>で講師を務めました (廣澤)`,
  },
  {
    datetime: "2023-01-25",
    date: "2023.1.25",
    category: "論文",
    html: `<a href="https://www.jstage.jst.go.jp/article/matertrans/64/2/64_MT-LA2022049/_article">Materials Transactions誌に受理された学術論文</a>が公開されました`,
  },
  {
    datetime: "2023-01-15",
    date: "2023.1.15",
    category: "学会",
    html: `<a href="https://www.jilm.or.jp/uploads_content/2023/01/mokuji7301.pdf">「軽金属」誌1月号</a>に三菱重工業株式会社・軽金属学会トップ座談会「宇宙産業のものづくり技術と軽金属の可能性」が掲載されました`,
  },
];

// News.html で使う年ごとのグループ
export const years = [...new Set(
  newsItems.map(item => {
    const m = item.datetime.match(/^(\d{4})/);
    return m ? m[1] : "0000";
  })
)].sort((a, b) => Number(b) - Number(a));

export function getNewsByYear(year: string): NewsItem[] {
  return newsItems.filter(item => item.datetime.startsWith(year));
}
