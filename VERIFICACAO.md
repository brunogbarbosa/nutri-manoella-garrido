# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente.
- Prints do hero desktop (1440×900) e mobile (390×844) gerados e
  inspecionados (nav sem sombra/gradiente no topo).
- `scripts/verify-site.cjs` adaptado para esta profissional (foto do hero,
  Instagram @manoellanutri, CTAs para o link da bio
  https://linktr.ee/Manoellagarrido, âncora #manoella); requer
  Playwright/axe/sharp e o servidor de produção em 127.0.0.1:3000.
- Busca por identidades de profissionais anteriores sem ocorrências.

## Pendências antes de divulgar

- Confirmar WhatsApp exato (TODO em `lib/site.ts`), CRN e endereço/horários
  do atendimento presencial em Belém com a profissional.
