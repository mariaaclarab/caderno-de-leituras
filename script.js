
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");

const reviews = {
  garotos1: {
    titulo: "Para Todos Os Garotos Que Já Amei",
    autor: "Jenny Han",
    texto: `O primeiro livro da trilogia, "Para Todos Os Garotos Que Já Amei" de Jenny Han, apresenta Lara Jean Song Covey, uma adolescente que lida com seus crushes platônicos de uma maneira peculiar: ela escreve cartas de amor secretas para eles.

💌 O Segredo Revelado: Lara Jean já escreveu cinco cartas, guardando seus sentimentos mais profundos em uma caixa de chapéu azul-petróleo. As cartas são apenas para ela, servindo como um "exorcismo" para se libertar dos sentimentos. Tudo muda drasticamente quando, misteriosamente, todas as cinco cartas são enviadas aos seus destinatários!

🤯 A Crise e a Solução: Um dos destinatários é Josh Sanderson, seu vizinho e ex-namorado de sua irmã mais velha, Margot. Para evitar confrontar seus sentimentos reais por Josh e o constrangimento geral, Lara Jean tem uma ideia impulsiva: fingir que está namorando outro dos garotos que recebeu uma carta, o popular Peter Kavinsky.

🎭 O Contrato de Namoro Falso: Peter, por sua vez, aceita a proposta para tentar reconquistar sua ex-namorada. Assim, começa o namoro de fachada mais adorável e desajeitado da literatura jovem. Entre regras e beijos de mentira, Lara Jean, a garota caseira e sonhadora, precisa lidar com a nova popularidade, os ciúmes e a linha tênue entre a farsa e a realidade dos sentimentos.

🌟 Por Que Ler? O livro é um young adult leve, divertido e incrivelmente cativante, que explora temas como o primeiro amor, a importância da família (especialmente a relação das irmãs Song) e a coragem de assumir os próprios sentimentos. É uma história que aquece o coração e faz o leitor torcer pelo destino de Lara Jean.`
  },

  garotos2: {
    titulo: "P.S.: Ainda Amo Você",
    autor: "Jenny Han",
    texto: `O segundo livro da trilogia, "P.S. Ainda Amo Você" (ou "P.S. I Still Love You"), começa exatamente onde a história de Lara Jean e Peter Kavinsky parou: o namoro deles finalmente é de verdade! Depois de todo o drama das cartas enviadas e do contrato de fachada, eles estão oficialmente juntos, e Lara Jean está nas nuvens, vivendo o romance adolescente que sempre sonhou.

✨ O Primeiro Amor de Verdade: Nesta fase, acompanhamos o lado doce e caótico de um relacionamento real. Lara Jean está experimentando as "primeiras vezes": o primeiro encontro, a primeira festa de namorados, o primeiro ciúme. Ela descobre que namorar de verdade é muito mais complicado do que as fantasias de suas cartas, e a pressão de ser a "namorada" de um cara popular como Peter começa a pesar.

👤 A Chegada do Sexto Destinatário: Aí o drama recomeça! A caixa de cartas enviadas parecia ter cinco nomes, mas descobrimos que na verdade havia um sexto destinatário do passado de Lara Jean: John Ambrose McClaren.

John Ambrose, um garoto incrivelmente charmoso e atencioso dos tempos de infância, ressurge na vida de Lara Jean. Ele é o perfeito cavalheiro: escreve uma resposta educada à carta dela e começa a interagir com ela em um evento de voluntariado.

💔 O Triângulo Amoroso: Com John Ambrose na jogada, Lara Jean é forçada a confrontar a diferença entre o romance intenso e popular de Peter e a conexão profunda, intelectual e "fácil" que ela sente com John Ambrose. A relação com Peter começa a enfrentar obstáculos: mal-entendidos, as ex-namoradas (Gen!), e as inevitáveis inseguranças de Lara Jean.

"P.S. Ainda Amo Você" é sobre o desafio de manter um amor quando as coisas ficam reais. É um livro que explora o que significa escolher o seu parceiro não apenas na fantasia, mas na realidade cotidiana, e questiona se o "primeiro amor" é, necessariamente, o "amor verdadeiro".`
  },

  garotos3: {
    titulo: "Agora e Para Sempre, Lara Jean",
    autor: "Jenny Han",
    texto: `O terceiro e último livro da trilogia, "Agora e Para Sempre, Lara Jean" ("Always and Forever, Lara Jean"), traz a nossa protagonista para o momento mais decisivo da vida de qualquer adolescente: o último ano do Ensino Médio e a chegada da faculdade. 📚

O relacionamento de Lara Jean e Peter Kavinsky está mais forte e real do que nunca. Eles estão apaixonados e fazem planos meticulosos para o futuro, que incluem frequentar a mesma universidade, a UVA, para não terem que enfrentar o temido relacionamento à distância. 🛣️

A Batalha de Planos e Destinos: O grande conflito da história surge quando o destino de Lara Jean não se alinha com o que ela e Peter planejaram. 😔 Ela não é aceita na UVA, a faculdade dos seus sonhos e de Peter. Mas, depois de um momento de desespero, ela é aceita em uma faculdade mais distante — e se apaixona por esse novo campus. 🌃

De repente, a grande questão do livro se torna: O amor deles é forte o suficiente para sobreviver à distância e aos novos caminhos individuais?

Crescimento e Família: Enquanto lida com o futuro incerto com Peter, Lara Jean também está passando por grandes mudanças em sua família: seu pai finalmente vai se casar com a vizinha, Trina (Sra. Rothschild). 💍 O livro explora a importância de manter as raízes enquanto se voa para o futuro.

"Agora e Para Sempre, Lara Jean" é uma conclusão doce e realista sobre o amadurecimento, sobre como os planos mudam e sobre o que significa fazer escolhas por você mesma, sem abrir mão do amor. É a história de Lara Jean finalmente se tornando a heroína de sua própria vida, mesmo que isso signifique reescrever o final feliz que ela sempre imaginou. ✨`
  },

    livro4: {
    titulo: "Diario de Uma Princesa",
    autor: "Meg Cabot",
    texto: `O primeiro livro da série "O Diário da Princesa" (ou "The Princess Diaries"), de Meg Cabot, nos apresenta Mia Thermopolis, uma garota de 14 anos, desajeitada, com cabelo ruim, zero popularidade e uma aversão profunda à ideia de ser notada. Mia vive em Nova York, é vegetariana e passa a vida tentando ser invisível, focada em suas melhores amigas, Lilly e Tina, e em seus dilemas adolescentes. 🍎

A Revelação Chocante: A vida de Mia é virada de cabeça para baixo quando sua mãe, uma artista hippie e solteira, e sua avó, a temida e rigorosa Grandmère (Clarisse Renaldo), a chamam para uma conversa séria. É nesse momento que Mia recebe a notícia mais inacreditável de sua vida: ela é a única herdeira ao trono do pequeno principado europeu de Genovia! 🤯

Transformação e Protocolo Real: Mia é forçada a iniciar um curso intensivo para se tornar uma princesa adequada. Sua avó, que é a rainha regente de Genovia, assume a missão de transformar a neta desajeitada em uma dama real, o que inclui aulas de etiqueta, dietas, e sessões de "tortura" no salão de beleza para domar o seu cabelo rebelde. 💅

O Dilema e o Diário: O livro é contado inteiramente através do formato de diário, onde Mia registra, com um humor ácido e autodepreciativo, todo o seu pânico, seus sentimentos por Michael Moscovitz (o irmão mais velho e crush de sua melhor amiga, Lilly), e a pressão de ter que manter sua identidade real em segredo da escola, da imprensa e de todos os garotos. Ela precisa decidir se aceita o trono e sua nova vida real ou se permanece como a Mia invisível de sempre. 📝

"O Diário da Princesa" é uma comédia teen super divertida e sincera, que captura perfeitamente os altos e baixos da adolescência, misturando a fantasia de se tornar da realeza com os problemas super-reais de crushes, amizade e autoaceitação. 👑`
  },

  livro5: {
    titulo: "After",
    autor: "Anna Todd",
    texto: `O primeiro livro da série "After" de Anna Todd, que surgiu originalmente como uma fanfiction de sucesso estrondoso no Wattpad, nos apresenta Tessa Young, uma jovem de 18 anos que acaba de sair de casa para ir para a faculdade. Até então, a vida de Tessa era um modelo de estabilidade: focada nos estudos, sem vícios e com um namorado doce e previsível, Noah, que ela conhece desde a infância. 😇

O Choque de Realidades: Tudo muda quando ela chega ao campus e conhece seu colega de quarto e, principalmente, o amigo dele: Hardin Scott. Hardin é o completo oposto de tudo o que Tessa conhece. Rude, cheio de tatuagens e piercings, com um sotaque britânico charmoso e um temperamento caótico, ele é o arquétipo do bad boy revoltado. 😠

A Atração Proibida: Embora Hardin implique e menospreze o jeito "certinho" de Tessa, uma atração intensa e inegável surge entre os dois. Rapidamente, Tessa se vê envolvida em um mundo de festas, rebeldia e emoções à flor da pele. Ela abandona sua vida segura e seu namorado para se entregar a um relacionamento com Hardin que é ao mesmo tempo apaixonado e destrutivo. 💔

Intensidade e Segredos: O relacionamento de Tessa e Hardin é uma montanha-russa de amor e ódio, onde ciúmes, discussões e reconciliações fervorosas se tornam a norma. Tessa logo descobre que Hardin possui um passado cheio de fantasmas e feridas emocionais profundas, o que explica (mas não justifica) seu comportamento volátil. É nessa relação intensa que Tessa questiona tudo o que sempre soube sobre si mesma e sobre o amor. 🔥

"After" é um romance New Adult intenso e controverso, que explora a atração irresistível entre opostos e o despertar sexual de Tessa, tudo isso ambientado em um relacionamento cheio de drama, paixão e segredos que prometem abalar suas estruturas.`
  },

  livro6: {
    titulo: "A Cinco Passos de Você",
    autor: "Rachael Lippincott",
    texto: `O livro "A Cinco Passos de Você" ("Five Feet Apart"), escrito por Rachael Lippincott, Mikael F. Smith e Tobias Iaconis (que também são responsáveis pelo roteiro do filme), apresenta a história de Stella Grant, uma adolescente que vive com Fibrose Cística (FC), uma doença genética crônica que afeta principalmente seus pulmões. Stella é organizada, disciplinada e extremamente dedicada a seguir todas as regras hospitalares para aumentar suas chances de receber um transplante de pulmão. 🩹

O Encontro da Disciplina com a Rebeldia: A rotina de Stella é abalada pela chegada de Will Newman, outro paciente com Fibrose Cística, mas com um diferencial ainda mais perigoso: ele também está no ensaio clínico de uma bactéria altamente contagiosa. Will é cético, pessimista e se recusa a seguir à risca os tratamentos, sentindo-se já derrotado pela doença. 🖤

A Regra da Distância: Devido ao risco de contaminação cruzada, os pacientes com FC devem sempre manter uma distância de seis passos (six feet) uns dos outros. Se a saúde de Stella for comprometida pela bactéria de Will, ela perde sua chance de transplante.

Apesar da restrição, a atração entre eles é instantânea. Stella tenta, a princípio, fazer Will seguir o tratamento, mas logo eles desenvolvem uma conexão profunda e apaixonada. Eles decidem que, se já estão sendo roubados de tanto pela doença, vão roubar um pé de volta e viver a vida a cinco passos de distância. 📏

O Dilema do Toque: O romance se desenvolve sob a constante angústia de não poder se tocar. Eles namoram através do vidro, em corredores, e com um varão de sinuca como medida de segurança, o que eleva a tensão e a ternura de cada interação. O livro explora a dor do desejo e a frustração de ter o amor separado por uma barreira sanitária fatal. 🥺

"A Cinco Passos de Você" é um drama romântico emocionante que questiona o que estamos dispostos a arriscar por amor, e como o desejo de toque e intimidade pode ser a coisa mais importante (e mais perigosa) quando se vive à sombra de uma doença crônica.`
  }
};

function abrirReview(id) {
  document.getElementById("modal-title").innerText = reviews[id].titulo;
  document.getElementById("modal-author").innerText = reviews[id].autor;
  document.getElementById("modal-text").innerText = reviews[id].texto;

  modal.style.display = "flex";

  document.body.classList.add("no-scroll");
}

closeModal.onclick = () => {
  modal.style.display = "none";

  
  document.body.classList.remove("no-scroll"); 
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

document.querySelector('.search-button').addEventListener('click', function () {
    const termo = document.querySelector('.search-input').value.toLowerCase();
    const cards = document.querySelectorAll('.cards > div'); // os cards

    cards.forEach(card => {
        const titulo = card.querySelector('h3').textContent.toLowerCase();

        if (titulo.includes(termo)) {
            card.style.display = "block";   
        } else {
            card.style.display = "none";    
        }
    });
});

document.querySelector('.search-input').addEventListener('input', function () {
    if (this.value === "") {
        document.querySelectorAll('.cards > div').forEach(card => {
            card.style.display = "block";
        });
    }
});