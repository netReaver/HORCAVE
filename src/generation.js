import {ORES,MAP_SIZE} from './config.js';
const mulberry32=a=>()=>{let t=a+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
export function hash2(x,z){let h=Math.imul(x^0x9e3779b9,0x85ebca6b)^Math.imul(z^0xc2b2ae35,0x27d4eb2f);h=Math.imul(h^(h>>>16),0x7feb352d);return((h^(h>>>15))>>>0)/4294967296}
const rand=mulberry32(0x484f5243),sapphires=[],sapphireSet=new Set();while(sapphires.length<150){const x=Math.floor(rand()*MAP_SIZE),z=Math.floor(rand()*MAP_SIZE),key=`${x},${z}`;if(!sapphireSet.has(key)){sapphireSet.add(key);sapphires.push(Object.freeze({x,z}))}}
export const SAPPHIRE_COORDINATES=Object.freeze(sapphires);
export function oreAtWorld(wx,wz){const x=wx+1250,z=wz+1250,key=`${x},${z}`;if(sapphireSet.has(key))return ORES[11];if(hash2(x,z)>.115)return null;const t=hash2(x*7+17,z*11-31);const bands=[[.34,0],[.57,1],[.78,2],[.88,3],[.94,4],[.975,5],[.988,6],[.995,7],[.9985,8],[.9995,9],[1,10]];for(const [limit,index] of bands)if(t<limit)return ORES[index];return ORES[2]}
export function isSapphireWorldCoordinate(wx,wz){return sapphireSet.has(`${wx+1250},${wz+1250}`)}
