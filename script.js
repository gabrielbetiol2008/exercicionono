


alert("Bem-vindo! Esta é uma mensagem de alerta ao carregar a página.");


document.getElementById('frase').innerHTML = "Esta frase foi inserida usando innerHTML!";


function exercicio3() {
    document.getElementById('conteudo').innerHTML = "Conteúdo alterado dinamicamente!";
}


function exercicio4() {
    function somar(a, b) {
        var resultado = a + b;
        return resultado;
    }
    
    var resultadoCalculo = somar(5, 3);
    document.getElementById('resultado-calculo').innerHTML = "Resultado: 5 + 3 = " + resultadoCalculo;
}


function exercicio5() {
    document.getElementById('elemento-ocultar').style.display = 'none';
}


function exercicio6() {
    document.getElementById('div-cor').style.backgroundColor = '#e94057';
}


function exercicio7() {
    alert("Você pressionou uma tecla!");
}


function exercicio8() {
    document.getElementById('paragrafo').innerHTML = "Texto do parágrafo foi alterado!";
}


var minhaVariavel = "Esta é uma variável JavaScript!";
document.getElementById('valor-variavel').innerHTML = minhaVariavel;

const MINHA_CONSTANTE = "Esta é uma constante que não pode ser alterada!";
document.getElementById('valor-constante').innerHTML = MINHA_CONSTANTE;

function exercicio11() {
    var nome = document.getElementById('campo-nome').value;
    
    function saudar(nomeUsuario) {
        return "Olá, " + nomeUsuario + "! Bem-vindo ao sistema!";
    }
    
    if (nome.trim() !== "") {
        document.getElementById('saudacao').innerHTML = saudar(nome);
    } else {
        document.getElementById('saudacao').innerHTML = "Por favor, digite um nome!";
    }
}

function exercicio12(valor) {
    document.getElementById('valor-select').innerHTML = "Você selecionou: " + valor;
}


function exercicio13() {
    document.getElementById('texto-fonte').style.fontSize = '24px';
    document.getElementById('texto-fonte').style.fontWeight = 'bold';
}


function exercicio13_14() {
    var elemento = document.getElementById('texto-restaurar');
    elemento.style.fontSize = '24px';
    elemento.style.fontWeight = 'bold';
    elemento.style.color = '#e94057';
}

function exercicio14() {
    var elemento = document.getElementById('texto-restaurar');
    elemento.style.fontSize = '16px';
    elemento.style.fontWeight = 'normal';
    elemento.style.color = '#ffffff';
}

function exercicio16() {
    var campo = document.getElementById('campo-validar').value;
    
    function validarCampoVazio(valor) {
        return valor.trim() === "";
    }
    
    if (validarCampoVazio(campo)) {
        document.getElementById('resultado-validacao').innerHTML = "❌ O campo está vazio!";
        document.getElementById('resultado-validacao').style.color = '#ff6b6b';
    } else {
        document.getElementById('resultado-validacao').innerHTML = "✅ Campo preenchido corretamente!";
        document.getElementById('resultado-validacao').style.color = '#51cf66';
    }
}


var elementoVisivel = true;
function exercicio17() {
    var elemento = document.getElementById('elemento-visibilidade');
    
    if (elementoVisivel) {
        elemento.style.display = 'none';
        elementoVisivel = false;
    } else {
        elemento.style.display = 'block';
        elementoVisivel = true;
    }
}

function exercicio18() {
    document.getElementById('mensagem-load').innerHTML = "Esta mensagem foi exibida usando onload!";
}


function exercicio19() {
    var numero = document.getElementById('numero').value;
    
    function calcularQuadrado(num) {
        return num * num;
    }
    
    if (numero !== "") {
        var quadrado = calcularQuadrado(parseFloat(numero));
        document.getElementById('resultado-quadrado').innerHTML = "O quadrado de " + numero + " é: " + quadrado;
    } else {
        document.getElementById('resultado-quadrado').innerHTML = "Por favor, digite um número!";
    }
}


function exercicio20() {
    funcao1();
    funcao2();
}

function funcao1() {
    document.getElementById('resultado-funcao1').innerHTML = "✅ Primeira função executada!";
    document.getElementById('resultado-funcao1').style.color = '#51cf66';
}

function funcao2() {
    document.getElementById('resultado-funcao2').innerHTML = "✅ Segunda função executada!";
    document.getElementById('resultado-funcao2').style.color = '#74c0fc';
}







console.log("Script externo carregado com sucesso!");

function externalFunction() {
    alert("Esta função está no arquivo JavaScript externo!");
}

// Função adicional para demonstrar o uso
function showExternalMessage() {
    const element = document.getElementById('external-demo');
    if (element) {
        element.innerHTML = "Mensagem vinda do arquivo externo!";
    }
}