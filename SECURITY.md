# Segurança

## Situação atual

O projeto é um protótipo frontend local. `localStorage` é usado apenas para estado demonstrativo e não é segurança, autenticação, autorização ou armazenamento adequado para dados pessoais, pagamentos ou administração.

Não há backend, autenticação, pagamentos, processamento de cartão, chaves de API nem integrações comerciais reais. O protótipo não deve coletar dados pessoais reais nem declarar disponibilidade, preços ou reservas como reais.

## Requisitos para produção

- Validar entradas e regras comerciais no backend; o frontend nunca é fonte de verdade.
- Proteger segredos em infraestrutura de servidor e aplicar autenticação/autorização administrativas.
- Usar checkout hospedado por provedor aprovado; não armazenar dados de cartão.
- Implementar rate limiting, prevenção de spam, auditoria, idempotência de pagamentos e reservas, expiração e cancelamento.
- Avaliar LGPD, consentimentos e mídia de crianças com orientação profissional apropriada.
- Para IA: limitar ferramentas, isolar conversas, conter prompt injection, validar ações e impedir respostas comerciais não verificadas.
- Fazer análise de dependências, testes de segurança e monitoramento antes de publicação.
