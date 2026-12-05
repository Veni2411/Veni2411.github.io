const promoData = [
    {
        title: "Buy 1 Get 1 Platter",
        description: "Enjoy our Buy 1 Get 1 promo, available at all locations!",
        period: "Promo Period: 01 - 31 January 2025",
        image: "Promocard/1.png",
        fullDetails: "Buy any SushiYay! Signature Platter and get a second platter of equal or lesser value for free. Valid for dine-in only across all Jakarta outlets."
    },
    {
        title: "All You Can Eat Premium",
        description: "Enjoy unlimited premium sushi and Japanese favorites.",
        period: "Promo Period: 01 - 31 January 2025",
        image: "Promocard/2.png",
        fullDetails: "90 minutes of unlimited premium nigiri, sashimi, ramen, and gyoza. Available every day from 11:00 AM to 9:00 PM."
    },
    {
        title: "All You Can Eat Ultimate",
        description: "Experience our ultimate all-you-can-eat selection!",
        period: "Promo Period: 01 - 31 January 2025",
        image: "Promocard/3.png",
        fullDetails: "Includes everything in the Premium tier plus Wagyu Beef Rolls, Unagi Don, and unlimited matcha desserts."
    },
    {
        title: "Weekend Sushi Special",
        description: "Make your weekends better with our special sushi deals.",
        period: "Promo Period: 01 - 28 February 2025",
        image: "Promocard/4.png",
        fullDetails: "Get 25% off all salmon and tuna rolls every Saturday and Sunday. Cannot be combined with other vouchers."
    },
    {
        title: "Salmon Festival",
        description: "Celebrate your love for salmon with our special menu.",
        period: "Promo Period: 01 - 28 February 2025",
        image: "Promocard/5.png",
        fullDetails: "Featuring 8 exclusive salmon creations including Aburi Mentai Salmon, Spicy Salmon Crunch, and Fresh Norwegian Salmon Sashimi."
    },
    {
        title: "Family Sharing Promo",
        description: "Share delicious sushi moments with your loved ones.",
        period: "Promo Period: 01 - 31 March 2025",
        image: "Promocard/6.png",
        fullDetails: "Feed a family of 4 with 32 pieces of sushi, 4 miso soups, edamame, and 4 iced ocha teas at one bundle price."
    },
    {
        title: "Happy Hour Special",
        description: "Enjoy special offers during selected hours!",
        period: "Promo Period: 01 - 31 March 2025",
        image: "Promocard/7.png",
        fullDetails: "Drop by between 2:00 PM and 5:00 PM on weekdays for 50% off selected maki rolls and drinks."
    },
    {
        title: "Sushi Combo Deal",
        description: "Discover delicious combinations at special prices.",
        period: "Promo Period: 01 - 30 April 2025",
        image: "Promocard/8.png",
        fullDetails: "Pick any 2 classic rolls and 1 side dish starting from Rp 55.000. Available for dine-in and takeaway."
    },
    {
        title: "Limited Time Offer",
        description: "Don't miss out on our latest exclusive promotions!",
        period: "Promo Period: 01 - 30 April 2025",
        image: "Promocard/9.png",
        fullDetails: "Exclusive seasonal menu items available only while supplies last. Ask our staff in-store for today's special!"
    }
];
document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const promoId = params.get("id");

    if (promoId !== null && promoData[promoId]) {
        const selectedPromo = promoData[promoId];

        const imageBox = document.getElementById("imagebox");
        const headerEl = document.querySelector("#textbox .header h1");
        const infoEl = document.querySelector("#textbox .Information h2");

        imageBox.style.backgroundImage = `url('${selectedPromo.image}')`;
        imageBox.textContent = "";

        headerEl.textContent = selectedPromo.title;

        infoEl.innerHTML = `
            <strong>${selectedPromo.period}</strong><br><br>
            ${selectedPromo.description}<br><br>
            ${selectedPromo.fullDetails}
        `;
    }
});