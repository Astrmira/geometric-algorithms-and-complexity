// Exact strict power-cell feasibility and facet adjacency via integer
// Fourier-Motzkin elimination, plus physical stock ownership charging.
function assert(x,m){if(!x)throw Error(m)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm2=a=>dot(a,a);
function make(c,r2){c=c.map(B);r2=B(r2);assert(r2>0n,"actual positive radius");return {c,r2,l:[...c.map(x=>2n*x),r2-norm2(c)]}}
function evalL(r,p){return dot(r.l,[...p,1n])}
function F(r,p){return evalL(r,p)-norm2(p)}
function simplify(A,dim){
 const seen=new Set(),out=[];
 for(let v of A){
    if(v.slice(0,dim).every(x=>x===0n)){if(v[dim]<=0n)return null;continue}
    let g=v.reduce((a,b)=>gcd(a,b),0n); // gcd function returns 1 for all-zero
    v=v.map(x=>x/g);const k=v.join(",");if(!seen.has(k)){seen.add(k);out.push(v)}
 }return out
}
function feasible(A,dim){
 A=simplify(A,dim);if(A===null)return false;if(dim===0||!A.length)return true;
 // Pick elimination coordinate with smallest product lower*upper, incl 0.
 let d=0,cost=null;
 for(let j=0;j<dim;j++){let p=0,q=0;for(const a of A){if(a[j]>0n)p++;else if(a[j]<0n)q++}let c=p*q;if(cost===null||c<cost){cost=c;d=j}}
 const pos=A.filter(a=>a[d]>0n),neg=A.filter(a=>a[d]<0n),Z=A.filter(a=>a[d]===0n).map(a=>a.filter((x,j)=>j!==d));
 for(const a of pos)for(const b of neg)Z.push(a.map((x,j)=>-b[d]*x+a[d]*b[j]).filter((x,j)=>j!==d));
 return feasible(Z,dim-1)
}
function strictCells(R){return R.map((a,i)=>feasible(R.filter((x,j)=>j!==i).map(b=>sub(a.l,b.l)),3))}
function adjacent(R,i,j){
 const a=sub(R[i].l,R[j].l),d=a.slice(0,3).findIndex(x=>x!==0n);if(d<0)return false;
 const A=abs(a[d]),sg=a[d]>0n?1n:-1n,eqs=[];
 for(let k=0;k<R.length;k++)if(k!==i&&k!==j){
    const v=sub(R[i].l,R[k].l);
    eqs.push(v.map((x,t)=>A*x-sg*v[d]*a[t]).filter((x,t)=>t!==d))
 }return feasible(eqs,2)
}
function graph(R){let E=[];for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++)if(adjacent(R,i,j))E.push([i,j]);return E}
function stockCharge(P,R,E){
 const adj=R.map(()=>[]);for(const [i,j] of E){adj[i].push(j);adj[j].push(i)}
 const sizes=R.map(()=>0),owned=R.map(()=>0),over=new Map();let outside=0,boundary=0,actualCharges=0;
 for(const p of P){
    const fs=R.map(r=>F(r,p)),mx=fs.reduce((a,b)=>a>b?a:b),owner=fs.findIndex(f=>f===mx);owned[owner]++;
    for(let i=0;i<R.length;i++)if(fs[i]>0n){
       sizes[i]++;
       if(i!==owner){
         if(fs[i]<mx){assert(adj[i].some(j=>fs[j]>fs[i]),"outside actual cell hits violated facet neighbor");outside++}
         else{assert(adj[i].some(j=>fs[j]===fs[i]),"boundary actual active facet neighbor");boundary++}
         const j=adj[i].find(j=>fs[j]>=fs[i]);assert(j!==undefined&&fs[j]>0n,"real cohit charge");actualCharges++
       }
    }
    for(const [i,j] of E)if(fs[i]>0n&&fs[j]>0n){const k=i+":"+j;over.set(k,(over.get(k)||0)+1)}
 }
 for(let i=0;i<R.length;i++){
    const pair=adj[i].reduce((s,j)=>s+(over.get(Math.min(i,j)+":"+Math.max(i,j))||0),0);
    assert(sizes[i]<=owned[i]+pair,"per-row actual charge")
 }
 const total=sizes.reduce((s,x)=>s+x,0),sum=[...over.values()].reduce((s,x)=>s+x,0);
 assert(total<=P.length+2*sum,"global charge");
 return {sizes,owned,outside,boundary,actualCharges,total,cohitEdgeSum:sum};
}
let seed=193;function rnd(n){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%n}
const P=[];for(let x=-8;x<=8;x+=2)for(let y=-8;y<=8;y+=2)for(let z=-8;z<=8;z+=2)P.push([B(x),B(y),B(z)]);
const cube=[];for(let x of [-4,4])for(let y of [-4,4])for(let z of [-4,4])cube.push([x,y,z]);
const banks=[];
for(let variant=0;variant<3;variant++){
 const R=cube.map((c,i)=>make(c,80+(variant?variant*(i*i%17+3*i%5):0)));
 assert(strictCells(R).every(Boolean),"all cube center cells strict");
 const E=graph(R);if(!variant)assert(E.length===12,"equal-radius cospherical cube graph exactly cube edges");
 let persistence=0;
 for(let trial=0;trial<40;trial++){
    const V=R.map((x,i)=>rnd(2)?i:-1).filter(i=>i>=0);if(V.length<2)continue;
    const G=new Set(graph(V.map(i=>R[i])).map(([a,b])=>V[a]+":"+V[b]));
    for(const [a,b] of E)if(V.includes(a)&&V.includes(b)){assert(G.has(a+":"+b),"actual facet persists on deletion");persistence++}
 }
 banks.push({variant,edges:E.length,persistence,...stockCharge(P,R,E)})
}
// Same equality hyperplane for three true scores: the middle score never
// strictly wins. It must not be counted as a third full-dimensional neighbor.
const dominated=[make([0,0,0],10),make([1,0,0],11),make([2,0,0],14)];
const dc=strictCells(dominated);assert(dc.join(",")==="true,false,true","dominated tied score has empty strict cell");
const de=graph([dominated[0],dominated[2]]);assert(de.length===1,"two genuine cells share one facet");
// Actual variable-size heavy traces, coplanar centers => sparse graph.
const stock=[];for(let x=-20;x<=20;x+=2)for(let y=-20;y<=20;y+=2)for(let z=-4;z<=4;z+=2)stock.push([B(x),B(y),B(z)]);
for(let cx of [200,220])for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)stock.push([B(cx+x),B(y),B(z)]);stock.push([210n,0n,0n]);
const k=20,n=stock.length,seen=new Set(),all=[];
for(let x=-18;x<=18;x+=6)for(let y=-18;y<=18;y+=6)for(let r2 of [17,32,48,72,108,160,240]){
 const r=make([x,y,0],r2),I=stock.map((p,i)=>F(r,p)>0n?i:-1).filter(i=>i>=0);
 if(I.length>=k){const key=I.join(",");if(seen.has(key))continue;seen.add(key);r.I=I;r.set=new Set(I);all.push(r)}
}
for(let cx of [200,210,220])for(let r2 of (cx===210?[300,600]:[121,150,200,600])){const r=make([cx,0,0],r2),I=stock.map((p,i)=>F(r,p)>0n?i:-1).filter(i=>i>=0);if(I.length>=k&&!seen.has(I.join(','))){seen.add(I.join(','));r.I=I;r.set=new Set(I);all.push(r)}}
all.sort((a,b)=>a.I.length-b.I.length);
const pack=[],skips=[];let skippedRelativeChecks=0,largeEarlier=0;
for(const r of all){
 const j=pack.findIndex(a=>24*r.I.filter(i=>a.set.has(i)).length>a.I.length);
 if(j<0)pack.push(r);else{const a=pack[j],over=r.I.filter(i=>a.set.has(i)).length;
   assert(a.I.length<=r.I.length&&24*over>a.I.length,"earlier actual relative repair threshold");
   if(a.I.length>2*k)largeEarlier++;skips.push([r,j]);skippedRelativeChecks++
 }
}
assert(strictCells(pack).every(Boolean),"actual greedy pack robust strict cells");const E=graph(pack);
assert(E.length<=3*pack.length,"coplanar actual sparse power graph");
const charge=stockCharge(stock,pack,E),sizes=pack.map(r=>r.I.length),sum=sizes.reduce((a,b)=>a+b,0);
let minSum=0;for(const [i,j] of E){const t=pack[i].I.filter(p=>pack[j].set.has(p)).length;assert(24*t<=Math.min(sizes[i],sizes[j]),"relative min-size pair");minSum+=Math.min(sizes[i],sizes[j])}
let integral=0,levelChecks=0,previous=0;
for(const u of [...new Set(sizes)].sort((a,b)=>a-b)){
 const V=pack.map((r,i)=>r.I.length>=u?i:-1).filter(i=>i>=0),G=new Set(V);
 const induced=E.filter(([i,j])=>G.has(i)&&G.has(j)),actual=new Set(graph(V.map(i=>pack[i])).map(([a,b])=>V[a]+":"+V[b]));
 for(const [a,b] of induced)assert(actual.has(a+":"+b),"layer-cake induced edge persists");
 assert(actual.size<=3*V.length,"actual smaller diagram sparse");
 integral+=(u-previous)*induced.length;previous=u;levelChecks++
}
assert(integral===minSum&&integral<=3*sum,"layer cake bound");
assert(24*sum<=32*n,"total variable size charge and pack cap");
const net=new Set(),repCosts=[];
for(const A of pack){
 const uns=all.map(r=>r.I.filter(p=>A.set.has(p))).filter(I=>24*I.length>A.I.length).map(I=>new Set(I)),local=new Set();
 let left=uns;
 while(left.length){let winner=-1,best=-1;for(const p of A.I){const c=left.filter(I=>I.has(p)).length;if(c>best){winner=p;best=c}}
    assert(best>0,"true relative repair");local.add(winner);left=left.filter(I=>!I.has(winner))
 }
 for(const p of local)net.add(p);repCosts.push(local.size)
}
for(const r of all)assert(r.I.some(p=>net.has(p)),"all actual original heavy variable rows hit");
assert(largeEarlier>0&&charge.cohitEdgeSum>0&&charge.boundary>0,"deliberate variable large-rep and cohit tie controls");
// Weighted owner charge and productive graph; weights span six orders
// of magnitude, while all sign predicates remain actual physical balls.
function weightedCharge(P,R,E,W){
 const adj=R.map(()=>[]);for(const [i,j] of E){adj[i].push(j);adj[j].push(i)}
 const si=R.map(()=>0n),owned=R.map(()=>0n),over=new Map();let charges=0;
 for(let p=0;p<P.length;p++){
   const fs=R.map(r=>F(r,P[p])),mx=fs.reduce((a,b)=>a>b?a:b),owner=fs.findIndex(x=>x===mx);owned[owner]+=W[p];
   for(let i=0;i<R.length;i++)if(fs[i]>0n){si[i]+=W[p];if(i!==owner){assert(adj[i].some(j=>fs[j]>=fs[i]&&fs[j]>0n),"weighted real cohit neighbor");charges++}}
   for(const [i,j] of E)if(fs[i]>0n&&fs[j]>0n){const k=i+":"+j;over.set(k,(over.get(k)||0n)+W[p])}
 }
 const total=si.reduce((a,b)=>a+b,0n),totalW=W.reduce((a,b)=>a+b,0n),pairs=[...over.values()].reduce((a,b)=>a+b,0n);
 for(let i=0;i<R.length;i++){const t=adj[i].reduce((s,j)=>s+(over.get(Math.min(i,j)+":"+Math.max(i,j))||0n),0n);assert(si[i]<=owned[i]+t,"weighted owner charge")}
 assert(total<=totalW+2n*pairs,"weighted global charge");return {weights:si,total,totalW,pairs,productive:over.size,charges};
}
const productive=E.filter(([i,j])=>pack[i].I.some(p=>pack[j].set.has(p)));
assert(productive.length===1,"one cohit edge among many geometric adjacencies");
const W=stock.map((p,i)=>i===stock.length-1?1000000n:BigInt(1+i%7));
const wrows=all.map(r=>({...r,w:r.I.reduce((s,i)=>s+W[i],0n)})).filter(r=>r.w>=40n).sort((a,b)=>a.w<b.w?-1:a.w>b.w?1:0);
const wp=[],wskip=[];for(const r of wrows){const j=wp.findIndex(a=>24n*r.I.filter(i=>a.set.has(i)).reduce((s,i)=>s+W[i],0n)>a.w);
 if(j<0)wp.push(r);else{assert(wp[j].w<=r.w,"weighted earlier relative");wskip.push([r,j])}
}
assert(strictCells(wp).every(Boolean),"weighted pack strict");const WE=graph(wp);
const WC=weightedCharge(stock,wp,WE,W);assert(3n*WC.total<=4n*WC.totalW,"weighted packing mass");
let wm=0n;for(const [i,j] of WE){const mn=wp[i].w<wp[j].w?wp[i].w:wp[j].w;
 const ov=wp[i].I.filter(p=>wp[j].set.has(p)).reduce((a,p)=>a+W[p],0n);assert(24n*ov<=mn,"weighted min-size overlap");wm+=mn}
assert(wm<=3n*WC.total,"weighted size-layer integral bound");
const Wnet=new Set();for(const A of wp){
 let restrictions=wrows.map(r=>r.I.filter(p=>A.set.has(p))).filter(I=>24n*I.reduce((s,p)=>s+W[p],0n)>A.w).map(I=>new Set(I));
 while(restrictions.length){let win=-1,max=-1;for(const p of A.I){const n=restrictions.filter(I=>I.has(p)).length;if(n>max){win=p;max=n}}assert(max>0,"weighted repair");Wnet.add(win);restrictions=restrictions.filter(I=>!I.has(win))}
}
for(const r of wrows)assert(r.I.some(p=>Wnet.has(p)),"weighted all heavy actual rows hit");
const weighted={rows:wrows.length,pack:wp.length,edges:WE.length,productive:WC.productive,stockWeight:String(WC.totalW),packWeight:String(WC.total),overlapWeight:String(WC.pairs),chargeChecks:WC.charges,skips:wskip.length,net:Wnet.size};
const ans={banks,degenerate:{strict:dc,edges:de.length},variable:{stock:n,threshold:k,all:all.length,pack:pack.length,edges:E.length,sizeSum:sum,minSum,integral,levelChecks,skippedRelativeChecks,largeEarlier,charge,netSize:net.size,maxRepCost:Math.max(...repCosts),productive:productive.length},weighted};
if(typeof module!=="undefined")module.exports=ans;if(typeof console!=="undefined")console.log(JSON.stringify(ans,null,2));
