import { Fragment } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

const albumItems = [
  { href: "./album/202603140241/main.html", label: "The 11th International Symposium on Advanced Functional Materials", date: "(2026.2.21-23)", img: "./album/202603140241/1.jpg" },
  { href: "./album/202601091324/main.html", label: "軽金属溶接協会研究成果発表会", date: "(2025.12.3)", img: "./album/202601091324/1.png" },
  { href: "./album/202509231926/main.html", label: "軽金属学会関東支部　第11回若手研究者ポスター発表会（於 水戸）", date: "(2025.9.22)", img: "./album/202509231926/1.jpg" },
  { href: "./album/202505201745/main.html", label: "第148回軽金属学会春期大会", date: "(2025.5.17~18)", img: "./album/202505201745/2.jpg" },
  { href: "./album/202504092006/main.html", label: "集合写真", date: "(2025.4.9)", img: "./album/202504092006/0.jpg" },
  { href: "./album/202504022056/main.html", label: "令和6年度受賞", date: "(2025.3.25)", img: "./album/202504022056/0.jpg" },
  { href: "./album/202504022047/main.html", label: "M2修士修了\nB4卒業", date: "(2025.3.25)", img: "./album/202504022047/0.jpg" },
  { href: "./album/202503232117/main.html", label: "The 15th International Conference on Key Engineering Materials", date: "(2025.3.3-4)", img: "./album/202503232117/3.jpg" },
  { href: "./album/202503031135/main.html", label: "横浜国立大学博士学生支援シンポジウム", date: "(2025.2.20)", img: "./album/202503031135/0.jpg" },
  { href: "./album/202411180623/main.html", label: "第２回３研究室合同研究会（於 横浜国大）", date: "(2024.10.25)", img: "./album/202411180623/2.jpg" },
  { href: "./album/202407201913/main.html", label: "The 10th International Symposium on Advanced Functional Materials", date: "(2024.7.17-19)", img: "./album/202407201913/4.jpg" },
  { href: "./album/202407101439/main.html", label: "The 19th International Conference on Aluminium Alloys", date: "(2024.6.23-27)", img: "./album/202407101439/1.jpg" },
  { href: "./album/202405241025/main.html", label: "The 5th International Symposium on Phase-Field Modelling in Materials Science", date: "(2024.5.19-23)", img: "./album/202405241025/1.jpg" },
  { href: "./album/202403281213/main.html", label: "令和5年度受賞", date: "(2024.3.25)", img: "./album/202403281213/0.jpg" },
  { href: "./album/202403271115/main.html", label: "M2修士修了\nB4卒業", date: "(2024.3.25)", img: "./album/202403271115/0.JPG" },
  { href: "./album/202312181219/main.html", label: "第二回廣澤研OB会（於 横浜）", date: "（2023.12.19）", img: "./album/202312181219/0.jpg" },
  { href: "./album/202311271510/main.html", label: "The 11th Pacific Rim International Conference on Advanced Materials and Processing (PRICM11)", date: "（2023.11.19）", img: "./album/202311271510/0.jpg" },
  { href: "./album/202311161719/main.html", label: "The 28th IFHTSE2023 congress（於 横浜）", date: "（2023.11.13）", img: "./album/202311161719/0.jpg" },
  { href: "./album/202310191037/202310191037.html", label: "第１回３研究室合同研究会（於 芝浦工大）", date: "（2023.10.13）", img: "./album/202310191037/0.JPG" },
  { href: "./album/2023092601/2023092601.html", label: "学位記授与式", date: "（2023.09.15）", img: "./album/2023092601/0.jpeg" },
  { href: "./album/2022032401/2022032401.html", label: "M2修士修了\nB4卒業", date: "(2022.3.24)", img: "./album/2022032401/th1.jpg" },
  { href: "./album/2021032501/2021032501.html", label: "M2修士修了\nB4卒業", date: "(2021.3.25)", img: "./album/2021032501/th1.jpg" },
  { href: "./album/2020092801/2020092801.html", label: "集合写真\nオンライン", date: "(2020.9.28)", img: "./album/2020092801/th1.jpg" },
  { href: "./album/2020032401/2020032401.html", label: "M2修士修了\nB4卒業", date: "(2020.3.24)", img: "./album/2020032401/th1.jpg" },
  { href: "./album/2019111301/2019111301.html", label: "14th International Aluminum Conference", date: "(2019.11.13～15)", img: "./album/2019111301/th1.jpg" },
  { href: "./album/2019092001/2019092001.html", label: "第九回研究室旅行", date: "(2019.9.20～21)", img: "./album/2019092001/th1.jpg" },
  { href: "./album/2019091101/2019091101.html", label: "第165回日本金属学会\n第178回日本鉄鋼協会", date: "(2019.9.11~13)", img: "./album/2019091101/th1.jpg" },
  { href: "./album/2019081802/2019081802.html", label: "軽金属学会関東支部　若手研究者講演", date: "(2019.8.18～19)", img: "./album/2019081802/th1.jpg" },
  { href: "./album/2019081801/2019081801.html", label: "PRICM10国際会議", date: "(2019.8.18~22)", img: "./album/2019081801/th1.jpg" },
  { href: "./album/2019032601/2019032601.html", label: "M2修士修了\nB4卒業", date: "(2019.3.26)", img: "./album/2019032601/th1.jpg" },
  { href: "./album/2019030501/2019030501.html", label: "The 9th ISAFM", date: "(2019.3.5~7)", img: "./album/2019030501/th1.jpg" },
  { href: "./album/2018091302/2018091302.html", label: "第八回研究室旅行二日目", date: "(2018.9.13~14)", img: "./album/2018091302/th1.jpg" },
  { href: "./album/2018091301/2018091301.html", label: "第八回研究室旅行一日目", date: "(2018.9.13~14)", img: "./album/2018091301/th1.jpg" },
  { href: "./album/2018032301/2018032301.html", label: "M2修士修了\nB4卒業", date: "(2018.3.23)", img: "./album/2018032301/th1.jpg" },
  { href: "./album/2017091401/2017091401.html", label: "第七回研究室旅行二日目", date: "(2017.9.13~14)", img: "./album/2017091401/th1.jpg" },
  { href: "./album/2017091301/2017091301.html", label: "第七回研究室旅行一日目", date: "(2017.9.13~14)", img: "./album/2017091301/th1.jpg" },
  { href: "./album/2017072101/2017072101.html", label: "唐さん送別会", date: "(2017.7.21)", img: "./album/2017072101/th1.jpg" },
  { href: "./album/2017032401/2017032401.html", label: "M2修士修了\nB4卒業", date: "(2017.3.24)", img: "./album/2017032401/th1.jpg" },
  { href: "./album/2016091501/2016091501.html", label: "第六回研究室旅行二日目", date: "(2016.9.14~15)", img: "./album/2016091501/th1.jpg" },
  { href: "./album/2016091401/2016091401.html", label: "第六回研究室旅行一日目", date: "(2016.9.14~15)", img: "./album/2016091401/th1.jpg" },
  { href: "./album/2016032402/2016032402.html", label: "M2修士修了\nB4卒業", date: "(2016.3.24)", img: "./album/2016032402/th1.jpg" },
  { href: "./album/2016032401/2016032401.html", label: "平成27年度受賞", date: "(2016.3.24)", img: "./album/2016032401/th1.jpg" },
  { href: "./album/2015090201/2015090201.html", label: "第五回研究室旅行", date: "(2015.9.2～3)", img: "./album/2015090201/th1.jpg" },
  { href: "./album/2015032502/2015032502.html", label: "M2修士修了\nB4卒業", date: "(2015.3.25)", img: "./album/2015032502/th1.jpg" },
  { href: "./album/2015032501/2015032501.html", label: "平成26年度受賞", date: "(2015.3.25)", img: "./album/2015032501/th1.jpg" },
  { href: "./album/2014090201/2014090201.html", label: "第四回研究室旅行", date: "(2014.9.2~3)", img: "./album/2014090201/th1.jpg" },
  { href: "./album/2014053101/2014053101.html", label: "廣澤先生\n教授昇進祝い", date: "(2014.5.31)", img: "./album/2014053101/th1.jpg" },
  { href: "./album/2014032602/2014032602.html", label: "M2修士修了\nB4卒業", date: "(2014.3.26)", img: "./album/2014032602/th1.jpg" },
  { href: "./album/2014032601/2014032601.html", label: "平成25年度受賞", date: "(2014.3)", img: "./album/2014032601/th1.jpg" },
  { href: "./album/2014030101/2014030101.html", label: "第一回廣澤研OB会\n上別府さんの結婚式", date: "(2014.3.1)", img: "./album/2014030101/th1.jpg" },
  { href: "./album/2013092401/2013092401.html", label: "第三回研究室旅行", date: "(2013.9.24~25)", img: "./album/2013092401/th1.jpg" },
  { href: "./album/2013091701/2013091701.html", label: "学会発表　優秀賞", date: "(2013.9.17,23)", img: "./album/2013091701/th1.jpg" },
  { href: "./album/2013051801/2013051801.html", label: "軽金属学会春期大会\n優秀ポスター発表賞", date: "(2013.5.18)", img: "./album/2013051801/th1.jpg" },
  { href: "./album/2013032201/2013032201.html", label: "M2修士修了\nB4卒業", date: "(2013.3.22)", img: "./album/2013032201/th1.jpg" },
  { href: "./album/2012122601/2012122601.html", label: "忘年会", date: "(2012.12.26)", img: "./album/2012122601/th1.jpg" },
  { href: "./album/2012101601/2012101601.html", label: "田沼 短期留学", date: "(2012.10.16~12.17)", img: "./album/2012101601/th1.jpg" },
  { href: "./album/2012092101/2012092101.html", label: "第二回研究室旅行", date: "(2012.9.21~22)", img: "./album/2012092101/th1.jpg" },
  { href: "./album/2012080801/2012080801.html", label: "軽金属学会関東支部", date: "(2012.8.8)", img: "./album/2012080801/th1.jpg" },
  { href: "./album/2012080501/2012080501.html", label: "オープンキャンパス", date: "(2012.8.5~6)", img: "./album/2012080501/th1.jpg" },
  { href: "./album/2012062101/2012062101.html", label: "B4中間発表", date: "(2012.6.21)", img: "./album/2012062101/th1.jpg" },
  { href: "./album/2012032302/2012032302.html", label: "軽金属希望の星賞", date: "(2012.3.23)", img: "./album/2012032302/th1.jpg" },
  { href: "./album/2012032301/2012032301.html", label: "M2修士修了", date: "(2012.3.23)", img: "./album/2012032301/th1.jpg" },
  { href: "./album/2011090501/2011090501.html", label: "軽金属学会関東支部\n優秀研究講演賞", date: "(2011.9.5)", img: "./album/2011090501/th1.jpg" },
  { href: "./album/2011090401/2011090401.html", label: "第一回研究室旅行", date: "(2011.9.4~5)", img: "./album/2011090401/th1.jpg" },
  { href: "./album/2011063001/2011063001.html", label: "増田さん博士課程修了", date: "(2011.6.30)", img: "./album/2011063001/th1.jpg" },
  { href: "./album/2011021701/2011021701.html", label: "B4卒業", date: "(2011.2.17)", img: "./album/2011021701/th1.jpg" },
  { href: "./album/2010111301/2010111301.html", label: "軽金属論文賞", date: "(2010.11.13)", img: "./album/2010111301/th1.jpg" },
  { href: "./album/2010080901/2010080901.html", label: "軽金属学会関東支部\n関東支部特別賞", date: "(2010.8.9)", img: "./album/2010080901/th1.jpg" },
  { href: "./album/2010060101/2010060101.html", label: "ソフトボール大会", date: "(2010.6)", img: "./album/2010060101/th1.jpg" },
  { href: "./album/2010052201/2010052201.html", label: "軽金属学会春期大会\n優秀ポスター賞", date: "(2010.5.22)", img: "./album/2010052201/th1.jpg" },
];

export default function AlbumPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="アルバム" currentHref="Album.html" />
          <h1>アルバム</h1>
          <ul>
            {albumItems.map((item, i) => (
              <li key={i}>
                <a href={item.href}>
                  {item.label.split("\n").map((line, j, arr) => (
                    <Fragment key={j}>
                      {line}
                      {j < arr.length - 1 && <br />}
                    </Fragment>
                  ))}
                  <br />{item.date}<br /><br />
                  <img src={item.img} alt={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
}
