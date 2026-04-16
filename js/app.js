// initialise la carte
var map = L.map('map').setView([20, 0], 2);

// fd de carte
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'ArcGIS'
}).addTo(map);

//chargement json
$.getJSON('https://jsonplaceholder.typicode.com/users', function (users) {

    // marqueur pour chaque user
    users.forEach(function (user) {
        var lat = parseFloat(user.address.geo.lat);
        var lng = parseFloat(user.address.geo.lng);

        // creation du marqueur et ajout
        L.marker([lat, lng])
            .addTo(map)
            .bindPopup('<strong>' + user.name + '</strong><br><a href="mailto:' + user.email + '">' + user.email + '</a>');
    });

});