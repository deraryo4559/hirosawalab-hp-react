import Header from "../components/Header";
import Footer from "../components/Footer";
import NewsItem from "../components/NewsItem";
import { newsItems } from "../data/news";

const TOP_NEWS_COUNT = 10;

export default function HomePage() {
  const topNews = newsItems.slice(0, TOP_NEWS_COUNT);

  return (
    <>
      <Header isTop={true} />
      <div className="content">
        <div className="wrap">
          {/* What's New */}
          <section className="Whats-News">
            <h2 className="label">What's New</h2>
            <div className="news-list">
              <ul>
                {topNews.map((item, i) => (
                  <NewsItem key={i} item={item} />
                ))}
              </ul>
              <div className="button">
                <a href="News.html">お知らせ一覧</a>
              </div>
            </div>
          </section>

          {/* 研究室PR */}
          <section className="Lab-PR">
            <h2 className="label">研究室PR</h2>
            <p>
              今年度は上はD3（博士課程3年）から下はB1（学部1年）まで学生総勢18名となり、ますます充実した体制となりました。今年度の研究テーマも多くがアルミニウム合金に関するもので、「高強度、高剛性、高耐熱性」、「超微細粒、ナノクラスタ、マイクロアロイング」、「第一原理計算、分子動力学法、状態図計算（Calphad法）」、そして「カーボンニュートラル、SDGs、リサイクル」をキーワードに、高性能・高機能・低環境負荷構造材料を開発するための『微視的組織制御・解析』、『材料特性評価』 ならびに『計算材料学による機構解明』を行っています。テーマの多くは、科学研究費補助金や共同研究、受託研究、研究部会などに参画しながら実施しており、国内外の大学や企業の研究者と同じ土俵で議論することで、研究に求められる姿勢や明晰さ、厳しさを身に付け、学生であってもしっかりと成果を出すことを求めています。世の中の役に立つ材料を創製し、ものつくりを通して学生が存分に活躍できる研究室を目指しています。
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
