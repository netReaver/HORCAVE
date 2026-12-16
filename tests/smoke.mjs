import assert from 'node:assert/strict';
import {ORES,PICKAXES,DRILLS,MAX_SLOTS,STACK} from '../src/config.js';
import {SAPPHIRE_COORDINATES,oreAtWorld} from '../src/generation.js';
import {GameState} from '../src/state.js';

assert.equal(ORES.length,12,'12 resource types');
assert.deepEqual(ORES.map(x=>x.price),[1,2,5,10,15,25,35,100,250,750,1500,15000]);
assert.equal(PICKAXES.length,10);assert.equal(PICKAXES[0].price,10);assert.equal(PICKAXES.at(-1).price,5000);
assert.equal(DRILLS.length,5);assert.deepEqual(DRILLS.map(x=>x.radius),[1,1,1,1,3]);
assert.equal(MAX_SLOTS,64);assert.equal(STACK,64);
assert.equal(SAPPHIRE_COORDINATES.length,150);assert.equal(new Set(SAPPHIRE_COORDINATES.map(p=>`${p.x},${p.z}`)).size,150);
for(const p of SAPPHIRE_COORDINATES){assert.ok(p.x>=0&&p.x<2500&&p.z>=0&&p.z<2500);assert.equal(oreAtWorld(p.x-1250,p.z-1250).id,'sapphire')}
const store=new Map();globalThis.sessionStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
const state=new GameState();assert.equal(state.data.balance,10);assert.equal(state.data.inventory.length,64);
assert.equal(state.purchase(PICKAXES[0]),'ok');assert.equal(state.data.balance,0);assert.ok(state.data.owned.includes('pick0'));
assert.equal(state.addItem('coal','Уголь',65),true);assert.equal(state.count('coal'),65);assert.equal(state.data.inventory[0].count,64);assert.equal(state.data.inventory[1].count,1);
state.data.balance=120;const before=state.data.owned.slice();const payout=state.sellAll(ORES);assert.equal(payout,650);assert.equal(state.data.balance,770);assert.equal(state.count('coal'),0);
state.addItem('iron','Железо',4);state.die();assert.equal(state.data.inventory.filter(Boolean).length,0);assert.equal(state.data.balance,770);assert.deepEqual(state.data.owned,before);assert.equal(state.data.health,100);
console.log('HORCAVE smoke tests passed: resources, tools, exact sapphire coordinates, inventory, economy and death persistence.');
