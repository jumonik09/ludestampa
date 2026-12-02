if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLudNatal, { once: true });
} else {
  initLudNatal();
}

function initLudNatal() {
  const card = document.querySelector(".lud-natal");
  if (!card) return;

  const art = card.querySelector(".art");
  const tree = card.querySelector(".tree");
  const note = card.querySelector("#lud-natal-tree-note");
  const noteText = note.querySelector(".note-text");
  const noteSeal = note.querySelector(".note-seal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const greetings = [
    "Obrigada por dividir suas ideias com a Lud. Que o próximo ano traga muitos motivos para criar juntos!",
    "Que seu Natal tenha mesa cheia de conversa boa, abraços demorados e tempo para estar junto.",
    "Que os pequenos detalhes façam seu Natal especial. Por aqui, adoramos cuidar de cada um deles.",
    "Entre cores, tecidos e novas ideias, foi uma alegria ter você com a gente neste ano. Feliz Natal!",
    "Que as festas tragam uma pausa gostosa e que o novo ano comece cheio de ideias para tirar do papel.",
    "Dos primeiros rabiscos aos últimos detalhes, obrigada por confiar no trabalho da Lud. Boas festas!",
  ];

  function chooseGreeting() {
    const storageKey = "lud-natal:last-greeting";
    let previous = null;
    try {
      previous = window.localStorage.getItem(storageKey);
    } catch {
      // The card can also open in browsers that block local storage.
    }

    const choices = greetings.map((_, index) => index).filter((index) => String(index) !== previous);
    const chosen = choices[Math.floor(Math.random() * choices.length)];

    try {
      window.localStorage.setItem(storageKey, String(chosen));
    } catch {
      // The greeting still works without saved history.
    }
    return greetings[chosen];
  }

  const greeting = chooseGreeting();
  const invitation = noteText.textContent;
  note.hidden = false;
  tree.disabled = false;

  let clearLights;

  function sparkle() {
    window.clearTimeout(clearLights);
    art.querySelectorAll(".spark").forEach((spark) => spark.remove());

    const lights = document.createDocumentFragment();
    for (let index = 0; index < 24; index += 1) {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.setAttribute("aria-hidden", "true");
      spark.textContent = "✦";
      spark.style.left = `${12 + Math.random() * 73}%`;
      spark.style.top = `${10 + Math.random() * 76}%`;
      spark.style.fontSize = `${9 + Math.random() * 12}px`;
      spark.style.animationDelay = `${Math.random() * 320}ms`;
      lights.append(spark);
    }
    art.append(lights);
    clearLights = window.setTimeout(() => {
      art.querySelectorAll(".spark").forEach((spark) => spark.remove());
    }, 1550);
  }

  tree.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse" && !reducedMotion.matches) sparkle();
  });

  tree.addEventListener("click", () => {
    const lit = tree.getAttribute("aria-pressed") === "true";
    tree.setAttribute("aria-pressed", String(!lit));
    noteText.textContent = lit ? invitation : greeting;
    noteSeal.textContent = lit ? "✉" : "✦";
    if (!lit && !reducedMotion.matches) sparkle();
  });
}
