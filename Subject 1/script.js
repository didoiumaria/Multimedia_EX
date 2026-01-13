if(!map){
        map=L.map('map').setView([lat,lng],12);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
    }else {
        map.setView([lat,lng],12);
    }

    //try to get user location
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(function(position){
        const userLat=position.coords.latitude;
        const userLng =position.coords.longitude;

        //marker for map center(input coordinates)
        const centerMarker=L.marker([lat,lng]).addTo(map);
        centerMarker.bindPopup(`Center: ${lat.toFixed(5)},${lng.toFixed(5)}`);
        //marker for user location
        const userMarker = L.marker([userLat, userLng]).addTo(map); 
        userMarker.bindPopup(`You: ${userLat.toFixed(5)}, ${userLng.toFixed(5)}`);



        // After we know userLat, userLng 
        setTimeout(function () { 
            map.setView([userLat, userLng], 12); }, 5000);
   
        });

    }