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
export declare function fetchIpAddres(ipAddress: string): Promise<IpApiResponse>;
//# sourceMappingURL=ip-apiService.d.ts.map