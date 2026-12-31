// Exact rational true spheres on multiple intersecting and separated
// circles plus a line; full trace verified against the entire physical stock.
function assert(x,m){if(!x)throw Error(m)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a}
function hom(n,d){let g=n.reduce((a,b)=>gcd(a,b),d)||1n;return {n:n.map(x=>x/g),d:d/g}}
function key(p){return p.n.join(",")+"/"+p.d}
function cmpf(a,b){let v=a.n*b.d-b.n*a.d;return v<0n?-1:v>0n?1:0}
function dist(p,q){const d=p.d*q.d,n=p.n.reduce((s,x,i)=>{const z=x*q.d-q.n[i]*p.d;return s+z*z},0n);return{n,d:d*d}}
const P=[],dict=new Map(),carriers=[];
function add(p){p=hom(p.n,p.d);const k=key(p);if(!dict.has(k)){dict.set(k,P.length);P.push(p)}return dict.get(k)}
function circle(name,center,plane,dense){
 const ts=new Map();function t(a,b){a=B(a);b=B(b);let g=gcd(a,b)||1n;a/=g;b/=g;ts.set(a+"/"+b,{n:a,d:b})}
 for(let j=-50;j<=50;j++)t(j,20);
 if(dense)for(let j=1;j<=31;j++)t(j,1000);
 const T=[...ts.values()].sort(cmpf),order=[];
 for(const q of T){const a=q.n,b=q.d,D=a*a+b*b,u=b*b-a*a,v=2n*a*b,n=center.map(x=>B(x)*D);
    n[plane[0]]+=u;n[plane[1]]+=v;order.push(add({n,d:D}))}
 const n=center.map(B);n[plane[0]]-=1n;order.push(add({n,d:1n}));
 carriers.push({name,order,circle:true,set:new Set(order)})
}
circle("XY-at-origin",[0,0,0],[0,1],true);
circle("XZ-at-origin",[0,0,0],[0,2],true);
circle("XY-separated",[100,0,0],[0,1],false);
circle("YZ-separated",[200,0,0],[1,2],false);
// Change the cyclic cut of one carrier to its densely sampled center.
carriers[2].order=carriers[2].order.slice(48).concat(carriers[2].order.slice(0,48));
let line=[];for(let j=0;j<=70;j++)line.push(add({n:[10000n,B(j),0n],d:20n}));carriers.push({name:"line",order:line,circle:false,set:new Set(line)});
const k=16,rows=[],seen=new Set();let powerChecks=0,skippedMixed=0,arcChecks=0,wrapRows=0,candidates=0;
function query(c,onlyCarrier=null,tag=null){
 candidates++;
 const D=P.map((p,id)=>({...dist(p,c),id})).sort((a,b)=>cmpf(a,b)||a.id-b.id);
 if(cmpf(D[k-1],D[k])===0)return null;
 const radius={n:D[k-1].n*D[k].d+D[k].n*D[k-1].d,d:2n*D[k-1].d*D[k].d};
 const I=D.slice(0,k).map(p=>p.id).sort((a,b)=>a-b),S=new Set(I);
 for(let i=0;i<P.length;i++){assert((cmpf(dist(P[i],c),radius)<0)===S.has(i),"true strict full-stock ball trace");powerChecks++}
 const G=carriers.map((C,i)=>I.every(x=>C.set.has(x))?i:-1).filter(i=>i>=0);
 if(!G.length){skippedMixed++;return null}assert(G.length===1,"carrier unique k>=3");if(onlyCarrier!==null)assert(G[0]===onlyCarrier,"explicit intersection carrier");
 const C=carriers[G[0]],N=C.order.length;
 let s=-1;
 if(C.circle){const starts=C.order.map((p,i)=>S.has(p)&&!S.has(C.order[(i+N-1)%N])?i:-1).filter(i=>i>=0);assert(starts.length===1,"single actual non-full cyclic ball arc");s=starts[0]}
 else{s=C.order.findIndex(p=>S.has(p));assert(s>=0&&s+k<=N,"line start")}
 for(let j=0;j<k;j++)assert(S.has(C.order[(s+j)%N]),"actual contiguous carrier arc membership");arcChecks++;
 if(s+k>N)wrapRows++;
 const mkey=I.join(",");if(seen.has(mkey)){const rr=rows.find(r=>r.key===mkey);if(tag)rr.tag=tag;return rr}seen.add(mkey);
 const row={id:rows.length,key:mkey,I,S,g:G[0],s,wrap:s+k>N,tag};rows.push(row);return row;
}
// Explicit balls near the common +x point select the first k dense
// one-sided labels on the intended perpendicular circle.
const x0=query({n:[1000n,15n,0n],d:1000n},0,"crossXY"),
      x1=query({n:[1000n,0n,15n],d:1000n},1,"crossXZ");
assert(x0&&x1&&x0.I.filter(p=>x1.S.has(p)).length===1,"actual perpendicular circle rows share exactly one physical hit");
// All carrier label centers with deterministic tiny rational perturbation.
for(let g=0;g<carriers.length;g++)for(let i=0;i<carriers[g].order.length;i++){
 const p=P[carriers[g].order[i]],D=1000000n,d=p.d*D;
 query(hom(p.n.map((x,j)=>x*D+BigInt((i%7+1)*(j+1))*p.d),d));
}
assert(wrapRows>0,"actual wrapping arcs exercised");
function packing(approx=false){
 let packs=[],covers=0,blocks=0,maxColors=0,wraps=0;
 function intended(r){const C=carriers[r.g],n=C.order.length;
    let s=r.s;if(approx){s=C.circle?(s+(r.id%2?1:n-1))%n:Math.max(0,Math.min(n-k,s+(r.id%2?1:-1)))}
    return {r,s,A:new Set(Array.from({length:k},(_,j)=>C.order[(s+j)%n]))}}
 for(let g=0;g<carriers.length;g++){
    const C=carriers[g],n=C.order.length,A=rows.filter(r=>r.g===g).map(intended).sort((a,b)=>a.s-b.s), reps=[];
    let j=0;while(j<A.length){const a=A[j++];a.assigned=[a];while(j<A.length&&A[j].s<a.s+Math.floor(k/2))a.assigned.push(A[j++]);reps.push(a)}
    const W=reps.filter(a=>a.s+k>n),Nw=reps.filter(a=>a.s+k<=n);let end=[];
    for(let j=0;j<W.length;j++){W[j].color=j;wraps++}
    for(const a of Nw){
      let j=end.findIndex(x=>x<=a.s);if(j<0){j=end.length;end.push(0)}end[j]=a.s+k;a.color=W.length+j
    }
    maxColors=Math.max(maxColors,W.length+end.length);assert(W.length+end.length<=12,"fixed arc color palette");
    for(const a of reps){
      const order=C.order.filter(p=>a.r.S.has(p)),B=[];
      for(let j=0;j<8;j++)B.push(order.slice(Math.floor(j*k/8),Math.floor((j+1)*k/8)));
      for(const t of a.assigned){
         const iover=[...t.A].filter(p=>a.A.has(p)).length,over=t.r.I.filter(p=>a.r.S.has(p)).length;
         assert(iover>=k/2,"intended exact k start assignment");
         if(!approx){assert(over>=k/2&&B.some(b=>b.every(p=>t.r.S.has(p))),"actual carrier repair block");blocks++}
         else assert(over>=k/2-4,"actual overlap survives intended shift");
         covers++;
      }packs.push(a)
    }
 }
 let pairChecks=0,maxOverlap=0;
 for(let i=0;i<packs.length;i++)for(let j=i+1;j<packs.length;j++)if(packs[i].color===packs[j].color){
   const a=packs[i],b=packs[j],over=a.r.I.filter(p=>b.r.S.has(p)).length;
   if(!approx){assert(over<=(a.r.g===b.r.g?0:2),"same-color true overlap");}
   else assert(over<=(a.r.g===b.r.g?4:2),"small actual overlap under arc perturbation");
   maxOverlap=Math.max(over,maxOverlap);pairChecks++
 }
 return {representatives:packs.length,covers,blocks,maxColors,wraps,pairChecks,maxOverlap};
}
// Separate exact control attaining the two-point distinct-circle overlap.
const CP=[];function half(t,plane){
 const a=BigInt(t),b=20n,D=a*a+b*b,n=[b*b-a*a,0n,0n];n[plane]=2n*a*b;return hom(n,D)
}
CP.push({n:[1n,0n,0n],d:1n},{n:[-1n,0n,0n],d:1n});
for(let s=1;s<=14;s++){CP.push(half(s,1));CP.push(half(s,2))}
const cA={n:[0n,1n,-1n],d:1n},cB={n:[0n,-1n,1n],d:1n},r2={n:3001n,d:1000n};
const CA=CP.map((p,i)=>cmpf(dist(p,cA),r2)<0?i:-1).filter(i=>i>=0),
      CB=CP.map((p,i)=>cmpf(dist(p,cB),r2)<0?i:-1).filter(i=>i>=0);
assert(CA.length===16&&CB.length===16&&CA.filter(i=>CB.includes(i)).length===2,"two true distinct-circle rows attaining cohit bound");
const ans={stock:P.length,k,carriers:carriers.map((c,g)=>({name:c.name,labels:c.order.length,rows:rows.filter(r=>r.g===g).length})),candidates,distinctRows:rows.length,powerChecks,skippedMixed,arcChecks,wrapRows,explicitCrossHits:x0.I.filter(p=>x1.S.has(p)).length,twoPointCrossControl:{stock:CP.length,sizes:[CA.length,CB.length],shared:CA.filter(i=>CB.includes(i)).length},exact:packing(false),intendedShift:packing(true)};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
