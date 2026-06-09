# FarmaRadar

Comparador gratuito e informativo de preços de medicamentos.

## Objetivo

Permitir que o usuário pesquise um medicamento e informe um CEP para receber ofertas públicas de farmácias online, sempre com redirecionamento para confirmação no site oficial da farmácia.

## Princípios do projeto

- Sem cadastro de usuários
- Sem login
- Sem venda direta
- Sem pagamento dentro do site
- Sem armazenamento de CEP ou dados pessoais
- Custo operacional próximo de R$ 0

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Como publicar gratuitamente

1. Crie uma conta gratuita na Vercel.
2. Suba este projeto para o GitHub.
3. Importe o repositório na Vercel.
4. Configure o domínio `farmaradar.com.br` na Vercel.
5. No Registro.br, aponte o DNS para os servidores indicados pela Vercel.

## Coleta automática

A pasta `scripts/` contém a estrutura inicial para coletores em Python + Playwright.

A automação sugerida usa GitHub Actions duas vezes ao dia.

Atenção: cada farmácia exigirá um coletor próprio, respeitando páginas públicas, robots.txt e termos de uso. O FarmaRadar não deve burlar CAPTCHA, login ou bloqueios.

## Aviso legal sugerido

O FarmaRadar é um comparador informativo. Preços, disponibilidade, entrega e promoções podem variar por CEP, login, programa de desconto e estoque. A confirmação final deve ser feita no site oficial da farmácia.
