# Portfólio C-137 • Luís Henrique da Silva Gomes

[Explorar o mapa estelar](https://portfolio-luis-henrique-ten.vercel.app/) · [Girar os planetas](https://portfolio-luis-henrique-ten.vercel.app/tecnologias) · [Ver repositórios](https://portfolio-luis-henrique-ten.vercel.app/github)

Sou estudante de Engenharia de Computação. Criei este portfólio em React para apresentar minha trajetória, meus projetos e as tecnologias que estudo. A navegação é inspirada em Rick and Morty. Cada planeta abre uma seção, e o portal central leva à Cidadela.

![Mapa estelar centralizado em uma tela de computador de 1440 pixels](docs/desktop.jpg)

## Experimente no celular

<img src="docs/mobile.jpg" width="245" alt="Mapa estelar centralizado em uma tela de 390 pixels" align="right">

1. Toque em **Tecnologias** e selecione **React**. O planeta e o texto mudam juntos.
2. Arraste o globo para girá-lo e ajuste o zoom. No computador, também é possível usar as setas com o globo em foco.
3. Volte ao mapa e abra **GitHub**. Os cartões levam aos repositórios originais.

### Como funciona

- **React e JSX** — `StarMap` cria a navegação. `Atlas` guarda a seleção com `useState` e envia o identificador para `Globe` por meio de uma prop.
- **JavaScript e Canvas 2D** — `useRef` dá acesso ao canvas e `requestAnimationFrame` agenda o desenho do globo.
- **CSS** — Grid e Flexbox mantêm os seis planetas centralizados em diferentes larguras de tela.
- **Dados** — `useEffect` consulta a [API pública do GitHub](https://api.github.com/users/luisgomes777/repos?per_page=100). O código verifica a resposta e associa cada linguagem pela URL. Se a API falhar ou não informar a linguagem, o cartão mantém o link local. Edições de perfil ficam no navegador via `localStorage`.

<br clear="right">

## Executar localmente

Use Node.js 22 ou 24 e npm. Na pasta do projeto, execute os comandos abaixo.

```bash
npm ci
npm run build
npm start
```

Abra [localhost:4173](http://127.0.0.1:4173). Após editar o código, interrompa o servidor com Ctrl+C, refaça o build e reinicie o servidor.

O comando `npm run lint` executa o ESLint com tolerância zero a avisos. O build roda essa verificação antes de usar o esbuild para gerar `dist/index.html`, com scripts, imagens e fontes incorporados.

## Deploy e testes

Na Vercel, use o preset **Other**, comando de build `npm run build` e saída `dist`. O arquivo `vercel.json` reescreve as rotas para `/index.html`. Assim, ao atualizar uma página interna, o React lê o caminho e abre a seção correta. Os links com `#` também funcionam.

| Teste em produção | Resultado |
| --- | --- |
| Tela de 1440 × 950 e 390 × 844 | Mapa centralizado e sem rolagem horizontal no início |
| Mapa → Tecnologias → React | O painel exibiu React nas duas larguras |
| Acesso direto a `/tecnologias` e `/github` | HTTP 200 e título da seção correta |
| API do GitHub | Cinco cartões exibiram a linguagem no teste |

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no meu portfólio como desenvolvedor?**

Quando digo que sei usar estado no React, quem visita o site pode selecionar um planeta e ver o resultado. No código, pode conferir como a escolha atualiza o globo e a descrição. Documentar esse caminho também me ajuda a retomar o projeto e testar mudanças sem esquecer o que já funcionava.

**Por que o README costuma ser a primeira coisa que um recrutador lê?**

Ele aparece na página inicial do repositório e permite entender rapidamente o que construí. Uma captura mostra a interface, o link permite testar a navegação e as instruções ajudam quem quiser avaliar o código. Por isso coloquei a demonstração logo no começo.

## Créditos

Projeto acadêmico de fã, sem vínculo oficial com a série. Retratos de personagens da [Rick and Morty API](https://rickandmortyapi.com/). Texturas planetárias adaptadas de [Solar System Scope](https://www.solarsystemscope.com/textures/) sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fontes Fredoka e Lilita One via Fontsource.
