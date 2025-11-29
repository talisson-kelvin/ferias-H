/* ===================================== */
/* =========== INTRO DIALOGOS ========== */
/* ===================================== */

const dialogueText = document.getElementById("dialogue-text");
const nextButton = document.getElementById("next-button");
const introScreen = document.getElementById("intro-screen");
const mainContainer = document.getElementById("main-container");

const dialogues = [
    "Oi, Helô! 👋",
    "Preparei algo especial pra você…",
    "Uma retrospectiva só sua — com caos, fofura e luz ✨",
    "Pronta? Então vamos!"
];

let step = 0;

function showText(text) {
    dialogueText.innerHTML = "";
    let i = 0;
    const interval = setInterval(() => {
        dialogueText.innerHTML += text[i];
        i++;
        if (i >= text.length) clearInterval(interval);
    }, 30);
}

nextButton.addEventListener("click", () => {
    if (step < dialogues.length) {
        showText(dialogues[step]);
        step++;
    } else {
        introScreen.style.opacity = 0;
        setTimeout(() => {
            introScreen.style.display = "none";
            mainContainer.style.opacity = 1;
        }, 600);
    }
});

showText(dialogues[0]);

/* ===================================== */
/* ============= TAGS ================== */
/* ===================================== */

const tags = [
    "✨ Brilhante",
    "😂 Engraçada naturalmente",
    "💛 Leve",
    "🌈 Caótica de um jeito bom",
    "🎨 Criativa"
];

const tagsContainer = document.getElementById("tags-container");

tags.forEach(tag => {
    const el = document.createElement("span");
    el.className =
        "px-3 py-1 bg-pink-300/30 border border-pink-400 rounded-full text-sm";
    el.innerText = tag;
    tagsContainer.appendChild(el);
});

/* ===================================== */
/* ===== MOMENTOS MARCANTES ============ */
/* ===================================== */

const moments = [
    { emoji: "🌙", text: "Nossas conversas aleatórias às madrugadas." },
    { emoji: "🤣", text: "As risadas que começam por nada e viram tudo." },
    { emoji: "💬", text: "Mensagens que mudaram meu dia sem você saber." },
    { emoji: "☕", text: "Compartilhar coisas bobas e profundas ao mesmo tempo." }
];

const momentsContainer = document.getElementById("moments-container");

moments.forEach(m => {
    const card = document.createElement("div");
    card.className = "moment-card";

    card.innerHTML = `
        <div class="text-4xl">${m.emoji}</div>
        <p class="mt-2 font-medium">${m.text}</p>
    `;

    momentsContainer.appendChild(card);
});

/* ===================================== */
/* ===== VOCÊ TROUXE / EU APRENDI ====== */
/* ===================================== */

const brought = [
    "Leveza nos dias pesados",
    "Caos bom que deixa tudo vivo",
    "Falas sinceras",
    "Conversas que fluem fácil"
];

const learned = [
    "Que pequenas coisas viram lembranças",
    "Que rir é sempre melhor com você",
    "Que carinho aparece nos detalhes",
    "Que presença vale mais do que palavras"
];

const broughtContainer = document.getElementById("brought-container");
const learnedContainer = document.getElementById("learned-container");

brought.forEach(text => {
    const li = document.createElement("li");
    li.innerHTML = "✨ " + text;
    broughtContainer.appendChild(li);
});

learned.forEach(text => {
    const li = document.createElement("li");
    li.innerHTML = "💡 " + text;
    learnedContainer.appendChild(li);
});

/* ===================================== */
/* ============= TOP 5 ================= */
/* ===================================== */

const top5 = [
    "Seu jeito natural de ser engraçada",
    "Seu caos adorável",
    "Seu coração aberto",
    "Sua energia leve",
    "Sua criatividade espontânea"
];

const top5Container = document.getElementById("top5-container");

top5.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    top5Container.appendChild(li);
});

/* ===================================== */
/* ========== LINHA DO TEMPO =========== */
/* ===================================== */

const timeline = [
    { title: "Primeiras conversas 💬", desc: "Aquela vibe boa de imediato." },
    { title: "Primeiras risadas 😂", desc: "2 min de papo e já tava divertida." },
    { title: "Confianças trocadas 🤝", desc: "Natural, leve, honesto." },
    { title: "Momentos aleatórios 🤪", desc: "E todos foram bons." }
];

const timelineContainer = document.getElementById("timeline-container");

timeline.forEach(t => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    item.innerHTML = `
        <div class="timeline-dot"></div>
        <h3 class="font-bold text-lg mb-1">${t.title}</h3>
        <p class="text-sm text-gray-300">${t.desc}</p>
    `;

    timelineContainer.appendChild(item);
});

/* ===================================== */
/* ========= FRASE SECRETA ============== */
/* ===================================== */

const secretButton = document.getElementById("secret-button");

secretButton.addEventListener("click", () => {
    console.log("%c💖 SUA FRASE SECRETA:", "color: pink; font-size: 18px;");
    console.log("%c\"O mundo fica mais leve quando você aparece.\"", "color: #ff77c5; font-size: 16px;");
    alert("O mundo fica mais leve quando você aparece.\"", "color: #ff77c5; font-size: 16px;")
});
