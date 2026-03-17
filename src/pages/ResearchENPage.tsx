import Header from "../components/Header";
import Footer from "../components/Footer";
import Breadcrumb from "../components/Breadcrumb";

export default function ResearchENPage() {
  return (
    <>
      <Header />
      <div className="content">
        <div className="wrap">
          <Breadcrumb current="研究紹介" currentHref="Research_EN.html" />
          <h1>Structural Materials Designing Laboratory</h1>
          <p>Yokohama National University, Shoichi HIROSAWA</p>
          <p><a href="Research.html">Click here for the Japanese version</a></p>
          <section className="Research-theme">
            <h2 className="label">Research Topics</h2>
            <p className="column">
              The application of steels and non-ferrous materials (e.g. aluminum and magnesium alloys) over a wide range of structural components requires deep knowledge of relationship between the mechanical properties and microstructures. The alloy designing, process development and evaluation of various characteristics are conducted in this laboratory for fabricating new metallic materials with more excellent properties. The proposal of less environmentally damaging materials is also aimed to meet the demand from industries. The current topics of this laboratory are
            </p>
            <ul>
              <li>Development of ultrafine-grained aluminum alloys without diminishing the excellent age-hardenability</li>
              <li>Development of Al-Si die casting alloys for car air-conditioners with CO2 as a low global warming potential refrigerant</li>
              <li>Development of Al-Mg-Si alloy sheets for automotive body panels with good age-hardenability even at lower bake-hardening temperatures</li>
              <li>Development of more heat-resistant Al-Mn alloy sheets for heat-exchangers of automotives</li>
              <li>Prediction of microstructural change during hot-rolling of direct-chill (DC) cast aluminum alloys by finite-element method (FEM)</li>
              <li>Nano-scale characterization of microstructures of aluminum based metallic glasses</li>
              <li>High strengthening of low-alloy steels with impurity copper inevitably mixed during recycling process.</li>
            </ul>
            <h3><img src="/images/fig11.jpg" alt="TEM_image" /></h3>
            <p className="caption">
              High resolution transmission electron microscopy (HRTEM) image (a) and FFT spectra (b)(c) obtained from two different regions of a melt-spun Al90Ni3Gd7 metallic glass. Faint spots in (c) originate from nanocrystalline α-Al particles.
            </p>
            <h3><img src="/images/fig21.jpg" alt="3DAP" /></h3>
            <p className="caption">
              Typical three-dimensional atom probe (3DAP) map of various elemental atoms around a Cu-rich cluster formed in a low alloy steel.
            </p>
            <p><a href="Contact.html">Click here to contact us.</a></p>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
}
