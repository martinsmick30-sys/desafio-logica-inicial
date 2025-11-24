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
