import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

export default function ResearchPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="研究紹介" currentHref="Research.html" />
          <h1>研究紹介</h1>
          <p><a href="Research_EN.html">Click here for the English version</a></p>
          <section className="Research-theme">
            <h2 className="label">研究概要</h2>
            <p className="column">
              鉄鋼材料やアルミニウム合金、マグネシウム合金などの非鉄金属材料を構造部材として使用するための合金設計、プロセス開発ならびに特性評価を行い、従来材料よりも優れた特性をもつ新規材料の創製を行うことを目標としています。さらに、近年顕在化してきた環境破壊や素材価格の高騰に対しても、従来材料からの元素低減や元素置換を図った省資源型材料を開発・提案し、ものつくりを通して社会的ニーズに応えられる研究室を目指しています。現在の主な研究テーマは以下の通りです。
            </p>
            <ul>
              <li>次世代の軽量構造用材料として期待される巨大ひずみ超微細粒アルミニウム合金の時効析出強化技術の開発</li>
              <li>低温暖化係数の冷媒ガスを用いた次世代カーエアコン用Al-Si系ダイカスト合金の開発</li>
              <li>焼付け塗装温度の低温化に対応可能な自動車ボディパネル用アルミニウム合金板材の開発</li>
              <li>使用環境の高温化・高圧化を可能とする自動車熱交換器用アルミニウム合金の開発</li>
              <li>アルミニウム合金DC鋳塊の熱間圧延中における微視的組織変化を予測する手法の構築</li>
              <li>アルミニウム系金属ガラスのナノ組織解析と特性評価</li>
              <li>リサイクル時に混入する不純物銅を利用した低合金鋼の高強度化</li>
            </ul>
            <h3><img src="/images/research_example.jpg" alt="research_image" /></h3>
            <h3><img src="/images/fig11.jpg" alt="TEM_image" /></h3>
            <p className="caption">
              液体急冷法によって作製したAl-Ni-Gd系金属ガラスは、粒径数nmのナノ結晶がアモルファス母相中に分散した複相構造をもち、優れた機械的性質を示します。本テーマでは、より冷却速度の遅い条件でもアモルファス化するような合金の開発を目指して、合金のナノ組織と得られた微視的組織との関係を調べています。
            </p>
            <h3><img src="/images/fig21.jpg" alt="3DAP" /></h3>
            <p className="caption">
              鉄鋼材料のリサイクル時に混入する銅は、中・高温の熱処理によってナノクラスタと呼ばれる析出物を形成し、合金の高強度化を図ることが可能です。本テーマでは、Cuクラスタの形成挙動に及ぼす他の合金元素の影響を明らかにし、新規熱処理型鉄鋼材料の開発を目指しています。
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
