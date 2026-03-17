export default function Footer() {
  return (
    <footer>
      {/* フッターナビ */}
      <nav className="foot-nav" id="foot-nav">
        <ul>
          <li><a href="index.html">ホーム</a></li>
          <li><a href="Research.html">研究紹介</a></li>
          <li><a href="News.html">新着情報</a></li>
          <li><a href="Publication.html">研究業績</a></li>
          <li><a href="Member.html">メンバー</a></li>
          <li><a href="Album.html">アルバム</a></li>
          <li><a href="Contact.html#Access">アクセス</a></li>
          <li><a href="Contact.html#Adress">お問い合わせ</a></li>
          <li><a href="Link.html">リンク</a></li>
        </ul>
      </nav>

      {/* フッター下部 */}
      <div className="foot-btm-bg">
        <div className="foot-btm clearflt">
          <div className="foot-btm-txt">
            <p>
              廣澤研究室<br />
              〒240-8501<br />
              神奈川県横浜市保土ヶ谷区常盤台79-5<br />
              横浜国立大学 機械工学・材料棟(N6-5)326・327室
            </p>
            <div className="copyright">
              <p>© 2022 Hirosawa Laboratory</p>
            </div>
          </div>
          <div className="foot-btm-img">
            <div className="banner">
              <ul>
                <li>
                  <a href="https://www.ynu.ac.jp/" target="_blank" rel="noopener noreferrer">
                    <img src="/images/ynu_logo.png" alt="ynulogo" />
                  </a>
                </li>
                <li>
                  <a href="http://www.materep.ynu.ac.jp/" target="_blank" rel="noopener noreferrer">
                    <img src="/images/gakka_logo.png" alt="ynuzairyoulogo" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* トップへ戻るボタン */}
      <div className="head-jump">
        <a href="#"></a>
      </div>
    </footer>
  );
}
