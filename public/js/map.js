document.addEventListener("DOMContentLoaded", () => {

  if (!window.listingData || !window.maptilerKey) return;

  const coordinates = window.listingData.coordinates;
  const title = window.listingData.title;
  if (!coordinates || coordinates.length === 0) return;

  const map = new maptilersdk.Map({
    container: 'map',
    style: `https://api.maptiler.com/maps/streets/style.json?key=${window.maptilerKey}`,
    center: coordinates,
    zoom: 12
  });

  new maptilersdk.Marker({ color: "red"})
    .setLngLat(coordinates)
    .setPopup(new maptilersdk.Popup({ offset: 25}).setHTML(`<h4>${title}</h4><p>Exact location will be provided after booking</p>`))
    .addTo(map);

});