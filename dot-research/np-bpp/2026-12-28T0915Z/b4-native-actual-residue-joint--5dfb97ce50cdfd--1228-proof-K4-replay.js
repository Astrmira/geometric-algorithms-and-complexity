// Re-use actual K4 pair-source N126. Two disjoint bank rows, integer product states.
function assert(x,m){if(!x)throw Error(m)}
const d=4,edges=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],M=6,N=126;
let rows=[],code=[];for(let rep=0;rep<3;rep++)for(let i=0;i<M;i++){let p=[];for(let j of [...edges[i],d+i]){p.push(code.length);code.push([j,1]);}rows.push(p);}
let high=code.length;for(let i=0;i<d+M;i++){let a=[...Array(high).keys()].filter(j=>code[j][0]===i);for(let s of [0,1])for(let q=0;q<a.length;q+=3){let u=code.length,v=u+1;code.push([-1,0],[i,-1]);for(let t=0;t<3;t++)rows.push([a[(q+t+s)%a.length],u,v]);}}
assert(code.length===N&&rows.length===N,'actual counts');
let deg=Array(N).fill(0),set=new Set;for(let row of rows){assert(new Set(row).size===3,'proper');let k=row.slice().sort((a,b)=>a-b).join(',');assert(!set.has(k),'distinct');set.add(k);for(let i of row)deg[i]++}assert(deg.every(x=>x===3),'cubic');
function word(a,b){let x=Array(d).fill(0);if(a<2)x[a]=1;if(b<2)x[2+b]=1;let logical=x.concat(edges.map(([i,j])=>1-x[i]-x[j]));let w=code.map(([i,s])=>s===0?0:s===1?logical[i]:1-logical[i]);assert(rows.every(r=>r.reduce((s,i)=>s+w[i],0)===1),'actual integer exact row equations');return w;}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),norm=a=>dot(a,a),x0=word(2,2),A=[0,1,2].map(a=>word(a,2).map((x,i)=>x-x0[i])),B=[0,1,2].map(b=>word(2,b).map((x,i)=>x-x0[i]));
for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert(word(i,j).every((x,k)=>x===x0[k]+A[i][k]+B[j][k]),'additive');
let cross=A.map(a=>B.map(b=>dot(a,b)));assert(JSON.stringify(cross)===JSON.stringify([[5,5,0],[5,5,0],[0,0,0]]),'rank1 cross');
let leaves=[A,B].map((bank,s)=>bank.map((y,i)=>({i,y,c:norm(y)+2*dot(x0,y),sig:dot(y,(s?A:B)[0])})));
assert(leaves.every(a=>a.every(o=>o.c===0)),'single atom exact');
function opt(h){let tabs=leaves.map(bank=>{let map=new Map;for(let o of bank){let key=h?Math.floor(o.sig/h):o.sig,old=map.get(key);if(!old||o.c<old.c)map.set(key,o);}return map});
 let best=null;for(let a of tabs[0].values())for(let b of tabs[1].values()){let c=a.c+b.c+2*dot(a.y,b.y);if(!best||c<best.c)best={a:a.i,b:b.i,c}}let v=word(best.a,best.b),E=norm(v)-N/3;assert(E===best.c,'exact energy');
 let bits=v.map(x=>x<=0?0:1),hist0=[0,0,0,0];for(let r of rows)hist0[r.reduce((s,i)=>s+bits[i],0)]++;let W=bits.reduce((s,x)=>s+x,0),Q0=hist0[0]+hist0[2]+hist0[3],beforeW=W;while(W>N/3){bits[bits.indexOf(1)]=0;W--}
 let hist=[0,0,0,0];for(let r of rows)hist[r.reduce((s,i)=>s+bits[i],0)]++;let D=hist[0]+hist[2];assert(D<=2*Q0&&D<=3*E,'clamp bound');return {h,states:tabs.map(m=>m.size),...best,E,changed:v.filter(x=>x!==0&&x!==1).length,beforeW,hist0,W,hist,D};}
let exact=opt(0),coarse=opt(6);assert(exact.E===0&&coarse.E===10,'strict quantization');
return {N,cross,exact,coarse};