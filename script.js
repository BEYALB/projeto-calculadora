function adicionarCaracter(caracter){
  const valorInput=document.querySelector('.display').value
    document.querySelector('.display').value=valorInput+caracter
    // concatenando valor com caracatere
    //tipo o valor que tem display tipo primeiro foi digitado 77 foi guardadado na variavel valor 
    //agora eu pego ese valor e concateno com carater que vai ser digitado 
    //tipo tinha 77 con a concatenaçao com caraceter teras 7777
//   console.log(valorInput)
}

function limparTela(){
    //pegando o valor do input de cima
    //e depois vai zerar 
    document.querySelector('.display').value=''
}
function calcular(){
    //pegando os valores que estao dentro de input
    //exemplo 77+3 tudo foi pegado
    const valorInput=document.querySelector('.display').value

    document.querySelector(' .display').value=eval(valorInput)
    //eval pega codigo e tenta fazer isso funcionalidade de js
}

function inverte(){
    const valorInput=document.querySelector('.display').value

    document.querySelector('.display').value=valorInput*-1
}

function bemvinda(){
    let nome=window.prompt('Qual é o seu nome?')
    window.alert(`Ola, ${nome}! seu nome e lindo \n poder usar a calculadora a vontade :) `)
    botao.style.display = "none";
}