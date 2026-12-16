import {MAX_SLOTS,STACK} from './config.js';
const fresh=()=>({balance:10,inventory:Array(MAX_SLOTS).fill(null),owned:[],equipped:'pick0',location:'lobby',health:100,stamina:100,hotbar:0,deaths:0});
export class GameState{
 constructor(){this.data=fresh();this.load()}
 load(){try{const d=JSON.parse(sessionStorage.getItem('horcave-state')||'null');if(!d)return;this.data={...fresh(),...d,inventory:Array.isArray(d.inventory)?d.inventory.slice(0,MAX_SLOTS):fresh().inventory};while(this.data.inventory.length<MAX_SLOTS)this.data.inventory.push(null);this.data.owned=Array.isArray(this.data.owned)?this.data.owned:[]}catch{}}
 save(){try{sessionStorage.setItem('horcave-state',JSON.stringify(this.data))}catch{}}
 addItem(id,name,count=1){let left=count;for(let i=0;i<MAX_SLOTS&&left;i++){const s=this.data.inventory[i];if(s?.id===id&&s.count<STACK){const n=Math.min(left,STACK-s.count);s.count+=n;left-=n}}for(let i=0;i<MAX_SLOTS&&left;i++)if(!this.data.inventory[i]){const n=Math.min(left,STACK);this.data.inventory[i]={id,name,count:n};left-=n}this.save();return left===0}
 count(id){return this.data.inventory.reduce((n,s)=>n+(s?.id===id?s.count:0),0)}
 sellAll(ores){let total=0;for(let s of this.data.inventory){if(!s)continue;const o=ores.find(x=>x.id===s.id);if(o){total+=o.price*s.count;s.count=0}}this.data.inventory=this.data.inventory.map(s=>s?.count?s:null);this.data.balance+=total;this.save();return total}
 purchase(item){if(this.data.owned.includes(item.id))return 'owned';if(this.data.balance<item.price)return 'poor';this.data.balance-=item.price;this.data.owned.push(item.id);this.data.equipped=item.id;this.save();return 'ok'}
 equip(id){if(!this.data.owned.includes(id))return false;this.data.equipped=id;this.save();return true}
 die(){this.data.inventory=Array(MAX_SLOTS).fill(null);this.data.health=100;this.data.stamina=100;this.data.location='lobby';this.data.deaths++;this.save()}
}
