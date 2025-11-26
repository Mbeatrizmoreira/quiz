let questions = [
  {
    q: "O que é a memória RAM?",
    a: ["Memória temporária", "Armazenamento permanente", "Um tipo de antivírus"],
    correct: 0
  },
  {
    q: "Qual item é considerado hardware?",
    a: ["Google Chrome", "Processador", "Paint"],
    correct: 1
  },
  {
    q: "Qual desses é um navegador?",
    a: ["Firefox", "Android", "Excel"],
    correct: 0
  },
  {
    q: "Para que serve um antivírus?",
    a: ["Melhorar o Wi-Fi", "Proteger contra ameaças", "Aumentar a memória RAM"],
    correct: 1
  },
  {
    q: "O que significa a sigla HD?",
    a: ["Hard Disk", "High Data", "Home Drive"],
    correct: 0
  },
  {
    q: "O que é um sistema operacional?",
    a: ["Um tipo de cabo", "Um programa que gerencia o computador", "Uma peça de armazenamento"],
    correct: 1
  },
  {
    q: "Qual dispositivo é usado para entrada de dados?",
    a: ["Monitor", "Teclado", "Caixa de som"],
    correct: 1
  },
  {
    q: "O que é um arquivo PDF?",
    a: ["Arquivo de imagem", "Arquivo de vídeo", "Formato de documento portátil"],
    correct: 2
  },
  {
    q: "O que significa CPU?",
    a: ["Central Processing Unit", "Computer Personal Use", "Control Power Unit"],
    correct: 0
  },
  {
    q: "Para que serve o roteador?",
    a: ["Limpar o computador", "Conectar dispositivos à internet", "Aumentar a memória"],
    correct: 1
  },
  {
    q: "Qual destes é um periférico de saída?",
    a: ["Mouse", "Teclado", "Monitor"],
    correct: 2
  },
  {
    q: "O que é backup?",
    a: ["Cópia de segurança", "Programa de edição", "Sistema de internet"],
    correct: 0
  },
  {
    q: "O que significa a sigla USB?",
    a: ["Universal Serial Bus", "United System Base", "User Security Box"],
    correct: 0
  },
  {
    q: "O que é Wi-Fi?",
    a: ["Internet sem fio", "Cabo de rede", "Tipo de antivírus"],
    correct: 0
  },
  {
    q: "O que é firewall?",
    a: ["Sistema de proteção", "Placa de vídeo", "Tipo de cabo"],
    correct: 0
  },
  {
    q: "Qual desses é um tipo de memória permanente?",
    a: ["RAM", "ROM", "Cache"],
    correct: 1
  },
  {
    q: "O que é um algoritmo?",
    a: ["Conjunto de comandos", "Tipo de vírus", "Programa de áudio"],
    correct: 0
  },
  {
    q: "O que é HTML?",
    a: ["Linguagem de marcação", "Sistema operacional", "Peça de computador"],
    correct: 0
  },
  {
    q: "O que é a placa-mãe?",
    a: ["Peça que conecta todos os componentes", "Dispositivo de áudio", "Programa de edição"],
    correct: 0
  },
  {
    q: "O que significa Informática?",
    a: ["Informação automática", "Internet geral", "Ciência dos jogos"],
    correct: 0
  }
];


let index = 0;
let score = 0;

function loadQuestion() {
  let q = questions[index];
  document.getElementById("question").innerText = q.q;

  let answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  q.a.forEach((option, i) => {
    let btn = document.createElement("button");
    btn.innerText = option;
    btn.className = "answer-btn";
    btn.onclick = () => checkAnswer(i);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(i) {
  let correct = questions[index].correct;
  let buttons = document.querySelectorAll(".answer-btn");
  buttons.forEach(btn => btn.disabled = true);
  if (i === correct) {
    buttons[i].style.backgroundColor = "green";
    score++;
  } else {
    buttons[i].style.backgroundColor = "red";
    buttons[correct].style.backgroundColor = "green";
  }

  document.getElementById("score").innerText = `Pontuação: ${score}`;
}

function nextQuestion() {
  index++;

  if (index >= questions.length) {
    alert("Fim do jogo! Sua pontuação: " + score);
    index = 0;
    score = 0;
  }

  loadQuestion();
}

loadQuestion();
