export const ORES = [
 {id:'sand',name:'Песок',price:1,color:0xb8a77b,hp:1},
 {id:'gravel',name:'Гравий',price:2,color:0x777b7c,hp:1},
 {id:'stone',name:'Камень',price:5,color:0x626b70,hp:2},
 {id:'coal',name:'Уголь',price:10,color:0x252b30,hp:2},
 {id:'copper',name:'Медь',price:15,color:0xb66e42,hp:2},
 {id:'iron',name:'Железо',price:25,color:0xa6a9a4,hp:3},
 {id:'lapis',name:'Лазурит',price:35,color:0x315eae,hp:3},
 {id:'gold',name:'Золото',price:100,color:0xe6b83e,hp:3},
 {id:'diamond',name:'Алмаз',price:250,color:0x5be0dc,hp:4},
 {id:'emerald',name:'Изумруд',price:750,color:0x29b56e,hp:4},
 {id:'ruby',name:'Рубин',price:1500,color:0xc52c4b,hp:5},
 {id:'sapphire',name:'Чистый сапфир',price:15000,color:0x5b8dff,hp:6}
];
export const PICKAXES = [
 ['Ржавая кирка',10,1],['Шахтёрская кирка',35,1.3],['Стальная кирка',90,1.7],['Усиленная кирка',180,2.1],['Титановая кирка',350,2.6],['Кобальтовая кирка',700,3.2],['Плазменная кирка',1200,4],['Глубинная кирка',2200,5],['Прототип X',3500,6.5],['Нулевая кирка',5000,8]
].map(([name,price,power],i)=>({id:`pick${i}`,name,price,power,delay:Math.max(180,900-i*72)}));
export const DRILLS = [
 ['Бур МК-I',10000,2,1],['Бур МК-II',30000,3,1],['Бур МК-III',90000,4,1],['Бур МК-IV',250000,5,1],['Бур «Горизонт»',1000000,8,3]
].map(([name,price,power,radius],i)=>({id:`drill${i}`,name,price,power,radius,delay:[700,550,420,300,180][i]}));
export const MAX_SLOTS=64, STACK=64, MAP_SIZE=2500, CHUNK_SIZE=16, VIEW_RADIUS=2;
