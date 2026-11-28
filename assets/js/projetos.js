// Mídias de cada projeto (abertas no modal "Mídias" / "Galeria").
// type: 'video' | 'image'. Textos em { pt, en } seguem o idioma escolhido no site.
const SEM_CONTEXTO = 'assets/projetos/sem-contexto/';
const CANTORIA = 'assets/projetos/karaoke/';

const projectMedia = {
    // A ordem importa: os prints da seção do jogo abrem a galeria pelo índice (data-index).
    semContexto: [
        {
            type: 'image',
            title: { pt: 'Quiosque da Praia', en: 'Beach kiosk' },
            description: { pt: 'Mesa cheia com 12 jogadores, cartas na mão e água de coco na mesa.', en: 'A full table of 12 players, cards in hand and coconut water on the table.' },
            path: SEM_CONTEXTO + 'telas/mesa-praia.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Partida no Boteco', en: 'A match at the Boteco' },
            description: { pt: 'A frase da rodada no topo, o placar ao lado e os atalhos de expressão, bebida e petisco.', en: "The round's sentence on top, the scoreboard on the side and the shortcuts for expressions, drinks and snacks." },
            path: SEM_CONTEXTO + 'telas/partida-boteco.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Menu no Pub', en: 'Pub menu' },
            description: { pt: 'Tela inicial: crie uma sala, entre com código ou veja as salas abertas e escolha seu personagem.', en: 'Home screen: create a room, join with a code or browse open rooms, and pick your character.' },
            path: SEM_CONTEXTO + 'telas/menu-pub.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Sala de espera', en: 'Waiting room' },
            description: { pt: 'O anfitrião escolhe bar, modo (Casual ou +18) e rodadas; os amigos entram pelo código.', en: 'The host picks the bar, the mode (Casual or 18+) and the rounds; friends join with the code.' },
            path: SEM_CONTEXTO + 'telas/sala-praia.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Touro com as cartas', en: 'The Bull holding his cards' },
            description: { pt: 'Cada personagem segura a própria mão de cartas durante a rodada.', en: 'Every character holds their own hand of cards during the round.' },
            path: SEM_CONTEXTO + 'telas/touro-cartas.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Protótipo — primeira mesa', en: 'Prototype — first table' },
            description: { pt: 'O começo: bonecos de cápsula, uma mesa e o loop de rodada funcionando contra bots.', en: 'The beginning: capsule characters, a table and the round loop running against bots.' },
            path: SEM_CONTEXTO + 'evolucao/prototipo-1.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Protótipo — mesa grande', en: 'Prototype — long table' },
            description: { pt: 'Testando a mesa para vários jogadores e a mão de cartas de cada um.', en: 'Testing the table for many players and each one’s hand of cards.' },
            path: SEM_CONTEXTO + 'evolucao/prototipo-2.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Protótipo — cartas na mão', en: 'Prototype — cards in hand' },
            description: { pt: 'Primeiras animações dos personagens segurando e jogando cartas.', en: 'First animations of characters holding and playing cards.' },
            path: SEM_CONTEXTO + 'evolucao/prototipo-3.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Protótipo — votação', en: 'Prototype — voting' },
            description: { pt: 'Pergunta no centro, respostas na mesa e placar: a regra completa já funcionava.', en: 'Question in the middle, answers on the table and a scoreboard: the full ruleset already worked.' },
            path: SEM_CONTEXTO + 'evolucao/prototipo-4.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Primeiro Boteco — sala', en: 'First Boteco — room' },
            description: { pt: 'Primeiro cenário e interface própria, ainda com os “bichinhos” coloridos.', en: 'First scene and custom interface, still with the colorful placeholder critters.' },
            path: SEM_CONTEXTO + 'evolucao/boteco-sala.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Primeiro Boteco — votação', en: 'First Boteco — voting' },
            description: { pt: 'Rodada bônus, cronômetro, placar e as cartas de resposta na tela.', en: 'Bonus round, timer, scoreboard and answer cards on screen.' },
            path: SEM_CONTEXTO + 'evolucao/boteco-votacao.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Menu no editor', en: 'Menu in the editor' },
            description: { pt: 'O menu principal tomando forma dentro da Unity, ainda testando contra o servidor local.', en: 'The main menu taking shape inside Unity, still testing against the local server.' },
            path: SEM_CONTEXTO + 'evolucao/boteco-menu.jpg'
        },
        {
            type: 'video',
            title: { pt: 'Bastidores no editor', en: 'Behind the scenes in the editor' },
            description: { pt: 'Uma partida rodando na Unity na fase de transição: os bichinhos antigos dividindo a mesa com os novos personagens 3D.', en: 'A match running in Unity during the transition: the old critters sharing the table with the new 3D characters.' },
            path: SEM_CONTEXTO + 'video/bastidores-editor.mp4',
            thumbnail: SEM_CONTEXTO + 'video/bastidores-editor.jpg'
        },
        {
            type: 'image',
            title: { pt: 'O Pub com a turma completa', en: 'The Pub with the full crew' },
            description: { pt: 'Os 12 personagens procedurais à mesa, vistos pela câmera de cena da Unity.', en: 'All 12 procedural characters at the table, seen from the Unity scene camera.' },
            path: SEM_CONTEXTO + 'evolucao/pub-editor.jpg'
        }
    ],
    hextech: [
        {
            type: 'video',
            title: { pt: 'Apresentação do site', en: 'Website walkthrough' },
            description: { pt: 'Visão geral completa do site institucional da Hextech Solutions.', en: 'Complete overview of the Hextech Solutions institutional website.' },
            path: 'assets/projetos/hextech/HexTech.mp4',
            thumbnail: 'assets/projetos/hextech/baner.png'
        }
    ],
    // Cantoria. A ordem importa: a vitrine do projeto abre a galeria pelo índice (data-index).
    karaoke: [
        {
            type: 'video',
            title: { pt: 'Cantando em dueto', en: 'Singing a duet' },
            description: { pt: 'The Seven Angels no player: voz original reduzida, letra acendendo palavra por palavra, uma cor para cada voz e o painel de quem canta agora.', en: 'The Seven Angels in the player: original vocals turned down, lyrics lighting up word by word, one color per voice and the "who sings now" panel.' },
            path: CANTORIA + 'video/player-dueto.mp4',
            thumbnail: CANTORIA + 'video/player-dueto.jpg'
        },
        {
            type: 'video',
            title: { pt: 'Adicionando uma música', en: 'Adding a new song' },
            description: { pt: 'Arrasto o MP3, escolho a versão certa (álbum, ano e capa vêm do iTunes) e o Estúdio já traz a letra sincronizada da LRCLIB.', en: 'I drop in the MP3, pick the right release (album, year and cover come from iTunes) and the Studio brings the synced lyrics from LRCLIB.' },
            path: CANTORIA + 'video/estudio-nova-musica.mp4',
            thumbnail: CANTORIA + 'video/estudio-nova-musica.jpg'
        },
        {
            type: 'video',
            title: { pt: 'Sincronizando no Estúdio', en: 'Syncing in the Studio' },
            description: { pt: 'Marcando o início e o fim de cada linha com o Enter, acompanhando a forma de onda e a lista de tempos.', en: 'Marking the start and end of each line with Enter, following the waveform and the list of timings.' },
            path: CANTORIA + 'video/estudio-sincronizar.mp4',
            thumbnail: CANTORIA + 'video/estudio-sincronizar.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Player', en: 'Player' },
            description: { pt: 'Capa, dados do álbum e a letra centralizada. É só apertar Espaço para começar.', en: 'Cover, album details and the lyrics in the middle. Just press Space to start.' },
            path: CANTORIA + 'telas/player.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Estúdio de sincronização', en: 'Sync Studio' },
            description: { pt: 'Forma de onda com os blocos de cada linha e palavra, controles de velocidade e a lista com os tempos de início e fim.', en: 'Waveform with a block for every line and word, speed controls and the list of start and end times.' },
            path: CANTORIA + 'telas/estudio.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Busca de letra sincronizada', en: 'Synced lyrics search' },
            description: { pt: 'Resultados da LRCLIB ordenados pela diferença de duração em relação ao áudio, com prévia da letra antes de usar.', en: 'LRCLIB results sorted by how far their length is from the audio, with a lyrics preview before using one.' },
            path: CANTORIA + 'telas/buscar-letra.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Biblioteca de músicas', en: 'Song library' },
            description: { pt: 'Busca por música ou artista, capas, duração e a marcação das músicas em dueto.', en: 'Search by song or artist, covers, length and a tag for duet songs.' },
            path: CANTORIA + 'telas/biblioteca.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Nova música: dados e capa', en: 'New song: details and cover' },
            description: { pt: 'Depois do upload, o Estúdio sugere as versões encontradas para preencher álbum, ano e capa.', en: 'After the upload, the Studio suggests the releases it found to fill in album, year and cover.' },
            path: CANTORIA + 'telas/nova-musica-itunes.jpg'
        },
        {
            type: 'image',
            title: { pt: 'Nova música: upload', en: 'New song: upload' },
            description: { pt: 'Arraste o arquivo de áudio (MP3, M4A, OGG ou WAV) para começar.', en: 'Drag the audio file (MP3, M4A, OGG or WAV) to get started.' },
            path: CANTORIA + 'telas/nova-musica.jpg'
        }
    ],
    corporativos: [
        {
            type: 'image',
            title: { pt: 'Tech Health', en: 'Tech Health' },
            description: { pt: 'Sistema de automação para saúde.', en: 'Healthcare automation system.' },
            path: 'assets/projetos/corporativos/TechHealth/Dashboard.png'
        },
        {
            type: 'image',
            title: { pt: 'Assinatura de e-mail — Tela principal', en: 'Email signature — Main screen' },
            description: { pt: 'Interface principal do sistema de geração de assinaturas de e-mail.', en: 'Main interface of the email signature generator.' },
            path: 'assets/projetos/corporativos/Assinatura/Assinatura.png'
        },
        {
            type: 'image',
            title: { pt: 'Assinatura de e-mail — Visualização', en: 'Email signature — Preview' },
            description: { pt: 'Visualização da assinatura gerada.', en: 'Preview of the generated signature.' },
            path: 'assets/projetos/corporativos/Assinatura/AssinaturaView.png'
        }
    ],
    agendaClinica: [
        {
            type: 'video',
            title: { pt: 'Demonstração da Agenda Clínica', en: 'Clinic Scheduler demo' },
            description: { pt: 'Visão geral do sistema de agendamento de consultas clínicas.', en: 'Overview of the clinic appointment booking system.' },
            path: 'assets/projetos/agendaClinica/apresentacao.mp4',
            thumbnail: 'assets/projetos/agendaClinica/baner.png'
        }
    ]
};
