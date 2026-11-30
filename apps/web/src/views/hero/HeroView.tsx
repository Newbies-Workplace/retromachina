import type React from "react";
import { Link } from "react-router";
import DyskusjaActionPointyImage from "@/assets/images/hero/dyskusja-action-pointy.webp?url";
import DyskusjaActionPointyNocImage from "@/assets/images/hero/dyskusja-action-pointy-noc.webp?url";
import GlosowanieImage from "@/assets/images/hero/glosowanie.webp?url";
import GramofonImage from "@/assets/images/hero/gramofon.webp?url";
import LosowankoImage from "@/assets/images/hero/losowanko.webp?url";
import PlanningPokerImage from "@/assets/images/hero/planning-poker.webp?url";
import RefleksjaPrywatnaImage from "@/assets/images/hero/refleksja-prywatna.webp?url";
import RozgrzewkaKoloImage from "@/assets/images/hero/rozgrzewka-kolo.webp?url";
import TablicaZadanImage from "@/assets/images/hero/tablica-zadan.webp?url";
import "./hero.css";

/**
 * Public landing page. Rendered to static HTML at build time
 * (scripts/prerender.mjs), so keep it free of browser-only APIs.
 */
export const HeroView: React.FC = () => {
  return (
    <div className="hero">
      <header className="hm-top">
        <div className="hm-wrap">
          <Link
            className="hm-logo hm-script"
            to="/"
            aria-label="Retromachine, strona główna"
          >
            Retromachine
          </Link>
          <nav className="hm-nav" aria-label="Sekcje strony">
            <a href="#jak-to-dziala">Jak to działa</a>
            <a href="#funkcje">Funkcje</a>
            <a href="#planning-poker">Planning poker</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="hm-top-cta">
            <Link className="hm-btn hm-btn--ghost" to="/signin">
              Zaloguj się
            </Link>
            <Link className="hm-btn hm-btn--primary" to="/signin">
              Zacznij za darmo
            </Link>
          </div>
        </div>
      </header>

      <div className="hm-hero">
        <div className="hm-wrap">
          <div className="hm-hero-copy">
            <span className="hm-eyebrow">
              Narzędzie do retrospektyw po polsku
            </span>
            <h1>
              Retrospektywy online, na które <em>zespół czeka</em>
            </h1>
            <p className="hm-lead">
              Retromachine prowadzi zespół przez całe retro: od rozgrzewki,
              przez prywatną refleksję, grupowanie i głosowanie, aż po action
              pointy, które same trafiają na tablicę zadań. Działa w
              przeglądarce, bez instalacji.
            </p>
            <div className="hm-ctas">
              <Link className="hm-btn hm-btn--primary" to="/signin">
                Zacznij retro za darmo
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a className="hm-btn hm-btn--ghost" href="#jak-to-dziala">
                Zobacz, jak to działa
              </a>
            </div>
            <p className="hm-micro">
              Logujesz się kontem Google. Zespół zapraszasz jednym linkiem.
            </p>
          </div>

          <figure className="hm-cabinet">
            <span className="hm-knob" aria-hidden></span>
            <img
              src={GlosowanieImage}
              width="1600"
              height="1000"
              fetchPriority="high"
              alt="Głosowanie w Retromachine: karty zespołu w czterech kolumnach szablonu Gorący balon, z licznikiem głosów przy każdym temacie"
            />
            <figcaption className="hm-dial">
              <ol aria-label="Etapy retrospektywy">
                <li>Rozgrzewka</li>
                <li>Refleksja</li>
                <li>Grupowanie</li>
                <li aria-current="step">Teraz: głosowanie</li>
                <li>Dyskusja</li>
              </ol>
              <span
                className="hm-num"
                role="timer"
                aria-label="Zostały 2 minuty 30 sekund"
              >
                02:30
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="hm-strip">
        <div className="hm-wrap">
          <ul>
            <li>Bez instalacji, w przeglądarce</li>
            <li>Prowadzący steruje etapami na żywo</li>
            <li>
              <span>
                <span className="hm-num">21</span> gotowych szablonów retro
              </span>
            </li>
            <li>Tryb dzienny i nocny</li>
          </ul>
        </div>
      </div>

      <section
        className="hm-section"
        id="jak-to-dziala"
        aria-labelledby="hm-how"
      >
        <div className="hm-wrap">
          <p className="hm-kicker" aria-hidden>
            Krok po kroku
          </p>
          <h2 id="hm-how">Jak przebiega retrospektywa w Retromachine</h2>
          <p className="hm-section-lead">
            Sześć etapów prowadzi zespół od luźnego startu do konkretnych zadań.
            Prowadzący przełącza etapy, a wszyscy widzą zmiany na żywo.
          </p>

          <ol className="hm-steps">
            <li>
              <span className="hm-num">01</span>
              <h3>Rozgrzewka</h3>
              <p>
                Koło fortuny losuje krótką grę na start, np. OpenGuessr albo
                Gartic Phone. Kilka minut zabawy rozluźnia atmosferę.
              </p>
            </li>
            <li>
              <span className="hm-num">02</span>
              <h3>Prywatna refleksja</h3>
              <p>
                Każdy pisze swoje karty w spokoju. Zespół widzi tylko, ile kart
                powstało, więc nikt nie sugeruje się innymi.
              </p>
            </li>
            <li>
              <span className="hm-num">03</span>
              <h3>Grupowanie</h3>
              <p>
                Podobne karty przeciągasz jedna na drugą. Trzy wersje
                „niestabilnych testów” stają się jednym tematem.
              </p>
            </li>
            <li className="hm-now">
              <span className="hm-num">04</span>
              <h3>Głosowanie</h3>
              <p>
                Każdy ma pulę głosów i rozdziela ją na tematy, które naprawdę
                bolą. Licznik pokazuje, ile głosów zostało.
              </p>
            </li>
            <li>
              <span className="hm-num">05</span>
              <h3>Dyskusja</h3>
              <p>
                Tematy ustawiają się od najczęściej wybieranych. Zegar z
                przyciskiem <span className="hm-num">+30</span> pilnuje czasu
                rozmowy.
              </p>
            </li>
            <li>
              <span className="hm-num">06</span>
              <h3>Action pointy</h3>
              <p>
                Ustalenia zapisujecie od razu. Po zakończeniu retro trafiają na
                tablicę zadań zespołu.
              </p>
            </li>
          </ol>

          <div className="hm-rows">
            <div className="hm-row">
              <div className="hm-row-copy">
                <p className="hm-kicker">Rozgrzewka</p>
                <h3>Koło rozgrzewki zamiast niezręcznej ciszy</h3>
                <p>
                  Wybierz grę przy tworzeniu retro albo wylosujcie ją wspólnie.
                  Wylosowaną grę widzi cały zespół, a link do pokoju gry
                  prowadzący udostępnia jednym kliknięciem.
                </p>
              </div>
              <figure className="hm-shot">
                <img
                  src={RozgrzewkaKoloImage}
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  alt="Koło rozgrzewki w Retromachine zatrzymane na grze OpenGuessr, obok opis gry i pole na link do pokoju"
                />
                <figcaption>Koło rozgrzewki wylosowało OpenGuessr.</figcaption>
              </figure>
            </div>

            <div className="hm-row hm-row--flip">
              <div className="hm-row-copy">
                <p className="hm-kicker">Refleksja</p>
                <h3>Prywatna refleksja, wspólne wnioski</h3>
                <p>
                  Podczas pisania widzisz tylko swoje karty i liczbę kart reszty
                  zespołu. Treść odkrywa się dla wszystkich dopiero na etapie
                  grupowania, więc każdy głos waży tyle samo.
                </p>
                <ul className="hm-checks">
                  <li>
                    Kolumny z jednego z <span className="hm-num">21</span>{" "}
                    szablonów albo własne
                  </li>
                  <li>Przełącznik „gotowe” pokazuje, kto już skończył</li>
                  <li>
                    Wrzutki zapisane w trakcie sprintu przeciągasz prosto na
                    tablicę
                  </li>
                </ul>
              </div>
              <figure className="hm-shot">
                <img
                  src={RefleksjaPrywatnaImage}
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  alt="Etap refleksji: własne karty uczestniczki w kolumnach Słoneczne niebo, Gorące powietrze, Worki z piaskiem i Burzowe chmury oraz liczniki kart zespołu"
                />
                <figcaption>
                  Marta widzi tylko swoje karty i liczniki kart całego zespołu.
                </figcaption>
              </figure>
            </div>

            <div className="hm-row">
              <div className="hm-row-copy">
                <p className="hm-kicker">Dyskusja</p>
                <h3>Rozmowa o tym, co naprawdę ważne</h3>
                <p>
                  Retromachine ustawia tematy według liczby głosów. Omawiany
                  temat widzą wszyscy, a action pointy dopisujecie w panelu
                  obok, zanim ktokolwiek zdąży zapomnieć, co ustaliliście.
                </p>
              </div>
              <figure className="hm-shot">
                <img
                  src={DyskusjaActionPointyImage}
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  alt="Etap dyskusji: omawiany temat o niestabilnych testach e2e z czterema głosami i trzy action pointy w panelu po prawej"
                />
                <figcaption>
                  Temat z największą liczbą głosów i trzy action pointy.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="hm-section hm-band" aria-labelledby="hm-board">
        <div className="hm-wrap">
          <div className="hm-row hm-row--flip">
            <div className="hm-row-copy">
              <p className="hm-kicker">Po retro</p>
              <h2 id="hm-board">
                Action pointy, które nie giną w czeluściach Slacka
              </h2>
              <p>
                Każde ustalenie z retrospektywy trafia na tablicę zadań zespołu.
                Na kolejnym retro od razu widać, co udało się domknąć, a co
                utknęło.
              </p>
              <ul className="hm-checks">
                <li>Kolumny tablicy nazywasz po swojemu</li>
                <li>Każde zadanie ma właściciela</li>
                <li>Filtr „Tylko moje” pokazuje Twoje zadania</li>
              </ul>
            </div>
            <figure className="hm-shot">
              <img
                src={TablicaZadanImage}
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
                alt="Tablica zadań zespołu z kolumnami Do zrobienia, W toku, Wstrzymane i Zrobione, z action pointami przypisanymi do Marty, Kuby i Oli"
              />
              <figcaption>
                Tablica zadań zespołu Płatności po retrospektywie.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="hm-section" id="funkcje" aria-labelledby="hm-more">
        <div className="hm-wrap">
          <p className="hm-kicker">Funkcje</p>
          <h2 id="hm-more">Więcej niż tablica z karteczkami</h2>
          <p className="hm-section-lead">
            Wszystko, czego potrzebuje zespół zwinny między jednym sprintem a
            drugim, w jednym miejscu.
          </p>

          <div className="hm-grid">
            <article className="hm-tile hm-tile--wide" id="planning-poker">
              <div className="hm-tile-media">
                <img
                  src={PlanningPokerImage}
                  width="1600"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  alt="Planning poker online w Retromachine: stół z kartami trzech osób i talia kart do estymacji"
                />
              </div>
              <div className="hm-tile-body">
                <span className="hm-tag">Planning poker online</span>
                <h3>Estymacja przy wspólnym stole</h3>
                <p>
                  Każdy wybiera kartę, a wyniki odkrywacie razem. Zespół może
                  dodać własną talię, np. rozmiary koszulek albo ciąg
                  Fibonacciego.
                </p>
              </div>
            </article>
            <article className="hm-tile">
              <div className="hm-tile-media">
                <img
                  src={LosowankoImage}
                  width="1100"
                  height="950"
                  loading="lazy"
                  decoding="async"
                  alt="Losowanko: automat z dźwignią, który wylosował osobę z zespołu"
                />
              </div>
              <div className="hm-tile-body">
                <span className="hm-tag">Losowanko</span>
                <h3>Kto dziś prowadzi daily?</h3>
                <p>
                  Pociągasz za dźwignię, bębny się kręcą, a automat wskazuje
                  jedną osobę z zespołu.
                </p>
              </div>
            </article>
            <article className="hm-tile">
              <div className="hm-tile-media">
                <img
                  src={GramofonImage}
                  width="900"
                  height="733"
                  loading="lazy"
                  decoding="async"
                  alt="Gramofon w Retromachine z położoną płytą i trzema płytami do wyboru"
                />
              </div>
              <div className="hm-tile-body">
                <span className="hm-tag">Gramofon</span>
                <h3>Muzyka do pisania kart</h3>
                <p>
                  Kładziesz płytę na gramofonie i w tle gra lo-fi, muzyka do
                  skupienia albo melodia z windy.
                </p>
              </div>
            </article>
            <article className="hm-tile hm-tile--text">
              <div className="hm-tile-body">
                <span className="hm-bigdigit">21</span>
                <h3>Gotowych szablonów retro</h3>
                <p>
                  Start, Stop, Continue, 4L, KALM, Glad Sad Mad, Gorący balon i
                  wiele innych. Możesz też ułożyć własne kolumny.
                </p>
              </div>
            </article>
            <article className="hm-tile hm-tile--text">
              <div className="hm-tile-body">
                <span className="hm-tag">Wrzutki</span>
                <h3>Obserwacje zapisane w trakcie sprintu</h3>
                <p>
                  Wpadło Ci coś do głowy we wtorek? Zapisz wrzutkę. Widzisz ją
                  tylko Ty, dopóki nie przeciągniesz jej na retro.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="hm-section hm-night" aria-labelledby="hm-night">
        <div className="hm-wrap">
          <div className="hm-row">
            <div className="hm-row-copy">
              <p className="hm-kicker">Tryb nocny</p>
              <h2 id="hm-night">Retro po godzinach w trybie nocnym</h2>
              <p>
                Ciepłe, przygaszone kolory w stylu starego wzmacniacza.
                Retromachine dopasowuje motyw do ustawień systemu, a przełącznik
                masz zawsze w menu.
              </p>
              <div className="hm-ctas">
                <Link className="hm-btn hm-btn--primary" to="/signin">
                  Wypróbuj za darmo
                </Link>
              </div>
            </div>
            <figure className="hm-shot">
              <img
                src={DyskusjaActionPointyNocImage}
                width="1600"
                height="1000"
                loading="lazy"
                decoding="async"
                alt="Etap dyskusji w trybie nocnym: ciemne tło, karty zespołu i panel action pointów"
              />
              <figcaption>Ten sam etap dyskusji w trybie nocnym.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="hm-section" id="faq" aria-labelledby="hm-faq">
        <div className="hm-wrap hm-faq">
          <div>
            <p className="hm-kicker">FAQ</p>
            <h2 id="hm-faq">Najczęstsze pytania</h2>
            <p className="hm-section-lead">
              Nie ma tu odpowiedzi? Załóż zespół i sprawdź w praktyce, pierwsze
              retro zajmie Ci kilka minut przygotowań.
            </p>
          </div>
          <div className="hm-faq-list">
            <details open>
              <summary>Czy Retromachine jest darmowe?</summary>
              <p>
                Tak. Zakładasz zespół, zapraszasz ludzi i prowadzicie
                retrospektywy online bez opłat.
              </p>
            </details>
            <details>
              <summary>Jak zaprosić zespół na retrospektywę online?</summary>
              <p>
                Prowadzący generuje link zaproszenia w ustawieniach zespołu i
                wysyła go np. na czacie. Osoba z linkiem loguje się kontem
                Google i od razu dołącza do zespołu.
              </p>
            </details>
            <details>
              <summary>Czy uczestnicy muszą coś instalować?</summary>
              <p>
                Nie. Retromachine działa w przeglądarce na komputerze i na
                telefonie.
              </p>
            </details>
            <details>
              <summary>Czy inni widzą moje karty, zanim skończę pisać?</summary>
              <p>
                Nie. Podczas refleksji zespół widzi tylko liczbę Twoich kart.
                Ich treść pojawia się dla wszystkich dopiero na etapie
                grupowania.
              </p>
            </details>
            <details>
              <summary>
                Czy mogę używać Retromachine do planning pokera?
              </summary>
              <p>
                Tak. Każdy zespół ma własny stół do planning pokera online z
                gotową talią kart i możliwością dodania własnych talii.
              </p>
            </details>
            <details>
              <summary>
                Co dzieje się z action pointami po retrospektywie?
              </summary>
              <p>
                Trafiają na tablicę zadań zespołu. Możesz przypisać im
                właściciela, przesuwać je między kolumnami i rozliczyć na
                kolejnym retro.
              </p>
            </details>
            <details>
              <summary>Jakie dane o mnie przechowujecie?</summary>
              <p>
                Do logowania potrzebujemy imienia, adresu e-mail i zdjęcia
                profilowego z konta Google. Szczegóły opisuje{" "}
                <Link to="/privacy">polityka prywatności</Link>.
              </p>
            </details>
          </div>
        </div>
      </section>

      <div className="hm-final">
        <div className="hm-wrap">
          <div className="hm-final-box">
            <p className="hm-kicker" style={{ color: "var(--hm-mustard)" }}>
              Gotowi?
            </p>
            <h2>Następne retro może być tym najlepszym</h2>
            <p>
              Załóż zespół w minutę i wyślij link zaproszenia. Grę na rozgrzewkę
              wylosujecie już razem.
            </p>
            <div className="hm-ctas">
              <Link className="hm-btn hm-btn--cream" to="/signin">
                Zacznij retro za darmo
              </Link>
              <a className="hm-btn hm-btn--ghost" href="#planning-poker">
                Zobacz planning poker
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="hm-foot">
        <div className="hm-wrap">
          <div className="hm-foot-grid">
            <div className="hm-foot-brand">
              <Link className="hm-logo hm-script" to="/">
                Retromachine
              </Link>
              <p>
                Narzędzie do retrospektyw online i planning pokera dla zespołów
                zwinnych. Tworzone przez Newbies.
              </p>
            </div>
            <nav aria-label="Produkt">
              <h3>Produkt</h3>
              <ul>
                <li>
                  <a href="#jak-to-dziala">Jak to działa</a>
                </li>
                <li>
                  <a href="#funkcje">Funkcje</a>
                </li>
                <li>
                  <a href="#planning-poker">Planning poker online</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </nav>
            <nav aria-label="Konto">
              <h3>Konto</h3>
              <ul>
                <li>
                  <Link to="/signin">Zaloguj się</Link>
                </li>
                <li>
                  <Link to="/signin">Załóż zespół</Link>
                </li>
              </ul>
            </nav>
            <nav aria-label="Informacje">
              <h3>Informacje</h3>
              <ul>
                <li>
                  <Link to="/privacy">Polityka prywatności</Link>
                </li>
                <li>
                  <a href="https://newbies.pl" rel="noopener">
                    Newbies
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="hm-foot-bottom">
            <span>
              © <span className="hm-num">2026</span> Retromachine
            </span>
            <span>retromachine.eu</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
