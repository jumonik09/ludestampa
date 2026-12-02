(() => {
  function initialize() {
    const card = document.querySelector(".lud-carta-natal");
    if (!card) return;

    const button = card.querySelector(".lcn-open");
    const letter = card.querySelector(".lcn-letter");
    const label = button.querySelector(".lcn-label");

    letter.hidden = true;
    button.hidden = false;
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      letter.hidden = isOpen;
      label.textContent = isOpen ? "Abrir a carta" : "Fechar a carta";
      if (!isOpen) letter.querySelector(".lcn-greeting").focus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
