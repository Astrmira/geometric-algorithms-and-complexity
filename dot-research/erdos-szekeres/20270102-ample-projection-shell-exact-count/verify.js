
let seed=271440;const rnd=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>11)%n;
const sort=L=>[...new Set(L)].sort((a,b)=>a-b);
const mul=(a,b,c,visit)=>{for(const x of a)for(const y of b)for(const z of c)visit(x,y,z)};
const front=(e,k)=>{let best=new Map(), out=[], last=Infinity; const v=e.slice().sort((x,y)=>y[0]-x[0]); for(let i=0;i<v.length;){let a=v[i][0];do{let [,b,g]=v[i++];best.set(g,Math.min(b,best.get(g)??Infinity));}while(i<v.length&&v[i][0]===a);let b=[...best.values()].sort((a,b)=>a-b)[k-1];if(b<last){last=b;out.push([a,b]);}}return out.reverse();};
let stat=[0,0,0,0,0,0];
for(let i=0;i<900;i++){
 const E=Array.from({length:3},()=>Array.from({length:1+rnd(8)},()=>[rnd(9)-4,rnd(9)-4,rnd(4)]));
 const cuts=Array.from({length:3},(_,r)=>sort([...E[r].map(x=>x[0]),...E[(r+2)%3].map(x=>x[1])]));
 const a=sort([...cuts[0].map(x=>2*x),...cuts[1].flatMap(c=>cuts[2].map(d=>-2*c-2*d))]);
 const ax=sort([...a,...a.slice(1).map((x,i)=>(x+a[i])/2)]);
 let T=new Set();
 for(const u of ax){const c=sort([...cuts[1].map(x=>2*x),...cuts[2].map(d=>-u-2*d)]);
 for(const v of [...c,...c.slice(1).map((x,i)=>(x+c[i])/2)]){const t=[u,v,-u-v], A=E.map((e,r)=>[...new Set(e.filter(([a,b])=>t[r]<=2*a&&t[(r+1)%3]>=2*b).map(e=>e[2]))]);mul(...A,(a,b,c)=>T.add([a,b,c].join()));}}
 const R=E.map(e=>[1,2,3,4].map(k=>front(e,k)));
 let D=[];mul([1,2,3,4],[1,2,3,4],[1,2,3,4],(x,y,z)=>{let ok=false; mul(R[0][x-1],R[1][y-1],R[2][z-1],([a,b],[c,d],[e,f])=>{if(f<=a&&b<=c&&d<=e&&b+d+f<=0&&0<=a+c+e)ok=true;});if(ok)D.push([x,y,z]);});
 if(D.length!==T.size)throw i;const U=[...T].map(s=>s.split(','));
 let pairs=[0,1,2].map(j=>new Set(U.map(u=>u.filter((_,k)=>k!==j).join())).size); 
 if(pairs.some((p,j)=>p!==D.filter(u=>u[j]===1).length))throw i;
 const g=[0,1,2].reduce((a,j)=>a+new Set(U.map(u=>u[j])).size,0);const p=pairs.reduce((a,b)=>a+b,0);const core=D.filter(d=>Math.min(...d)>=2).length;
 if(T.size-p+g-Number(!!T.size)!==core)throw i;
 stat[0]+=T.size;stat[1]+=!!T.size;stat[2]+=!!core;stat[3]+=!!T.size&&p-2*g+3>0;stat[4]+=core;stat[5]+=ax.length;
}
console.log(JSON.stringify(stat));