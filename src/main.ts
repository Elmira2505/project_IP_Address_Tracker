import { fetchIpAddres } from "./services/ip-apiService.js"
import {LeafletMap, TileLayer} from 'leaflet';

const ipAddress = document.getElementById("ipAddress")
const location = document.getElementById("location")
const timezone = document.getElementById("timezone")
const isp = document.getElementById("isp")
async function main(): Promise<void>{
    try{

        const getIpAddress = await fetchIpAddres()
        
    } catch (error){
        console.error("Application Error", Error)
    };
    ) 
}