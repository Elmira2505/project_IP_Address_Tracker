const IP_API_URL =
  "https://geo.ipify.org/api/v2/country,city?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x";
 
  //geo.ipify.org/api/v2/country,city,vpn?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x&ipAddress=8.8.8.8
  // https://geo.ipify.org/api/v2/country,city?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x&ipAddress=8.8.8.8

 export interface IpApiResponse {
    ip: string;
    isp: string;

    location: {
      country: string;
      region: string;
      city: string;
      postalCode: string;
      timezone: string;
      lat: number;
      lng: number;
    };
  }
export async function fetchIpAddres(
  ipAddress: string ): Promise<IpApiResponse> {
  try {
   
       const api_url = IP_API_URL + "&ipAddress=" + ipAddress;
        console.log("new api", api_url)
    
    const response = await fetch(api_url);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    const data: IpApiResponse = await response.json();
    console.log("data: ", data);
    return data;
  } catch (error: unknown) {
    console.error("API Error", error);
    throw error;
  }
}
