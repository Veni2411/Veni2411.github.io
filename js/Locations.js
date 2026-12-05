const locationData = [
    {
        city: "Jakarta",
        stores: [
            {
                name: "SushiYay Jakarta Barat",
                address: "Jl. Swadaya No. 1618, Wijaya Kusuma, Jakarta Barat.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps/place/Yay+Group+Office/@-6.1604587,106.7754349,907m/"
            },
            {
                name: "SushiYay Central Jakarta",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
            {
                name: "SushiYay South Jakarta",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
           {
                name: "SushiYay South Jakarta",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            }
        ]
    },
    {
        city: "Bekasi",
        stores: [
            {
                name: "SushiYay Bekasi 1",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
            {
                name: "SushiYay Bekasi 2",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
                        {
                name: "SushiYay Bekasi 3",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
            {
                name: "SushiYay Bekasi 4",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
                        {
                name: "SushiYay Bekasi 5",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            },
            {
                name: "SushiYay Bekasi 6",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            }
        ]
    },
    {
        city: "Bogor",
        stores: [
            {
                name: "SushiYay Bogor 1",
                address: "Add your branch address here.",
                phone: "+62 812-3456-7890",
                hours: "10.00 AM - 10.00 PM",
                mapLink: "https://www.google.com/maps"
            }
            // Add more Bogor stores here anytime
        ]
    }
];

const locationContainer = document.getElementById("locationCards");

function renderLocations() {
    if (!locationContainer) return;

    locationContainer.innerHTML = locationData.map((group) => `
        <div class="city-section">
<h2 class="city-heading">${group.city}</h2>
            <div class="location-grid">
                ${group.stores.map((location) => `
                    <article class="location-card">
                        <h3>${location.name}</h3>

                        <div class="location-info">
                            <h4>Address</h4>
                            <a href="${location.mapLink}"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="location-link">
                                ${location.address}
                            </a>

                            <h4>Contact</h4>
                            <p>${location.phone}</p>

                            <h4>Opening Hours</h4>
                            <p>${location.hours}</p>
                        </div>

                        <a href="${location.mapLink}"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="location-button">
                            GET DIRECTIONS
                        </a>
                    </article>
                `).join("")}
            </div>
        </div>
    `).join("");
}

renderLocations();
