# Como atualizar o site

Guia para quem não programa. Tudo aqui pode ser feito pelo navegador, até no celular.

## Como o site funciona

- O site fica guardado no GitHub, no repositório **github.com/JoanaBraga3/portfolio**.
- O Cloudflare Pages publica o site em **joanabraga.pages.dev**.
- Sempre que um arquivo muda no GitHub, o Cloudflare publica a nova versão sozinho, em cerca de um minuto. Você não precisa fazer nada no Cloudflare.

Quase tudo o que você vai querer mudar está num único arquivo, o **js/dados.js**. Ele guarda os textos, os links e o caminho das fotos.

## Antes de começar

Três regras evitam quase todos os erros.

1. Todo texto fica entre aspas, "assim".
2. Depois de cada item vem uma vírgula, menos no último de uma lista.
3. Ao copiar um bloco, copie desde a chave que abre `{` até a chave que fecha `}`, com a vírgula depois.

Se algo der errado, o site continua no ar com a versão anterior até você corrigir. Nada se perde.

## Trocar um texto

1. Abra **github.com/JoanaBraga3/portfolio** e entre na pasta **js**.
2. Toque em **dados.js**.
3. Toque no ícone de lápis (✎) no canto de cima, à direita, para editar.
4. Encontre o texto que quer mudar e troque só o que está entre as aspas.
5. Toque no botão verde **Commit changes** e depois em **Commit changes** de novo, na janela que abrir.

Em um minuto a mudança aparece no site. Se não aparecer, recarregue a página.

## Adicionar um trabalho novo

Cada pasta da seção Trabalhos é um bloco dentro da lista `pastas`, no arquivo **js/dados.js**.

1. Abra o **dados.js** para editar, como no passo anterior.
2. Encontre um bloco parecido com o trabalho novo (por exemplo, o da B. Braun).
3. Copie o bloco inteiro, desde `{` até `},`, e cole logo abaixo dele.
4. Troque as informações do bloco colado, uma por uma.
   - **id** é um nome curto sem espaço nem acento, como `prio`. Ele vira o endereço da pasta.
   - **motivo** é o desenho do azulejo. As opções são coracao, folha, estrela, sol, ondas, lua, flor e disco.
   - **cor** é a cor do azulejo, como `"#2c4a86"`.
   - **titulo**, **cargo**, **periodo** e **resumo** são os textos da pasta.
   - **fazia** é a lista do que você fazia, uma linha entre aspas para cada item.
   - **blocos** são os conteúdos.
5. Salve com **Commit changes**.

Os tipos de conteúdo que podem entrar em **blocos** são estes.

```js
{ tipo: "instagram", url: "link do post ou do reel" }
{ tipo: "tiktok",    url: "link do vídeo" }
{ tipo: "youtube",   url: "link do vídeo", titulo: "título que aparece embaixo" }
{ tipo: "spotify",   url: "link do episódio" }
{ tipo: "materia",   titulo: "título da matéria", veiculo: "nome do veículo", url: "link" }
{ tipo: "foto",      src: "img/fotografia/nome.jpg", legenda: "legenda", alt: "descrição da foto" }
```

Para pegar o link de um post no Instagram, toque nos três pontinhos do post e depois em **Copiar link**. Pode colar o link do jeito que vier.

## Trocar ou adicionar uma foto

1. Abra **github.com/JoanaBraga3/portfolio** e entre na pasta **img** (as fotos da galeria ficam em **img/fotografia**).
2. Toque em **Add file** e depois em **Upload files**.
3. Escolha a foto. Dê a ela um nome simples, sem espaço nem acento, como `paqueta-06.jpg`.
4. Toque em **Commit changes**.
5. Abra o **dados.js** e coloque o caminho da foto onde ela deve aparecer, por exemplo `"img/fotografia/paqueta-06.jpg"`.

Para trocar a sua foto da capa, o jeito mais fácil é subir a foto nova com o mesmo nome da antiga, **joana.jpg**, dentro da pasta **img**. O GitHub substitui a antiga e nada mais precisa mudar.

Fotos muito pesadas deixam o site lento. Se a foto tiver mais de 1 MB, peça para o Claude reduzir antes de subir.

## Trocar o currículo

1. Abra a pasta **curriculo** no repositório.
2. Toque em **Add file** e depois em **Upload files**.
3. Suba o PDF novo com o nome **joana-braga-curriculo.pdf**, igual ao antigo.
4. Toque em **Commit changes**.

## Publicar as mudanças

Não existe um passo separado de publicação. Cada **Commit changes** no GitHub já publica o site em cerca de um minuto. Para acompanhar, entre em **dash.cloudflare.com**, abra **Workers & Pages** e depois o projeto **joanabraga**. A publicação mais recente aparece no topo, com um sinal verde quando termina.

## Pedir ajuda ao Claude

Se preferir que o Claude faça a mudança, abra uma conversa nova e mande esta mensagem, completando o final.

> Quero atualizar meu site de portfólio. O código está no repositório JoanaBraga3/portfolio no GitHub e o site é publicado em joanabraga.pages.dev pelo Cloudflare Pages, conectado ao GitHub. Os textos, links e fotos ficam no arquivo js/dados.js, e o guia está em COMO-ATUALIZAR.md. Eu não sei programar, então faça a parte técnica e me mostre como ficou antes de publicar. O que eu quero mudar é ...

Se você tiver fotos ou PDFs novos, mande junto na mesma mensagem.
