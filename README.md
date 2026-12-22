# Manoella Garrido — Nutricionista em Belém

Site institucional de Manoella Garrido (@manoellanutri), nutricionista em
Belém (PA), com atendimento presencial em Belém e online. Proposta dela no
perfil: emagrecer sem cortar tudo, com equilíbrio na rotina real.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta verde profundo/verde claro/marfim/carvão (da identidade visual dos
posts e das fotos) e monograma MG.

## Contato e pendências

- O link da bio do Instagram é https://linktr.ee/Manoellagarrido
  ("Agendamento de consultas"). O **WhatsApp exato não pôde ser confirmado**
  a partir dele; por isso todos os CTAs apontam para o link da bio e há um
  `TODO` em `lib/site.ts`. Ao confirmar o número, troque `contactUrl` pelo
  link `https://api.whatsapp.com/send?phone=55...`.
- Pendências antes de divulgar: confirmar WhatsApp, CRN e endereço/horários
  do atendimento presencial com a profissional. Nenhum desses dados foi
  inventado no site.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
