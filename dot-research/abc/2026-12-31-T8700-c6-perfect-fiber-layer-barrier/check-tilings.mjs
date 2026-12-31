let lines=[],V=Array.from({length:64},(_,i)=>[i>>4,(i>>2)&3,i&3]);for(let S=1;S<8;S++){let map=new Map;for(let i=0;i<64;i++){let w=V[i],v=w.filter((_,j)=>S>>j&1);if(v.some(x=>x!==v[0]))continue;let key=w.map((x,j)=>S>>j&1?"*":x).join("");if(!map.has(key))map.set(key,[]);map.get(key).push(i)}for(let e of map.values())lines.push({S,e,mask:e.reduce((s,x)=>s|1n<<BigInt(x),0n)})}
let inc=V.map((_,i)=>lines.map((l,j)=>l.e.includes(i)?j:-1).filter(j=>j>=0)),full=(1n<<64n)-1n;

let vis=0,tot=0,L=[],maxBundle=0,rep=null,types={},reps={},withTriple=0;
function upper(part){let col=Array(64),S=new Set(part);for(let j=0;j<part.length;j++)for(let v of lines[part[j]].e)col[v]=j;
 let B=new Map;for(let q=0;q<lines.length;q++)if(!S.has(q)){let F=lines[q].e.map(x=>col[x]).sort((a,b)=>a-b);if(new Set(F).size!==4)throw Error("linearity");let key=F.join();if(!B.has(key))B.set(key,[]);B.get(key).push(q)}
 let t=0;for(let L of B.values()){let best=0;function rec(i,M,z){if(z+L.length-i<=best)return;if(i===L.length){best=z;return}if(!(M&lines[L[i]].mask))rec(i+1,M|lines[L[i]].mask,z+1);rec(i+1,M,z)}rec(0,0n,0);t+=best}
 return {up:t,bundles:B.size,hist:[...B.values()].reduce((a,x)=>(a[x.length]=(a[x.length]||0)+1,a),{}),blocks:[...B.entries()]}
}
function rec(used){vis++;if(used===full){tot++;let type=[1,2,3].map(s=>L.filter(j=>lines[j].S.toString(2).replace(/0/g,"").length===s).length).join(",");
 types[type]=(types[type]||0)+1;if(!reps[type])reps[type]=L.slice();let r=upper(L);if(r.up>maxBundle){maxBundle=r.up;rep={L:L.slice(),...r};}return}
 let cand=null;for(let i=0;i<64;i++)if(!(used>>BigInt(i)&1n)){let a=inc[i].filter(j=>!(lines[j].mask&used));if(!a.length)return;if(cand===null||a.length<cand.length)cand=a;if(cand.length===1)break}
 for(let j of cand){L.push(j);rec(used|lines[j].mask);L.pop()}}
rec(0n);console.log(JSON.stringify({vis,tot,types,reps,maxBundle,rep}))
