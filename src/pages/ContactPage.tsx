import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

export default function ContactPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="ご連絡" currentHref="Contact.html" />
          <h1>ご連絡</h1>

          <section id="Adress">
            <h2 className="label">お問い合わせ</h2>
            <img src="/images/mial&tel1.gif" alt="ContactUs" />
          </section>

          <section id="Access">
            <h2 className="label">アクセス</h2>
            <div className="map clearflt">
              <div className="map-txt">
                <p>
                  〒240-8501<br />
                  神奈川県横浜市保土ヶ谷区常盤台79-5<br />
                  横浜国立大学 機械工学・材料棟(N6-5)326・327室
                </p>
                <p>
                  横浜駅西口からバスでのアクセス（平日のみ）<br />
                  相鉄バス：浜10 「国大北」下車<br />
                  横浜市営バス：201, 329 「国大北」下車
                </p>
                <p>詳細な横浜国立大学へのアクセスは<a href="http://www.ynu.ac.jp/access/index.html" target="_blank" rel="noopener noreferrer">こちら</a></p>
              </div>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d965.9975169818057!2d139.58889507852928!3d35.47421415464239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601859677ef4ab17%3A0x31efc6b11646af1e!2z5qiq5rWc5Zu956uL5aSn5a2mIOapn-aisOW3peWtpuODu-adkOaWmeajnyhONi01KQ!5e0!3m2!1sja!2sjp!4v1654590807061!5m2!1sja!2sjp"
                width="400"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <section className="ynu-map">
              <h2 className="label">キャンパスマップ</h2>
              <p>画像を押すと<a href="http://www.ynu.ac.jp/access/pdf/YNU_MAP_J.pdf" target="_blank" rel="noopener noreferrer">PDF</a>で表示されます</p>
              <a href="http://www.ynu.ac.jp/access/pdf/YNU_MAP_J.pdf">
                <img src="/images/campus_map4.png" alt="campusmap" />
              </a>
            </section>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
