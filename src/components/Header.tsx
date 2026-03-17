type HeaderProps = {
  /** トップページなら toppage 画像、それ以外なら subimage */
  isTop?: boolean;
};

export default function Header({ isTop = false }: HeaderProps) {
  return (
    <header>
      {/* 上部バー */}
      <div className="head-top">
        <p>横浜国立大学　理工学部　機械・材料・海洋系学科　材料工学EP</p>
      </div>

      {/* ロゴ + 上部ナビ + ハンバーガー */}
      <div className="head-middle clearflt">
        <div className="head-logo">
          <a href="index.html">
            <img src="/images/logo2.svg" alt="logo" />
          </a>
        </div>
        <nav className="upper-nav">
          <ul>
            <li><a href="Contact.html#Access">アクセス</a></li>
            <li><a href="Contact.html#Adress">お問い合わせ</a></li>
            <li><a href="Link.html">リンク</a></li>
          </ul>
        </nav>
        <div className="hamburger">
          <a href="#foot-nav"></a>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* グローバルナビ */}
      <nav className="global-nav">
        <ul>
          <li><a href="index.html"><b>ホーム</b><small>Home</small></a></li>
          <li><a href="Research.html"><b>研究紹介</b><small>Research</small></a></li>
          <li><a href="News.html"><b>新着情報</b><small>News</small></a></li>
          <li><a href="Publication.html"><b>研究実績</b><small>Publication</small></a></li>
          <li><a href="Member.html"><b>メンバー</b><small>Member</small></a></li>
          <li><a href="Album.html"><b>アルバム</b><small>Album</small></a></li>
        </ul>
      </nav>

      {/* ヘッダー画像 */}
      <div className="head-btm">
        <img
          src={isTop ? "/images/toppage2025.11.12.jpg" : "/images/subimage.jpg"}
          alt=""
        />
      </div>
    </header>
  );
}
