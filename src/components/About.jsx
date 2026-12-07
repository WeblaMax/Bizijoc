import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../config'
import { InstagramIcon, LogoTile } from './Icons'

export default function About() {
  return (
    <section className="section section--warm" id="despre">
      <div className="wrap about">
        <div className="about__art" aria-hidden="true" data-reveal>
          <LogoTile size={320} className="about__tile" />
        </div>
        <div className="about__copy" data-reveal>
          <p className="eyebrow">Despre noi</p>
          <h2>Bună, sunt Alina 💛</h2>
          <p>
            Sunt mamă a patru copii. În octombrie 2020, când al doilea copil al meu avea doar 10 luni, i-am făcut un cub
            mic simplu din lemn. Din acel cubuleț s-a născut BiziJoc.
          </p>
          <p>
            De atunci am experimentat și am perfecționat fiecare detaliu, iar jucăriile au crescut odată cu copiii mei și
            cu dorințele mămicilor care mi-au scris: cuburi, căsuțe cu activități, garaje, căsuțe de păpuși și plăci de
            echilibru.
          </p>
          <p>
            Fiecare jucărie trece prin mâinile mele și poartă numele copilului. O fac sigură, rezistentă și gândită să
            crească odată cu cel mic.
          </p>
          <p>
            Cea mai mare bucurie a mea sunt mesajele de la mămici: unele îmi scriu că cei mici se joacă și acum, după luni
            întregi, altele că au făcut cel mai unic și minunat cadou.
          </p>
          <p className="about__cta">Scrie-mi și creăm împreună jucăria cu numele copilului tău 💌</p>
          <p className="about__sign">Alina, BiziJoc</p>
          <ul className="about__stats">
            <li><strong>4</strong><span>copii acasă</span></li>
            <li><strong>4.200+</strong><span>urmăritori</span></li>
            <li><strong>2020</strong><span>primul cubuleț</span></li>
          </ul>
          <a className="btn btn--ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener">
            <InstagramIcon /> {INSTAGRAM_HANDLE} pe Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
