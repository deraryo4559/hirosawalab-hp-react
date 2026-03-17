import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";
import NewsItem from "../components/NewsItem";
import { years, getNewsByYear } from "../data/news";

export default function NewsPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="新着情報" currentHref="News.html" />
          <h1>新着情報</h1>

          {/* 年ジャンプボタン */}
          <ul className="jump-btn">
            {years.map(year => (
              <li key={year}>
                <a href={`#${year}y`}>{year}年</a>
              </li>
            ))}
            <li><a href="#2022y">2022年</a></li>
            <li><a href="#2021y">2021年</a></li>
            <li><a href="#2020y">2020年以前</a></li>
          </ul>

          {/* 年ごとのニュース（2023年以降） */}
          {years.map(year => (
            <div key={year}>
              <h2 className="label" id={`${year}y`}>{year}年</h2>
              <ul className="news-list">
                {getNewsByYear(year).map((item, i) => (
                  <NewsItem key={i} item={item} />
                ))}
              </ul>
            </div>
          ))}

          {/* 2022年：旧形式 */}
          <h2 className="label" id="2022y">2022年</h2>
          <ul className="news-list">
            {[
              { date: "2022.12.21", html: `<a href="https://youtu.be/JypBt9p9V24">東進TV YouTube公式チャンネル</a>で機械・材料・海洋系学科の紹介をしました (廣澤)` },
              { date: "2022.11.15", html: `<a href="https://www.rdsc.co.jp/seminar/221152">R&D支援セミナー「アルミニウムおよびアルミニウム合金の基礎」(オンライン　要参加申込 )</a>で講師を務めました (廣澤)` },
              { date: "2022.11.11-13", html: `<a href="https://www.jilm.or.jp/uploads_content/2022/09/143pro.pdf"> 第143回軽金属学会秋期大会（於 東京工業大＋オンライン）</a>で基調講演（廣澤）、口頭発表（D1:馬、M2:中村）しました` },
              { date: "2022.10.21", html: `<a href="https://www.jstage.jst.go.jp/article/tetsutohagane/108/11/108_TETSU-2022-053/_article/-char/ja/">鉄と鋼誌に受理された学術論文</a>が公開されました` },
              { date: "2022.10.21", html: `<a href="https://www.isij.or.jp/event/event2022/20221021.html">日本鉄鋼協会/日本金属学会九州支部秋季講演会（於 熊本大学　要参加申込）</a>で講演しました（廣澤）` },
              { date: "2022.9.23", html: `<a href="https://confit.atlas.jp/guide/event/jim2022autumn/session/4A01-03/category">日本金属学会2022年秋期講演大会(於 福岡)</a>で企画シンポジウム「若手研究者へ贈る研究のヒントV～未踏領域へ到達するために～」を開催しました` },
              { date: "2022.9.20-23", html: `<a href="https://confit.atlas.jp/guide/event/jim2022autumn/top">第171回日本金属学会秋期大会(於 福岡)</a>で口頭発表（D3：許）、ポスター発表（M1: 温）しました` },
              { date: "2022.9.17", html: `<a href="https://www.jilm.or.jp/uploads_content/2022/09/kanto20220917new.pdf">軽金属学会関東支部　第7回若手研究者講演発表会（オンライン開催）</a>で講演（M2:須向、M1:井上）し、須向君が「最優秀ポスター賞」を受賞しました` },
              { date: "2022.9.15", html: `<a href="./media/20220915.pdf">軽金属誌でミニ特集「アルミニウムによる脱炭素社会への取り組み」</a>を企画しました（廣澤）` },
              { date: "2022.9.8", html: `<a href="https://www.jilm.or.jp/symposium/view?id=70">軽金属学会「6000系アルミニウム合金の相変態挙動研究部会」公開セミナー(於 富山 および オンライン)</a>参加者募集` },
              { date: "2022.9.4-8", html: `<a href="https://icaa18.org/program">The 18th International Conference on Aluminum Alloys(ICAA18) (於 富山)</a>で口頭発表 (廣澤、M2：萱沼)、ポスター発表（D1：馬）しました` },
              { date: "2022.7.31", html: `<a href="http://www.jseme.or.jp/">電気加工学会誌 第56巻第142号</a>に解説「アルミニウム合金の諸特性とアプリケーション動向」が掲載されました（廣澤）` },
              { date: "2022.7.27", html: `<a href="https://youtu.be/xDFxCFUxPt4">オープンキャンパス2022 模擬講義「材料選択と適材適所～飲料容器を例として～」</a>が公開されました` },
              { date: "2022.7.15", html: `<a href="./media/20220722.pdf">軽金属誌に研究室の紹介記事</a>が掲載されました` },
              { date: "2022.7.13,20", html: `<a href="https://www.kistec.jp/learn/sme/machinematerialbasicseminar/"> 神奈川県立産業技術総合研究所「機械材料基礎セミナー～金属の機械的性質から加工まで～」（オンライン 要参加申込）</a>で講師を務めました（廣澤）` },
              { date: "2022.6.26", html: `<a href="https://www.ynu.ac.jp/exam/ynu/opencampus.html">オープンキャンパス2022（要事前来場予約）</a>で模擬講義「周期表と金属元素～自動車から管楽器、ジュエリーまで～」を行いました（廣澤）` },
              { date: "2022.5.28-29", html: `<a href="https://www.jilm.or.jp/convention/index">第142回軽金属学会春期大会(オンライン開催)</a>で口頭発表（M2:須向）、ポスター発表（M1：井上、片岡）し、井上君が優秀ポスター発表賞を受賞しました` },
              { date: "2022.5.25", html: `<a href="https://gakkai-web.net/jsae/s/pro2022/session/14.html">自動車技術会2022年春季大会（パシフィコ横浜＋オンライン)でオーガナイズドセッション「自動車用材料の水素に関わる諸問題」</a>を開催しました（廣澤）` },
              { date: "2022.4.5", html: `研究室に新メンバーを迎えました（B4：春日、川名、楠元、長、森野）` },
              { date: "2022.3.24", html: `研究室から新たな世界にはばたくメンバーを送り出しました(増田、M2：山根、金、B4：田中、景山)` },
              { date: "2022.3.24", html: `軽金属希望の星賞を受賞しました (M2：金)` },
              { date: "2022.3.15", html: `<a href="https://confit.atlas.jp/guide/event/jim2022spring/top">日本金属学会2022年春期講演大会(オンライン開催)</a>で企画シンポジウム「工業製品における材料選択とマルチマテリアル構造～建築構造物～」を開催しました` },
              { date: "2022.3.4", html: `<a href="media/20220308101603.pdf">軽金属学会関東支部70周年記念表彰式</a>で関東支部功労賞を受賞しました（廣澤）` },
              { date: "2022.1.28", html: `<a href="https://www.jilm.or.jp/symposium/view?id=54">軽金属セミナー「アルミニウム合金の組織―中級編（時効析出）」（オンライン 要参加申込）</a>で講師を務めました（廣澤）` },
              { date: "2022.1.15", html: `<a href="https://www.jilm.or.jp/page-publication03">「軽金属」誌1月号</a>にトヨタ自動車株式会社・軽金属学会トップ座談会「CO2ゼロに向けて軽金属ができること」が掲載されました` },
              { date: "2022.1.10　申込締切", html: `<a href="https://www.icaa18.org/">The 18th International Conference on Aluminum Alloys(ICAA18) (9月 富山＋オンライン)</a>が開催されます` },
              { date: "2022.1.5", html: `研究室に新メンバーを迎えました（技術補佐員：大瀧）` },
            ].map((item, i) => (
              <li key={i}>
                <strong>{item.date}</strong><br />
                <p dangerouslySetInnerHTML={{ __html: item.html }} />
              </li>
            ))}
          </ul>

          {/* 2021年：旧形式 */}
          <h2 className="label" id="2021y">2021年</h2>
          <ul className="news-list">
            {[
              { date: "2021.12.13-16", html: `<a href="https://mrm2021.jmru.org/">Materials Research Meeting 2021 (MRS 2021) (横浜＋オンライン)</a>で講演しました (廣澤)` },
              { date: "2021.11.27", html: `<a href="https://www.jilm.or.jp/uploads_content/2021/09/kanto202111.pdf">軽金属学会関東支部　第6回若手研究者講演発表会（オンライン開催）</a>で講演（M2:金、馬）し、金君が「自動車賞」を受賞しました` },
              { date: "2021.11.13-14", html: `<a href="https://www.jilm-annual-meeting.org/202110/index.html"> 第141回軽金属学会秋期大会（オンライン開催）</a>で口頭発表（増田、M2:金、M1:萱沼）、ポスター発表（M2:馬、M1:中村）しました` },
              { date: "2021.11.12", html: `<a href="https://www.jilm.or.jp/70th_anniversary/project.html#member">軽金属学会創立70周年記念式典（オンライン開催）</a>で70周年記念感謝状（廣澤）、最優秀希望の星賞（増田）を受賞しました` },
              { date: "2021.10.1-30", html: `<a href="https://es100.ynu.ac.jp/">横浜国立大学理工系創立100周年記念事業学生参加イベント「YNU理工系合同研究シンポジウム」</a>で研究室の紹介を行いました（M1:萱沼、中村）` },
              { date: "2021.10.3-8", html: `<a href="http://www.iumrs-ica2021.org/speakers.php#topic4"> International Union of Materials Research Societies - International Conference in Asia 2021 (IUMRS-ICA 2021) (オンライン)</a>で招待講演しました(廣澤)` },
              { date: "2021.10.1", html: `<a href="https://www.jilm.or.jp/page-event09">軽金属セミナー「アルミニウム合金の組織―中級編（時効析出）」（オンライン 要参加申込）</a>で講師を務めました（廣澤）` },
              { date: "2021.7.9", html: `<a href="https://www.jsae.or.jp/02event/forum.php">自動車技術会フォーラム「自動車の大変革を担う材料技術の最新動向I（鉄鋼）II（軽金属・化成品）」</a>をオンライン開催しました（廣澤）` },
              { date: "2021.7.6", html: `<a href="https://link.springer.com/article/10.1007/s11661-021-06347-w">Metallurgical and Materials Transactions A誌に受理された学術論文</a>が公開されました` },
              { date: "2021.5.27", html: `<a href="https://gakkai-web.net/jsae/s/pro2021/index.html">自動車技術会2021年春季大会（オンライン開催)でオーガナイズドセッション「自動車軽量化のための革新的新構造材料開発I,II」</a>を開催しました（廣澤）` },
              { date: "2021.5.15-16", html: `<a href="https://www.jilm.or.jp/convention/index">第140回軽金属学会春期大会(オンライン開催)</a>で口頭発表しました（廣澤）` },
              { date: "2021.4.9", html: `研究室に新メンバーを迎えました（B4：井上、温、景山、片岡、田中）` },
              { date: "2021.3.25", html: `研究室から新たな世界にはばたくメンバーを送り出しました(岩岡、M2：豊島、堀、三富、B4：野崎)` },
              { date: "2021.3.25", html: `軽金属希望の星賞 (M2：豊島)、名教就美会同窓会賞 (B4：中村)を受賞しました` },
              { date: "2021.2.2", html: `<a href="https://link.springer.com/article/10.1007/s10853-020-05484-8">Jounal of Materials Science誌に受理された学術論文</a>が公開されました` },
              { date: "2021.2.2", html: `<a href="https://www.jilm.or.jp/page-organization0406">軽金属学会研究部会「6000系アルミニウム合金の相変態挙動研究部会」</a>参加者募集` },
              { date: "2021.1.25", html: `<a href="http://www.jstp.jp/publication/journal/backnumber/2021-1/">「ぷらすとす」誌1月号</a>に解説「摩擦および加工発熱の影響を補正した各種アルミニウム合金の構成方程式の導出」が掲載されました（五島、北中、廣澤）` },
            ].map((item, i) => (
              <li key={i}>
                <strong>{item.date}</strong><br />
                <p dangerouslySetInnerHTML={{ __html: item.html }} />
              </li>
            ))}
          </ul>

          {/* 2020年以前は旧サイトに誘導 */}
          <h2 className="label" id="2020y">2020年以前</h2>
          <p>
            2020年以前のニュースは<a href="./oldsite/index.html">旧サイト</a>をご覧ください。
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
