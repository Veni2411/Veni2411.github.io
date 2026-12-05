
const promoData = [
    {
        title: "Buy 1 Get 1 Platter",
        description: "Enjoy the buy 1 get 1 promo available in all locations.",
        period: "Promo Period: 01 - 31 January 2025",
        image: "Promocard/1.png"
    },
    {
        title: "All You Can Eat, Premium 149k",
        description: "A special omakase experience with guest chefs from across the city.",
        period: "Promo Period: 01 - 31 January 2025",
        image: "Promocard/2.png"
    },
    {
        title: "All You Can Eat, Ultimate 199k",
        description: "Catch our weekend pop-up at your favorite mall with promo bundles.",
        period: "Promo Period: 01 - 31 January 2025",
        image: "Promocard/3.png"
    }
];

const promoContainer = document.getElementById("promocontent");

function renderPromos() {
    if (!promoContainer) return;

    promoContainer.innerHTML = promoData.map((promo) => `
        <article class="card">
            <div class="top" style="background-image: url('${promo.image}')"></div>
            <div class="bottom">
                <h4>${promo.title}</h4>
                <h5>${promo.description}</h5>
                <p class="promoperiod">${promo.period}</p>
            </div>
        </article>
    `).join("");
}

renderPromos();
