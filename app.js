fetch("data.json")
  .then(res => res.json())
  .then(data => {

    const params = new URLSearchParams(window.location.search);
    const destId = params.get("dest");
    const placeId = params.get("place");

    // DESTINATIONS PAGE
    const destDiv = document.getElementById("destinations");
    if (destDiv) {
      data.destinations.forEach(d => {
        destDiv.innerHTML += `
          <div class="dest-card" style="background-image:url('${d.image}')">
            <h3>${d.name}</h3>
            <a class="btn" href="places.html?dest=${d.id}">View Places →</a>
          </div>
        `;
      });
    }

    // PLACES PAGE
    const placesDiv = document.getElementById("places");
    const title = document.getElementById("placeTitle");

    if (placesDiv && destId) {
      const dest = data.destinations.find(d => d.id === destId);
      title.innerText = dest.name + " - Places";

      dest.places.forEach(p => {
        placesDiv.innerHTML += `
          <div class="card">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <a class="btn" href="place-details.html?dest=${destId}&place=${p.id}">
              View Details →
            </a>
          </div>
        `;
      });
    }

    // PLACE DETAILS PAGE
    const detailsDiv = document.getElementById("details");
    if (detailsDiv && destId && placeId) {
      const dest = data.destinations.find(d => d.id === destId);
      const place = dest.places.find(p => p.id === placeId);

      detailsDiv.innerHTML = `
        <h2>${place.name}</h2>
        <img src="${place.image}" class="small-img">
        <p>${place.desc}</p>
        <p><strong>Location:</strong> ${place.location}</p>
        <p><strong>Best Time:</strong> ${place.time}</p>
        <p><strong>Contact:</strong> ${place.contact}</p>
        <a class="btn" href="places.html?dest=${destId}">← Back</a>
      `;
    }
  });
