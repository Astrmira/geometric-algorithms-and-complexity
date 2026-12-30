
function robustFullRelaxation(){
 let fives=[...C(16,5)].map(mask),cover=new Map,tri=[...C(16,3)].map(mask);for(let t of tri){let z=0n;for(let [i,m]of fives.entries())if((m&t)===t)z|=1n<<BigInt(i);cover.set(t,z);}let full=(1n<<BigInt(fives.length))-1n,pc16=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],count=x=>{let z=0;for(let c of x.toString(16))z+=pc16[parseInt(c,16)];return z;},results=[];
 function opts(type,st){let L=[0];if(type===1){let order=[[0,1,2],[1,0,2],[1,2,0],[2,1,0]][st[0]],m=0;for(let i of order){m|=1<<i;L.push(m);}L.push(8);}else if(type===2){let neg=st[0]?[1,0]:[0,1],pos=st[1]?[2,3]:[3,2];for(let a of [neg,pos]){let m=0;for(let x of a){m|=1<<x;L.push(m);}}}else throw Error('only problematic singleton types');return L;}
 function optsPos(type){let neg=type===1?[2,1,0]:[1,0],pos=type===1?[3]:[2,3],A=[0],B=[0],a=0,b=0;for(let x of neg){a|=1<<x;A.push(a);}for(let x of pos){b|=1<<x;B.push(b);}return A.flatMap(x=>B.map(y=>x|y));}
 function catalog(O){let z=0n;function rec(i,n,m){if(i===4){if(n===3)z|=cover.get(m);return;}for(let a of O[i]){let k=n+pc16[a];if(k<=3)rec(i+1,k,m|a<<4*i);}}rec(0,0,0);return z;}
 for(let type of [[1,1,1,1],[1,1,1,2],[1,1,2,2],[1,2,2,2],[2,2,2,2]]){let pos=catalog(type.map(optsPos)),threat=new Set;for(let z=0;z<16;z++){if(pc(z)>2)continue;let O=type.map((p,i)=>{if(z>>i&1)return Array.from({length:16},(_,m)=>m);return p===1?[7,8]:[3,12];});let C0=catalog(O);pos|=C0;}let chains=[],state=type.map((p,i)=>{if(p===1){chains.push({i,j:0,max:3});return [0];}chains.push({i,j:0,max:1},{i,j:1,max:1});return [0,0];}),total=chains.reduce((s,c)=>s+c.max,0),cache=new Map,stats={type,total,nodes:0,leaves:0,full:0,min:4368,example:null,minPath:null},path=[];
 function cv(){let k=state.flat().join();if(!cache.has(k))cache.set(k,catalog(type.map((p,i)=>opts(p,state[i]))));return cache.get(k);}
 function rec(k,z){stats.nodes++;if(z===full){stats.full++;if(!stats.example)stats.example=path.slice();return;}if(k===total){stats.leaves++;let n=4368-count(z);if(n<stats.min){stats.min=n;stats.minPath=path.slice();}return;}for(let [j,c]of chains.entries()){if(state[c.i][c.j]===c.max)continue;state[c.i][c.j]++;path.push(j);rec(k+1,z|cv());path.pop();state[c.i][c.j]--;}}
 rec(0,pos|cv());stats.states=cache.size;results.push(stats);text(stats);}
 return results;
}
