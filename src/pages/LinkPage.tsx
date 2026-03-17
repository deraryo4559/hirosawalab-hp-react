import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

export default function LinkPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="リンク" currentHref="Link.html" />
          <h1>リンク</h1>
          <ul>
            <li><a href="https://www.ynu.ac.jp/" target="_blank" rel="noopener noreferrer">横浜国立大学</a></li>
            <li><a href="http://www.materep.ynu.ac.jp/" target="_blank" rel="noopener noreferrer">横浜国立大学　理工学部　機械・材料・海洋系学科　材料工学教育プログラム</a></li>
            <li><a href="./oldsite/index.html">廣澤研究室　旧サイト</a></li>
            <li><a href="#"></a></li>
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
}
