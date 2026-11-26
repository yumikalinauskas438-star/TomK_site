document.addEventListener('DOMContentLoaded', () => {
    // Alternância de Abas (Navegação)
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            button.classList.add('active');
            const targetId = button.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    // Gerador de Efeitos Sonoros via Web Audio API
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playSoundEffect(type) {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        if (type === 'click') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.08);
            gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
        } else if (type === 'guitar') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.3);
            gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.3);
        }
    }

    // Elementos e Animações do Personagem no Palco
    const character = document.getElementById('tom-character');
    const btnWalk = document.getElementById('btn-walk');
    const btnCrouch = document.getElementById('btn-crouch');
    const btnVoice = document.getElementById('btn-voice');
    const subtitle = document.getElementById('subtitle');
    
    const subEn = document.querySelector('.sub-en');
    const subPt = document.querySelector('.sub-pt');

    let isWalking = false;
    let isCrouching = false;

    // Carrega o áudio com o nome simplificado (sem espaços nem parênteses)
    const tomAudio = new Audio('tom.mp3');

    // Legenda correspondente ao áudio
    const voiceQuote = {
        en: "My little princess, it's time to wake up and eat breakfast, so you won't get hungry during the day. I love you so much, remember that princess",
        pt: "Minha pequena princesa, é hora de acordar e tomar café da manhã, para você não ficar com fome durante o dia. Eu te amo tanto, lembre-se disso, princesa."
    };

    if (btnWalk && character) {
        btnWalk.addEventListener('click', () => {
            playSoundEffect('click');
            
            isWalking = !isWalking;
            if (isWalking) {
                isCrouching = false;
                if (btnCrouch) btnCrouch.classList.remove('active');
                character.classList.remove('idle', 'crouching');
                character.classList.add('walking');
                btnWalk.classList.add('active');
                subtitle.textContent = "Tom está a caminhar pelo palco...";
            } else {
                character.classList.remove('walking');
                character.classList.add('idle');
                btnWalk.classList.remove('active');
                subtitle.textContent = "Tom parou no centro.";
            }
        });
    }

    if (btnCrouch && character) {
        btnCrouch.addEventListener('click', () => {
            playSoundEffect('guitar');

            isCrouching = !isCrouching;
            if (isCrouching) {
                isWalking = false;
                if (btnWalk) btnWalk.classList.remove('active');
                character.classList.remove('idle', 'walking');
                character.classList.add('crouching');
                btnCrouch.classList.add('active');
                subtitle.textContent = "Modo Riff: agachado a mandar um solo pesado!";
            } else {
                character.classList.remove('crouching');
                character.classList.add('idle');
                btnCrouch.classList.remove('active');
                subtitle.textContent = "Tom voltou à postura normal.";
            }
        });
    }

    if (btnVoice) {
        btnVoice.addEventListener('click', () => {
            // Atualiza as legendas na tela
            if (subEn && subPt) {
                subEn.textContent = `"${voiceQuote.en}"`;
                subPt.textContent = `"${voiceQuote.pt}"`;
            }

            // Reproduz o ficheiro de áudio
            tomAudio.pause();
            tomAudio.currentTime = 0;
            tomAudio.play().then(() => {
                subtitle.textContent = "A reproduzir o áudio do Tom...";
            }).catch((error) => {
                console.error("Erro ao reproduzir áudio:", error);
                subtitle.textContent = "Erro: verifica se o ficheiro 'tom.mp3' está na mesma pasta.";
            });
        });

        tomAudio.addEventListener('ended', () => {
            subtitle.textContent = "Tom terminou de falar.";
        });
    }

    // Interatividade dos Flashcards
    const flashcards = document.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', () => {
            playSoundEffect('click');
            card.classList.toggle('flipped');
        });
    });
});