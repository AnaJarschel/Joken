// ======================================================
// JO KEN PO
// ======================================================
const choices = document.querySelectorAll('.choice');
const jokenpoResult = document.getElementById('jokenpoResult');
let jokenpoBloqueado = false;

const emojis = { pedra: '🪨', papel: '📄', tesoura: '✂️' };

choices.forEach(button => {
    button.addEventListener('click', () => {
        if (!jokenpoBloqueado) jogarJoKenPo(button.dataset.choice);
    });
});

function jogarJoKenPo(jogador) {
    jokenpoBloqueado = true;
    choices.forEach(button => button.disabled = true);

    // Telinha do PC processando a resposta.
    jokenpoResult.className = 'jokenpo-result processing';
    jokenpoResult.innerHTML = `
        <div class="processing-pc">
            <div class="pc">
                <div class="monitor">
                    <div class="screen">
                        🤖
                        <span class="loading-dots"><span>.</span><span>.</span><span>.</span></span>
                    </div>
                </div>
                <div class="monitor-base"></div>
                <div class="keyboard"></div>
            </div>
            <div class="process-text">PROCESSANDO RESPOSTA...</div>
        </div>`;

    setTimeout(() => {
        const opcoes = ['pedra', 'papel', 'tesoura'];
        const computador = opcoes[Math.floor(Math.random() * 3)];
        let mensagem;
        let classe;

        if (jogador === computador) {
            mensagem = 'EMPATE!';
            classe = 'draw';
        } else if (
            (jogador === 'pedra' && computador === 'tesoura') ||
            (jogador === 'papel' && computador === 'pedra') ||
            (jogador === 'tesoura' && computador === 'papel')
        ) {
            mensagem = 'VOCÊ VENCEU! 🎉';
            classe = 'win';
        } else {
            mensagem = 'VOCÊ PERDEU!';
            classe = 'lose';
        }

        // O resultado entra com brilho/efeito de destaque.
        jokenpoResult.className = `jokenpo-result ${classe}`;
        jokenpoResult.innerHTML = `
            <div>
                <div style="font-size:2.5rem;margin-bottom:8px">
                    ${emojis[jogador]} VS ${emojis[computador]}
                </div>
                <strong>Você escolheu ${jogador}.</strong><br>
                <span>O computador escolheu ${computador}.</span><br><br>
                <strong style="font-size:1.3rem">${mensagem}</strong>
            </div>`;

        jokenpoBloqueado = false;
        choices.forEach(button => button.disabled = false);
    }, 1000);
}

// ======================================================
// JOGO DO CLIQUE RÁPIDO
// ======================================================
const startClick = document.getElementById('startClick');
const countdown = document.getElementById('countdown');
const clickStatus = document.getElementById('clickStatus');
const clickTarget = document.getElementById('clickTarget');
const resultModal = document.getElementById('resultModal');
const finalTime = document.getElementById('finalTime');
const playAgain = document.getElementById('playAgain');
const closeModal = document.getElementById('closeModal');

let startTime = 0;
let clickGameActive = false;
let countdownTimer = null;

startClick.addEventListener('click', iniciarCliqueRapido);

function iniciarCliqueRapido() {
    if (clickGameActive) return;

    clearInterval(countdownTimer);
    clickTarget.classList.remove('visible');
    startClick.style.display = 'none';
    clickStatus.textContent = 'Prepare-se...';
    countdown.classList.remove('go');

    let numero = 3;
    countdown.textContent = numero;

    countdownTimer = setInterval(() => {
        numero--;
        if (numero > 0) {
            countdown.textContent = numero;
        } else {
            clearInterval(countdownTimer);
            iniciarPartida();
        }
    }, 1000);
}

function iniciarPartida() {
    clickGameActive = true;
    countdown.textContent = 'GO!';
    countdown.classList.add('go');
    clickStatus.textContent = 'CLIQUE NO ALVO!';

    setTimeout(() => {
        if (!clickGameActive) return;
        countdown.textContent = '';
        posicionarAlvo();
        clickTarget.classList.add('visible');
        startTime = performance.now();
    }, 450);
}

clickTarget.addEventListener('click', finalizarCliqueRapido);

function finalizarCliqueRapido() {
    if (!clickGameActive) return;

    const tempo = (performance.now() - startTime) / 1000;
    clickGameActive = false;
    clickTarget.classList.remove('visible');
    finalTime.textContent = `${tempo.toFixed(3)}s`;
    resultModal.classList.add('show');
}

function posicionarAlvo() {
    const area = document.querySelector('.click-area');
    const tamanho = 125;
    const margem = 15;
    const x = margem + Math.random() * Math.max(1, area.clientWidth - tamanho - margem * 2);
    const y = margem + Math.random() * Math.max(1, area.clientHeight - tamanho - margem * 2);
    clickTarget.style.left = `${x}px`;
    clickTarget.style.top = `${y}px`;
}

function resetClique() {
    clearInterval(countdownTimer);
    clickGameActive = false;
    clickTarget.classList.remove('visible');
    resultModal.classList.remove('show');
    countdown.classList.remove('go');
    countdown.textContent = '—';
    clickStatus.textContent = 'Pronto para testar seus reflexos?';
    startClick.style.display = 'inline-block';
}

playAgain.addEventListener('click', () => {
    resultModal.classList.remove('show');
    iniciarCliqueRapido();
});

closeModal.addEventListener('click', resetClique);

resultModal.addEventListener('click', event => {
    if (event.target === resultModal) resetClique();
}); 