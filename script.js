const map = L.map('map').setView([27.4924, 77.6737], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const locationBtn = document.getElementById('locationBtn');

locationBtn.addEventListener('click', function () {
    if (!navigator.geolocation) {
        alert('Geolocation is not supported by your browser.');
        return;
    }

    locationBtn.textContent = 'Getting your location...';
    locationBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            map.setView([latitude, longitude], 16);

            L.marker([latitude, longitude])
                .addTo(map)
                .bindPopup('Your current location')
                .openPopup();

            locationBtn.textContent = 'Location Found';
            locationBtn.disabled = false;

            console.log('Latitude:', latitude);
            console.log('Longitude:', longitude);
        },
        function (error) {
            alert('Unable to get your location. Please allow location access and try again.');
            locationBtn.textContent = 'Use My Location';
            locationBtn.disabled = false;
            console.error(error.message);
        }
    );
});

const poorZone = {
    latitude: 27.4924,
    longitude: 77.6737,
    radius: 100
};

L.circle(
    [poorZone.latitude, poorZone.longitude],
    {
        color: '#ff4d6d',
        fillColor: '#ff4d6d',
        fillOpacity: 0.2,
        radius: poorZone.radius
    }
)
.addTo(map)
.bindPopup('Sample poor-connectivity zone');
