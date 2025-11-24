// primeiro passo: declarando Variáveis
const herois = [
    { nome: "Arqueiro Sombrio", xp: 500 },     // Ferro
    { nome: "Guerreiro Brilhante", xp: 1500 }, // Bronze
    { nome: "Mago Veloz", xp: 3500 },          // Prata
    { nome: "Paladino da Luz", xp: 6000 },     // Ouro
    { nome: "Ninja Fantasma", xp: 7500 },      // Platina
    { nome: "Feiticeira Astral", xp: 8500 },   // Ascendente
    { nome: "Dragão Supremo", xp: 9500 },      // Imortal
    { nome: "Criatura Divina", xp: 10001 }     // Radiante
];

// segundo passo: Utilizar Laços de Repetição
for (const heroi of herois) {
    // Variáveis que armazenam o nome e a XP do herói atual
    const nome = heroi.nome;
    const xp = heroi.xp;
    let nivel = ""; // Variável para armazenar o nível

    // terceiro passo: Utilizar Estruturas de Decisões e Operadores
    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        // quarto passo: Utilizar Operadores (&&)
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
    } 

    // sexto passo: Saída - Exibir a mensagem final
    console.log(`O Herói de nome **${nome}** está no nível de **${nivel}**`);
}