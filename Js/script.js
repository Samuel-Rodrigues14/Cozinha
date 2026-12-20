document.addEventListener("DOMContentLoaded", function () {
    const loadingStartedAt = performance.now();
    const searchInput = document.querySelector("#busca-receitas");
    const recipeCards = Array.from(document.querySelectorAll(".receitas .card"));
    const noResultsMessage = document.querySelector(".sem-resultados");

    window.addEventListener("load", function () {
        const remainingTime = Math.max(0, 550 - (performance.now() - loadingStartedAt));
        window.setTimeout(function () {
            document.documentElement.classList.remove("is-loading");
        }, remainingTime);
    }, { once: true });

    if (searchInput && recipeCards.length && noResultsMessage) {
        const normalize = function (text) {
            return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
        };

        searchInput.addEventListener("input", function () {
            const query = normalize(searchInput.value.trim());
            let visibleCards = 0;

            recipeCards.forEach(function (card) {
                const title = card.querySelector("h2").textContent;
                const matches = normalize(title).includes(query);
                card.hidden = !matches;
                if (matches) {
                    visibleCards += 1;
                }
            });

            noResultsMessage.hidden = visibleCards > 0;
        });
    }

    document.querySelectorAll("a[data-transition]").forEach(function (link) {
        link.addEventListener("click", function (event) {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                return;
            }

            event.preventDefault();

            const bounds = link.getBoundingClientRect();
            const transition = document.createElement("div");
            transition.className = "page-transition";
            transition.setAttribute("aria-hidden", "true");
            transition.style.left = (bounds.left + bounds.width / 2) + "px";
            transition.style.top = (bounds.top + bounds.height / 2) + "px";
            document.body.appendChild(transition);

            window.setTimeout(function () {
                window.location.href = link.href;
            }, 750);
        });
    });
});