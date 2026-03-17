import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

export default function MemberPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="メンバー" currentHref="Member.html" />
          <h1>メンバー</h1>

          <section className="staff">
            <h2 className="label">職員/Staffs</h2>
            <table>
              <tbody>
                <tr>
                  <th>教授<br />Professor</th>
                  <td><a href="https://er-web.ynu.ac.jp/html/HIROSAWA_Shoichi/ja.html">廣澤 渉一<br />Shoichi Hirosawa</a></td>
                </tr>
                <tr>
                  <th>技術補佐員<br />Technical Staff</th>
                  <td>大瀧 光弘<br />Mitsuhiro Ootaki</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="student">
            <h2 className="label">学生/Students</h2>

            <h3>博士課程/Doctor course</h3>
            <table>
              <tbody>
                <tr>
                  <th>D3</th>
                  <td>馬 鵬程<br />Ma Pengcheng</td>
                </tr>
                <tr>
                  <th>D3</th>
                  <td>小磯 尚大<br />Koiso Naohiro</td>
                </tr>
                <tr>
                  <th>D2</th>
                  <td>篠﨑 崇<br />Shinozaki Takashi</td>
                </tr>
                <tr>
                  <th>D1</th>
                  <td><a href="./album/info_morino.html">森野 琢水<br />Morino Takumi</a></td>
                </tr>
              </tbody>
            </table>

            <h3>修士課程/Master course</h3>
            <table>
              <tbody>
                <tr>
                  <th>M2</th>
                  <td>近藤 快一<br />Kondo Kaichi</td>
                </tr>
                <tr>
                  <th>M2</th>
                  <td>中島 啓人<br />Nakajima Hiroto</td>
                </tr>
                <tr>
                  <th>M2</th>
                  <td>中野 智哉<br />Nakano Tomoya</td>
                </tr>
                <tr>
                  <th>M2</th>
                  <td>橋本 叡宜<br />Hashimoto Yoshitaka</td>
                </tr>
                <tr>
                  <th>M1</th>
                  <td>岩瀬 陽彦<br />Iwase Haruhiko</td>
                </tr>
                <tr>
                  <th>M1</th>
                  <td>小野寺 諒<br />Onodera Ryo</td>
                </tr>
                <tr>
                  <th>M1</th>
                  <td>西尾 一真<br />Nishio Kazuma</td>
                </tr>
                <tr>
                  <th>M1</th>
                  <td>吉池 諒翔<br />Yoshiike Ryoto</td>
                </tr>
              </tbody>
            </table>

            <h3>学部生/Undergraduate students</h3>
            <table>
              <tbody>
                <tr>
                  <th>B4</th>
                  <td>長谷川 航希<br />Hasegawa Koki</td>
                </tr>
                <tr>
                  <th>B4</th>
                  <td>浜田 陽太<br />Hamada Yota</td>
                </tr>
                <tr>
                  <th>B4</th>
                  <td>二ッ森 陽貴<br />Futatsumori Haruki</td>
                </tr>
                <tr>
                  <th>B3<a href="http://es-route.ynu.ac.jp/">（ROUTE）</a></th>
                  <td>日野 晶子<br />Hino Shoko</td>
                </tr>
                <tr>
                  <th>B2<a href="http://es-route.ynu.ac.jp/">（ROUTE）</a></th>
                  <td>淺井 結<br />Asai Yui</td>
                </tr>
                <tr>
                  <th>B1<a href="http://es-route.ynu.ac.jp/">（ROUTE）</a></th>
                  <td>安島 龍<br />Ajima Ryu</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
