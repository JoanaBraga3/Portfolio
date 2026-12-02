/* =========================================================
   DADOS DO SITE  —  é aqui que você edita os textos e links
   ---------------------------------------------------------
   Regras simples para não quebrar nada
   - Todo texto fica entre aspas "assim".
   - Depois de cada item vem uma vírgula.
   - Para adicionar um trabalho, copie um bloco inteiro de
     { ... } da lista "pastas", cole logo abaixo e troque
     as informações.
   ========================================================= */

const SITE = {

  /* ---------- CAPA ---------- */
  nome: "Joana Braga",
  oQueFaco: "Jornalista | Comunicação corporativa, assessoria de imprensa e conteúdo digital",
  chamada: "Vem conferir o que eu já produzi",
  fotoCapa: "img/joana.jpg",
  fotoCapaAlt: "Joana Braga sorrindo, de cabelos longos e castanhos, com folhagens ao fundo",

  /* ---------- SOBRE ---------- */
  fotoSobre: "img/joana-trabalhando.jpg",
  fotoSobreAlt: "Joana de touca e máscara verdes segurando uma câmera fotográfica na fábrica da B. Braun",
  apresentacao: [
    "Me formo em Jornalismo pela ESPM-Rio em dezembro de 2026 e trabalho com comunicação corporativa. Hoje cuido de redes sociais, site institucional e relacionamento com agência de imprensa na B. Braun Brasil.",
    "Antes passei pela comunicação do INEA, pela coordenação do Portal de Jornalismo da ESPM-Rio e pela Rádio Ativa, em parceria com a CBN. Fora do expediente, escrevo sobre a nova MPB no discolero."
  ],
  formacao: [
    { titulo: "Bacharelado em Jornalismo", onde: "ESPM-Rio", periodo: "2023 — 2026" }
  ],
  experiencias: [
    { cargo: "Estagiária de Comunicação Externa", onde: "B. Braun Brasil", periodo: "out. 2025 — atual" },
    { cargo: "Estagiária de Comunicação", onde: "INEA", periodo: "jan. — jul. 2025" },
    { cargo: "Coordenadora", onde: "Portal de Jornalismo ESPM-Rio", periodo: "fev. — dez. 2024" },
    { cargo: "Repórter", onde: "Rádio Ativa ESPM-Rio, em parceria com a CBN", periodo: "out. 2023 — dez. 2024" },
    { cargo: "Produção de conteúdo (voluntária)", onde: "Canal Novo Mundo", periodo: "ago. — dez. 2023" },
    { cargo: "Repórter", onde: "Portal de Jornalismo ESPM-Rio", periodo: "fev. — dez. 2023" }
  ],
  linguas: [
    { lingua: "Português", nivel: "nativo" },
    { lingua: "Espanhol", nivel: "fluente" },
    { lingua: "Inglês", nivel: "compreensão" }
  ],
  habilidades: [
    "Assessoria de imprensa", "Redes sociais", "Adobe Experience Manager",
    "Roteiro e apresentação em vídeo", "Rádio e podcast", "Fotografia",
    "Premiere, Audition e Lightroom", "Canva"
  ],
  contatos: {
    email: "joanabraga111@hotmail.com",
    linkedin: "https://www.linkedin.com/in/joana-braga-7ba0b9327/",
    instagram: "https://www.instagram.com/_joanabraga/"
  },
  curriculoPdf: "curriculo/joana-braga-curriculo.pdf",

  /* ---------- PASTAS DE TRABALHO ----------
     Cada pasta tem
       id        nome curto, sem espaço nem acento (vira o endereço da pasta)
       titulo    nome que aparece
       cargo     sua função
       periodo   quando
       capa      caminho de uma foto de capa (deixe "" para usar o azulejo desenhado)
       motivo    desenho do azulejo, um destes  coracao, folha, estrela, sol, ondas, lua, flor, disco
       cor       cor do azulejo (código de cor, como "#2c4a86")
       resumo    um parágrafo curto
       fazia     lista do que você fazia
       blocos    os conteúdos, em grupos. Cada grupo tem um "titulo" e uma lista "itens".
                 Tipos de item aceitos
                   { tipo: "instagram", url: "link do post ou reel" }
                   { tipo: "tiktok",    url: "link do vídeo" }
                   { tipo: "youtube",   url: "link do vídeo" }
                   { tipo: "spotify",   url: "link do episódio" }
                   { tipo: "materia",   titulo: "...", veiculo: "...", url: "...", imagem: "" }
                   { tipo: "foto",      src: "img/...", legenda: "...", alt: "descrição da foto" }
  ------------------------------------------ */
  pastas: [

    {
      id: "bbraun",
      motivo: "coracao",
      cor: "#2c4a86",
      titulo: "B. Braun Brasil",
      cargo: "Estagiária de Comunicação Externa",
      periodo: "out. 2025 — atual",
      capa: "",
      resumo: "Na comunicação externa da B. Braun, empresa alemã de produtos e soluções para a saúde, atuo entre redes sociais, imprensa e site institucional.",
      fazia: [
        "Roteiro, captação de imagens de apoio, entrevistas e apresentação de vídeos para as redes",
        "Assessoria de imprensa em parceria com a agência, sugerindo pautas e validando os textos",
        "Tradução e publicação de conteúdos da matriz global no site brasileiro, pelo Adobe Experience Manager",
        "Publicação dos artigos do hub de conteúdo",
        "Campanhas de produtos foco e lançamentos de frentes internas"
      ],
      blocos: [
        {
          titulo: "Redes sociais",
          itens: [
            { tipo: "instagram", url: "https://www.instagram.com/reel/DP6Ny-HDCJs/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DQu2V7siORC/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DSX2YLfkToz/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DSfAgBFgLmd/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DS7VU_ggbbE/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/DVa-kxyiMkv/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/DXKV__BjhAc/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/DXb9f8-Cd6a/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DYMpfitgW0O/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DYVdlEExcBs/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DcMUNzXCQlg/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/Dc03OhkDNxb/" }
          ]
        },
        {
          titulo: "Site e hub de conteúdo",
          itens: [
            { tipo: "materia", titulo: "Expertise Center, o hub de conteúdo da B. Braun Brasil, onde publico os artigos", veiculo: "B. Braun Brasil", url: "https://www.bbraun.com.br/pt/sobre-nos/empresa/expertise-center.html" }
          ]
        }
      ]
    },

    {
      id: "inea",
      motivo: "folha",
      cor: "#2f5a3a",
      titulo: "INEA",
      cargo: "Estagiária de Comunicação",
      periodo: "jan. — jul. 2025",
      capa: "",
      resumo: "No Instituto Estadual do Ambiente do Rio de Janeiro, produzi conteúdo para as redes e releases que saíam no site do órgão e eram reproduzidos por portais de notícia, sem assinatura.",
      fazia: [
        "Roteiro e captação de imagens de apoio em vídeo e foto",
        "Entrevistas e gravações em campo",
        "Apresentação de conteúdos em vídeo",
        "Redação de releases"
      ],
      blocos: [
        {
          titulo: "Redes sociais",
          itens: [
            { tipo: "instagram", url: "https://www.instagram.com/reel/DLNHdU1MrbP/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DLH5vtCsuMK/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DKzUP0iM7KD/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DKH8-FIuySW/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DJg2sfBuAIm/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DI1tZayyrX_/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DHMHSAVJycw/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DGELjZwyZin/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DGBfYYXP4Qx/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DFgMTqESEtM/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DFdfUs3yUza/" }
          ]
        }
      ]
    },

    {
      id: "portal",
      motivo: "estrela",
      cor: "#b8862a",
      titulo: "Portal de Jornalismo ESPM-Rio",
      cargo: "Repórter e depois coordenadora",
      periodo: "fev. 2023 — dez. 2024",
      capa: "",
      resumo: "Comecei como repórter do portal laboratório da faculdade e, no segundo ano, assumi a coordenação. Escrevi sobre meio ambiente, cidade, economia, tecnologia e cultura.",
      fazia: [
        "Apuração, entrevistas e redação de matérias",
        "Cobertura de palestras e eventos",
        "Coordenação da equipe de repórteres em 2024"
      ],
      blocos: [
        {
          titulo: "Matérias",
          itens: [
            { tipo: "materia", titulo: "Conversa com Thaisa Coelho, seremos mesmo substituídos pela inteligência artificial?", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/aconteceporaqui/thaisa-coelho-conversa-com-alunos-na-espm-rj-seremos-mesmo-substituidos-pela-inteligencia-artificial/" },
            { tipo: "materia", titulo: "Engana Dizendo Que Ama 2 e a inteligência artificial na indústria musical", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/sem-categoria/engana-dizendo-que-ama-2-a-inteligencia-artificial-na-industria-musical/" },
            { tipo: "materia", titulo: "Poluição na Baía de Guanabara, a situação atual e as previsões para o futuro", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/sem-categoria/poluicao-na-baia-de-guanabara-a-situacao-atual-e-as-previsoes-para-o-futuro-do-lugar/" },
            { tipo: "materia", titulo: "Lixo eletrônico, o desafio ambiental da era tecnológica", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/sem-categoria/lixo-eletronico-o-desafio-ambiental-da-era-tecnologica/" },
            { tipo: "materia", titulo: "“Crise climática bate às nossas portas”, onda histórica de calor marca o fim do inverno no Brasil", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/sem-categoria/crise-climatica-bate-as-nossas-portas-onda-historica-de-calor-marca-o-fim-do-inverno-no-brasil/" },
            { tipo: "materia", titulo: "Taxa de desemprego bate recorde de queda desde 2015", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/sem-categoria/taxa-de-desemprego-bate-recorde-de-queda-desde-2015/" },
            { tipo: "materia", titulo: "As implicações da privatização do transporte público em São Paulo", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/sem-categoria/as-implicacoes-da-privatizacao-do-transporte-publico-em-sao-paulo/" },
            { tipo: "materia", titulo: "Os impactos do novo Terminal Gentileza", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/destaque/os-impactos-do-novo-terminal-gentileza/" },
            { tipo: "materia", titulo: "A interferência da Constituição de 1988 na história dos povos indígenas", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/destaque/a-interferencia-da-constituicao-de-1988-na-historia-dos-povos-indigenas/" },
            { tipo: "materia", titulo: "O Projeto Willow pode acabar com o planeta?", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/geral/o-projeto-willow-pode-acabar-com-o-planeta/" },
            { tipo: "materia", titulo: "Violência nas escolas e os fatores que influenciam o crescimento dos ataques", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/destaque/violencia-nas-escolas-fatores-que-influenciam-o-crescimento-dos-ataques/" },
            { tipo: "materia", titulo: "Jornalismo, informação e networking no Festival 3i 2023", veiculo: "Jornalismo Rio ESPM", url: "https://jornalismorio.espm.br/geral/jornalismo-informacao-e-networking-no-festival-3i-2023/" }
          ]
        }
      ]
    },

    {
      id: "coberturas",
      motivo: "sol",
      cor: "#6e1f2c",
      titulo: "Coberturas de eventos",
      cargo: "Repórter",
      periodo: "2024",
      capa: "",
      resumo: "Cobri seminários e festivais de jornalismo para veículos parceiros da faculdade, com textos publicados em ((o))eco e na AJOR.",
      fazia: [
        "Cobertura do Seminário de Jornalismo Ambiental ((o))eco",
        "Produção de episódio de podcast do seminário",
        "Cobertura das mesas e oficinas do Festival 3i para a AJOR"
      ],
      blocos: [
        {
          titulo: "Matérias",
          itens: [
            { tipo: "materia", titulo: "Desafios e futuro da preservação ambiental marcam 1º dia do Seminário de Jornalismo Ambiental ((o))eco", veiculo: "((o))eco", url: "https://oeco.org.br/noticias/desafios-e-futuro-da-preservacao-ambiental-marcam-1o-dia-do-seminario-de-jornalismo-ambiental-oeco/" },
            { tipo: "materia", titulo: "Mesas do último dia do Festival 3i 2024 discutem os novos caminhos do jornalismo", veiculo: "AJOR", url: "https://ajor.org.br/mesas-do-ultimo-dia-do-festival-3i-2024-discutem-os-novos-caminhos-do-jornalismo/" },
            { tipo: "materia", titulo: "Festival 3i 2024, as oficinas do último dia do evento", veiculo: "AJOR", url: "https://ajor.org.br/festival-3i-2024-veja-as-oficinas-do-ultimo-dia-do-evento/" }
          ]
        },
        {
          titulo: "Podcast",
          itens: [
            { tipo: "spotify", url: "https://open.spotify.com/episode/0Ou37IF1jQ2QvhP8Np05Sw" }
          ]
        }
      ]
    },

    {
      id: "radio",
      motivo: "ondas",
      cor: "#2f7a73",
      titulo: "Rádio e podcast",
      cargo: "Repórter da Rádio Ativa, em parceria com a CBN",
      periodo: "out. 2023 — dez. 2024",
      capa: "",
      resumo: "Na rádio laboratório da ESPM-Rio, em parceria com a CBN, aprendi a apurar, roteirizar e gravar para o áudio.",
      fazia: [
        "Pauta, roteiro e gravação de reportagens",
        "Produção e edição de episódios no Audition"
      ],
      blocos: [
        {
          titulo: "Episódios",
          itens: [
            { tipo: "spotify", url: "https://open.spotify.com/episode/47gfHNxMmKNSwkjvrqcy0R" },
            { tipo: "spotify", url: "https://open.spotify.com/episode/5Vwm8gqjTBnARTK8XBV55C" },
            { tipo: "spotify", url: "https://open.spotify.com/episode/0JVWCSNCFq9EndfLB0Tflr" },
            { tipo: "spotify", url: "https://open.spotify.com/episode/0v0ZvsLiE3PYWwUmWyVY9E" }
          ]
        }
      ]
    },

    {
      id: "audiovisual",
      motivo: "lua",
      cor: "#34452c",
      titulo: "Audiovisual",
      cargo: "Reportagem e direção em grupo",
      periodo: "2023 — 2024",
      capa: "",
      resumo: "Vídeo-reportagens e um mini-documentário produzidos na faculdade, da pauta à edição no Premiere.",
      fazia: [
        "Mini-documentário Transgarçonne, para a disciplina de Narrativas Audiovisuais",
        "Vídeo-reportagens sobre moda sustentável e mutirões de limpeza"
      ],
      blocos: [
        {
          titulo: "Vídeos",
          itens: [
            { tipo: "youtube", url: "https://www.youtube.com/watch?v=q7OoMH7v6G0", titulo: "Transgarçonne, explorando os sabores da gastronomia" },
            { tipo: "youtube", url: "https://youtu.be/tWCgbUX1o_A", titulo: "A moda sustentável na Feira de Antiguidades da Praça XV" },
            { tipo: "youtube", url: "https://www.youtube.com/watch?v=vMFZWqhbDGk", titulo: "Mutirão de limpeza como ferramenta de conscientização ambiental" }
          ]
        }
      ]
    },

    {
      id: "fotografia",
      motivo: "flor",
      cor: "#6d4a50",
      titulo: "Fotografia",
      cargo: "Fotos autorais",
      periodo: "2023 — atual",
      capa: "",
      resumo: "Fotos autorais pelo Rio, entre o preto e branco, o Morro Tavares Bastos e a Ilha de Paquetá.",
      fazia: [],
      blocos: [
        {
          titulo: "Preto e branco",
          itens: [
            { tipo: "foto", src: "img/fotografia/pb-01.jpg", mini: "img/fotografia/mini/pb-01.jpg", legenda: "Preto e branco", alt: "Três pessoas numa trilha à sombra das árvores, uma delas sentada na mureta lendo um livro" },
            { tipo: "foto", src: "img/fotografia/pb-02.jpg", mini: "img/fotografia/mini/pb-02.jpg", legenda: "Preto e branco", alt: "Carro passando em movimento, com o fundo borrado e o motorista olhando pela janela" },
            { tipo: "foto", src: "img/fotografia/pb-03.jpg", mini: "img/fotografia/mini/pb-03.jpg", legenda: "Preto e branco", alt: "Onda se quebrando sobre as pedras, vista de cima" },
            { tipo: "foto", src: "img/fotografia/pb-04.jpg", mini: "img/fotografia/mini/pb-04.jpg", legenda: "Preto e branco", alt: "Homem de boné sentado à mesa de pedra, iluminado por uma faixa de sol" },
            { tipo: "foto", src: "img/fotografia/pb-05.jpg", mini: "img/fotografia/mini/pb-05.jpg", legenda: "Preto e branco", alt: "Bandeira de alto risco dos guarda-vidas na praia, com uma criança olhando o mar ao fundo" }
          ]
        },
        {
          titulo: "Tavares Bastos",
          itens: [
            { tipo: "foto", src: "img/fotografia/tavares-01.jpg", mini: "img/fotografia/mini/tavares-01.jpg", legenda: "Tavares Bastos", alt: "Funcionário de uniforme amarelo caminhando no campo, visto através da rede do gol, com murais coloridos ao fundo" },
            { tipo: "foto", src: "img/fotografia/tavares-02.jpg", mini: "img/fotografia/mini/tavares-02.jpg", legenda: "Tavares Bastos", alt: "Homem de camiseta verde, braços cruzados, olhando para o alto" },
            { tipo: "foto", src: "img/fotografia/tavares-03.jpg", mini: "img/fotografia/mini/tavares-03.jpg", legenda: "Tavares Bastos", alt: "Três meninos encostados num muro, posando para a foto" },
            { tipo: "foto", src: "img/fotografia/tavares-04.jpg", mini: "img/fotografia/mini/tavares-04.jpg", legenda: "Tavares Bastos", alt: "Casas de vários andares vistas de dentro da quadra, com murais da Copa do Mundo no muro" }
          ]
        },
        {
          titulo: "Paquetá",
          itens: [
            { tipo: "foto", src: "img/fotografia/paqueta-01.jpg", mini: "img/fotografia/mini/paqueta-01.jpg", legenda: "Paquetá", alt: "Homem carregando um balde no ombro na estação das barcas" },
            { tipo: "foto", src: "img/fotografia/paqueta-02.jpg", mini: "img/fotografia/mini/paqueta-02.jpg", legenda: "Paquetá", alt: "Barco vermelho em primeiro plano e a torre do relógio ao fundo, sobre a baía" },
            { tipo: "foto", src: "img/fotografia/paqueta-03.jpg", mini: "img/fotografia/mini/paqueta-03.jpg", legenda: "Paquetá", alt: "Detalhe de uma casa rosa com lambrequins brancos no telhado" },
            { tipo: "foto", src: "img/fotografia/paqueta-04.jpg", mini: "img/fotografia/mini/paqueta-04.jpg", legenda: "Paquetá", alt: "Homem num pequeno barco sozinho na água calma" },
            { tipo: "foto", src: "img/fotografia/paqueta-05.jpg", mini: "img/fotografia/mini/paqueta-05.jpg", legenda: "Paquetá", alt: "Garças brancas numa calçada molhada, com bicicletas ao fundo" }
          ]
        }
      ]
    },

    {
      id: "discolero",
      motivo: "disco",
      cor: "#6f7a33",
      titulo: "discolero.",
      cargo: "Criadora e editora",
      periodo: "2026 — atual",
      capa: "",
      resumo: "Newsletter e perfil de curadoria musical sobre a nova geração da MPB e o indie brasileiro. Curadoria musical pra quem ainda escuta com calma.",
      fazia: [
        "Pauta, texto e identidade visual",
        "Resenhas, glossário musical e o quadro Discolagem",
        "Newsletter semanal e playlist no Spotify"
      ],
      blocos: [
        {
          titulo: "Instagram",
          itens: [
            { tipo: "instagram", url: "https://www.instagram.com/p/Df-6u3cmkBz/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/Df6Kt7uOd_l/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/DgBxVfwEWOg/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/DgG7mMaOhRQ/" },
            { tipo: "instagram", url: "https://www.instagram.com/reel/DgNm2BQO_v1/" },
            { tipo: "instagram", url: "https://www.instagram.com/p/DgWYbp1kZwx/" }
          ]
        },
        {
          titulo: "Newsletter MPB e Poder",
          itens: [
            { tipo: "materia", titulo: "1ª edição. A canção contra o regime (1964–1978)", veiculo: "Newsletter discolero.", url: "https://discolero.substack.com/p/1-edicao-a-cancao-contra-o-regime" },
            { tipo: "materia", titulo: "2ª edição. Da anistia ao balcão do Estado entre 1979 e 2018", veiculo: "Newsletter discolero.", url: "https://discolero.substack.com/p/2-edicao-da-anistia-ao-balcao-do" }
          ]
        }
      ]
    }

  ]
};
