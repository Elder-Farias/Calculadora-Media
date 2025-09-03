const readline = require("readline");
const notas = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function pergunta(questao) {
    return new Promise ((resolve) => {
        notas.question((questao), (resposta) => {
            resolve(resposta);
        });
    });
};

async function inputNotas() {
    const nota1 = await pergunta("Digite a primeira nota: ");
    const nota2 = await pergunta("Digite a segunda nota: ");
    const nota3 = await pergunta("Digite a terceira nota: ");
    const nota4 = await pergunta("Digite a quarta nota: ");

    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);
    const n3 = parseFloat(nota3);
    const n4 = parseFloat(nota4);

    if (n1 > 10 || n2 > 10 || n3 > 10 || n4 > 10 || n1 < 0 || n2 < 0 || n3 < 0 || 
        n4 < 0 || isNaN(n1) || isNaN(n2) || isNaN(n3) || isNaN(n4)) {
        console.log("Por favor, insira notas válidas entre 0 e 10 e não será aceito texto.");
        console.log("Digite as notas novamente.");
        console.log();
        return inputNotas();
    } else {
        calcMedia(n1, n2, n3, n4);
    }
}

function calcMedia(n1, n2, n3, n4) {
    let media = (n1 + n2 + n3 + n4)/ 4;
    console.log(`A média é: ${media}`);
    
    if (media >= 7) {
        console.log("Parabéns, você foi aprovado!");
    } else {
        console.log("Infelizmente, você foi reprovado.");
    }
    notas.close();
}

inputNotas();