(() => {
    function initialize() {
        const card = document.querySelector(".lud-contato");
        const button = card ? .querySelector(".lc-save");
        if (!button) return;

        const panel = card.querySelector(".lc-card");
        if (panel ? .animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            panel.animate(
                [{ opacity: 0.8, transform: "translateY(7px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 320, easing: "ease-out" },
            );
        }

        const vcard = [
            "BEGIN:VCARD",
            "VERSION:3.0",
            "N:;Lud Estamparia;;;",
            "FN:Lud Estamparia",
            "ORG:Lud Estamparia",
            "TEL;TYPE=WORK,VOICE:+5531987451282",
            "EMAIL;TYPE=WORK:contato@ludestamparia.com.br",
            "URL:https://www.ludestamparia.com.br/",
            "END:VCARD",
            "",
        ].join("\r\n");

        button.hidden = false;
        button.addEventListener("click", () => {
            const url = URL.createObjectURL(new Blob([vcard], { type: "text/vcard;charset=utf-8" }));
            const download = document.createElement("a");
            download.href = url;
            download.download = "lud-estamparia.vcf";
            document.body.append(download);
            download.click();
            download.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize, { once: true });
    } else {
        initialize();
    }
})();