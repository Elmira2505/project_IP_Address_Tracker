const IP_API_URL = "https://geo.ipify.org/api/v2/country,city?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x";
export async function fetchIpAddres(ipAddress) {
    try {
        const api_url = IP_API_URL + "&ipAddress=" + ipAddress;
        console.log("new api", api_url);
        const response = await fetch(api_url);
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        const data = await response.json();
        console.log("data: ", data);
        return data;
    }
    catch (error) {
        console.error("API Error", error);
        throw error;
    }
}
//# sourceMappingURL=ip-apiService.js.map