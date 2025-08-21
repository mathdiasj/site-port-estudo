gsap.registerPlugin(ScrollTrigger, ScrollSmoother, TextPlugin); // Incluído TextPlugin aqui

const smoother = ScrollSmoother.create({
    wrapper: '#smooth-wrapper',
    content: '#smooth-content',
    smooth: 1.5,
    effects: true
});

// Scroll suave ao clicar nos links do menu
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            smoother.scrollTo(target, true, "top top");
        }
    });
});

// Animação de entrada das sections
gsap.utils.toArray('.section-animate').forEach(section => {
    gsap.fromTo(section,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Animação de letras nos h2
document.querySelectorAll('h2').forEach(h2 => {
    const text = h2.textContent;
    h2.innerHTML = '';
    text.split('').forEach(char => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.opacity = 0;
        span.style.transform = 'translateY(20px)';
        h2.appendChild(span);
    });
    gsap.to(h2.querySelectorAll('span'), {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
            trigger: h2,
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
});

// Detecta se é um dispositivo touch
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

// Variáveis para o rastro do mouse (declaradas fora do if para serem acessíveis)
const numTrailElements = 20;
const trailElements = [];
const colors = ["#FFFFFF"];

if (!isTouchDevice) {
    // Efeito rastro do mouse (somente para desktop)
    for (let i = 0; i < numTrailElements; i++) {
        const el = document.createElement('div');
        el.classList.add('mouse-trail-element');
        el.style.backgroundColor = colors[0];
        el.style.opacity = (1 - i / numTrailElements).toFixed(2);
        el.style.display = 'none';  // Oculta inicialmente
        document.body.appendChild(el);
        trailElements.push({ el: el, x: 0, y: 0 });
    }

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    window.addEventListener('mousemove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    gsap.ticker.add(() => {
        let x = mouse.x;
        let y = mouse.y;

        trailElements.forEach((trail, i) => {
            trail.x += (x - trail.x) * 0.3;
            trail.y += (y - trail.y) * 0.3;

            gsap.set(trail.el, {
                x: trail.x - 5,
                y: trail.y - 5
            });

            x = trail.x;
            y = trail.y;
        });
    });
}


// Parallax em elementos com .parallax
gsap.utils.toArray(".parallax").forEach(el => {
    gsap.to(el, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
});

// Ícones sociais flutuando
gsap.to(".social-links a", {
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
    duration: 1
});

// Hover animado nas imagens da galeria
gsap.utils.toArray(".logo-item img").forEach(img => {
    img.addEventListener("mouseenter", () => {
        gsap.to(img, { scale: 1.1, rotate: 2, duration: 0.3 });
    });
    img.addEventListener("mouseleave", () => {
        gsap.to(img, { scale: 1, rotate: 0, duration: 0.3 });
    });
});

// Botão de contato pulsante (se houver, não foi encontrado no HTML fornecido)
gsap.to(".btn-contato", {
    scale: 1.05,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
    duration: 1
});

// Parallax no vídeo da hero
gsap.to(".hero-background-video", {
    yPercent: 10,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

// Toggle menu hamburguer
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

const mensagens = [
  "Bem vindo",       // Português
  "Welcome",         // Inglês
  "Bienvenue",       // Francês
  "Willkommen",      // Alemão
  "Bienvenido",      // Espanhol
  "Benvenuto",       // Italiano
  "欢迎",            // Chinês simplificado
  "ようこそ",        // Japonês
  "환영합니다",      // Coreano
  "Добро пожаловать", // Russo
  "Shalom"           // Hebraico (forma informal)
];

const elementoBemVindo = document.querySelector('.bemvindo');

let indice = 0;

function trocarMensagemAnimada() {
    gsap.to(elementoBemVindo, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            elementoBemVindo.textContent = mensagens[indice];
            indice = (indice + 1) % mensagens.length;
            gsap.to(elementoBemVindo, { opacity: 1, duration: 0.5 });
        }
    });
}

// Inicializa com a primeira mensagem e opacity 1
elementoBemVindo.textContent = mensagens[indice];
indice++;

// Troca a mensagem a cada 3 segundos com animação
setInterval(trocarMensagemAnimada, 3000);

console.log("Animações GSAP carregadas com sucesso...");


// CONSOLIDADO: Apenas um event listener para 'load'
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');

    setTimeout(() => {
        preloader.classList.add('hidden');

        // Mostra os elementos do rastro do mouse APENAS SE FOR DESKTOP
        if (!isTouchDevice) {
            trailElements.forEach(trail => {
                trail.el.style.display = 'block';
            });
        }
    }, 2000); // 2 segundos antes de esconder o preloader
});


// Código para o Text Scramble
const tl = gsap.timeline({
  id: "text-scramble",
  defaults: { ease: "none" },
  paused: true // Inicia pausado, será reproduzido após o preloader
});

const cursorTl = gsap.timeline({ repeat: -1 });

gsap.set("#scramble-text-original", {
  opacity: 0
});

cursorTl
  .to("#scramble-cursor", {
    opacity: 0,
    duration: 0.5,
    ease: "none",
    delay: 0.2
  })
  .to("#scramble-cursor", {
    opacity: 1,
    duration: 0.5,
    ease: "none",
    delay: 0.2
  });

tl.to("#scramble-text-1", {
  scrambleText: {
    text: "Mix it up with ScrambleText.",
    chars: "lowerCase"
  },
  duration: 2
})
  .to("#scramble-text-2", {
    scrambleText: {
      text: "Animate using characters",
      chars: "XO",
      speed: 0.4
    },
    duration: 2
  })
  .to("#scramble-text-3", {
    scrambleText: { text: " numbers,", chars: "0123456789" },
    duration: 2
  })
  .to("#scramble-text-4", {
    scrambleText: { text: "UPPERCASE", chars: "upperCase", speed: 0.3 },
    duration: 1
  })
  .to("#scramble-text-5", {
    scrambleText: {
      text: "or lowercase.",
      chars: "lowerCase",
      speed: 0.3
    },
    duration: 1.5
  })
  .add(cursorTl);

// Inicia a animação scramble text após o preloader desaparecer
window.addEventListener('load', () => {
    setTimeout(() => {
        tl.play(0); // Reproduz a timeline do scramble text
    }, 2000); // Deve ser o mesmo tempo do preloader
});

window.onclick = () => tl.play(0); // click to replay (ainda funciona para re-executar manualmente)