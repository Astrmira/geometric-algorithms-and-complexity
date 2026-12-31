const P=[[17,14],[14,14],[9,24],[9,23],[15,17],[8,25]],E=[[2,3],[2,5],[0,1],[1,4],[4,5],[0,3]],n=P.length;
const A=x=>{if(!x)throw Error("control failed")},d=(a,b)=>(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2,o=(a,b,c)=>(P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)A(o(i,j,k)!==0);
let rows=[],privateRows=Array.from({length:E.length},()=>[]);
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){let h=E.map((e,i)=>e.includes(s)&&d(e[0]===s?e[1]:e[0],t)<d(s,t)?i:-1).filter(i=>i>=0);A(h.length);rows.push([s,t,h.map(i=>E[i].join(""))]);if(h.length===1)privateRows[h[0]].push([s,t]);}A(privateRows.every(r=>r.length));
const cross=(e,f)=>o(...e,f[0])*o(...e,f[1])<0&&o(...f,e[0])*o(...f,e[1])<0;
let crossings=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(cross(E[i],E[j]))crossings.push([E[i].join(""),E[j].join("")]);A(JSON.stringify(crossings)==='[["23","45"],["14","03"]]');
let trees=0,plane=0;for(let m=0;m<(1<<E.length);m++){let g=E.filter((e,i)=>(m>>i)&1);if(g.length!==n-1)continue;let seen=new Set([0]);for(let j=0;j<n;j++)for(let[a,b]of g){if(seen.has(a))seen.add(b);if(seen.has(b))seen.add(a);}if(seen.size!==n)continue;trees++;if(!g.some((e,i)=>g.slice(0,i).some(f=>cross(e,f))))plane++;}
A(trees===6&&plane===0);
console.log(JSON.stringify({P,E,rows,privateRows,crossings,trees,plane,allMasks:1<<E.length},null,2));