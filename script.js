const transformacoes = [
  {
    nome: "Base",
    descricao: "A forma natural de Goku, usada no dia a dia e em combates comuns.",
    poder: "⚡ 100%",
    imagem: "imagens/Goku-base.jpg"
  },
  {
    nome: "Oozaru (Grande Macaco)",
    descricao: "O Oozaru é uma forma que Goku assume no Dragon Ball original. Algo natural de sua raça que, ao olhar para a lua, transforma o Saiyajin em um grande macaco, super poderoso e com ataques devastadores. Por isso que todos os Saiyajin nascem com um rabo, que é cortado para evitar novas transformações. Apareceu pela primeira vez no episódio 12 de Dragon Ball.",
    poder: "⚡ 100%",
    imagem: "imagens/Oozaru.jpg"
  },
  {
    nome: "Super Saiyajin",
    descricao: "Quando viu seu amigo Kuririn ser morto por Freeza, Goku sucumbiu ao ódio e se tornou o lendário Super Saiyajin. Este é o 'Super Saiyajin 1', com cabelos amarelos, ou dourados, e que aumenta exponencialmente o poder de Goku. É a transformação mais comum do herói e surgiu no episódio 95 de Dragon Ball Z.",
    poder: "⚡ 50x Base",
    imagem: "imagens/Goku-ssj1.jpg"
  },
  {
    nome: "Super Saiyajin 2",
    descricao: "A grande verdade é que entra o Super Saiyajin e o Super Saiyajin 2 há diferenças pouco notáveis. Até hoje alguns fãs têm dificuldade em identificá-las. Esta é uma forma evoluída do primeiro e que surgiu na Saga Cell, pela primeira vez no episódio 184 de Dragon Ball Z e com Gohan. Ela ganha mais em velocidade, força e limite de energia.",
    poder: "⚡ 100x Base",
    imagem: "imagens/Goku-ssj2.jpg"
  },
  {
    nome: "Super Saiyajin 3",
    descricao: "Por muito tempo o Super Saiyajin 3 foi a transformação definitiva de Goku. Seus cabelos continuam dourado, mas crescem bem mais, quase até a cintura - e, por algum motivo, ele perde as sobrancelhas. Foi a última transformação de Dragon Ball Z e apareceu no episódio 245, para enfrentar Majin Boo. Goku já mencionou que é uma transformação que cansa muito, por isso é pouco utilizada.",
    poder: "⚡ 400x Base",
    imagem: "imagens/Goku-ssj3.jpg"
  },
  {
    nome: "Super Saiyajin 4",
    descricao: "O Super Saiyajin 4 tem duas versões: uma de Dragon Ball GT, que não é mais canônica, e outra em Dragon Ball Daima. Nesta versão Goku assume uma aparência que lembra um macaco, que está associado à sua forma de grande gorila, quando ele olha para a lua no Dragon Ball original. A versão Daima tem cores mais avermelhadas. É uma das transformações mais poderosas, nas duas versões. Apareceu no episódio 34 de Dragon Ball GT e no 18 de Dragon Ball Daima. ",
    poder: "⚡ 5000x Base",
    imagem: "imagens/Goku-ssj4.jpg"
  },
  {
    nome: "Gold Oozaru (Grande Macaco Dourado)",
    descricao: "O Gold Oozaru é similar ao já explicado Oozaru, mas em sua própria versão 'Super Saiyajin'. É uma forma intermediária e que leva Goku a se transformar no Super Saiyajin 4 de Dragon Ball GT, oficialmente aparecendo pela primeira vez no capítulo 33 do anime. Esta forma não é usada em Dragon Ball Daima, simplificando a transformação do SSJ 4.",
    poder: "⚡ 5000x Base",
    imagem: "imagens/Gold Oozaru.jpg"
  },
  {
    nome: "Super Saiyajin God",
    descricao: "O Deus Super Saiyajin é uma versão divina do Super Saiyajin original, com cabelos avermelhados. Goku atinge essa forma pela primeira vez no filme Dragon Ball Z: A Batalha dos Deuses, que depois ganha adaptação também em Dragon Ball Super.Forma divina obtida com o ritual dos seis Saiyajins puros.",
    poder: "⚡ 1000x Base",
    imagem: "imagens/Goku-god.jpg"
  },
  {
    nome: "Super Saiyajin Blue",
    descricao: "Uma das formas mais curiosas, a Super Saiyajin Blue tem outro nome oficial: Super Saiyajin Deus Super Saiyajin. Confuso? Só um pouco. É que essa forma funciona como se fosse a 'versão Super Saiyajin 1' da forma anterior, o Deus Super Saiyajin. Como os cabelos ficam azuis, calhou-se de chamar apenas de 'Blue'. Surgiu no filme Dragon Ball Z: O Renascimento de ‘F’ e depois também foi para Dragon Ball Super.",
    poder: "⚡ 50000x Base",
    imagem: "imagens/Goku-Deus.jpg"
  },
  {
    nome: "Ultra Instinct (Presságio)",
    descricao: "O Instinto Superior Presságio (ou Ultra Instinct Sign / Instinto Superior Incompleto) é a forma inicial do Instinto Superior que Goku desperta em Dragon Ball Super. É a porta de entrada para a técnica completa, onde o corpo começa a se mover automaticamente, sem a necessidade de o usuário pensar Movimentos automáticos e instintivos, mas ainda incompletos. Nesta forma, Goku apresenta uma aura prateada e cabelos que começam a adquirir um tom prateado, mas ainda não totalmente. Ele alcança essa transformação durante o Torneio do Poder, quando enfrenta Jiren, demonstrando um aumento significativo em sua velocidade e reflexos, embora ainda não tenha total controle sobre a técnica.",
    poder: "⚡ Incalculável",
    imagem: "imagens/goku-Ultra-Instinct-(Omen).jpg"
  },
  {
    nome: "Ultra Instinct (Verdadeiro)",
    descricao: "O Instinto Superior Verdadeiro é a forma aprimorada e emocional do Instinto Superior de Goku, onde ele combina o poder da técnica divina com seus sentimentos e memórias. Essa nova versão permite que ele use emoções de forma controlada, o que descontrói o conceito tradicional da mente vazia e o torna mais forte, porém com uma abordagem diferente da técnica pura dos Anjos.  Essa forma é caracterizada por cabelos prateados e uma aura brilhante, simbolizando a fusão entre poder divino e emoção humana. Goku alcança essa transformação durante sua batalha contra Jiren no Torneio do Poder em Dragon Ball Super, demonstrando um nível de poder e controle sem precedentes.",
    poder: "⚡ Divino",
    imagem: "imagens/Goku-legendary mastered ultra instinct.jpg"
  },
  {
    nome: "Ultra Instinct (Final)",
    descricao: "A forma mais poderosa e completa do Instinto Superior de Goku é comumente referida como Instinto Superior Aperfeiçoado (ou Perfected Ultra Instinct) ou, em algumas traduções, Instinto Superior Completo/Verdadeiro. Não existe uma forma canônica oficialmente nomeada como 'Instinto Superior final' na franquia Dragon Ball, mas os termos mencionados descrevem o auge dessa técnica. Nesta forma, Goku atinge um domínio total sobre o Instinto Superior, permitindo-lhe reagir e atacar com uma precisão e velocidade inigualáveis, praticamente sem pensar. Seus cabelos permanecem prateados, mas sua aura se torna ainda mais intensa e brilhante, refletindo o poder supremo que ele alcançou. Essa transformação é vista como a culminação de todo o treinamento e batalhas de Goku, representando o ápice de suas habilidades como guerreiro.",
    poder: "⚡ Divino",
    imagem: "imagens/goku-legendary mastered-Final-ultra-instinct.jpg"
  }


];


const lista = document.getElementById("lista-transformacoes");
const imgGoku = document.getElementById("imagem-goku");
const nome = document.getElementById("nome-transformacao");
const desc = document.getElementById("descricao-transformacao");
const poder = document.getElementById("poder-transformacao");


transformacoes.forEach((t, i) => {
  const botao = document.createElement("button");
  botao.className = "botao-transformacao";
  botao.textContent = t.nome;
  botao.addEventListener("click", () => {
    mudarTransformacao(i);

    scrollParaImagem();
  });
  lista.appendChild(botao);
});


function mudarTransformacao(i) {
  const t = transformacoes[i];
  imgGoku.src = t.imagem;
  nome.textContent = t.nome;
  desc.textContent = t.descricao;
  poder.textContent = t.poder;


  imgGoku.style.transform = "scale(1.05)";
  setTimeout(() => (imgGoku.style.transform = "scale(1)"), 300);
}


function scrollParaImagem() {

  const alvo = document.querySelector('.lado-esquerdo') || imgGoku;


  if (!imgGoku.hasAttribute('tabindex')) {
    imgGoku.setAttribute('tabindex', '-1');
  }


  alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });


  setTimeout(() => {
    try {
      imgGoku.focus();
    } catch (e) {

    }
  }, 500);
}

