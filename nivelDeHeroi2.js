// 1. Importa o módulo 'readline' para lidar com entrada e saída do console.
const readline = require('readline');

// Cria a interface para leitura/escrita no console
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função principal que contém toda a lógica do jogo
function iniciarDesafio() {
    console.log("-----------------------------------------");
    console.log("     👑 Desafio de Nível Interativo ⚔️    ");
    console.log("-----------------------------------------");

    // 2. Primeira pergunta: Qual o nome do Herói?
    rl.question("Vilão: Quem está aí? Diga seu nome, Herói! \n", (nome) => {
        // Armazena o nome e pede a próxima informação
        
        // 3. Segunda pergunta: Qual a XP do Herói?
        rl.question("Vilão: E qual o nível de seu poder? Diga sua XP! \n", (xpInput) => {
            
            // Converte a XP de string (entrada do usuário) para número (requisito do desafio)
            const xp = parseInt(xpInput);
            let nivel = ""; 
            let respostaVilao = ""; // Nova variável para a resposta do vilão

            // 4. Estrutura de Decisão 1: Classificação de Nível (Requisito original)
            if (xp < 1000) {
                nivel = "Ferro";
            } else if (xp >= 1001 && xp <= 2000) {
                nivel = "Bronze";
            } else if (xp >= 2001 && xp <= 5000) {
                nivel = "Prata";
            } else if (xp >= 5001 && xp <= 7000) {
                nivel = "Ouro";
            } else if (xp >= 7001 && xp <= 8000) {
                nivel = "Platina";
            } else if (xp >= 8001 && xp <= 9000) {
                nivel = "Ascendente";
            } else if (xp >= 9001 && xp <= 10000) {
                nivel = "Imortal";
            } else if (xp >= 10001) {
                nivel = "Radiante";
            } else {
                // Caso o usuário digite um valor não numérico ou zero/negativo
                nivel = "Desconhecido"; 
            }

            // 5. Estrutura de Decisão 2: Resposta do Vilão (Nova Funcionalidade)
            
            // Usaremos 'switch' (outra estrutura de decisão) para mostrar uma alternativa ao if/else if.
            switch (nivel) {
                case "Ferro":
                case "Bronze":
                case "Prata":
                case "Ouro":
                    respostaVilao = `Você é fraco, ${nome}. Veio encontrar a derrota!`;
                    break;
                case "Platina":
                case "Ascendente":
                    respostaVilao = `É uma honra! ${nome}, um oponente digno!`;
                    break;
                case "Imortal":
                case "Radiante":
                    respostaVilao = `Eu me curvo à vossa força, ${nome}.`;
                    break;
                default:
                    respostaVilao = "Você não pertence a este reino. Vá embora!";
            }


            // 6. Saída - Mensagem Final do Desafio Original
            console.log("\n--- Resultado da Classificação ---");
            console.log(`O Herói de nome **${nome}** está no nível de **${nivel}**`);
            
            // 7. Saída - A Reação do Vilão
            console.log(`\nVilão: ${respostaVilao}`);
            console.log("-----------------------------------------");

            // Fecha a interface de leitura
            rl.close();
        });
    });
}

// Inicia o programa
iniciarDesafio();