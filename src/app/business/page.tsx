import type { Metadata } from "next";
import { Libre_Franklin, Source_Sans_3 } from "next/font/google";
import "./business.css";

const libreFranklin = Libre_Franklin({
  variable: "--font-libre-franklin",
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800", "900"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Deveniți partener HaiHui Storage",
  description:
    "Transformați spațiul liber din magazin în venit lunar: găzduiți bagajele turiștilor, scanați un cod QR și primiți 40% din fiecare rezervare, plătit lunar prin transfer bancar. Zero investiție.",
  openGraph: {
    title: "HaiHui Storage — Deveniți partener",
    description:
      "Găzduiți bagajele turiștilor între cazare și tren. 40% din fiecare rezervare, zero investiție, contract de o pagină.",
    type: "website",
  },
  alternates: {
    canonical: "/business",
  },
};

export default function BusinessPage() {
  return (
    <div className={`business ${libreFranklin.variable} ${sourceSans.variable}`}>
      <header className="hero">
        <div className="wrap">
          <div className="logo">
            <span className="mark">
              Hai<em>Hui</em>
            </span>
            <span className="tagline">Storage</span>
          </div>
          <h1>
            Aveți spațiu liber în magazin? Îl puteți transforma în{" "}
            <span>venit lunar</span>.
          </h1>
          <p className="lead">
            Turiștii caută zilnic un loc unde să își lase bagajele câteva ore, între
            cazare și tren. Plătesc online, dvs. doar scanați un cod QR și primiți{" "}
            <strong>40% din fiecare taxă</strong>, plătiți lunar prin transfer bancar,
            cu factură.
          </p>
        </div>
      </header>

      <div className="wrap">
        <div className="tagcard">
          <div className="kicker">Exemplu în sezon</div>
          <div className="big">
            ~670 lei<small>/lună</small>
          </div>
          <div className="sub">la 10 rezervări pe săptămână · zero investiție</div>
        </div>
      </div>

      <div className="wrap">
        <section>
            <h2>Cum funcționează</h2>
            <div className="steps">
              <div className="step">
                <span className="n">1</span>
                <div>
                  <b>Turistul rezervă și plătește online</b>
                  <p>
                    Nu încasați nimic și nu dați rest. Totul este plătit dinainte, prin
                    platformă.
                  </p>
                </div>
              </div>
              <div className="step">
                <span className="n">2</span>
                <div>
                  <b>Scanați codul QR la predare</b>
                  <p>
                    Durează 20 de secunde. Aplicația fotografiază bagajele ca dovadă,
                    apoi ele stau în spațiul dvs. de personal.
                  </p>
                </div>
              </div>
              <div className="step">
                <span className="n">3</span>
                <div>
                  <b>Același cod la ridicare</b>
                  <p>
                    Partea dvs. se adună automat și vine lunar, prin transfer, cu
                    factură (e-Factura).
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2>Cât câștigați</h2>
            <div className="money">
              <div className="table-scroll">
              <table>
                <tbody>
                  <tr>
                    <th>Tip bagaj</th>
                    <th>Turistul plătește</th>
                    <th>Dvs. primiți</th>
                  </tr>
                  <tr>
                    <td>Geantă / bagaj de mână</td>
                    <td>16 lei/zi</td>
                    <td>6,40 lei</td>
                  </tr>
                  <tr>
                    <td>Troler / rucsac mare</td>
                    <td>29 lei/zi</td>
                    <td>11,60 lei</td>
                  </tr>
                  <tr>
                    <td>Bicicletă / voluminos</td>
                    <td>39 lei/zi</td>
                    <td>15,60 lei</td>
                  </tr>
                  <tr>
                    <td colSpan={2}>Partea dvs. din fiecare rezervare</td>
                    <td>40%</td>
                  </tr>
                </tbody>
              </table>
              </div>
            </div>
            <p className="foot">
              Bonus: fiecare turist cu bagaj intră în magazin de două ori. Mulți
              cumpără apă, suveniruri, câte ceva.
            </p>
          </section>

          <section>
            <h2>Siguranță și condiții</h2>
            <ul className="guar">
              <li>
                <span>
                  <b>Fiecare bagaj este fotografiat</b> la predare, direct în
                  aplicație.
                </span>
              </li>
              <li>
                <span>
                  <b>Asigurare până la 1.000 lei/bagaj</b>, cât timp bagajele stau în
                  zona de personal.
                </span>
              </li>
              <li>
                <span>
                  <b>Contract de o pagină</b>, fără exclusivitate, cu ieșire în 30 de
                  zile.
                </span>
              </li>
              <li>
                <span>
                  <b>Zero investiție.</b> Primiți gratuit sticker de geam, etichete
                  numerotate și listare pe Google.
                </span>
              </li>
              <li>
                <span>
                  <b>Firmă din România.</b> Vorbiți cu noi direct, în română.
                </span>
              </li>
              <li>
                <span>
                  <b>Dvs. decideți programul.</b> Puteți închide o zi oricând,
                  dintr-o singură apăsare.
                </span>
              </li>
            </ul>
          </section>
      </div>

      <div className="cta">
        <div className="wrap">
          <h2>Sună interesant?</h2>
          <p>Sunați sau scrieți pe WhatsApp și vă răspundem la orice întrebare.</p>
          <a className="phone" href="tel:+40736394784">
            +40 736 394 784
          </a>
          <p className="wa">disponibil și pe WhatsApp</p>
          <p className="cities">Brașov · București · Timișoara</p>
        </div>
      </div>
    </div>
  );
}
