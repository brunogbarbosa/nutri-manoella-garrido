import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Emagrecimento sem cortar tudo", detail: "A proposta que ela apresenta no perfil: cuidar da alimentação e do peso sem transformar a comida em uma lista de proibições.", Icon: LeafIcon },
  { title: "Equilíbrio na rotina real", detail: "Docinho, refeição fora de casa e fim de semana fazem parte da vida — o acompanhamento considera a sua rotina de verdade.", Icon: MotionIcon },
  { title: "Presencial em Belém e online", detail: "Atendimento presencial em Belém (PA) e também online, para acompanhar você de onde estiver.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Comer bem,<br />sem <em>radicalismo.</em></h2>
          <p className={styles.note} data-reveal>Nada de promessa milagrosa: a ideia é construir uma alimentação que caiba na sua vida e que você consiga manter.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
