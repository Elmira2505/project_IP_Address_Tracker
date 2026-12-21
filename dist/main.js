import { fetchIpAddres } from "./services/ip-apiService.js";
import { initializeMap } from "./utils/map.js";
const ipInput = document.getElementById("ip-input");
const ipAddressElem = document.getElementById("ip-address");
const locationElem = document.getElementById("location");
const timezoneElem = document.getElementById("timezone");
const ispElem = document.getElementById("isp");
const searchForm = document.getElementById("search-form");
let getIpAddress;
console.log(ipAddressElem, locationElem, timezoneElem, ispElem);
function displayIpInfo(data) {
    if (!data)
        return;
    if (ipAddressElem) {
        ipAddressElem.innerText = data.ip ?? "Unknown IP";
    }
    if (locationElem) {
        locationElem.innerText = `${data.location.city}, ${data.location.region}`;
    }
    if (timezoneElem) {
        timezoneElem.innerText =
            `UTC ${data.location?.timezone || "Unknown"}`;
    }
    if (ispElem) {
        ispElem.innerText = data.isp || "Unknown ISP";
    }
}
async function updateIpTracker(ip) {
    try {
        const getIpAddress = await fetchIpAddres(ip);
        displayIpInfo(getIpAddress);
        initializeMap(getIpAddress.location.lat, getIpAddress.location.lng);
    }
    catch (error) {
        console.error("Failed to update IP Tracker:", error);
    }
}
searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const inputIpAddress = ipInput.value;
    console.log(inputIpAddress);
    if (!inputIpAddress)
        return;
    await updateIpTracker(inputIpAddress);
    ipInput.value = "";
});
async function main() {
    try {
        getIpAddress = await fetchIpAddres('');
        console.log("ip address", getIpAddress);
        displayIpInfo(getIpAddress);
        initializeMap(getIpAddress.location.lat, getIpAddress.location.lng);
    }
    catch (error) {
        console.error("Application Error", Error);
    }
}
main();
//# sourceMappingURL=main.js.map