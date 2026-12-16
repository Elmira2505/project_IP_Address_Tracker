const IP_API_URL =
  "https://geo.ipify.org/api/v2/country?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x";
// "https://geo.ipify.org/api/v2/country?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x&ipAddress=8.8.8.8";

("https://geo.ipify.org/api/v2/country?apiKey=at_u3omqIMCCIQQLW2OrFvGAO6iprG4x&ipAddress=8.8.8.8");
/*
{
"ip":"73.188.244.171",
"location":{
    "country":"US",
    "region":"Pennsylvania",
    "timezone":"-05:00"},
    "as":{"asn":7922,"name":"COMCAST-7922",
    "route":"73.0.0.0\/8",
    "domain":"https:\/\/corporate.comcast.com\/",
    "type":"Cable\/DSL\/ISP"},
    "isp":"Comcast"
    }
*/

export function fetchIpAddres(api_url: string = IP_API_URL ): Promise<any[]> {
    try{
        const response = await fetch(api_url);
        if (!response.ok){
            throw new Error(`HTTP Error: ${response.status}`)   
        } 
        const data = await response.json()
        console.log("data: ", data)
    } catch (error: unknown){
        console.error(handleError(error))
        throw error;
    }
}
