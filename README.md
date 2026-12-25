# Artigos de Estevam Souza

https://artigos-estevam.vercel.app

Astro, React, Tailwind. Artigos gerenciados em https://www.estevamsouza.com.br/admin/artigos.

## De onde vem o conteúdo

O site lê o MCP público `https://www.estevamsouza.com.br/api/mcp/publico` (só leitura, só o que está publicado), pelas ferramentas: paginas.
O que muda no painel aparece aqui em até um minuto. Se o painel sair do ar, o site usa a última cópia que leu ou `src/lib/reserva.json`.
`/api/estado` diz de onde veio a última leitura (`mcp`, `copia` ou `reserva`) e alimenta a tela Sites ligados do painel.

O conteúdo que ficava nos arquivos está guardado em `conteudo-antigo/`. Ele não entra no site.

## Comandos

```bash
npm install
npm run dev
npm run reserva   # atualiza a cópia de reserva antes de publicar
../publicar-vercel.sh artigos
```

`PAINEL_MCP` troca o endereço do painel, para testar localmente.

## Créditos

Desenho a partir do site de [Takuya Matsuyama](https://www.craftz.dog/) (licença no arquivo LICENSE).
