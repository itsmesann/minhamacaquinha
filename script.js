// ========================================================
// SISTEMAS DE ENGENHARIA AVANÇADA E FEITIÇOS FINAIS
// ========================================================

window.addEventListener('load', () => {
    setTimeout(() => {
        const preloaderText = document.getElementById('preloader-text');
        const startBtn = document.getElementById('start-btn');
        if(preloaderText) {
            preloaderText.innerText = "Conexão Estabelecida. Correspondência Pronta.";
            preloaderText.style.color = "var(--gold)";
        }
        if(startBtn) startBtn.style.display = 'inline-block';
    }, 2000);
});

let isPlaying = false;
const audio = document.getElementById('bg-music');

function fadeAudio(play) {
    if(!audio) return;
    if (play) {
        audio.volume = 0;
        audio.play().catch(e => console.log(e));
        let vol = 0;
        const fade = setInterval(() => {
            if (vol < 0.9) { vol += 0.05; audio.volume = vol; } 
            else { audio.volume = 1; clearInterval(fade); }
        }, 100);
    } else {
        let vol = audio.volume;
        const fade = setInterval(() => {
            if (vol > 0.1) { vol -= 0.05; audio.volume = vol; } 
            else { audio.pause(); audio.volume = 1; clearInterval(fade); }
        }, 80);
    }
}

const startBtn = document.getElementById('start-btn');
if(startBtn) {
    startBtn.addEventListener('click', () => {
        const preloader = document.getElementById('preloader');
        if(preloader) preloader.style.opacity = '0'; 
        
        fadeAudio(true);
        isPlaying = true;
        
        const playBtn = document.querySelector('.play-btn');
        const musicInfo = document.querySelector('.music-info');
        const playerBtn = document.getElementById('player-btn');
        
        if(playBtn) {
            playBtn.innerHTML = '❚❚';
            playBtn.style.paddingLeft = '0';
        }
        if(musicInfo) musicInfo.innerText = 'Conexão Alouette...';
        if(playerBtn) playerBtn.classList.add('playing'); 

        setTimeout(() => { if(preloader) preloader.style.display = 'none'; }, 1500);

        setTimeout(() => {
            const glow = document.querySelector('.mouse-glow');
            if(glow) glow.style.opacity = '1';
        }, 500);
    });
}

const glow = document.createElement('div');
glow.classList.add('mouse-glow');
document.body.appendChild(glow);

window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';

    if(Math.random() > 0.8) {
        const dust = document.createElement('div');
        dust.classList.add('gold-dust');
        dust.style.left = e.clientX + 'px';
        dust.style.top = (e.clientY + 15) + 'px';
        dust.style.width = dust.style.height = (Math.random() * 3 + 1) + 'px';
        document.body.appendChild(dust);
        setTimeout(() => dust.remove(), 1000);
    }
});

const playerBtn = document.getElementById('player-btn');
if(playerBtn) {
    playerBtn.addEventListener('click', () => {
        const playBtn = document.querySelector('.play-btn');
        const musicInfo = document.querySelector('.music-info');
        
        if (isPlaying) {
            fadeAudio(false);
            if(playBtn) { playBtn.innerHTML = '▶'; playBtn.style.paddingLeft = '3px'; }
            if(musicInfo) musicInfo.innerText = 'Tocar Trilha Sonora';
            playerBtn.classList.remove('playing');
        } else {
            fadeAudio(true);
            if(playBtn) { playBtn.innerHTML = '❚❚'; playBtn.style.paddingLeft = '0'; }
            if(musicInfo) musicInfo.innerText = 'Conexão Alouette...';
            playerBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
}

/* ========================================================
   CORREÇÃO DE BUGS DE CELULAR (TRAVA DE PC)
   ======================================================== */
if (window.innerWidth > 768) {
    const magneticElements = document.querySelectorAll('#start-btn, .music-player');
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0px, 0px) scale(1)`;
        });
    });

    const cards = document.querySelectorAll('.polaroid, .memory-card, .cat-polaroid');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15; 
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.transition = 'none';
            card.style.zIndex = '50';

            const glare = card.querySelector('.glare');
            if (glare) {
                glare.style.transform = `translateX(${rotateY * 3}%) translateY(${rotateX * 3}%)`;
                glare.style.opacity = '1';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = ''; 
            card.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            card.style.zIndex = '';
            const glare = card.querySelector('.glare');
            if (glare) glare.style.opacity = '0';
        });
    });
}

const letrasMagicas = ['A', 'e', 'I', 'O', 'u', 'R', 'Y', 'w', 'k', '&', '?', 'O', 'l', 'i'];
function createMagic() {
    const spark = document.createElement('div');
    spark.classList.add('spark');
    spark.style.left = Math.random() * 100 + 'vw';
    const durationSpark = Math.random() * 6 + 4;
    spark.style.animationDuration = durationSpark + 's';
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), durationSpark * 1000);

    if (Math.random() > 0.7) {
        const letter = document.createElement('div');
        letter.classList.add('floating-letter');
        letter.innerText = letrasMagicas[Math.floor(Math.random() * letrasMagicas.length)];
        letter.style.left = Math.random() * 100 + 'vw';
        const durationLetter = Math.random() * 8 + 6;
        letter.style.animationDuration = durationLetter + 's';
        document.body.appendChild(letter);
        setTimeout(() => letter.remove(), durationLetter * 1000);
    }
}
setInterval(createMagic, 200);

const envelopes = document.querySelectorAll('.envelope-card');
envelopes.forEach(envelope => {
    envelope.addEventListener('click', () => {
        envelope.classList.toggle('flipped');
    });
});

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    
    reveals.forEach((reveal) => {
        const elementTop = reveal.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            reveal.classList.add('active');
            if(window.innerWidth > 768) {
                if(reveal.classList.contains('iris')) reveal.style.transform = "translateX(0) rotate(-6deg) translateY(20px)";
                if(reveal.classList.contains('roman')) reveal.style.transform = "translateX(0) rotate(7deg) translateY(-20px)";
            }
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = 0;
    if(height > 0) scrolled = (winScroll / height) * 100;
    const progress = document.getElementById('scroll-progress');
    if(progress) progress.style.width = scrolled + '%';

    const scrolledY = window.scrollY;
    const heroBg = document.getElementById('hero-bg');
    if (heroBg) heroBg.style.transform = `translateY(${scrolledY * 0.4}px)`;
});

if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const cards = document.querySelectorAll('.polaroid, .memory-card, .cat-polaroid, .envelope-card');
        const xAxis = (e.clientX / window.innerWidth) - 0.5;
        const yAxis = (e.clientY / window.innerHeight) - 0.5;
        
        cards.forEach(card => {
            const shadowX = xAxis * -40; 
            const shadowY = yAxis * -40;
            card.style.boxShadow = `${shadowX}px ${shadowY}px 30px rgba(0,0,0,0.8)`;
        });

        const bgTexture = document.querySelector('.overlay-texture');
        const moveX = (e.clientX - window.innerWidth / 2) / 40;
        const moveY = (e.clientY - window.innerHeight / 2) / 40;
        if (bgTexture) bgTexture.style.transform = `translate(${-moveX}px, ${-moveY}px)`;
    });
}

const customMenu = document.getElementById('custom-context-menu');
document.addEventListener('contextmenu', (e) => {
    e.preventDefault(); 
    if(customMenu) {
        customMenu.style.left = `${e.clientX}px`;
        customMenu.style.top = `${e.clientY}px`;
        customMenu.classList.add('show');
    }
});
document.addEventListener('click', () => {
    if(customMenu && customMenu.classList.contains('show')) customMenu.classList.remove('show');
});

const hackerTitle = document.querySelector('.hero h1');
if(hackerTitle) {
    const originalText = hackerTitle.innerText;
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*";

    hackerTitle.addEventListener('mouseover', () => {
        let iterations = 0;
        const interval = setInterval(() => {
            hackerTitle.innerText = hackerTitle.innerText.split("")
                .map((letter, index) => {
                    if(index < iterations) return originalText[index];
                    return letters[Math.floor(Math.random() * 34)];
                }).join("");
                
            if(iterations >= originalText.length) clearInterval(interval);
            iterations += 1 / 3; 
        }, 30);
    });
}

let pressedKeys = "";
const secretWord = "yasmin"; 

window.addEventListener('keydown', (e) => {
    if(!e.key) return;
    pressedKeys += e.key.toLowerCase();
    if (pressedKeys.length > secretWord.length) {
        pressedKeys = pressedKeys.substr(pressedKeys.length - secretWord.length);
    }
    
    if (pressedKeys === secretWord) {
        const sfxTypewriter = document.getElementById('sfx-typewriter');
        if(sfxTypewriter) { sfxTypewriter.currentTime = 0; sfxTypewriter.play().catch(()=>{}); setTimeout(()=>sfxTypewriter.pause(), 1500); }
        document.body.style.animation = "shake 0.5s";
        setTimeout(() => document.body.style.animation = "", 500);
        
        const easterEgg = document.getElementById('secret-easter-egg');
        if(easterEgg) easterEgg.classList.add('revealed');
        pressedKeys = ""; 
    }
});

const closeSecret = document.getElementById('close-secret');
if(closeSecret) {
    closeSecret.addEventListener('click', () => {
        const easterEgg = document.getElementById('secret-easter-egg');
        if(easterEgg) easterEgg.classList.remove('revealed');
    });
}

const tituloOriginal = document.title;
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        document.title = "💌 Volte, minha correspondente...";
    } else {
        document.title = "✨ Sua carta te aguarda!";
        setTimeout(() => { document.title = tituloOriginal; }, 2500);
    }
});

/* ========================================================
   RELÓGIO DE OATH, CARTA E A CHUVA DE LUZ
   ======================================================== */
const horaAtual = new Date().getHours();
let saudacaoTemporal = "Bom dia";
if (horaAtual >= 12 && horaAtual < 18) saudacaoTemporal = "Boa tarde!";
else if (horaAtual >= 18 && horaAtual < 24) saudacaoTemporal = "Boa noite!";
else if (horaAtual >= 6 && horaAtual < 10) saudacaoTemporal = "Bom dia!";
else if (horaAtual >= 0 && horaAtual < 6) saudacaoTemporal = "Boa noite!";

const textoParaYasmin = `${saudacaoTemporal}, minha macaquinha,\n\nEm um mundo onde as coisas parecem estar sempre em guerra lá fora, encontrar você foi como receber uma carta mágica por baixo da porta no meio da madrugada.\n\nA Gazeta de Oath pode noticiar a trégua entre os deuses, mas a minha verdadeira paz eu encontrei nos seus áudios, nas nossas piadas, na sua risada e em cada detalhe que faz você ser exatamente quem você é.\n\nNós podemos não usar máquinas de escrever encantadas, mas eu sempre faço o impossível. Não importa as batalhas que a vida coloque na nossa frente, eu escolho lutar todas elas se for pra ter você como minha correspondente no final do dia.\n\nObrigado por ser a minha Iris. Obrigado por ser quem você é!\n\nSempre aqui,\nOli.`;

let i = 0;
const velocidade = 60; 
let jaDigitou = false;
const sfxTypewriter = document.getElementById('sfx-typewriter'); 

function dispararChuvaDeLuz() {
    for(let j = 0; j < 80; j++) {
        setTimeout(() => {
            const drop = document.createElement('div');
            drop.classList.add('gold-drop');
            drop.style.left = (Math.random() * 100) + 'vw';
            drop.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
            document.body.appendChild(drop);
            setTimeout(() => drop.remove(), 4000);
        }, Math.random() * 3000); 
    }
}

function digitar() {
    if (i === 0 && sfxTypewriter) sfxTypewriter.play().catch(()=>{}); 
    
    if (i < textoParaYasmin.length) {
        const char = textoParaYasmin.charAt(i);
        const textoMagico = document.getElementById("texto-magico");
        if(textoMagico) {
            if (char === '\n') {
                textoMagico.innerHTML += "<br>";
            } else {
                textoMagico.innerHTML += char;
            }
        }
        i++;
        let variacao = Math.random() * 35;
        setTimeout(digitar, velocidade + variacao);
    } else {
        const cursorId = document.getElementById('cursor-id');
        if(cursorId) cursorId.style.display = 'none';
        if(sfxTypewriter) sfxTypewriter.pause(); 
        
        // A CHUVA DE LUZ É DISPARADA AQUI!
        dispararChuvaDeLuz();
    }
}

const observadorCarta = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !jaDigitou) {
            jaDigitou = true;
            setTimeout(digitar, 1000);
        }
    });
}, { threshold: 0.5 });

const areaCarta = document.getElementById('area-carta');
if(areaCarta) observadorCarta.observe(areaCarta);