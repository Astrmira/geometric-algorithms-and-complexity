const P=[[21,7],[27,29],[13,26],[12,27],[10,2],[11,20],[22,5]],E=[[2,3],[0,6],[2,5],[0,4],[1,2],[5,6],[0,3]],n=P.length;
const assert=x=>{if(!x)throw Error("assertion failed")};
const d=(a,b)=>(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;
const o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
const x=(e,f)=>o(...e,f[0])*o(...e,f[1])<0&&o(...f,e[0])*o(...f,e[1])<0;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)assert(o(i,j,k)!==0);
let rows=[],uniq=Array.from({length:E.length},()=>[]);
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let h=E.map((e,i)=>e.includes(s)&&d(e[0]===s?e[1]:e[0],t)<d(s,t)?i:-1).filter(i=>i>=0);
assert(h.length>0);rows.push([s,t,h.map(i=>E[i].join(""))]);if(h.length===1)uniq[h[0]].push([s,t]);}
assert(uniq.every(a=>a.length));
let crosses=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(x(E[i],E[j]))crosses.push([E[i].join(""),E[j].join("")]);
assert(JSON.stringify(crosses)==='[["25","03"],["04","56"]]');
function connected(es){let seen=new Set([0]);for(let j=0;j<n;j++)for(let [a,b] of es){if(seen.has(a))seen.add(b);if(seen.has(b))seen.add(a);}return seen.size===n;}
let bridges=E.filter((e,i)=>!connected(E.filter((_,j)=>i!==j))).map(e=>e.join(""));
assert(bridges.join(",")==="04,12");
let trees=0,planeTrees=0,masks=0;
for(let m=0;m<1<<E.length;m++){masks++;let es=E.filter((e,i)=>(m>>i)&1);if(es.length!==n-1||!connected(es))continue;trees++;if(!es.some((e,i)=>es.slice(0,i).some(f=>x(e,f))))planeTrees++;}
assert(trees===5&&planeTrees===0);
console.log(JSON.stringify({P,E,rows,privateRows:uniq,crosses,bridges,masks,trees,planeTrees},null,2));