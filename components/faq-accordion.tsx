"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para começar?",
    answer:
      "Acesse o link de agendamento pelo botão desta página, conte o seu momento e o que busca com o acompanhamento. A partir daí, vocês combinam o melhor formato.",
  },
  {
    question: "Quais são os focos da Manoella?",
    answer:
      "Emagrecimento sem cortar tudo, com equilíbrio na rotina real — a proposta que ela apresenta no perfil.",
  },
  {
    question: "Onde é o atendimento?",
    answer:
      "Presencial em Belém (PA) e também online. Endereço, horários e formato são combinados no agendamento.",
  },
  {
    question: "Preciso cortar tudo o que eu gosto?",
    answer:
      "A proposta dela é justamente o contrário: cuidar da alimentação sem transformar a comida em proibição. O plano é pensado para a sua rotina, no seu momento.",
  },
  {
    question: "Onde encontro a Manoella no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>, com conteúdos sobre emagrecimento, equilíbrio e rotina alimentar.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
