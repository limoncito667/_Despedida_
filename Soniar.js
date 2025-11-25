
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Música para subtítulos
const audio = new Audio('Liana Flores.mp3');
audio.preload = 'auto';
audio.loop = false;

let moonSwaying = false;
let moonSwayAmplitude = 12; // píxeles de desplazamiento horizontal
let moonSwaySpeed = 0.02; // velocidad de oscilación


function iniciarSubtitulosYAudio() {
    if (subtitulosIniciados) return;
    subtitulosIniciados = true;
    versoActual = 0;
    try {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(err => {
                console.warn('No se pudo reproducir el audio automáticamente:', err);
            });
        }
    } catch (err) {
        console.warn('Error al intentar reproducir audio:', err);
    }
    mostrarVerso();
}

// Poema dividido en versos
const poema = [
"Largo es tu camino,",
"y estrecha su salida;",
"aun cuando la noche sea oscura,",
"que tu sendero permanezca iluminado,",
"Dae-yong, te deseo lo mejor en tu largo camino,",
"eres perseverante y educado,",
"amable y alegre,",
"en mis 20 años de vida pocas veces conocí a alguien así,",
"eres grandioso,",
"sigue firme y constante,",
"no olvides los recuerdos que hiciste en Bolivia,",

" No temas, porque yo estoy contigo;",
"no desmayes, porque yo soy tu Dios que te esfuerzo;",
"siempre te ayudaré,",
"siempre te sustentaré",
"con la diestra de mi justicia.",
"Isaías 41:10",

"Quizá un día,",
"cuando los caminos se crucen de nuevo,",
"recordemos este tiempo,",
"esta tierra,",
"Y los partidos de wally que jugamos,",
"y todo lo que vivimos aquí.",
"Y si la distancia pesa,",
"recuerda:",

"Todo lo puedo en Cristo",
"que me fortalece.",
"Filipenses 4:13",

"Que la luz de los padres verdaderos",
"te guíe sin titubeos,",
"y que la esperanza",
"sea siempre tu compañera",
"en cada paso del viaje.",
"Con cariño,",
"ATT: Alex Mauricio Claros Limon",
"IG:LIMONCITO667"
];
let versoActual = 0;
const subtitulos = document.getElementById('subtitulos');
if (subtitulos) {
    subtitulos.style.color = '#ffffffff'; // color negro
}

// Elementos animados
const petalos = [];
const lunas = [];
const flores = [];

function randomColor() {
    const colors = ['#ffe6f7', '#f7cac9', '#fff', '#e0c3fc', '#b5ead7'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function crearPetalo() {
    return {
        x: Math.random() * canvas.width,
        y: -20,
        r: 8 + Math.random() * 8,
        speed: 1 + Math.random() * 2,
        angle: Math.random() * Math.PI * 2,
        color: randomColor(),
        drift: (Math.random() - 0.5) * 1.5
    };
}
function crearLuna() {
    return {
        x: Math.random() * canvas.width,
        y: 40 + Math.random() * 80,
        r: 30 + Math.random() * 20,
        phase: Math.random(),
        opacity: 0.7 + Math.random() * 0.3
    };
}
function crearFlor() {
    return {
        x: Math.random() * canvas.width,
        y: canvas.height - 80 - Math.random() * 120,
        r: 18 + Math.random() * 12,
        color: randomColor(),
        opacity: 0.7 + Math.random() * 0.3,
        angle: 0,
        spin: (Math.random() - 0.5) * 0.008,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.5
    };
}


lunas.length = 0;
lunas.push({
    x: canvas.width / 2,
    y: canvas.height * 0.22,
    r: Math.min(canvas.width, canvas.height) * 0.13,
    phase: 0.1,
    opacity: 0.9
    , isMain: true,
    swayPhase: 0
});
for (let i = 0; i < 5; i++) {
    let flor = crearFlor();
    flor.angle = Math.random() * Math.PI * 2;
    flor.spin = (Math.random() - 0.5) * 0.008; 
    flores.push(flor);
}

function dibujarPetalo(p) {
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.r, p.r / 2, p.angle, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowColor = '#fff';
    ctx.shadowBlur = 16;
    ctx.fill();
    ctx.restore();
}
function dibujarLuna(l) {
    ctx.save();
    ctx.globalAlpha = l.opacity;
    ctx.beginPath();
    ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
    ctx.fillStyle = '#f7f6e7';
    ctx.shadowColor = '#fff';
    ctx.shadowBlur = 30;
    ctx.fill();
    // Fase lunar
    ctx.globalAlpha = l.opacity * 0.7;
    ctx.beginPath();
    ctx.arc(l.x + l.r * l.phase * 0.7, l.y, l.r * 0.8, 0, Math.PI * 2);
    ctx.fillStyle = '#16213e';
    ctx.fill();
    ctx.restore();
}
function dibujarFlor(f) {
    ctx.save();
    ctx.globalAlpha = f.opacity;
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);

    let grad = ctx.createRadialGradient(0, 0, f.r/6, 0, 0, f.r/2);
    grad.addColorStop(0, '#fffbe6');
    grad.addColorStop(1, f.color);
    ctx.beginPath();
    ctx.arc(0, 0, f.r / 2.8, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.shadowColor = f.color;
    ctx.shadowBlur = 18;
    ctx.fill();

    for (let i = 0; i < 7; i++) {
        ctx.save();
        ctx.beginPath();
        let angle = i * Math.PI / 3.5;
        let px = Math.cos(angle) * f.r;
        let py = Math.sin(angle) * f.r;
        ctx.ellipse(px, py, f.r / 2.1, f.r / 3.2, angle, 0, Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.shadowColor = '#fff';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fffbe6';
        ctx.stroke();
        ctx.restore();
    }
    ctx.restore();
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Actualizar posición/temblor de la luna principal si corresponde
    lunas.forEach(l => {
        if (l.isMain && moonSwaying) {
            const targetY = canvas.height * 0.5;
            l.y += (targetY - l.y) * 0.03;
            l.swayPhase = (l.swayPhase || 0) + moonSwaySpeed;
            l.x = canvas.width / 2 + Math.sin(l.swayPhase) * moonSwayAmplitude;
        }
    });

    lunas.forEach(dibujarLuna);

    flores.forEach(f => {
        dibujarFlor(f);
        f.angle += f.spin;
        f.x += f.vx;
        f.y += f.vy;

        if (f.x < f.r) { f.x = f.r; f.vx *= -1; }
        if (f.x > canvas.width - f.r) { f.x = canvas.width - f.r; f.vx *= -1; }
        if (f.y < f.r) { f.y = f.r; f.vy *= -1; }
        if (f.y > canvas.height - f.r) { f.y = canvas.height - f.r; f.vy *= -1; }
    });

    if (Math.random() < 0.08) petalos.push(crearPetalo());
    petalos.forEach((p, i) => {
        p.y += p.speed;
        p.x += p.drift;
        p.angle += 0.01 * p.drift;
        dibujarPetalo(p);
        if (p.y > canvas.height + 20) petalos.splice(i, 1);
    });
    requestAnimationFrame(animar);
}
animar();


let subtitulosIniciados = false;
function mostrarVerso() {
    subtitulos.style.opacity = 0;
    setTimeout(() => {
        subtitulos.textContent = poema[versoActual];
        subtitulos.style.opacity = 1;
        versoActual++;
        if (versoActual < poema.length) {
            setTimeout(() => {
                subtitulos.style.opacity = 0;
                setTimeout(mostrarVerso, 600);
            }, 2600);
        } else {
            setTimeout(() => { subtitulos.style.opacity = 0; }, 3200);
            try {
                moonSwaying = true;
                moonSwayAmplitude = Math.max(8, Math.min(24, canvas.width * 0.012));
            } catch (e) { }
            try {
                if (typeof playButton !== 'undefined' && playButton) {
                    playButton.disabled = false;
                    playButton.textContent = 'Reproducir';
                }
            } catch (e) { }
        }
    }, 300);
}

window.addEventListener('keydown', function(e) {
    if (e.key === 'x' || e.key === 'X') {
        iniciarSubtitulosYAudio();
    }
});

window.iniciarSubtitulosYAudio = iniciarSubtitulosYAudio;

const playButton = document.getElementById('playButton');
if (playButton) {
    playButton.addEventListener('click', () => {
        iniciarSubtitulosYAudio();
        playButton.disabled = true;
        playButton.textContent = 'Reproduciendo...';
    });
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
