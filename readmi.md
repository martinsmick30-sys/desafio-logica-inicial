# Desafio 1: Classificador de Nível de Herói (DIO/Santander Bootcamp)

# Objetivo

Este projeto tem como objetivo classificar o nível de um herói com base na sua quantidade de Experiência (XP). O código utiliza variáveis, operadores, estruturas de decisão (`if/else if/else`) e um laço de repetição.

## Tecnologias

- **Linguagem:** JavaScript
- **Ambiente:** Node.js (ou console de navegador)

## Requisitos do Desafio

O código deve ser capaz de receber o nome e a XP do herói e classificá-lo nas seguintes categorias:

| XP (Experiência)        | Nível      |
| :---------------------- | :--------- |
| Menor que 1.000         | Ferro      |
| 1.001 a 2.000           | Bronze     |
| 2.001 a 5.000           | Prata      |
| 5.001 a 7.000           | Ouro       |
| 7.001 a 8.000           | Platina    |
| 8.001 a 9.000           | Ascendente |
| 9.001 a 10.000          | Imortal    |
| Maior ou igual a 10.001 | Radiante   |

## 💻 Versão 1: Implementação Essencial

Esta versão foca em atender aos requisitos do desafio implementado pelo professor Felipe AGUIAR.

### Estrutura do Código:

1.  Um array de objetos (`herois`) armazena os dados de teste (nome e xp).
2.  Um laço de repetição (`for...of`) itera sobre cada herói na lista.
3.  Uma sequência de estruturas de decisão (`if/else if`) define o nível do herói.
4.  A saída é exibida no console para cada herói.

### Como Executar

1.  Salve o código JavaScript (ex: `desafio.js`).
2.  Abra o terminal na pasta do arquivo.
3.  Execute o comando:
    ```bash
    node desafio.js
    ```

## Versão 2: Interação e Narrativa (Node.js)

### Colaboração e Inovação

Já nesta segunda versão, utilizei do apoio da IA Gemini para retirar os dados de entrada e adicionar novas funcionalidades para que o desafio se torne interativo com respostas diferentes dependendo da entrada do usuário.

### Funcionalidades Adicionadas

- **Interatividade com o Usuário:** O código agora solicita o **Nome** e a **XP** do Herói diretamente no terminal (console) usando o módulo nativo `readline` do Node.js.
- **Conversão Segura de Dados:** Utilização da função `parseInt()` para garantir que o XP inserido como texto seja corretamente tratado como um número inteiro nas comparações lógicas.
- **Narrativa de "Vilão":** Implementação de uma segunda estrutura de decisão (`switch`) para criar uma experiência de jogo. A resposta do Vilão muda de acordo com o nível do Herói:

| Nível do Herói               | Resposta do Vilão                                          |
| :--------------------------- | :--------------------------------------------------------- |
| **Ferro** até **Ouro**       | "Você é fraco, [Nome do Herói]. Veio encontrar a derrota!" |
| **Platina** e **Ascendente** | "É uma honra! [Nome do Herói], um oponente digno!"         |
| **Imortal** e **Radiante**   | "Eu me curvo à vossa força, [Nome do Herói]."              |

### Estrutura e Destaques Técnicos

1.  **Módulo `readline`:** Usado para capturar a entrada do usuário.
2.  **Conversão de Dados:** `parseInt()` converte a entrada de texto para número.
3.  **Estruturas de Decisão:** `if/else if` para classificação de nível e `switch` para as respostas do vilão.

### Como Executar (Requer Node.js)

1.  Salve o código JavaScript (ex: `desafio_v2.js`).
2.  Abra o terminal na pasta do arquivo.
3.  Execute o comando:
    ```bash
    node desafio_v2.js
    ```
4.  Siga as instruções do console para inserir o nome e a XP do seu Herói.
