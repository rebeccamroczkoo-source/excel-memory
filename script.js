
const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const game = document.getElementById("game");

const attemptsDisplay = document.getElementById("attempts");
const matchesDisplay = document.getElementById("matches");
const victoryScreen = document.getElementById("victoryScreen");
const victoryMessage = document.getElementById("victoryMessage");

const levels = [
    [
        ["=SOMA(A1:A5)", "Soma os valores de A1 até A5"],
        ["=MÉDIA(A1:A5)", "Calcula a média dos valores"],
        ["=MÁXIMO(A1:A5)", "Encontra o maior valor"],
        ["=MÍNIMO(A1:A5)", "Encontra o menor valor"],
        ["=CONT.NÚM(A1:A5)", "Conta as células com números"],
        ["=SE(A1>=7;\"Aprovado\";\"Reprovado\")", "Verifica uma condição"],
        ["=CONT.SE(A1:A10;\">10\")", "Conta valores maiores que 10"],
        ["=SOMASE(A1:A10;\">10\";B1:B10)", "Soma valores que atendem a um critério"]
    ],
    [
        ["=HOJE()", "Mostra a data atual"],
        ["=AGORA()", "Mostra data e hora atuais"],
        ["=ABS(-10)", "Retorna o valor absoluto"],
        ["=RAIZ(25)", "Calcula a raiz quadrada"],
        ["=CONCAT(A1;B1)", "Junta textos de células"],
        ["=MAIOR(A1:A10;1)", "Retorna o maior valor"],
        ["=MENOR(A1:A10;1)", "Retorna o menor valor"],
        ["=PROCV(A2;B1:C10;2;FALSO)", "Procura um valor em uma tabela"]
    ]
];

let currentLevel = 0;
let cards = [];
let firstCard = null;
let secondCard = null;
let locked = false;
let attempts = 0;
let matches = 0;

function startGame() {
    if (currentLevel >= levels.length) {
        currentLevel = 0;
    }

    const pairs = levels[currentLevel];

    cards = pairs.flatMap((pair, index) => [
        { text: pair[0], pairId: index },
        { text: pair[1], pairId: index }
    ]);

    cards.sort(() => Math.random() - 0.5);

    firstCard = null;
    secondCard = null;
    locked = false;
    attempts = 0;
    matches = 0;

    attemptsDisplay.textContent = attempts;
    matchesDisplay.textContent = "0/8";

    victoryScreen.classList.add("hidden");
    game.style.display = "grid";
    game.innerHTML = "";

    cards.forEach((item) => {
        const card = document.createElement("button");

        card.classList.add("card", "card-hidden");
        card.textContent = "?";
        card.dataset.pairId = item.pairId;
        card.dataset.text = item.text;

        card.addEventListener("click", () => flipCard(card));

        game.appendChild(card);
    });
}

function flipCard(card) {
    if (
        locked ||
        card.classList.contains("matched") ||
        card === firstCard
    ) {
        return;
    }

    card.textContent = card.dataset.text;
    card.classList.remove("card-hidden");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    attempts++;

    attemptsDisplay.textContent = attempts;

    if (firstCard.dataset.pairId === secondCard.dataset.pairId) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;
        matchesDisplay.textContent = matches + "/8";

        firstCard = null;
        secondCard = null;

        if (matches === levels[currentLevel].length) {
            setTimeout(showVictory, 400);
        }

    } else {
        locked = true;

        setTimeout(() => {
            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard.classList.add("card-hidden");
            secondCard.classList.add("card-hidden");

            firstCard = null;
            secondCard = null;
            locked = false;
        }, 1500);
    }
}

function showVictory() {
    game.style.display = "none";
    victoryScreen.classList.remove("hidden");

    if (currentLevel === levels.length - 1) {
        victoryMessage.textContent =
            "Você concluiu todas as fases do Excel Memory! " +
            "Seu conhecimento sobre Excel está incrível!";

        nextButton.textContent = "JOGAR NOVAMENTE ↻";
    } else {
        victoryMessage.textContent =
            "Você completou a fase " + (currentLevel + 1) +
            "! Encontrou todos os pares. Continue assim!";

        nextButton.textContent = "PRÓXIMA FASE ➜";
    }
}

startButton.addEventListener("click", () => {
    currentLevel = 0;
    startGame();
});

nextButton.addEventListener("click", () => {
    if (currentLevel === levels.length - 1) {
        currentLevel = 0;
    } else {
        currentLevel++;
    }

    startGame();
});
