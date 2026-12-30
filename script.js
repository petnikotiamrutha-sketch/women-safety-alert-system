
const sosButton = document.getElementById("sosButton");
const statusText = document.getElementById("status");
const locationText = document.getElementById("location");

let currentLocation = null;
let contacts = [];

// Get current location
document.getElementById("locationButton")
.addEventListener("click", () => {

    if (!navigator.geolocation) {
        locationText.textContent =
            "Geolocation is not supported.";
        return;
    }

    locationText.textContent = "Fetching location...";

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            currentLocation = { lat, lon };

            locationText.innerHTML =
                `Latitude: ${lat}<br>
                 Longitude: ${lon}<br>
                 <a href="https://www.google.com/maps?q=${lat},${lon}"
                 target="_blank">View on Google Maps</a>`;
        },
        () => {
            locationText.textContent =
                "Unable to access location. Please allow location permission.";
        }
    );
});

// Save emergency contact
document.getElementById("saveContact")
.addEventListener("click", () => {

    const name = document.getElementById("contactName").value.trim();
    const number = document.getElementById("contactNumber").value.trim();

    if (!name || !/^\+?[0-9]{10,15}$/.test(number)) {
        alert("Enter a valid name and phone number.");
        return;
    }

    contacts.push({ name, number });

    const list = document.getElementById("contactList");
    const item = document.createElement("li");

    item.textContent = `${name} - ${number}`;
    list.appendChild(item);

    document.getElementById("contactName").value = "";
    document.getElementById("contactNumber").value = "";
});

// SOS alert
sosButton.addEventListener("click", () => {

    if (contacts.length === 0) {
        alert("Please add an emergency contact first.");
        return;
    }

    const message = currentLocation
        ? `EMERGENCY! I need help. My location: https://www.google.com/maps?q=${currentLocation.lat},${currentLocation.lon}`
        : "EMERGENCY! I need help. My location is currently unavailable.";

    statusText.textContent =
        "Emergency message ready. Choose a contact to send it.";

    const contact = contacts[0];

    const confirmed = confirm(
        `Send an emergency message to ${contact.name}?`
    );

    if (confirmed) {
        window.location.href =
            `sms:${contact.number}?body=${encodeURIComponent(message)}`;
    }
});
