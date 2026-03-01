// ... (keep all existing code up to the script loading section)

// Load Google Maps script
const loadGoogleMapsScript = (callback: () => void) => {
  if ((window as any).google && (window as any).google.maps) {
    callback();
    return;
  }

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_API_KEY_HERE";
  
  const script = document.createElement("script");
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
  script.async = true;
  script.defer = true;
  script.onload = () => {
    callback();
  };
  document.head.appendChild(script);
};

// Initialize map when script loads
window.initMap = () => {
  const mapElement = document.getElementById("map");
  if (mapElement) {
    const map = new google.maps.Map(mapElement, {
      center: { lat: -14.2401, lng: -51.9253 }, // Center of Brazil
      zoom: 4,
      mapTypeId: "roadmap",
      disableDoubleClickZoom: true,
      gestureHandling: "auto",
      styles: [
        {
          featureType: "administrative",
          elementType: "geometry",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "administrative.country",
          elementType: "geometry",
          stylers: [{ visibility: "on" }],
        },
        {
          featureType: "administrative.province",
          elementType: "geometry",
          stylers: [{ visibility: "on" }],
        },
        {
          featureType: "landscape",
          elementType: "geometry",
          stylers: [{ visibility: "on" }],
        },
        {
          featureType: "landscape",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "road",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "transit",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
      ],
    });

    // Handle map ready
    const mapComponent = document.getElementById("map")?.parentElement;
    if (mapComponent) {
      const event = new CustomEvent("mapReady", { detail: { map } });
      mapComponent.dispatchEvent(event);
    }
  }
};

// Load the script when the component mounts
loadGoogleMapsScript(() => {
  console.log("Google Maps script loaded");
});