<div align="center">

<img src="docs/marca/logo.svg" alt="Logo: Artigos de Estevam Souza" width="120" />

# Artigos de Estevam Souza: textos técnicos sobre desenvolvimento e dados

**Artigos escritos uma vez no painel e publicados aqui sozinhos.**

Site de artigos em Astro, com lista, leitura e um desenho leve. O texto vem do painel do site pessoal por MCP, com uma reserva para quando o painel não responde.

🔗 **Site:** [artigos-estevam.vercel.app](https://artigos-estevam.vercel.app) · **Site principal:** [www.estevamsouza.com.br](https://www.estevamsouza.com.br)

> 🤝 **Vai continuar o projeto (você ou outro agente/dev)?** O conteúdo não se edita aqui, e sim no painel do site pessoal. Rode `npm run reserva` antes de publicar, para a cópia de segurança do conteúdo ir junto.

<br/>

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-142220?style=for-the-badge&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é](#-o-que-é)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Visão geral em números](#-visão-geral-em-números)
4. [Como funciona](#-como-funciona)
5. [Visão geral](#-visão-geral)
6. [De onde vem o conteúdo](#-de-onde-vem-o-conteúdo)
7. [Comandos](#-comandos)
8. [Créditos](#-créditos)
9. [Estrutura de pastas](#-estrutura-de-pastas)
10. [Perguntas frequentes](#-perguntas-frequentes)
11. [Licença](#-licença)

---

## 🎯 O que é

Site de artigos técnicos de Estevam Souza em Astro. Os textos são escritos no painel do site pessoal e chegam aqui por MCP em até um minuto, com reserva para quando o painel não responde.

---

## 🏷 É um SaaS ou Micro-SaaS?

Site pessoal ou institucional, aberto a qualquer visitante. Não tem planos nem cobrança.

---

## 📊 Visão geral em números

| Item | Quantidade |
|---|---|
| Arquivos no repositório | 179 |
| Linhas de código | 802 |
| Linguagens principais | Astro, TypeScript (telas), JavaScript (módulos), TypeScript |

Contagem de 25/12/2026, sem dependências nem arquivos gerados pela instalação.

---

## ⚡ Como funciona

```mermaid
flowchart LR
  A[Painel do site pessoal] -- MCP público, só leitura --> B[Este site]
  R[Reserva guardada no repositório] -. se o painel não responder .-> B
  B --> V[Visitante]
```

1. O conteúdo é editado no painel de `www.estevamsouza.com.br`.
2. Este site lê o painel pelo MCP público, que só permite leitura. A mudança aparece em até um minuto.
3. Se o painel não responder, o site usa a última reserva salva. `/api/estado` diz de onde veio o conteúdo.

---

## 🔎 Visão geral

https://artigos-estevam.vercel.app

Astro, React, Tailwind. Artigos gerenciados em https://www.estevamsouza.com.br/admin/artigos.

---

## 📌 De onde vem o conteúdo

O site lê o MCP público `https://www.estevamsouza.com.br/api/mcp/publico` (só leitura, só o que está publicado), pelas ferramentas: paginas.
O que muda no painel aparece aqui em até um minuto. Se o painel sair do ar, o site usa a última cópia que leu ou `src/lib/reserva.json`.
`/api/estado` diz de onde veio a última leitura (`mcp`, `copia` ou `reserva`) e alimenta a tela Sites ligados do painel.

O conteúdo que ficava nos arquivos está guardado em `conteudo-antigo/`. Ele não entra no site.

---

## ⌨ Comandos

```bash
npm install
npm run dev
npm run reserva   # atualiza a cópia de reserva antes de publicar
../publicar-vercel.sh artigos
```

`PAINEL_MCP` troca o endereço do painel, para testar localmente.

---

## 📌 Créditos

Desenho a partir do site de [Takuya Matsuyama](https://www.craftz.dog/) (licença no arquivo LICENSE).

---

## 📁 Estrutura de pastas

```text
src/              páginas, componentes e a leitura do painel
scripts/          gera a reserva do conteúdo
public/           imagens e ícones
conteudo-antigo/  textos da versão anterior, guardados como histórico
```

---

## ❓ Perguntas frequentes

**Onde eu mudo um artigo?**
No painel do site pessoal, em `/admin/artigos`. Não é preciso publicar este projeto de novo.

**E se o painel sair do ar?**
O site continua de pé com a reserva que foi salva na última publicação.

**O push no GitHub publica o site?**
Não. A publicação é feita pela linha de comando da Vercel.

---

## 📄 Licença

Veja o arquivo [LICENSE](LICENSE).

---

<div align="center">

Feito por [Estevam Souza](https://www.estevamsouza.com.br)

</div>
