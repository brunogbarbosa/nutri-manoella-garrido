export const site = {
  name: "Manoella Garrido",
  profession: "Nutricionista",
  title: "Manoella Garrido | Nutricionista em Belém — emagrecimento sem cortar tudo",
  // TODO: confirmar o WhatsApp exato com a profissional. O link da bio do
  // Instagram (@manoellanutri) é https://linktr.ee/Manoellagarrido
  // ("Agendamento de consultas"); o número não pôde ser confirmado a partir
  // dele, então todos os CTAs apontam para o link da bio por enquanto.
  phone: "",
  displayPhone: "",
  contactUrl: "https://linktr.ee/Manoellagarrido",
  instagram: "https://www.instagram.com/manoellanutri/",
  instagramHandle: "@manoellanutri",
  description:
    "Manoella Garrido, nutricionista em Belém (PA). Acompanhamento para emagrecer sem cortar tudo, com atendimento presencial em Belém e online.",
};

export function bookingLink(_kind?: "presencial" | "online" | "geral") {
  // Sem WhatsApp confirmado, o agendamento passa pelo link da bio.
  return site.contactUrl;
}
