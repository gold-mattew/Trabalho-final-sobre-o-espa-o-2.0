/* =========================================================
   Órbita – Guia do Sistema Solar
   JavaScript externo
   1. Calculadora de peso em outros planetas (funcionalidade principal)
   2. Filtro de cartões por tipo de planeta (funcionalidade extra)
   ========================================================= */

/* ---------- 1. CALCULADORA DE PESO ---------- */

// Gravidade relativa à da Terra (Terra = 1) e nome de exibição
const planetas = {
  mercurio: { nome: "Mercúrio", gravidade: 0.38 },
  venus:    { nome: "Vênus",    gravidade: 0.91 },
  terra:    { nome: "Terra",    gravidade: 1.00 },
  marte:    { nome: "Marte",    gravidade: 0.38 },
  jupiter:  { nome: "Júpiter",  gravidade: 2.53 },
  saturno:  { nome: "Saturno",  gravidade: 1.07 },
  urano:    { nome: "Urano",    gravidade: 0.89 },
  netuno:   { nome: "Netuno",   gravidade: 1.14 }
};

const PESO_MAXIMO = 500; // limite razoável para validar a entrada

const formPeso = document.getElementById("form-peso");
const campoPeso = document.getElementById("peso");
const campoPlaneta = document.getElementById("planeta");
const resultado = document.getElementById("resultado");

// Formata número com vírgula e até 1 casa decimal (ex.: 26,6)
function formatar(numero) {
  return numero.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
}

// Mostra uma mensagem na área de resultado, com um tipo ("erro" ou "sucesso")
function mostrarMensagem(texto, tipo) {
  resultado.textContent = texto;
  resultado.classList.remove("erro", "sucesso");
  resultado.classList.add(tipo);
}

// Evento: envio do formulário (clique em "Calcular" ou tecla Enter)
formPeso.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  // Aceita vírgula como separador decimal (ex.: 70,5)
  const texto = campoPeso.value.trim().replace(",", ".");

  // Validação 1: campo vazio
  if (texto === "") {
    mostrarMensagem("Digite o seu peso em quilos para calcular.", "erro");
    campoPeso.focus();
    return;
  }

  const peso = Number(texto);

  // Validação 2: não é número
  if (Number.isNaN(peso)) {
    mostrarMensagem("Valor inválido: use apenas números, como 70 ou 70,5.", "erro");
    campoPeso.focus();
    return;
  }

  // Validação 3: zero ou negativo
  if (peso <= 0) {
    mostrarMensagem("O peso precisa ser maior que zero.", "erro");
    campoPeso.focus();
    return;
  }

  // Validação 4: valor absurdo
  if (peso > PESO_MAXIMO) {
    mostrarMensagem("Informe um peso de até " + PESO_MAXIMO + " kg.", "erro");
    campoPeso.focus();
    return;
  }

  // Lógica: peso no planeta = peso na Terra x gravidade relativa
  const escolhido = planetas[campoPlaneta.value];
  const pesoNoPlaneta = peso * escolhido.gravidade;
  const percentual = escolhido.gravidade * 100;

  // Atualiza o DOM com o resultado
  mostrarMensagem(
    "Em " + escolhido.nome + ", você pesaria " + formatar(pesoNoPlaneta) +
    " kg (" + formatar(percentual) + "% do seu peso na Terra).",
    "sucesso"
  );
});

/* ---------- 2. FILTRO DE PLANETAS ---------- */

const botoesFiltro = document.querySelectorAll(".filtro");
const cartoes = document.querySelectorAll(".card");
const contagem = document.getElementById("contagem");

// Evento: clique em cada botão de filtro
botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const filtro = botao.dataset.filtro; // "todos", "rochoso", "gasoso" ou "gelo"
    let visiveis = 0;

    // Repetição: percorre todos os cartões e mostra ou esconde
    cartoes.forEach(function (cartao) {
      const combina = filtro === "todos" || cartao.dataset.tipo === filtro;
      cartao.hidden = !combina;
      if (combina) {
        visiveis++;
      }
    });

    // Atualiza o estado visual dos botões (o CSS usa aria-pressed)
    botoesFiltro.forEach(function (b) {
      b.setAttribute("aria-pressed", b === botao ? "true" : "false");
    });

    // Atualiza o texto de contagem
    contagem.textContent = "Mostrando " + visiveis + " de " + cartoes.length + " planetas.";
  });
});
