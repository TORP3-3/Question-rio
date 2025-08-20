const questions = {
  1: {
    text: "Quando você precisa decidir algo importante?",
    options: {
      A: "Penso nas minhas emoções antes. (3 pontos)",
      B: "Confio no instinto. (2 pontos)",
      C: "Foco só nos números. (1 ponto)"
    }
  },
  2: {
    text: "Em momentos de estresse, você:",
    options: {
      A: "Percebo meu estado e me acalmo. (3 pontos)",
      B: "Sinto estresse, demoro para me controlar. (2 pontos)",
      C: "Fico sobrecarregado e perco o controle. (1 ponto)"
    }
  },
  3: {
    text: "Você conhece seus pontos fortes e fracos?",
    options: {
      A: "Sei exatamente onde sou bom e onde preciso melhorar. (3 pontos)",
      B: "Mais ou menos — às vezes me surpreendo com feedback. (2 pontos)",
      C: "Não reflito sobre isso ou tenho dificuldade para avaliar. (1 ponto)"
    }
  },
  4: {
    text: "Se alguém erra no trabalho, você:",
    options: {
      A: "Respiro fundo, me contenho e converso tranquilo. (3 pontos)",
      B: "Fico irritado, mas me contenho. (2 pontos)",
      C: "Reajo impulsivamente e mostro irritação. (1 ponto)"
    }
  },
  5: {
    text: "Em conflito com cliente/fornecedor, você:",
    options: {
      A: "Mantenho a calma e procuro solução. (3 pontos)",
      B: "Me altero, mas logo volto ao normal. (2 pontos)",
      C: "Perco a calma e não mantenho a postura. (1 ponto)"
    }
  },
  6: {
    text: "Ao receber crítica sobre sua gestão, você:",
    options: {
      A: "Escuto, agradeço e penso em melhorar. (3 pontos)",
      B: "Fico desconfortável, mas depois reflito. (2 pontos)",
      C: "Me defendo ou fico muito ofendido. (1 ponto)"
    }
  },
  7: {
    text: "Durante momentos difíceis no negócio, você:",
    options: {
      A: "Mantenho foco e vejo oportunidades na crise. (3 pontos)",
      B: "Me motivo pensando no futuro. (2 pontos)",
      C: "Desanimo fácil e preciso de estímulo externo. (1 ponto)"
    }
  },
  8: {
    text: "Seus objetivos empresariais são:",
    options: {
      A: "Claros e revisados com frequência. (3 pontos)",
      B: "Gerais e acompanhados de vez em quando. (2 pontos)",
      C: "Pouco definidos; você reage só ao dia a dia. (1 ponto)"
    }
  },
  9: {
    text: "Após um fracasso, você:",
    options: {
      A: "Analiso o erro e sigo em frente rápido. (3 pontos)",
      B: "Fico abatido, mas me recupero com o tempo. (2 pontos)",
      C: "Demoro muito para me recuperar e duvido de mim. (1 ponto)"
    }
  },
  10: {
    text: "Você percebe quando um funcionário está desmotivado?",
    options: {
      A: "Sim, noto mudanças e converso. (3 pontos)",
      B: "Só se for algo muito evidente. (2 pontos)",
      C: "Raramente; só sei quando alguém comenta. (1 ponto)"
    }
  },
  11: {
    text: "Quando um funcionário tem problema pessoal que afeta o trabalho, você:",
    options: {
      A: "Ouço, demonstro apoio e ajudo no que puder. (3 pontos)",
      B: "Me preocupo, mas não sei como ajudar. (2 pontos)",
      C: "Prefiro não misturar pessoal e trabalho. (1 ponto)"
    }
  },
  12: {
    text: "Você pensa na perspectiva do cliente para melhorar o serviço?",
    options: {
      A: "Frequentemente. (3 pontos)",
      B: "Às vezes, quando recebo feedback. (2 pontos)",
      C: "Raramente; foco na operação. (1 ponto)"
    }
  },
  13: {
    text: "Para passar informação importante à equipe, você:",
    options: {
      A: "Planejo, falo claro e confirmo se entenderam. (3 pontos)",
      B: "Explico e tiro dúvidas se perguntarem. (2 pontos)",
      C: "Falo rápido e espero que entendam. (1 ponto)"
    }
  },
  14: {
    text: "Em reuniões de equipe, você:",
    options: {
      A: "Incentivo todos a participarem e ouço opiniões. (3 pontos)",
      B: "Conduzo focado nos pontos principais, mas deixo falar. (2 pontos)",
      C: "Falo mais do que ouço; as decisões já estão tomadas. (1 ponto)"
    }
  },
  15: {
    text: "Ao dar feedback negativo, você:",
    options: {
      A: "Planejo a conversa, falo do comportamento e ajudo a melhorar. (3 pontos)",
      B: "Falo direto o problema e o que precisa mudar. (2 pontos)",
      C: "Evito ou fico desconfortável, soando crítico. (1 pontos)"
    }
  },
  16: {
    text: "Por que seus funcionários procuram você?",
    options: {
      A: "Porque confiam no seu julgamento e sabem que ajuda. (3 pontos)",
      B: "Porque você é o chefe. (2 pontos)",
      C: "Raramente procuram além do necessário. (1 ponto)"
    }
  },
  17: {
    text: "Quando você propõe uma mudança, a equipe:",
    options: {
      A: "Se engaja, faz perguntas e ajuda a implementar. (3 pontos)",
      B: "Aceita e faz o que foi pedido. (2 pontos)",
      C: "Resiste ou faz só por obrigação. (1 ponto)"
    }
  },
  18: {
    text: "Quanto ao desenvolvimento da equipe, você:",
    options: {
      A: "Busco oportunidades para que cresçam. (3 pontos)",
      B: "Apoio quando demonstram interesse. (2 pontos)",
      C: "Prefiro que foquem só nas tarefas atuais. (1 ponto)"
    }
  },
  19: {
    text: "Em conflitos internos na equipe, você:",
    options: {
      A: "Ouço ambos os lados e busco solução junto. (3 pontos)",
      B: "Intervenho às vezes e resolvo. (2 pontos)",
      C: "Evito ou decido sozinho sem ouvir muito. (1 ponto)"
    }
  },
  20: {
    text: "Como são seus relacionamentos com fornecedores e parceiros?",
    options: {
      A: "Sólidos, baseados em confiança e comunicação clara. (3 pontos)",
      B: "Profissionais, mas distantes. (2 pontos)",
      C: "Tensos ou apenas o mínimo necessário. (1 ponto)"
    }
  },
  21: {
    text: "Em crises na empresa, você:",
    options: {
      A: "Comunico tudo à equipe e resolvemos juntos. (3 pontos)",
      B: "Resolvo sozinho e aviso só o resultado. (2 pontos)",
      C: "Fico ansioso e a equipe percebe. (1 ponto)"
    }
  }
};

let currentQuestion = 1;
let scores = { Autoconhecimento: 0, Controle: 0, MotivaÃ§Ã£o: 0, Empatia: 0, ComunicaÃ§Ã£o: 0, InfluÃªncia: 0, Conflitos: 0 };

function startQuestionnaire() {
  document.getElementById('welcome-screen').classList.remove('active');
  document.getElementById('questionnaire-screen').classList.add('active');
  showQuestion();
  updateProgress();
}

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById('question-text').innerText = q.text;
  document.getElementById('optionA').innerText = q.options.A;
  document.getElementById('optionB').innerText = q.options.B;
  document.getElementById('optionC').innerText = q.options.C;
}

function nextQuestion() {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) return alert('Selecione uma opÃ§Ã£o');
  const val = selected.value;
  const pts = val === 'A' ? 3 : val === 'B' ? 2 : 1;
  const areaIndex = Math.ceil(currentQuestion / 3);
  const areaKeys = ['Autoconhecimento','Controle','MotivaÃ§Ã£o','Empatia','ComunicaÃ§Ã£o','InfluÃªncia','Conflitos'];
  scores[areaKeys[areaIndex-1]] += pts;
  currentQuestion++;
  document.querySelector('input[name="option"]:checked').checked = false;
  if (currentQuestion > 21) return showResults();
  showQuestion();
  updateProgress();
}

function updateProgress() {
  const percent = (currentQuestion - 1) / 21 * 100;
  document.getElementById('progress').style.width = percent + '%';
}

function showResults() {
  document.getElementById('questionnaire-screen').classList.remove('active');
  document.getElementById('results-screen').classList.add('active');
  const total = Object.values(scores).reduce((a,b) => a + b, 0);
  document.getElementById('total-score').innerText = total;
  const areaDiv = document.getElementById('area-scores');
  areaDiv.innerHTML = ''; for (let key in scores) { const div = document.createElement('div'); div.innerText = `${key}: ${scores[key]} / 9`; areaDiv.appendChild(div);} }

function restart() {
  currentQuestion = 1;
  for (let key in scores) scores[key] = 0;
  document.getElementById('results-screen').classList.remove('active');
  document.getElementById('welcome-screen').classList.add('active');
  updateProgress();
}