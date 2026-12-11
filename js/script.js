/* ==========================================================================
   script.js: dados do memorial + interatividade
   Edite os textos em MEMORIAL_DATA. Os marcados com "EDITE" são provisórios.
   ========================================================================== */
'use strict';

const F_N = 'img/fotosnicollyfagundes/';
const F_I = 'img/fotosingrid/';
const F_R = 'img/fotosrafaella/';
const F_P = 'img/fotospaulanicolly/';

const MEMORIAL_DATA = {
  members: [
    { id: 'rafaella', school: 'conceicao', name: 'Rafaella Dias', schoolName: 'Colégio Nossa Sra. da Conceição',
      meta: 'Técnico em Informática • turma 2023–2026', img: F_R + 'rafaellaformatura.jpeg',
      origin: 'Veio do Colégio Nossa Senhora da Conceição',
      story: 'No 9º ano no Colégio Nossa Senhora da Conceição, já estava de saída e não levava tantas memórias boas de lá, mas gostava de muitos professores e teve um aprendizado muito grande. A preparação para o Exame de Seleção foi cansativa — o primeiro obstáculo foi disciplinar a mente diante do medo e da pressão em Apodi, mas manteve a expectativa e no final deu certo.' },
    { id: 'paula', school: 'lindaura', name: 'Paula Nicolly', schoolName: 'Escola Lindaura Silva',
      meta: 'Técnico em Informática • turma 2023–2026', img: F_P + 'WhatsApp Image 2026-12-11 at 10.45.04.jpeg',
      origin: 'Veio da Escola Lindaura Silva',
      story: 'O 9º ano na Escola Lindaura Silva foi um dos melhores do Ensino Fundamental, aproximando-se ainda mais dos colegas e amando os professores. Passou um ano inteiro no cursinho conciliando escola e estudos; não imaginava que fosse passar, mas no final deu tudo certo.' },
    { id: 'nicolly', school: 'gerson', name: 'Nicolly Eduarda Fagundes', schoolName: 'Escola Estadual Gerson Lopes',
      meta: 'Técnico em Informática • turma 2023–2026', img: F_N + 'fotodeformatura.jpeg',
      origin: 'Veio da Escola Gerson Lopes ',
      story: 'Um 9º ano cheio de experiências legais, como a viagem para a feira Ciências para Todos no Semiárido Potiguar. Teve medo de não conseguir a vaga no Exame de Seleção, mas ser aprovada foi uma das melhores sensações da vida.' },
    { id: 'ingrid', school: 'gerson', name: 'Ingrid Beatriz Gomes Dantas', schoolName: 'Escola Estadual Gerson Lopes',
      meta: 'Técnico em Informática • turma 2023–2026', img: F_I + 'ingridformatura.jpeg',
      origin: 'Veio da Escola Gerson Lopes ',
      story: 'Desde os 8 anos, ela já carregava a paixão pelo IF e a certeza de que a educação seria o caminho para vencer e fazer valer cada esforço das mulheres que a criaram. No 9º ano, dividindo a sala com Nicolly, esse objetivo se tornou ainda mais vivo. Mesmo achando que o sonho parecia "grande demais" para sua realidade, a aprovação veio para surpreendê-la. A vida provou que nenhum obstáculo é invencível e, pela primeira vez, ela descobriu a força de ser capaz de caminhar e vencer sozinha.' }
  ],

  slides: [
    { year: '2023', title: 'Chegada ao Campus Apodi', text: 'Um universo mais amplo: 1º lugar coletivo nos Intercalouros, ouro na MOBFOG, o Halloween de Sabrina, ONHB e as dezenas de descobertas em um universo novo.', img: 'img/intercalouros2023.jpeg' },
    { year: '2024', title: 'Protagonismo em eventos', text: '1º lugar coletivo na FEISA Informática, Prêmio FACUC ("A representação do nordestino no cinema brasileiro"), ONHB, Semana da Informática, FEMEC e NEABI.', img: F_N + 'feisa.jpeg' },
    { year: '2025', title: 'Consolidação técnica e cultural', text: 'NEABI, SECITEX, Semana de Ciência e Tecnologia, Leiturize-se, 1ª OBR em Natal, confraternizações da turma, MOBFOG e ONHB.', img: 'img/turma2025.jpeg' },
    { year: '2026', title: 'O último capítulo', text: 'Estágio de Ingrid na Escola Lindaura Silva com robótica, Computação nas Escolas, Medalha de Bronze na Olimpíada de Espanhol, Projeto Include na ECOP (Pau dos Ferros), Mulheres Mil, Inforró, OBR Natal (1º lugar) e João Pessoa (23–26/11/2026).', img: 'img/equipeobrestadual.jpeg' }
  ],

  gallery: [

    // 2023
    { year: '2023', members: ['nicolly'], img: 'img/nicollyintercalouros.jpeg', title: 'Nicolly vendo jogos do intercalouros', desc: 'Registro expontaneos de Moura divando.' },
    { year: '2023', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/registroturma2023.jpeg', title: 'turma de Imfrmática 2023', desc: 'Registro de um dia de aula em 2023.' },
    { year: '2023', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/intercalouros2023.jpeg', title: 'Intercalouros Informática 2023 • 1º lugar', desc: 'Conquista coletiva de toda a sala nos Intercalouros de 2023.' },
    { year: '2023', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/arquibancadaintercalouros.jpeg', title: 'Arquibancada nos Intercalouros', desc: 'Torcida e união da turma na quadra em 2023.' },
    { year: '2023', members: ['rafaella', 'nicolly'], img: 'img/rafaellaeniicollysemadec.jpeg', title: 'SEMADEC no IFRN', desc: 'Rafaella e Nicolly assistindo aos jogos da SEMADEC no IFRN 2023.' },
    { year: '2023', members: ['paula', 'rafaella'], img: F_R + 'mouraerafaella2023.jpeg', title: 'Paula e Rafaella (2023)', desc: 'Lembrança especial do primeiro ano juntas no campus.' },
    { year: '2023', members: ['ingrid'], img: F_I + 'ingridouromobfog.jpeg', title: 'Ouro na MOBFOG 2023', desc: 'Ingrid celebrando a primeira medalha de ouro com a equipe "Estudados pela NASA".' },

    // 2024
    { year: '2024', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: F_N + 'feisa.jpeg', title: 'FEISA Informática • 1º lugar', desc: 'Mais uma conquista coletiva de toda a turma em 2024.' },
    { year: '2024', members: ['nicolly'], img: F_N + '1vezsemanadaconsciencianegra.jpeg', title: '1ª Semana da Consciência Negra', desc: 'Primeira participação de Nicolly na Semana da Consciência Negra.' },
    { year: '2024', members: ['nicolly'], img: F_N + '1projetoSCN.jpeg', title: 'Primeiro projeto na SCN', desc: 'Nicolly apresentando seu primeiro projeto na Semana da Consciência Negra.' },
    { year: '2024', members: ['nicolly'], img: F_N + '1vezparticipasndodaSCNcomoexpositora.jpeg', title: 'Expositora na SCN', desc: 'Nicolly atuando como expositora na Semana da Consciência Negra.' },
    { year: '2024', members: ['nicolly', 'ingrid'], img: 'img/salatematicafageranin.jpeg', title: 'Sala Temática • Fagundes e Ranielison', desc: 'Registro especial na Sala Temática.' },
    { year: '2024', members: ['nicolly'], img: F_N + 'ftssalatematica.jpeg', title: 'Registros da Sala Temática', desc: 'Lembranças das apresentações culturais na sala.' },
    { year: '2024', members: ['nicolly'], img: F_N + 'projetocomchico (1).jpeg', title: 'Projeto com Chico (Parte I)', desc: 'Desenvolvimento e apresentação de projeto com o professor Chico.' },
    { year: '2024', members: ['nicolly'], img: F_N + 'projetocomchico2.jpeg', title: 'Projeto com Chico (Parte II)', desc: 'Mais um registro do trabalho apresentado com Chico.' },
    { year: '2024', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/turmacomchicoprofessoramado.jpeg', title: 'Turma com o professor Chico', desc: 'Registro especial com o querido professor Chico.' },

    // 2025
    { year: '2025', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/reuniaopreparacaofeisa.jpeg', title: ', Runião de preparação para a º ano', desc: 'A turma reunida e amadurecida no terceiro ano do curso.' },
    { year: '2025', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/turma2025.jpeg', title: 'Turma 2025 • 3º ano', desc: 'A turma reunida e amadurecida no terceiro ano do curso.' },
    { year: '2025', members: ['rafaella'], img: F_R + 'monhitoriaformatura2025.jpeg', title: 'Monitoria em 2025', desc: 'Registro de Rafaella na monitoria.' },
    { year: '2025', members: ['ingrid', 'rafaella'], img: F_R + 'ingridrafaelaclarissameninasnasteam.jpeg', title: 'Meninas na STEAM', desc: 'Ingrid, Rafaella, Clarissa RoboCup2026 divas de STEAM.' },
    { year: '2025', members: ['rafaella', 'ingrid'], img: F_R + 'rafaellaeingridfechandomuito.jpeg', title: 'Rafaella e Ingrid', desc: 'gotica açucarada.' },
    { year: '2025', members: ['rafaella', 'paula', 'nicolly'], img: F_R + 'rafaellamouraefagtrailerjeffersonoresteiaproducao.jpeg', title: 'Rafaella, Paula e Nicolly', desc: 'Bastidores do melhor trailer do mundo.' },
    { year: '2025', members: ['paula'], img: F_P + 'moura2025.JPG', title: 'Paula Nicolly em 2025', desc: 'Registro de Paula Nicolly (Moura) no terceiro ano.' },
    { year: '2025', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/boloturma2025.jpeg', title: 'Bolo da turma (2025)', desc: 'Comemoração com bolo e muitas risadas entre colegas.' },
    { year: '2025', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/psicina2025.jpeg', title: 'Confraternização na piscina (2025)', desc: 'Dia de descanso e amizade fora da sala de aula.' },
    { year: '2025', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/sabrinanomedeturma.JPG', title: 'Sabrina com o nome da turma', desc: 'Lembrança divertida da turma em 2025.' },
    { year: '2025', members: ['nicolly'], img: F_N + 'fagedrika.JPG', title: 'Nicolly Fagundes e Edrika', desc: 'Registro de amizade em 2025.' },
    { year: '2025', members: ['nicolly'], img: F_N + 'fagehayline.JPG', title: 'Nicolly Fagundes e Hayline', desc: 'Lembrança especial com Hayline.' },
    { year: '2025', members: ['nicolly', 'rafaella'], img: 'img/fagerafaella.JPG', title: 'Nicolly Fagundes e Rafaella', desc: 'Momento especial entre as duas amigas.' },
    { year: '2025', members: ['nicolly', 'ingrid'], img: 'img/fagingridevaldir.JPG', title: 'Nicolly, Ingrid e Valdir', desc: 'Despedida de um grande professor Terrivel.' },
    { year: '2025', members: ['nicolly'], img: F_N + 'fagejv.JPG', title: 'Nicolly Fagundes e João Victor', desc: 'Amizade agroinfo.' },
    { year: '2025', members: ['nicolly'], img: 'img/fagenicollydupladenics.jpeg', title: 'Dupla de Nics', desc: 'Nicolly Fagundes e Nicolly em momento especial.' },
    { year: '2025', members: ['nicolly'], img: F_N + 'fagundesehudson.jpeg', title: 'Nicolly Fagundes e Hudson', desc: 'Parceria e boas lembranças da turma.' },

    // 2026
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/mourarafaellanicollyeingrid2026.JPG', title: 'As quatro juntas (2026)', desc: 'Paula Moura, Rafaella, Nicolly e Ingrid reunidas no último ano.' },
    { year: '2026', members: ['paula'], img: 'img/bandameuchapa.jpeg', title: 'Banda Meu Chapa • NUARTE (2026)', desc: 'Paula Nicolly nos palcos com a banda Meu Chapa.' },
    { year: '2026', members: ['paula'], img: F_P + 'WhatsApp Image 2026-12-11 at 10.45.04.jpeg', title: 'Formatura • Paula Nicolly', desc: 'Encerramento do ciclo de Paula Nicolly no IFRN Campus Apodi.' },
    { year: '2026', members: ['nicolly', 'ingrid'], img: 'img/nicoolyeingrid2026rainhas.JPG', title: 'Nicolly e Ingrid (2026)', desc: 'Amizade da Gerson Lopes até a formatura no IFRN.' },
    { year: '2026', members: ['rafaella', 'ingrid'], img: 'img/rafaellaingridealysson.JPG', title: 'Rafaella, Ingrid e Prof. Alysson', desc: 'Registro especial com o professor que as chamava de "engenheiras".' },
    { year: '2026', members: ['nicolly'], img: 'img/fagnicollyeodette.jpeg', title: 'Nicolly e Odette', desc: 'Mais uma lembrança especial com Odette.' },
    { year: '2026', members: ['nicolly', 'ingrid'], img: F_N + 'antigoscolegasgerson.JPG', title: 'Diretamente do Gerson Lopes (2022)', desc: 'Cresce junto ao lado de vocês nunca perde a graça.' },
    { year: '2026', members: ['ingrid'], img: F_I + 'ingridejoaovictor.jpeg', title: 'Ingrid e Banana', desc: 'Menos que nada é impossível!!' },
    { year: '2026', members: ['nicolly', 'ingrid'], img: F_N + 'biaefag.jpg', title: 'Bia e Nicolly Fagundes', desc: 'Sorrir é bom, mas ao seu lado é muito melhor.' },
    { year: '2026', members: ['ingrid'], img: F_I + 'ingridekarine.jpeg', title: 'Ingrid e Karine', desc: 'E eu lá quero saber de filho de Angélica.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/equipeobrestadual.jpeg', title: 'Equipe OBR Estadual • 1º lugar', desc: 'Ingrid, Rafaella e a equipe de robótica campeãs estaduais rumo à RoboCup em João Pessoa.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/robosobr.jpeg', title: 'Robôs da OBR', desc: 'Os robôs desenvolvidos para a Olimpíada Brasileira de Robótica.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/viajemobrequipeeorientadorsaindoparajantaringriderafaela.JPG', title: 'Viagem da OBR • Equipe e orientador', desc: 'Ingrid, Rafaella, equipe e orientador saindo para jantar durante a viagem da OBR.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/rafaellaingrid.jpeg', title: 'Rafaella e Ingrid', desc: 'Parceiras de robótica e amizade no IFRN.' },
    { year: '2026', members: ['rafaella', 'nicolly', 'ingrid'], img: 'img/rafaelafageingrid.JPG', title: 'Rafaella, Nicolly e Ingrid', desc: 'Trio reunido celebrando a reta final no IFRN.' },
    { year: '2026', members: ['nicolly', 'ingrid'], img: 'img/fageingridinforro.JPG', title: 'Nicolly e Ingrid no Inforró', desc: 'Bastidores da barraca de São João de Informática (Inforró) em 2026.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/inforrofachada.jpeg', title: 'Fachada da barraca Inforró', desc: 'Decoração caprichada da nossa barraca junina de Informática.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: F_N + 'cuscuzinforro.jpeg', title: 'Cuscuzinho do Inforró', desc: 'Feito com carinho por Nicolly para todos aqueles que ajudaram.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/inforrodesenhosabrina.JPG', title: 'Desenho da Sabrina para o Inforró', desc: 'Arte especial feita por Sabrina para o São João da turma.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/inforroray.jpeg', title: 'Ray no Inforró', desc: 'Alegria nos festejos juninos de Informática.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'mulheresmil.jpeg', title: 'Projeto Mulheres Mil', desc: 'O projeto de que Nicolly mais se orgulha em 2026.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'mulheresmilfazenda.jpeg', title: 'Mulheres Mil na fazenda', desc: 'Atividade de campo do projeto Mulheres Mil.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'secitex.jpeg', title: 'SECITEX em Natal (2026)', desc: 'Participação de Nicolly na SECITEX em Natal.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'secitexselfie.jpeg', title: 'Selfie na SECITEX', desc: 'Registro descontraído de Nicolly na viagem para Natal.' },
    { year: '2026', members: ['ingrid'], img: F_I + 'ingridestagio.jpeg', title: 'Estágio na Escola Lindaura Silva (2026)', desc: 'Ingrid trabalhando com robótica no dia a dia dos alunos na Escola Lindaura Silva.' },
    { year: '2026', members: ['ingrid'], img: F_I + 'ingridformatura.jpeg', title: 'Formatura • Ingrid Beatriz', desc: 'Encerramento do ciclo de Ingrid no IFRN Campus Apodi.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: F_R + 'ingridjoaovitorrafaellaalmococorreriaobr.jpeg', title: 'Almoço na correria da OBR', desc: 'Ingrid, João Vitor e Rafaella almoçando em meio a jumpers e pilhas.' },
    { year: '2026', members: ['rafaella'], img: F_R + 'palestraECOP.jpeg', title: 'Palestra na ECOP (Pau dos Ferros)', desc: 'Rafaella na UFERSA apresentando o projeto Include.' },
    { year: '2026', members: ['rafaella', 'paula', 'ingrid'], img: F_R + 'O.P.U.S.A.amgstriorafaellamouraeingrid.jpeg', title: 'Rafaella, Paula e Ingrid', desc: 'Sala aculá 2026.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: F_R + 'meninasdiadefotosformatura.jpeg', title: 'Dia de fotos da formatura', desc: 'Bem FORTTY.' },
    { year: '2026', members: ['rafaella'], img: F_R + 'rafaellafotoespontaneadiadefotosformatura.jpeg', title: 'Espontânea na formatura', desc: 'Foto para reviver o dia das fotos de formatura com saudade.' },
    { year: '2026', members: ['rafaella'], img: F_R + 'rafaellafotosplaca.jpeg', title: 'Foto na placa de formatura', desc: 'Rafaella belissima.' },
    { year: '2026', members: ['rafaella'], img: F_R + 'rafaellaformatura.jpeg', title: 'Formatura • Rafaella Dias', desc: 'Encerramento do ciclo de Rafaella no IFRN Campus Apodi.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/ingriderafaellaformatura.JPG', title: 'Ingrid e Rafaella na formatura', desc: 'Mulheres eletricistas.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'nicollyepadrinhoformasturafotoshomenagem.jpeg', title: 'Nicolly e padrinho na formatura', desc: 'Homenagem especial na formatura.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'nicollyformaturameninasmulheresmil.jpeg', title: 'Nicolly com as meninas do Mulheres Mil', desc: 'Encontro emocionante na formatura.' },
    { year: '2026', members: ['nicolly'], img: F_N + 'nicollyeodetteformatura.jpeg', title: 'Nicolly e Odette na formatura', desc: 'Abraço de gratidão e despedida na formatura.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: F_N + 'fotodaturma2026formaturasabrina.JPG', title: 'Formatura 2026 • Turma reunida', desc: 'Registro especial da formatura de 2026 ao lado de Sabrina e da turma.' },
    { year: '2026', members: ['paula', 'ingrid'], img: 'img/mouraeingridmedalhistaespanhol.jpeg', title: 'Medalhistas na Olimpíada de Espanhol', desc: 'Paula Moura e Ingrid Beatriz comemorando a medalha na Olimpíada de Espanhol.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/turmaesoerandohelenaauladeespanhol.jpeg', title: 'Esperando a aula de Espanhol', desc: 'A turma reunida aguardando a professora Helena na aula de Espanhol.' },
    { year: '2026', members: ['ingrid'], img: 'img/ingrideranilisonsaojoaodolindauraestagio.JPG', title: 'São João na Escola Lindaura Silva', desc: 'Ingrid e Ranielison no São João durante o estágio.' },
    { year: '2026', members: ['ingrid'], img: 'img/ingridfotoespontaneaformatura.jpeg', title: 'Ingrid espontânea na formatura', desc: 'Sorriso espontâneo no dia da formatura.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/lanhouseinforro.jpeg', title: 'Lan house do Inforró', desc: 'Mais um registro divertido da barraca de São João.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/lanhouseinforro (1).jpeg', title: 'Bastidores da lan house do Inforró', desc: 'Alegria da turma no Inforró.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/obrestadualfimdaapresentacaocampea.jpeg', title: 'Fim da apresentação campeã na OBR', desc: 'Emoção após a apresentação que garantiu o 1º lugar estadual.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/obrnoifatetardedanoite.jpeg', title: 'OBR no IF até tarde da noite', desc: 'Dedicação intensa nos laboratórios preparando os robôs.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/preparacaodaobratetardenoif.jpeg', title: 'Preparação da OBR no IF', desc: 'Ajustes finais antes da competição estadual.' },
    { year: '2026', members: ['rafaella'], img: 'img/rafaellainiciandoroborainha.jpeg', title: 'Iniciando o robô Rainha', desc: 'Rafaella nos primeiros passos da montagem do robô Rainha.' },
    { year: '2026', members: ['rafaella'], img: 'img/rafaellaeroborainhanocarro.jpeg', title: 'Rafaella e o robô Rainha no carro', desc: 'Levando o robô Rainha para competir.' },
    { year: '2026', members: ['rafaella'], img: 'img/rafaellaeoroborainhanocarro (1).jpeg', title: 'Rafaella e o robô Rainha (2)', desc: 'Mais um registro da viagem com o robô Rainha.' },
    { year: '2026', members: ['rafaella'], img: 'img/rafaellaeoroborainhanocarro (2).jpeg', title: 'Rafaella e o robô Rainha (3)', desc: 'Bastidores da equipe no trajeto da competição.' },
    { year: '2026', members: ['rafaella'], img: 'img/rafaellaeoroborainhanocarro (3).jpeg', title: 'Rafaella e o robô Rainha (4)', desc: 'Cuidando de cada detalhe do robô no caminho.' },
    { year: '2026', members: ['rafaella'], img: 'img/rafaellaeoroborainhanocarro (4).jpeg', title: 'Rafaella e o robô Rainha (5)', desc: 'Rumo à competição com o robô Rainha.' },
    { year: '2026', members: ['ingrid', 'rafaella'], img: 'img/robocupeequipealicemirim.jpeg', title: 'RoboCup & equipe Alice Mirim', desc: 'Encontro e parceria na RoboCup em João Pessoa.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/WhatsApp Image 2026-12-11 at 20.41.58.jpeg', title: 'Memórias de 2026 (1)', desc: 'Registro especial da reta final no IFRN.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/WhatsApp Image 2026-12-11 at 20.41.58 (1).jpeg', title: 'Memórias de 2026 (2)', desc: 'Mais uma lembrança juntas em 2026.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/WhatsApp Image 2026-12-11 at 20.41.58 (2).jpeg', title: 'Memórias de 2026 (3)', desc: 'Momento especial do último ano.' },
    { year: '2026', members: ['rafaella', 'paula', 'nicolly', 'ingrid'], img: 'img/WhatsApp Image 2026-12-11 at 20.42.04.jpeg', title: 'Memórias de 2026 (4)', desc: 'Recordação de 2026 no Campus Apodi.' }
  ],

  videos: [
    { src: 'img/M4H02776.MP4', poster: 'img/turma2025.jpeg', title: 'Registro em vídeo • Nossa história no campus', desc: 'Lembrança gravada durante nossa jornada no IFRN – Campus Apodi.' }
  ],

  experiences: {
    professores: [
      { meta: '2026 • Setor de Comunicação', title: 'Anna Paulinna', text: 'Marcou Nicolly com muito carinho e acolhimento — dizia que ela era "como uma filha para ela".' },
      { meta: '2026 • Manutenção e Eletrônica', title: 'Prof. Alysson / Allyson', text: 'Recém-chegado em 2026, o professor Alysson marcou Ingrid e Rafaella ao apoiá-las na OBR e inspirá-las nas conversas sobre circuitos e motores. Quando, às vezes, as chamava de "engenheiras" e falava sobre o domínio das duas meninas, despertou nelas a ideia de que, mesmo sendo mulheres, também pertencem a essa área.', img: 'img/rafaellaingridealysson.JPG', alt: 'Rafaella, Ingrid e o professor Alysson no IFRN' },
      { meta: 'Professor Marcante • Ingrid', title: 'Prof. Valdir', text: 'Entre o jeito sério e os bordões brincalhões como "vocês são terríveix" e "dúvidas? só dívidas", o professor Valdir marcou Ingrid por sua sinceridade. Justamente quando ela se sentia perdida e incapaz, ele disse, sem saber o impacto que causaria, que ela era maior do que pensava.', img: 'img/fagingridevaldir.JPG', alt: 'Nicolly Fagundes, Ingrid Beatriz e o professor Valdir no campus' },
      { meta: '2024 • Inglês (Paula Nicolly)', title: 'Profa. Sabrina Guedes', text: 'Marcou Paula em 2024 com a história inesquecível do poço: "menina Paula Nicolly foi cavar um poço?"' }
    ],
    eventos: [
      { meta: '2023 & 2024 • Conquista de Toda a Sala', title: 'Intercalouros (2023) & FEISA Informática (2024)', text: '1º lugar coletivo da turma de Informática nas duas competições, além das edições da ONHB (2023–2024) e Halloween de Sabrina (2023).' },
      { meta: '2023–2026 • Olimpíadas & Feiras', title: 'MOBFOG (Ouro 2023), Olimpíada de Espanhol (Bronze 2026), ONHB, SECITEX, NEABI, OP & Leiturize-se', text: 'MOBFOG (2023–2026), Medalha de Bronze na Olimpíada de Espanhol (Ingrid, 2026), ONHB, NEABI, Semana de Ciência e Tecnologia / SECITEX (2025–2026), Leiturize-se (2025–2026), OP (2026), ECOP (2026) e Barraca de São João / Inforró (2026).' },
      { meta: '2025–2026 • Robótica (Ingrid & Rafaella)', title: 'OBR Natal (1º lugar modalidade artística) & Nacional em João Pessoa', text: 'Etapa estadual da OBR no IFRN-Natal (12/09/2026) com 1º lugar na modalidade artística e etapa nacional / RoboCup no Centro de Convenções em João Pessoa (23 a 26/11/2026).' }
    ],
    projetos: [
      { meta: '2026 • Ingrid Beatriz (Estágio & Extensão)', title: 'Estágio em Robótica na Escola Lindaura Silva & Computação nas Escolas', text: 'Ingrid atuando no estágio na Escola Lindaura Silva com robótica no dia a dia dos alunos e participando do projeto Computação nas Escolas em 2026.' },
      { meta: '2026 • Rafaella Dias (Acessibilidade & ECOP)', title: 'Projeto Include & Equipe de Robótica / OBR', text: 'Projeto de acessibilidade Include (apresentado na ECOP em Pau dos Ferros em 20/05/2026) e atuação na robótica e OBR.' },
      { meta: '2023–2026 • Projetos de Nicolly', title: 'Mulheres Mil, Parkicare, Enegrecendo o Mundo Rural & Vivenciando a Negritude', text: 'Quatro projetos de destaque, com carinho especial pelo Mulheres Mil.' },
      { meta: '2026 • Paula Nicolly (NUARTE)', title: 'Banda Meu Chapa (Vocalista)', text: 'Apresentação da banda Meu Chapa no NUARTE em 2026, o projeto de que Paula mais se orgulha.' },
      { meta: '2024 • Prêmio FACUC', title: '"A representação do nordestino no cinema brasileiro"', text: 'Pesquisa premiada de Ingrid Beatriz e Karine na FACUC 2024.' }
    ],
    amizades: [
      { meta: '2023 • Acolhimento & Equipe', title: 'Estudados pela NASA & Vitória em Matemática', text: 'Ingrid acolhida por Ranielison e equipe com Milton na MOBFOG; Nicolly superando Matemática no 1º ano.' },
      { meta: 'Superação • Rafaella & Paula', title: 'Vencer a timidez e acompanhar o ritmo do campus', text: 'Rafaella superou a dificuldade de acompanhar tudo no campus descobrindo áreas que ama; Paula venceu a vergonha de conversar com as pessoas e construiu amizades incríveis.' },
      { meta: 'Histórias Engraçadas da Turma', title: 'Fotos de Valdir, poço de Sabrina, relatório de Albenes & mochilas', text: 'Fotos de Valdir espalhadas pelo campus; os meninos prendendo mochilas; "foi cavar um poço?" (2024); relatório de Albenes (2024); lavagem dos cachorros (2026); e a batata frita / cuscuz / alojo da Moura!' }
    ]
  },

  trips: [
    { id: 'natal', name: 'Natal • OBR Estadual & SECITEX', x: 310, y: 110, meta: '12/09/2026 & 2025–2026', text: 'OBR etapa estadual no IFRN-Natal (12/09/2026, com 1º lugar na modalidade artística) e viagem para a SECITEX com Nicolly.' },
    { id: 'jp', name: 'João Pessoa • OBR Nacional / RoboCup', x: 390, y: 190, meta: '23 a 26/11/2026', text: 'Etapa nacional da OBR / RoboCup no Centro de Convenções de João Pessoa (PB), com Ingrid Beatriz, Rafaella Dias e equipe de robótica.' },
    { id: 'ecop', name: 'Pau dos Ferros • ECOP (UFERSA)', x: 210, y: 270, meta: '20/05/2026', text: 'Viagem de Rafaella Dias à UFERSA – Pau dos Ferros para apresentar o projeto de acessibilidade Include na ECOP.' },
    { id: 'v2', name: 'Visita técnica (Paula / Turma)', x: 210, y: 70, meta: 'EDITE', text: 'EDITE: adicione aqui outra visita técnica da turma ou de Paula Nicolly.' }
  ],

  testimonials: [
    { id: 'd1', author: 'Rafaella Dias', role: 'Colégio Nossa Sra. da Conceição', signature: 'rafaella', message: 'O IFRN é um universo à parte; sou feliz por conhecer um pouco dele, descobrindo minhas paixões através dele. Mas, para além disso, as experiências individuais e coletivas que acumulamos são o que de mais precioso podemos levar desses 4 anos, que parecem muito e passam tão rápido. Hoje, tenho a certeza de que sou uma pessoa muito melhor e maior do que aquela garotinha que entrou aqui.' },
    { id: 'd2', author: 'Paula Nicolly', role: 'Escola Lindaura Silva', signature: 'paula', message: 'Nesses quatro anos em que estive no IFRN, pude perceber o quanto nosso esforço vale a pena. Aprendi que uma simples nota não define quem somos e que nunca devemos julgar as pessoas, mas sim procurar entender o lado de cada uma. Acima de tudo, aprendi que cada pessoa tem seu próprio tempo e suas próprias dificuldades.' },
    { id: 'd3', author: 'Nicolly Eduarda Fagundes', role: 'Escola Gerson Lopes', signature: 'nicolly', message: 'O IFRN foi muito mais do que uma instituição, foi um lugar que me transformou por completo. Entrei aqui ainda menina e saio uma mulher, com uma visão de mundo completamente diferente. Aprendi muito mais do que conteúdos acadêmicos: aprendi sobre a vida, sobre pessoas, sobre responsabilidades e, principalmente, sobre mim mesma. Hoje, levo comigo uma bagagem de experiências e aprendizados que vão muito além da sala de aula e que farão parte de quem sou daqui para frente.' },
    { id: 'd4', author: 'Ingrid Beatriz Gomes Dantas', role: 'Escola Gerson Lopes', signature: 'ingrid', message: 'Nessa trajetória pelo IF, foram 4 anos de intenso crescimento. Aqui dentro, o tempo funciona diferente: 1 ano parece durar 10, e o quanto eu amadureci como pessoa nessa instituição vai deixar marcas para toda a minha vida. A responsabilidade de ir além da sala de aula e da carga horária para buscar o meu espaço, além de correr pelos corredores na agitação de um projeto ou de uma olimpíada, vai me deixar saudades gigantes. No IF, descobri que estudar é muito mais do que fazer uma prova — às vezes, aprender acontece ao sentar no chão de um laboratório e passar horas conversando sobre circuitos e experiências profissionais.\n\nVou sentir falta de cada amigo, de cada contraturno, de cada cuscuz no Cactus, de perguntar "você tem almoço? divide comigo?", de gritar "Fagner, espera!" e até de fugir da COAPAC por ter vindo sem farda. Vou sentir saudade de cada professor com um currículo de encher os olhos, que inspira só de existir; de cada "bom dia" de Helena, capaz de animar qualquer dia difícil; e de cada evento — Semana de Leitura, Consciência Negra —, dos filmes no auditório e das discussões sobre os homenageados e os nomes de placa.\n\nDe repente, você chega ao 4º ano, mas parece que foi ontem que pisou na quadra pela primeira vez ou encarou o primeiro contraturno. Hoje, olhando para trás, vejo quem me tornei: alguém com projetos, medalhas e até o nome nos créditos de um artigo. Como assim o tempo passou? Ainda estamos no 1º ano, né? Tudo isso deve ser só um sonho, e amanhã ainda tenho aula de Albenes.' }
  ],

  letter: 'Em 2022 éramos quatro estudantes em três escolas — Rafaella no Colégio Nossa Senhora da Conceição, Paula na Escola Lindaura Silva, e Ingrid e Nicolly na mesma sala da Escola Gerson Lopes — sonhando com o Campus Apodi.\n\nEntre 2023 e 2026 vencemos medos, conquistamos Intercalouros e FEISA Informática com toda a sala, vibramos na MOBFOG, FACUC, Mulheres Mil, Include (na ECOP em Pau dos Ferros), Computação nas Escolas, estágio com robótica na Escola Lindaura Silva, NEABI, SECITEX, Leiturize-se, ONHB e chegamos da OBR em Natal até a etapa nacional / RoboCup em João Pessoa.\n\nAgradecemos a cada servidor e professor — em especial ao professor Alysson/Allyson (que chamava Ingrid e Rafaella de "engenheira") e a Anna Paulinna.\n\nEDITE: finalize aqui com as frases de despedida de Rafaella, Paula e Ingrid.',

  dreams: [
    { signature: 'rafaella', title: 'Rafaella Dias', text: 'Trabalhar na área de tecnologia e ser engenheira em áreas de interesse.' },
    { signature: 'paula', title: 'Paula Nicolly', text: 'Tentar concursos em diferentes áreas, conquistar independência financeira e ter seu próprio dinheiro, estar ao lado da pessoa que ama e, futuramente, ingressar em uma faculdade com dedicação.' },
    { signature: 'nicolly', title: 'Nicolly Eduarda Fagundes', text: 'Continuar se superando academicamente, conquistar independência e estabilidade financeira, construir uma carreira de orgulho e retribuir tudo o que sua família fez por ela.' },
    { signature: 'ingrid', title: 'Ingrid Beatriz Gomes Dantas', text: 'Se formar em algo que a faça feliz, dar orgulho a quem me ama e poder ser vista.' }
  ]
};

/* ---------- utilitários ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const memberById = (id) => MEMORIAL_DATA.members.find((m) => m.id === id);

const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='450'><defs><pattern id='p' width='28' height='28' patternUnits='userSpaceOnUse' patternTransform='rotate(45)'><rect width='14' height='28' fill='#A9D9E8'/><rect x='14' width='14' height='28' fill='#fff'/></pattern></defs><rect width='600' height='450' fill='url(#p)'/><text x='300' y='230' text-anchor='middle' font-family='sans-serif' font-size='28' fill='#1D1A24'>foto aqui</text></svg>");
document.addEventListener('error', (e) => {
  const img = e.target;
  if (img.tagName === 'IMG' && !img.classList.contains('ba-slider__img') && !img.classList.contains('photo-slot__frame') && !img.classList.contains('tv__frame') && !img.classList.contains('selo') && !img.dataset.fallback) {
    img.dataset.fallback = '1';
    img.src = PLACEHOLDER;
  }
}, true);

document.addEventListener('DOMContentLoaded', () => {
  initNav(); initProgress(); initAudio(); initMembers(); initCarousel(); initCounters();
  initGallery(); initVideos(); initBeforeAfter(); initExperiences(); initTrips();
  initTestimonials(); initLetter(); initDreams(); initReveal(); initBackToTop();
});

/* ---------- navegação, progresso, áudio ---------- */
function initNav() {
  const toggle = $('#nav-toggle');
  const nav = $('#primary-nav');
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  $$('.nav-link').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  const links = $$('.nav-link');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  links.forEach((l) => { const s = $(l.getAttribute('href')); if (s) io.observe(s); });
}

function initProgress() {
  const bar = $('#reading-progress-bar');
  const wrap = $('#reading-progress');
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    bar.style.width = pct + '%';
    wrap.setAttribute('aria-valuenow', String(Math.round(pct)));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initAudio() {
  const btn = $('#audio-toggle');
  const audio = $('#bg-audio');
  if (!btn || !audio) return;
  audio.muted = true;
  const syncUI = (playing) => {
    btn.setAttribute('aria-pressed', String(playing));
    btn.classList.toggle('is-playing', playing);
    $('.audio-btn__icon', btn).textContent = playing ? '🔊' : '🔇';
  };
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') {
      audio.pause(); audio.muted = true; syncUI(false);
    } else {
      audio.muted = false; audio.volume = 0.65;
      audio.play().then(() => syncUI(true)).catch(() => {
        audio.muted = true;
        btn.title = 'Não foi possível reproduzir audio/trilha.mp4';
        syncUI(false);
      });
    }
  });
}

/* ---------- Quem somos ---------- */
function initMembers() {
  const grid = $('#members-grid');
  grid.innerHTML = MEMORIAL_DATA.members.map((m) => `
    <article class="member-card" data-member="${m.id}" data-school="${m.school}">
      <div class="member-card__inner">
        <div class="member-card__front">
          <figure class="member-card__media" style="margin-bottom:0">
            <img src="${esc(m.img)}" alt="Foto de ${esc(m.name)}" loading="lazy">
            <figcaption class="member-card__school-tag">${esc(m.schoolName)}</figcaption>
          </figure>
          <div class="member-card__body">
            <div><h3>${esc(m.name)}</h3><p class="member-card__meta">${esc(m.meta)}</p></div>
            <button type="button" class="flip-btn" aria-label="Virar cartão de ${esc(m.name)}">Ler história ↻</button>
          </div>
        </div>
        <div class="member-card__back">
          <div>
            <h3>${esc(m.name)}</h3>
            <p class="member-card__origin">${esc(m.origin)}</p>
            <p class="member-card__story">${esc(m.story)}</p>
          </div>
          <button type="button" class="flip-btn" aria-label="Voltar ao cartão de ${esc(m.name)}">Voltar ↻</button>
        </div>
      </div>
    </article>`).join('');
  $$('.member-card', grid).forEach((card) => {
    $$('.flip-btn', card).forEach((b) => b.addEventListener('click', () => card.classList.toggle('is-flipped')));
  });
}

/* ---------- Carrossel por ano ---------- */
function initCarousel() {
  const slides = MEMORIAL_DATA.slides;
  const track = $('#carousel-track');
  const dots = $('#carousel-dots');
  const tabs = $$('.year-tab');
  let index = 0;

  dots.innerHTML = slides.map((s, i) => `<button type="button" class="carousel-dot" role="tab" aria-label="Ir para ${s.year}" data-i="${i}"></button>`).join('');

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    const s = slides[index];
    track.innerHTML = `<div class="carousel-slide">
      <img src="${esc(s.img)}" alt="Momento de ${esc(s.year)}: ${esc(s.title)}">
      <div class="carousel-slide__info"><span class="timeline-badge">${esc(s.year)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></div>`;
    tabs.forEach((t, k) => { const on = k === index; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
    $$('.carousel-dot', dots).forEach((d, k) => d.classList.toggle('is-active', k === index));
  };

  tabs.forEach((t) => t.addEventListener('click', () => show(slides.findIndex((s) => s.year === t.dataset.year))));
  $$('.carousel-dot', dots).forEach((d) => d.addEventListener('click', () => show(Number(d.dataset.i))));
  $('#carousel-prev').addEventListener('click', () => show(index - 1));
  $('#carousel-next').addEventListener('click', () => show(index + 1));
  show(0);
}

/* ---------- Contadores ---------- */
function initCounters() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const target = Number(en.target.dataset.target) || 0;
      if (reduce) { en.target.textContent = target; return; }
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 1400);
        en.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  $$('.stat-card__number').forEach((n) => io.observe(n));
}

/* ---------- Galeria + lightbox ---------- */
function initGallery() {
  const grid = $('#gallery-grid');
  let year = 'todos';
  let member = 'todas';
  let visible = [];

  const render = () => {
    visible = MEMORIAL_DATA.gallery.filter((g) =>
      (year === 'todos' || g.year === year) && (member === 'todas' || g.members.includes(member)));
    if (!visible.length) {
      grid.innerHTML = '<p class="gallery-empty">Nenhuma foto com esse filtro ainda.</p>';
      return;
    }
    grid.innerHTML = visible.map((g, i) => `
      <article class="gallery-card" data-signature="${g.members[0]}">
        <button type="button" class="gallery-card__trigger" data-i="${i}" aria-label="Abrir foto: ${esc(g.title)}">
          <div class="gallery-card__img-wrap"><img src="${esc(g.img)}" alt="${esc(g.title)}" loading="lazy"><span class="gallery-card__badge">${esc(g.year)}</span></div>
          <div class="gallery-card__caption"><strong>${esc(g.title)}</strong><span>${esc(g.desc)}</span></div>
        </button>
      </article>`).join('');
    $$('.gallery-card__trigger', grid).forEach((b) => b.addEventListener('click', () => openBox(Number(b.dataset.i))));
  };

  const setGroup = (selector, attr, setter) => {
    $$(selector).forEach((btn) => btn.addEventListener('click', () => {
      $$(selector).forEach((b) => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      setter(btn.dataset[attr]);
      render();
    }));
  };
  setGroup('[data-filter-year]', 'filterYear', (v) => { year = v; });
  setGroup('[data-filter-member]', 'filterMember', (v) => { member = v; });

  const box = $('#lightbox');
  let current = 0;
  let lastFocus = null;
  const showBox = (i) => {
    current = (i + visible.length) % visible.length;
    const g = visible[current];
    $('#lightbox-img').src = g.img;
    $('#lightbox-img').alt = g.title;
    $('#lightbox-caption').textContent = `${g.title} • ${g.year}`;
  };
  function openBox(i) { lastFocus = document.activeElement; box.hidden = false; showBox(i); $('#lightbox-close').focus(); }
  const closeBox = () => { box.hidden = true; if (lastFocus) lastFocus.focus(); };
  $('#lightbox-close').addEventListener('click', closeBox);
  $('[data-lightbox-close]').addEventListener('click', closeBox);
  $('#lightbox-prev').addEventListener('click', () => showBox(current - 1));
  $('#lightbox-next').addEventListener('click', () => showBox(current + 1));
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') closeBox();
    if (e.key === 'ArrowLeft') showBox(current - 1);
    if (e.key === 'ArrowRight') showBox(current + 1);
  });
  render();
}

/* ---------- Vídeos (dentro da TV) ---------- */
function initVideos() {
  $('#videos-grid').innerHTML = MEMORIAL_DATA.videos.map((v) => `
    <article class="video-card">
      <div class="tv">
        <video controls preload="metadata" ${v.poster ? `poster="${esc(v.poster)}"` : ''} src="${esc(v.src)}"></video>
        <img class="tv__frame" src="img/tv.png" alt="" aria-hidden="true">
      </div>
      <div class="video-card__body"><h4>${esc(v.title)}</h4><p>${esc(v.desc)}</p></div>
    </article>`).join('');
}

/* ---------- Antes / depois ---------- */
function initBeforeAfter() {
  const slider = $('#ba-slider');
  const range = $('#ba-range');
  if (!slider || !range) return;
  const set = () => slider.style.setProperty('--ba-pos', range.value + '%');
  range.addEventListener('input', set);
  set();
}

/* ---------- Vivências ---------- */
function initExperiences() {
  const grid = $('#experiences-grid');
  const tabs = $$('.exp-tab');
  const show = (key) => {
    const items = MEMORIAL_DATA.experiences[key] || [];
    grid.innerHTML = items.map((c, idx) => `
      <article class="exp-card">
        <span class="exp-card__meta">${esc(c.meta)}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.text)}</p>
        ${c.img ? `<button type="button" class="exp-card__photo-btn" data-exp-idx="${idx}" aria-label="Ampliar foto com ${esc(c.title)}">
          <img src="${esc(c.img)}" alt="${esc(c.alt || c.title)}" loading="lazy">
          <span class="exp-card__photo-hint">Clique para ampliar foto 🔍</span>
        </button>` : ''}
      </article>`).join('');
    $$('.exp-card__photo-btn', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = items[Number(btn.dataset.expIdx)];
        const box = $('#lightbox');
        if (!item || !box) return;
        $('#lightbox-img').src = item.img;
        $('#lightbox-img').alt = item.alt || item.title;
        $('#lightbox-caption').textContent = `${item.title} • ${item.meta}`;
        box.hidden = false;
        $('#lightbox-close')?.focus();
      });
    });
    tabs.forEach((t) => { const on = t.dataset.exp === key; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); });
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.exp)));
  show('professores');
}

/* ---------- Viagens ---------- */
function initTrips() {
  const NS = 'http://www.w3.org/2000/svg';
  const layer = $('#map-pins-layer');
  const list = $('#trips-list');
  const detail = $('#trip-detail-card');
  const trips = MEMORIAL_DATA.trips;

  trips.forEach((t) => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'map-pin');
    g.dataset.id = t.id;
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', t.name);
    g.innerHTML = `<circle cx="${t.x}" cy="${t.y}" r="9"></circle><text x="${t.x}" y="${t.y - 14}" text-anchor="middle">${esc(t.name.split(' • ')[0])}</text>`;
    layer.appendChild(g);
  });
  list.innerHTML = trips.map((t) => `<li><button type="button" class="trip-btn" data-id="${t.id}"><span>${esc(t.name)}</span><span aria-hidden="true">✈</span></button></li>`).join('');

  const select = (id) => {
    const t = trips.find((x) => x.id === id);
    if (!t) return;
    detail.innerHTML = `<h3>${esc(t.name)}</h3><p class="trip-detail-meta">${esc(t.meta)}</p><p>${esc(t.text)}</p>`;
    $$('.trip-btn', list).forEach((b) => b.classList.toggle('is-active', b.dataset.id === id));
    $$('.map-pin', layer).forEach((p) => p.classList.toggle('is-active', p.dataset.id === id));
  };
  $$('.trip-btn', list).forEach((b) => b.addEventListener('click', () => select(b.dataset.id)));
  $$('.map-pin', layer).forEach((p) => {
    p.addEventListener('click', () => select(p.dataset.id));
    p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(p.dataset.id); } });
  });
  select(trips[0].id);
}

/* ---------- Depoimentos (Supabase) ---------- */
function initTestimonials() {
  const SUPABASE_URL = 'https://dyeuvwuzlctzwlookova.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_DceWZAWpLBO60K6uDEO6EA_hnf_mFSW';
  const API = SUPABASE_URL + '/rest/v1/depoimentos';
  const headers = { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' };

  const grid = $('#testimonials-grid');
  const form = $('#testimonial-form');
  const feedback = $('#form-feedback');
  let remote = [];

  const compressImage = (file) => new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 720;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      img.onerror = () => resolve(null);
      img.src = reader.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });

  const render = () => {
    grid.innerHTML = [...MEMORIAL_DATA.testimonials, ...remote].map((t) => `
      <article class="testimonial-card" data-signature="${esc(t.signature)}">
        <div class="testimonial-card__header">
          <div class="testimonial-card__author">
            <span class="testimonial-card__avatar" aria-hidden="true">${esc(t.author.charAt(0).toUpperCase())}</span>
            <div><strong>${esc(t.author)}</strong>${t.role ? `<span>${esc(t.role)}</span>` : ''}</div>
          </div>
        </div>
        <p class="testimonial-card__quote">${esc(t.message)}</p>
        ${t.photo_url ? `<img class="testimonial-card__photo" src="${esc(t.photo_url)}" alt="Foto anexada por ${esc(t.author)}" loading="lazy">` : ''}
      </article>`).join('');
  };

  const load = async () => {
    try {
      const res = await fetch(`${API}?select=id,author,role,signature,message,photo_url&order=created_at.desc&limit=50`, { headers });
      if (!res.ok) throw new Error(res.status);
      remote = await res.json();
    } catch (err) {
      feedback.textContent = 'Não foi possível carregar os recados dos colegas agora.';
    }
    render();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const author = form.author.value.trim();
    const message = form.message.value.trim();
    if (!author || !message) { feedback.textContent = 'Preencha seu nome e o depoimento.'; return; }
    const sig = form.signature.value;
    const m = memberById(sig);
    const file = form.photo?.files?.[0];
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    feedback.textContent = 'Enviando...';
    try {
      const photo_url = file ? await compressImage(file) : null;
      const res = await fetch(API, {
        method: 'POST',
        headers: { ...headers, Prefer: 'return=minimal' },
        body: JSON.stringify({ author, role: m ? m.schoolName : 'IFRN', signature: sig, message, photo_url })
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      feedback.textContent = 'Publicado no mural!';
      await load();
    } catch (err) {
      feedback.textContent = 'Não foi possível publicar. Tente de novo.';
    } finally {
      btn.disabled = false;
    }
  });

  render();
  load();
}

/* ---------- Carta e sonhos ---------- */
function initLetter() {
  const openBtn = $('#open-letter-btn');
  const skipBtn = $('#skip-typing-btn');
  const paper = $('#letter-paper');
  const body = $('#letter-body');
  const text = MEMORIAL_DATA.letter;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = null;

  const finish = () => { clearInterval(timer); body.textContent = text; skipBtn.hidden = true; };

  openBtn.addEventListener('click', () => {
    const open = paper.hidden;
    paper.hidden = !open;
    openBtn.setAttribute('aria-expanded', String(open));
    clearInterval(timer);
    if (!open) { skipBtn.hidden = true; return; }
    if (reduce) { body.textContent = text; return; }
    body.textContent = '';
    skipBtn.hidden = false;
    let i = 0;
    timer = setInterval(() => {
      i += 1;
      body.textContent = text.slice(0, i);
      if (i >= text.length) finish();
    }, 28);
  });
  skipBtn.addEventListener('click', finish);
}

function initDreams() {
  $('#dreams-grid').innerHTML = MEMORIAL_DATA.dreams.map((d) => `
    <article class="dream-card" data-signature="${esc(d.signature)}"><h4>${esc(d.title)}</h4><p>${esc(d.text)}</p></article>`).join('');
}

/* ---------- Revelar ao rolar e voltar ao topo ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  $$('.reveal-on-scroll, #convergence-visual').forEach((el) => io.observe(el));
}

function initBackToTop() {
  const btn = $('#back-to-top');
  window.addEventListener('scroll', () => { btn.hidden = window.scrollY < 600; }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}