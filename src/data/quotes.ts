import { QuoteEntry } from '../types';

/**
 * Catálogo de falas 100% em Português (PT-BR) cobrindo os 43 heróis de Overwatch 2,
 * incluindo falas de Suprema/Combate, Galeria de Heróis, Eventos Comemorativos e Passe/Loja/Míticas.
 */
export const ALL_QUOTES: QuoteEntry[] = [
  // Ana
  { id: 'ptbr-ana-1', heroId: 'ana', text: 'Você está fortalecido, vá pra cima!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-ana-2', heroId: 'ana', text: 'Crianças, comportem-se!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-ana-3', heroId: 'ana', text: 'Precisa que alguém te coloque para dormir?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-ana-4', heroId: 'ana', text: 'Aceita um docinho? Gostosuras ou travessuras!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-ana-5', heroId: 'ana', text: 'A lua no inverno brilha com uma calma especial.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-ana-6', heroId: 'ana', text: 'Bons meninos ganham presentes; os maus ganham dardos.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Ashe
  { id: 'ptbr-ashe-1', heroId: 'ashe', text: 'B.O.B., faz alguma coisa!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-ashe-2', heroId: 'ashe', text: 'Eu é que mando por aqui.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-ashe-3', heroId: 'ashe', text: 'Você quer testar a minha paciência?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-ashe-4', heroId: 'ashe', text: 'Queime tudo até virar cinzas!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-ashe-5', heroId: 'ashe', text: 'Alguém busque meu mordomo agora mesmo!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Baptiste
  { id: 'ptbr-baptiste-1', heroId: 'baptiste', text: 'Iluminem eles!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-baptiste-2', heroId: 'baptiste', text: 'Obrigado, você! Ah... de nada!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-baptiste-3', heroId: 'baptiste', text: 'Hoje não, morte! Fique no meu campo!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-baptiste-4', heroId: 'baptiste', text: 'Atrás de você! Hahaha, brincadeira.', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-baptiste-5', heroId: 'baptiste', text: 'Recomendo protetor solar... e colete à prova de balas.', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },
  { id: 'ptbr-baptiste-6', heroId: 'baptiste', text: 'Atendimento VIP sem precisar de plano de saúde.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Bastion
  { id: 'ptbr-bastion-1', heroId: 'bastion', text: 'Zwee-bup! Dwee-doo-wee! ♪', category: 'Suprema / Combate', sourceLabel: 'Fala Clássica' },
  { id: 'ptbr-bastion-2', heroId: 'bastion', text: 'Bi-bu-biiip! (Toque de carga de artilharia) ♪', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-bastion-3', heroId: 'bastion', text: 'Bip-bup-bup... Jingle Bells! ♪', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-bastion-4', heroId: 'bastion', text: 'Bwooo-woo-ooo! ♪ (Uivo Assombrado)', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-bastion-5', heroId: 'bastion', text: 'Dwee-dwee-dwee! (Pio sincronizado com Ganymede) ♪', category: 'Passe / Loja / Especial', sourceLabel: 'Loja / Especial' },

  // Brigitte
  { id: 'ptbr-brigitte-1', heroId: 'brigitte', text: 'Todos comigo!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-brigitte-2', heroId: 'brigitte', text: 'Toma mangual na cara!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-brigitte-3', heroId: 'brigitte', text: 'Você não vai passar pelo meu escudo.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-brigitte-4', heroId: 'brigitte', text: 'Eu fiz um presente artesanal para você!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-brigitte-5', heroId: 'brigitte', text: 'Quem deixou os gatinhos entrarem na oficina?', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Cassidy
  { id: 'ptbr-cassidy-1', heroId: 'cassidy', text: 'É hora do acerto de contas...', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-cassidy-2', heroId: 'cassidy', text: 'Eu sou o seu parceiro para o que der e vier.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-cassidy-3', heroId: 'cassidy', text: 'Não é o meu primeiro rodeio.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-cassidy-4', heroId: 'cassidy', text: 'Alguém chamou o salva-vidas?', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },
  { id: 'ptbr-cassidy-5', heroId: 'cassidy', text: 'Já é Natal no Velho Oeste?', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-cassidy-6', heroId: 'cassidy', text: 'Guarde o chapéu, o xerife espacial chegou.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // D.Va
  { id: 'ptbr-dva-1', heroId: 'dva', text: 'Nerfa isso!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-dva-2', heroId: 'dva', text: 'Modo fácil! GG!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-dva-3', heroId: 'dva', text: 'Eu jogo para vencer!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-dva-4', heroId: 'dva', text: 'É só um jogo, por que você tá bravinho?', category: 'Evento Comemorativo', sourceLabel: 'Aniversário' },
  { id: 'ptbr-dva-5', heroId: 'dva', text: 'Feliz Ano Novo! Cadê meus envelopes vermelhos?', category: 'Evento Comemorativo', sourceLabel: 'Ano Novo Lunar' },
  { id: 'ptbr-dva-6', heroId: 'dva', text: 'Isso foi totalmente questão de habilidade!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Doomfist
  { id: 'ptbr-doomfist-1', heroId: 'doomfist', text: 'Impacto meteoro!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-doomfist-2', heroId: 'doomfist', text: 'Só através do conflito nós evoluímos.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-doomfist-3', heroId: 'doomfist', text: 'E dizem que o cavalheirismo morreu!', category: 'Evento Comemorativo', sourceLabel: 'Aniversário' },
  { id: 'ptbr-doomfist-4', heroId: 'doomfist', text: 'Nocaute no primeiro round!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },
  { id: 'ptbr-doomfist-5', heroId: 'doomfist', text: 'Chocolate quente? Prefiro com bastante pimenta.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-doomfist-6', heroId: 'doomfist', text: 'Um único soco é tudo de que preciso.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Echo
  { id: 'ptbr-echo-1', heroId: 'echo', text: 'Duplicação adaptativa iniciada!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-echo-2', heroId: 'echo', text: 'Estou sempre pronta para aprender.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-echo-3', heroId: 'echo', text: 'Alamac! Que surpresa fascinante!', category: 'Evento Comemorativo', sourceLabel: 'Aniversário' },
  { id: 'ptbr-echo-4', heroId: 'echo', text: 'Desejo a todos um próspero Ano Novo!', category: 'Evento Comemorativo', sourceLabel: 'Ano Novo Lunar' },
  { id: 'ptbr-echo-5', heroId: 'echo', text: 'A evolução artificial não conhece limites.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Freja
  { id: 'ptbr-freja-1', heroId: 'freja', text: 'A caçada termina aqui!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-freja-2', heroId: 'freja', text: 'Ninguém escapa quando eu aceito o contrato.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-freja-3', heroId: 'freja', text: 'Cada alvo tem um preço — e eu sempre cobro.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-freja-4', heroId: 'freja', text: 'O vento do norte sempre encontra o alvo.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-freja-5', heroId: 'freja', text: 'Pague adiantado, agradeça depois.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Genji
  { id: 'ptbr-genji-1', heroId: 'genji', text: 'Ryūjin no ken wo kurae! (O dragão se torna eu!)', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-genji-2', heroId: 'genji', text: 'Você precisa de cura.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-genji-3', heroId: 'genji', text: 'Mada mada! Ainda não foi o bastante.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-genji-4', heroId: 'genji', text: 'Minha fantasia de Halloween? Ciborgue ninja!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-genji-5', heroId: 'genji', text: 'Feliz Natal e paz ao espírito!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-genji-6', heroId: 'genji', text: 'A lâmina cibernética corta até o destino.', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Demônio Cibernético' },

  // Hanzo
  { id: 'ptbr-hanzo-1', heroId: 'hanzo', text: 'Ryū ga waga teki wo kurau! (Que o dragão consuma meus inimigos!)', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-hanzo-2', heroId: 'hanzo', text: 'Geometria simples.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-hanzo-3', heroId: 'hanzo', text: 'A honra é tudo o que me resta.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-hanzo-4', heroId: 'hanzo', text: 'Um presente para você... embrulhado em precisão.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-hanzo-5', heroId: 'hanzo', text: 'Saquê! Mas não a ponto de perder a mira.', category: 'Passe / Loja / Especial', sourceLabel: 'Loja / Especial' },

  // Hazard
  { id: 'ptbr-hazard-1', heroId: 'hazard', text: 'Rasguem o sistema de cima a baixo!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-hazard-2', heroId: 'hazard', text: 'Sem chefes, sem mestres, só lealdade!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-hazard-3', heroId: 'hazard', text: 'Se tentar me cercar, vai levar espinho na cara.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-hazard-4', heroId: 'hazard', text: 'Brinde de fim de ano pros rebeldes!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-hazard-5', heroId: 'hazard', text: 'Au au! Tá achando que eu mordo só de brincadeira?', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha T14' },

  // Illari
  { id: 'ptbr-illari-1', heroId: 'illari', text: 'Encarem o nascer do sol!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-illari-2', heroId: 'illari', text: 'Não carregue o peso do sol se não aguenta o calor.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-illari-3', heroId: 'illari', text: 'Eu nunca falho duas vezes.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-illari-4', heroId: 'illari', text: 'Até na noite mais longa, minha luz brilha.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-illari-5', heroId: 'illari', text: 'Minha lhama veio dar um oi antes da batalha!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Rainha Junker
  { id: 'ptbr-junker-queen-1', heroId: 'junker-queen', text: 'Hora do acerto de contas! Curvem-se!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-junker-queen-2', heroId: 'junker-queen', text: 'Uma faca chamada Gracie e um machado chamado Carnificina!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-junker-queen-3', heroId: 'junker-queen', text: 'Um trono não se pede... conquista-se na arena!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-junker-queen-4', heroId: 'junker-queen', text: 'Churrasco de verão no Outback? Tragam os fogos!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-junker-queen-5', heroId: 'junker-queen', text: 'Ajoelhem-se diante dos raios do Olimpo!', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Zeus' },

  // Junkrat
  { id: 'ptbr-junkrat-1', heroId: 'junkrat', text: 'Fogo no buraco!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-junkrat-2', heroId: 'junkrat', text: 'Tudo está indo pelos ares... do jeito que eu gosto!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-junkrat-3', heroId: 'junkrat', text: 'Feliz Dia das Bruxas... hahaha!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-junkrat-4', heroId: 'junkrat', text: 'Dou nota DEZ pra essa explosão!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },
  { id: 'ptbr-junkrat-5', heroId: 'junkrat', text: 'Bip-bup! Eu sou um robozinho malvado!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Juno
  { id: 'ptbr-juno-1', heroId: 'juno', text: 'Ai, estrelas! Bem-vindos à órbita!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-juno-2', heroId: 'juno', text: 'Eu não tenho ideia do que está acontecendo!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-juno-3', heroId: 'juno', text: 'A gravidade da Terra é tão pesada... mas divertida!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-juno-4', heroId: 'juno', text: 'Doces terráqueos?! Preciso catalogar todos eles!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-juno-5', heroId: 'juno', text: 'Você quer dizer que um camarão fritou esse arroz?!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Kiriko
  { id: 'ptbr-kiriko-1', heroId: 'kiriko', text: 'Deixe que a Kitsune te guie!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-kiriko-2', heroId: 'kiriko', text: 'Espera só até você me ver na minha moto!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-kiriko-3', heroId: 'kiriko', text: 'Obviamente eu sou a mais preciosa.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-kiriko-4', heroId: 'kiriko', text: 'Eu tiro cartas de tarô... e seu futuro parece tenso.', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-kiriko-5', heroId: 'kiriko', text: 'Um donut fresquinho cura quase tudo!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Lifeweaver
  { id: 'ptbr-lifeweaver-1', heroId: 'lifeweaver', text: 'A vida protege a vida!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-lifeweaver-2', heroId: 'lifeweaver', text: 'Olha só pra nós... somos deslumbrantes!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-lifeweaver-3', heroId: 'lifeweaver', text: 'A audácia de achar que eu não ia salvar meu aliado.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-lifeweaver-4', heroId: 'lifeweaver', text: 'Que o novo ano floresça em beleza!', category: 'Evento Comemorativo', sourceLabel: 'Ano Novo Lunar' },
  { id: 'ptbr-lifeweaver-5', heroId: 'lifeweaver', text: 'Outro dia, outra flor de bioluz desabrochando.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Lúcio
  { id: 'ptbr-lucio-1', heroId: 'lucio', text: 'Vamo esculachar! Vamos quebrar tudo!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-lucio-2', heroId: 'lucio', text: 'Por que você tá tão nervoso?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-lucio-3', heroId: 'lucio', text: 'Ninguém para o som, ninguém para a batida!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-lucio-4', heroId: 'lucio', text: 'Olha o gol, olha o gol, GOOOL!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão (Lúciobol)' },
  { id: 'ptbr-lucio-5', heroId: 'lucio', text: 'Já experimentou meu cereal matinal crocante?!', category: 'Passe / Loja / Especial', sourceLabel: 'Especial / Loja' },

  // Mauga
  { id: 'ptbr-mauga-1', heroId: 'mauga', text: 'Ninguém foge de uma briga comigo!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-mauga-2', heroId: 'mauga', text: 'Nunca fica chato quando eu tô na festa!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-mauga-3', heroId: 'mauga', text: 'Dois corações batendo e munição infinita! Hahaha!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-mauga-4', heroId: 'mauga', text: 'Um brinde gelado ao sol e às ondas!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },
  { id: 'ptbr-mauga-5', heroId: 'mauga', text: 'Maior é sempre melhor, parceiro!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha T8' },

  // Mei
  { id: 'ptbr-mei-1', heroId: 'mei', text: 'Congelando! Não se mexam!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-mei-2', heroId: 'mei', text: 'Vale a pena lutar pelo nosso mundo!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-mei-3', heroId: 'mei', text: 'Desculpa, desculpa, desculpinha mesmo!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-mei-4', heroId: 'mei', text: 'Eu coloquei uma pedra nesse boneco de neve? Brincadeira!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-mei-5', heroId: 'mei', text: 'Feliz Ano Novo Lunar! Que a sorte nos acompanhe!', category: 'Evento Comemorativo', sourceLabel: 'Ano Novo Lunar' },
  { id: 'ptbr-mei-6', heroId: 'mei', text: 'Nossos dados climáticos indicam 100% de chance de vitória.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Mercy
  { id: 'ptbr-mercy-1', heroId: 'mercy', text: 'Heróis nunca morrem!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-mercy-2', heroId: 'mercy', text: 'Vou mandar a conta da consulta para você.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-mercy-3', heroId: 'mercy', text: 'Alguém chame a ambulância!', category: 'Evento Comemorativo', sourceLabel: 'Arquivos' },
  { id: 'ptbr-mercy-4', heroId: 'mercy', text: 'Meus servos nunca morrem!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween (Bruxa)' },
  { id: 'ptbr-mercy-5', heroId: 'mercy', text: 'Um pequeno milagre de Natal para a equipe.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-mercy-6', heroId: 'mercy', text: 'Vingança servida com precisão cirúrgica.', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Vingança' },

  // Moira
  { id: 'ptbr-moira-1', heroId: 'moira', text: 'Rendam-se à minha vontade!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-moira-2', heroId: 'moira', text: 'A estupidez não é um direito.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-moira-3', heroId: 'moira', text: 'Ciência revelará a verdade, doa a quem doer.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-moira-4', heroId: 'moira', text: 'Feliz Natal! Que o inverno seja produtivo.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-moira-5', heroId: 'moira', text: 'Que espetáculo patético de evolução.', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica / Passe' },

  // Orisa
  { id: 'ptbr-orisa-1', heroId: 'orisa', text: 'Enfrente o seu destino!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-orisa-2', heroId: 'orisa', text: 'Sua segurança é minha diretriz primária.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-orisa-3', heroId: 'orisa', text: 'Você precisa de um abraço?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-orisa-4', heroId: 'orisa', text: 'Erro de sistema: espírito natalino no máximo!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-orisa-5', heroId: 'orisa', text: 'Protocolo de caça estelar ativado.', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Grande Besta' },

  // Pharah
  { id: 'ptbr-pharah-1', heroId: 'pharah', text: 'Chuva da justiça!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-pharah-2', heroId: 'pharah', text: 'Voe pelos céus amistosos.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-pharah-3', heroId: 'pharah', text: 'Estou de olho em tudo lá de cima.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-pharah-4', heroId: 'pharah', text: 'Previsão do tempo: tempestade de foguetes!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-pharah-5', heroId: 'pharah', text: 'Que tal uma enterrada direto das nuvens?', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },

  // Ramattra
  { id: 'ptbr-ramattra-1', heroId: 'ramattra', text: 'Sofram como eu sofri!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-ramattra-2', heroId: 'ramattra', text: 'Eu lutarei até que não reste mais ninguém contra nós!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-ramattra-3', heroId: 'ramattra', text: 'A paz só existe para quem tem força para defendê-la.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-ramattra-4', heroId: 'ramattra', text: 'Até os mortos marcharão ao meu comando.', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-ramattra-5', heroId: 'ramattra', text: 'As marés abissais engolem todos os tolos!', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Poseidon (Passe T2)' },

  // Reaper
  { id: 'ptbr-reaper-1', heroId: 'reaper', text: 'Morram, morram, morram!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-reaper-2', heroId: 'reaper', text: 'Tá na geladeira.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-reaper-3', heroId: 'reaper', text: 'A morte caminha entre vocês.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-reaper-4', heroId: 'reaper', text: 'As coisas estão ficando... assustadoras.', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-reaper-5', heroId: 'reaper', text: 'Feliz fim de ano... se você sobreviver.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-reaper-6', heroId: 'reaper', text: 'A balança de Anúbis já pesou a sua alma.', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Anúbis' },

  // Reinhardt
  { id: 'ptbr-reinhardt-1', heroId: 'reinhardt', text: 'Martelo no chão!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-reinhardt-2', heroId: 'reinhardt', text: 'Vivam com honra, morram com glória!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-reinhardt-3', heroId: 'reinhardt', text: 'Cerveja! 100% poder alemão!', category: 'Evento Comemorativo', sourceLabel: 'Aniversário / Galeria' },
  { id: 'ptbr-reinhardt-4', heroId: 'reinhardt', text: 'Você está na minha lista dos malcriados!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-reinhardt-5', heroId: 'reinhardt', text: 'Venha cá... quer ver meus músculos?!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },
  { id: 'ptbr-reinhardt-6', heroId: 'reinhardt', text: 'O trovão do meu martelo ecoará pela eternidade!', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Thor' },

  // Roadhog
  { id: 'ptbr-roadhog-1', heroId: 'roadhog', text: 'Eu sou um apocalipse de um homem só.', category: 'Suprema / Combate', sourceLabel: 'Fala Clássica' },
  { id: 'ptbr-roadhog-2', heroId: 'roadhog', text: 'Diga "bacon" mais uma vez...', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-roadhog-3', heroId: 'roadhog', text: 'Quer um docinho?', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-roadhog-4', heroId: 'roadhog', text: 'Ho, ho, ho...', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-roadhog-5', heroId: 'roadhog', text: 'Gancho pronto. Próximo da fila.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Sigma
  { id: 'ptbr-sigma-1', heroId: 'sigma', text: 'Que melodia é essa?! O universo canta para mim!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-sigma-2', heroId: 'sigma', text: 'A gravidade é uma coleira.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-sigma-3', heroId: 'sigma', text: 'A hipótese foi confirmada com sucesso!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-sigma-4', heroId: 'sigma', text: 'Flocos de neve caem em perfeita simetria fractal.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-sigma-5', heroId: 'sigma', text: 'Curvem-se perante o Imperador Galáctico!', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Imperador (Passe T4)' },

  // Sojourn
  { id: 'ptbr-sojourn-1', heroId: 'sojourn', text: 'Isso acaba agora!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-sojourn-2', heroId: 'sojourn', text: 'Quer um croissant?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-sojourn-3', heroId: 'sojourn', text: 'Vamos encerrar essa operação sem atrasos.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-sojourn-4', heroId: 'sojourn', text: 'Café quente na caneca e neve lá fora... igualzinho a Toronto.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-sojourn-5', heroId: 'sojourn', text: 'O caso está oficialmente encerrado.', category: 'Passe / Loja / Especial', sourceLabel: 'Loja / Detetive Cibernética' },

  // Soldado: 76
  { id: 'ptbr-soldier-76-1', heroId: 'soldier-76', text: 'Eu tenho você na minha mira!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-soldier-76-2', heroId: 'soldier-76', text: 'Saiam do meu gramado!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-soldier-76-3', heroId: 'soldier-76', text: 'Não sou mais um jovem, mas ainda dou conta do recado.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-soldier-76-4', heroId: 'soldier-76', text: 'Respeite o mestre churrasqueiro!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão (Churrasqueiro)' },
  { id: 'ptbr-soldier-76-5', heroId: 'soldier-76', text: 'Gostosuras ou travessuras? Estou velho demais pra isso.', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },

  // Sombra
  { id: 'ptbr-sombra-1', heroId: 'sombra', text: 'Apagando as luzes!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-sombra-2', heroId: 'sombra', text: 'Boop!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-sombra-3', heroId: 'sombra', text: 'Tudo pode ser hackeado... e todo mundo também.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-sombra-4', heroId: 'sombra', text: 'Eu sei quem foi bonzinho e quem foi malvado este ano!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-sombra-5', heroId: 'sombra', text: 'Você realmente achou que seu firewall ia me segurar?', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Symmetra
  { id: 'ptbr-symmetra-1', heroId: 'symmetra', text: 'A realidade se curva à minha vontade!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-symmetra-2', heroId: 'symmetra', text: 'Quanta falta de imaginação.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-symmetra-3', heroId: 'symmetra', text: 'A verdadeira inimiga da humanidade é a desordem.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-symmetra-4', heroId: 'symmetra', text: 'Eu criei um floco de neve geometricamente perfeito.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-symmetra-5', heroId: 'symmetra', text: 'Cada feixe de luz está exatamente onde deve estar.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Torbjörn
  { id: 'ptbr-torbjorn-1', heroId: 'torbjorn', text: 'Núcleo fundido! Minhas criações nunca decepcionam!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-torbjorn-2', heroId: 'torbjorn', text: 'Trabalhe duro e colha as recompensas.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-torbjorn-3', heroId: 'torbjorn', text: 'Não mexe com a minha torre!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-torbjorn-4', heroId: 'torbjorn', text: 'Experimentem as minhas almôndegas!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-torbjorn-5', heroId: 'torbjorn', text: 'Para de ficar olhando e ajuda a forjar!', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Tracer
  { id: 'ptbr-tracer-1', heroId: 'tracer', text: 'Não esquenta, querida, a cavalaria chegou!', category: 'Suprema / Combate', sourceLabel: 'Fala Clássica' },
  { id: 'ptbr-tracer-2', heroId: 'tracer', text: 'Lento demais! Já teve sensação de déjà vu?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-tracer-3', heroId: 'tracer', text: 'O mundo sempre precisa de mais heróis!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-tracer-4', heroId: 'tracer', text: 'Ho, ho, ho! Entregando presentes na velocidade da luz!', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-tracer-5', heroId: 'tracer', text: 'Um crítico de nível 20! Rola iniciativa!', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Aventureira (Passe T5)' },

  // Venture
  { id: 'ptbr-venture-1', heroId: 'venture', text: 'Isso vai entrar para a história! Sente o tremor!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-venture-2', heroId: 'venture', text: 'Eu consigo cavar isso! Gostou do trocadilho?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-venture-3', heroId: 'venture', text: 'Essa relíquia pertence a um museu!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-venture-4', heroId: 'venture', text: 'Tumbas antigas e maldições? Melhor feriado de todos!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-venture-5', heroId: 'venture', text: 'Alguém pediu duas bolas de sorvete com cobertura de rocha?!', category: 'Passe / Loja / Especial', sourceLabel: 'Loja / Especial' },

  // Widowmaker
  { id: 'ptbr-widowmaker-1', heroId: 'widowmaker', text: 'Ninguém pode se esconder da minha mira.', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-widowmaker-2', heroId: 'widowmaker', text: 'Um tiro, uma baixa.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-widowmaker-3', heroId: 'widowmaker', text: 'Que deixem eles comerem bolo.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-widowmaker-4', heroId: 'widowmaker', text: 'A festa acabou. Feliz Natal.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-widowmaker-5', heroId: 'widowmaker', text: 'Uma aranha sempre tem paciência na teia.', category: 'Passe / Loja / Especial', sourceLabel: 'Skin Mítica Feiticeira' },

  // Winston
  { id: 'ptbr-winston-1', heroId: 'winston', text: 'A imaginação é a essência da descoberta.', category: 'Suprema / Combate', sourceLabel: 'Entrada em Partida' },
  { id: 'ptbr-winston-2', heroId: 'winston', text: 'Alguém aí falou... manteiga de amendoim?', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-winston-3', heroId: 'winston', text: 'Desculpe por cair aqui desse jeito!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-winston-4', heroId: 'winston', text: 'Isso não é uma fantasia, eu sou um cientista!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween' },
  { id: 'ptbr-winston-5', heroId: 'winston', text: 'A ciência e os amigos sempre superam qualquer tempestade.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },

  // Wrecking Ball
  { id: 'ptbr-wrecking-ball-1', heroId: 'wrecking-ball', text: 'Tradução do Mecha: Área negada.', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-wrecking-ball-2', heroId: 'wrecking-ball', text: 'Avaliação de habilidade do inimigo: deficiente.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-wrecking-ball-3', heroId: 'wrecking-ball', text: 'O pequeno mamífero declara vitória iminente.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-wrecking-ball-4', heroId: 'wrecking-ball', text: 'Ele diz: Ho, ho, ho. Feliz Natal, mamíferos.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-wrecking-ball-5', heroId: 'wrecking-ball', text: 'Modo bola de demolição festiva engajado.', category: 'Passe / Loja / Especial', sourceLabel: 'Passe de Batalha / Loja' },

  // Zarya
  { id: 'ptbr-zarya-1', heroId: 'zarya', text: 'Ogon’ po gotovnosti! Fogo à vontade!', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-zarya-2', heroId: 'zarya', text: 'Quero te abraçar como um grande urso siberiano fofinho!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-zarya-3', heroId: 'zarya', text: 'Juntos somos fortes!', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-zarya-4', heroId: 'zarya', text: 'É só um jogo, por que você fica tão bravo?', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-zarya-5', heroId: 'zarya', text: 'Recorde mundial de levantamento de peso quebrado!', category: 'Evento Comemorativo', sourceLabel: 'Jogos de Verão' },

  // Zenyatta
  { id: 'ptbr-zenyatta-1', heroId: 'zenyatta', text: 'Experimente a tranquilidade.', category: 'Suprema / Combate', sourceLabel: 'Habilidade Suprema' },
  { id: 'ptbr-zenyatta-2', heroId: 'zenyatta', text: 'A morte é caprichosa hoje.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-zenyatta-3', heroId: 'zenyatta', text: 'Abrace a íris e liberte a sua mente.', category: 'Galeria de Heróis', sourceLabel: 'Galeria Base' },
  { id: 'ptbr-zenyatta-4', heroId: 'zenyatta', text: 'Nenhum floco de neve cai no lugar errado.', category: 'Evento Comemorativo', sourceLabel: 'Paraíso Congelado' },
  { id: 'ptbr-zenyatta-5', heroId: 'zenyatta', text: 'Gostosuras ou travessuras? Experimente o terror!', category: 'Evento Comemorativo', sourceLabel: 'Terror de Halloween (Cultista)' },
];

export const QUOTES_BY_HERO: Record<string, QuoteEntry[]> = ALL_QUOTES.reduce<
  Record<string, QuoteEntry[]>
>((acc, q) => {
  if (!acc[q.heroId]) acc[q.heroId] = [];
  acc[q.heroId].push(q);
  return acc;
}, {});

export const QUOTE_BY_ID: Record<string, QuoteEntry> = Object.fromEntries(
  ALL_QUOTES.map((q) => [q.id, q])
);
