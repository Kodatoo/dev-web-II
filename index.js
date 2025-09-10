// Exercício 1 - IMC
function exercicio1() {
  let nome = prompt("Digite seu nome:");
  let altura = parseFloat(prompt("Digite sua altura em centímetros:")) / 100;
  let peso = parseFloat(prompt("Digite seu peso em kg:"));
  let imc = peso / (altura * altura);
  let classificacao;

  if (imc < 16) {
    classificacao = "Baixo peso muito grave";
  } else if (imc < 17) {
    classificacao = "Baixo peso grave";
  } else if (imc < 18.5) {
    classificacao = "Baixo peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else if (imc < 35) {
    classificacao = "Obesidade grau I";
  } else if (imc < 40) {
    classificacao = "Obesidade grau II";
  } else {
    classificacao = "Obesidade grau III";
  }

  alert(nome + " possui índice de massa corporal igual a " + imc.toFixed(2) +
        ", sendo classificado como: " + classificacao + ".");
}

// Exercício 2 - Faixa Etária
function exercicio2() {
  let idade = parseInt(prompt("Digite sua idade:"));
  let faixa;

  if (idade >= 0 && idade < 15) {
    faixa = "Criança";
  } else if (idade < 30) {
    faixa = "Jovem";
  } else if (idade < 60) {
    faixa = "Adulto";
  } else {
    faixa = "Idoso";
  }

  alert("Você é " + faixa);
}

// Exercício 3 - Frete
function exercicio3() {
  let distancia = parseFloat(prompt("Distância em km:"));
  let pecas = parseInt(prompt("Quantidade de peças:"));
  let regiao = parseInt(prompt("Região (1-Sudeste, 2-Sul, 3-Centro-Oeste):"));
  let rastreamento = prompt("Deseja rastreamento? (S/N):");

  if (rastreamento === "s" || rastreamento === "S") {
    rastreamento = true;
  } else {
    rastreamento = false;
  }

  let valorPorPeca;
  if (regiao === 1) {
    valorPorPeca = 1.2;
  } else if (regiao === 2) {
    valorPorPeca = 1.0;
  } else {
    valorPorPeca = 1.15;
  }

  let valorFretePecas = 0;
  if (pecas <= 1000) {
    valorFretePecas = pecas * valorPorPeca;
  } else {
    valorFretePecas = 1000 * valorPorPeca;
    let excedente = pecas - 1000;
    let desconto;
    if (regiao === 1) {
      desconto = 0.12;
    } else if (regiao === 2) {
      desconto = 0.08;
    } else {
      desconto = 0.10;
    }
    valorFretePecas = valorFretePecas + (excedente * (valorPorPeca * (1 - desconto)));
  }

  let taxaRastreamento;
  if (rastreamento) {
    taxaRastreamento = 200;
  } else {
    taxaRastreamento = 0;
  }

  let valorPorKm = distancia;
  let total = valorFretePecas + taxaRastreamento + valorPorKm;

  alert("Taxa rastreamento: R$" + taxaRastreamento.toFixed(2) +
        "\nFrete peças: R$" + valorFretePecas.toFixed(2) +
        "\nFrete distância: R$" + valorPorKm.toFixed(2) +
        "\nTotal: R$" + total.toFixed(2));
}

// Exercício 4 - Folha de Pagamento
function exercicio4() {
  let codigo = prompt("Código do funcionário:");
  let horas = parseInt(prompt("Horas trabalhadas no mês:"));
  let turno = prompt("Turno (M/V/N):").toUpperCase();
  let categoria = prompt("Categoria (F/G):").toUpperCase();
  let salarioMinimo = parseFloat(prompt("Digite o salário mínimo:"));

  let valorHora;
  if (categoria === "F") {
    if (turno === "M") {
      valorHora = salarioMinimo * 0.1;
    } else {
      valorHora = salarioMinimo * 0.12;
    }
  } else {
    if (turno === "N") {
      valorHora = salarioMinimo * 0.18;
    } else {
      valorHora = salarioMinimo * 0.15;
    }
  }

  let salarioInicial = horas * valorHora;
  let auxilio;
  if (salarioInicial <= 800) {
    auxilio = salarioInicial * 0.25;
  } else if (salarioInicial <= 1200) {
    auxilio = salarioInicial * 0.20;
  } else {
    auxilio = salarioInicial * 0.15;
  }

  let salarioFinal = salarioInicial + auxilio;

  alert("Código: " + codigo +
        "\nHoras: " + horas +
        "\nValor Hora: " + valorHora.toFixed(2) +
        "\nSalário Inicial: " + salarioInicial.toFixed(2) +
        "\nAuxílio: " + auxilio.toFixed(2) +
        "\nSalário Final: " + salarioFinal.toFixed(2));
}

// Exercício 5 - Soma e Subtração
function exercicio5() {
  let num1 = parseFloat(prompt("Digite o primeiro número:"));
  let operacao = prompt("Digite a operação (soma ou subtracao):");
  let num2 = parseFloat(prompt("Digite o segundo número:"));

  let resultado;
  if (operacao === "soma") {
    resultado = num1 + num2;
  } else {
    resultado = num1 - num2;
  }

  alert("O resultado é: " + resultado);
}

// Exercício 6 - Data por Extenso
function exercicio6() {
  let data = prompt("Digite a data no formato dd/mm/aaaa:");
  let partes = data.split("/");
  let dia = partes[0];
  let mes = parseInt(partes[1]);
  let ano = partes[2];

  let meses = ["janeiro","fevereiro","março","abril","maio","junho","julho",
               "agosto","setembro","outubro","novembro","dezembro"];

  alert(dia + " de " + meses[mes - 1] + " de " + ano);
}
