const listingEl = document.getElementById('listing-data');
const listing = JSON.parse(listingEl.dataset.listing);

if (listing.geometry && listing.geometry.coordinates) {
    // Agar coordinates hain toh exact location dikhao
    const lat = listing.geometry.coordinates[1];
    const lng = listing.geometry.coordinates[0];

    const map = L.map('map').setView([lat, lng], 13);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap © CARTO'
    }).addTo(map);

    L.circle([lat, lng], {
        color: '#FF385C',
        fillColor: '#FF385C',
        fillOpacity: 0.2,
        radius: 500,
        weight: 0
    }).addTo(map);

    const icon = L.divIcon({
        html: `<div style="background:#FF385C;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:16px;">🏠</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        className: ''
    });

    L.marker([lat, lng], { icon })
        .addTo(map)
        .bindPopup("Exact location provided after booking.")
        .openPopup();

} else {
    // Geometry nahi hai — India center pe dikhao
    const map = L.map('map').setView([20.5937, 78.9629], 5);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap © CARTO'
    }).addTo(map);

    L.circle([20.5937, 78.9629], {
        color: '#FF385C',
        fillColor: '#FF385C',
        fillOpacity: 0.2,
        radius: 50000,
        weight: 0
    }).addTo(map);

    const icon = L.divIcon({
        html: `<div style="background:#FF385C;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);font-size:16px;">🏠</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        className: ''
    });

    L.marker([20.5937, 78.9629], { icon })
        .addTo(map)
        .bindPopup("Exact location provided after booking.")
        .openPopup();
}