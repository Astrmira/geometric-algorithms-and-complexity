let lines=[],V=Array.from({length:64},(_,i)=>[i>>4,(i>>2)&3,i&3]);for(let S=1;S<8;S++){let map=new Map;for(let i=0;i<64;i++){let w=V[i],v=w.filter((_,j)=>S>>j&1);if(v.some(x=>x!==v[0]))continue;let key=w.map((x,j)=>S>>j&1?"*":x).join("");if(!map.has(key))map.set(key,[]);map.get(key).push(i)}for(let e of map.values())lines.push({S,e,mask:e.reduce((s,x)=>s|1n<<BigInt(x),0n)})}
let inc=V.map((_,i)=>lines.map((l,j)=>l.e.includes(i)?j:-1).filter(j=>j>=0)),full=(1n<<64n)-1n;


let tilings=[],L=[];function rec(used){if(used===full){tilings.push(L.slice().sort((a,b)=>a-b));return}let cand=null;for(let i=0;i<64;i++)if(!(used>>BigInt(i)&1n)){let a=inc[i].filter(j=>!(lines[j].mask&used));if(!a.length)return;if(cand===null||a.length<cand.length)cand=a;if(cand.length===1)break}for(let j of cand){L.push(j);rec(used|lines[j].mask);L.pop()}}rec(0n);
function perm(n){let P=[];function r(a){if(a.length===n){P.push(a);return}for(let i=0;i<n;i++)if(!a.includes(i))r([...a,i])}r([]);return P}
let lineBy=new Map(lines.map((l,i)=>[l.e.join(),i])),maps=[];
for(let p of perm(3))for(let s of perm(4)){maps.push(lines.map(l=>lineBy.get(l.e.map(v=>p.reduce((x,j)=>4*x+s[V[v][j]],0)).sort((a,b)=>a-b).join())))}
let seen=new Set,orbits=[];for(let L of tilings){let key=L.join();if(seen.has(key))continue;let orbit=new Set(maps.map(m=>L.map(i=>m[i]).sort((a,b)=>a-b).join()));for(let x of orbit)seen.add(x);orbits.push({L,size:orbit.size})}
console.log(JSON.stringify({lines:lines.map(l=>({S:l.S,e:l.e})),orbits,tilings:tilings.length}))
