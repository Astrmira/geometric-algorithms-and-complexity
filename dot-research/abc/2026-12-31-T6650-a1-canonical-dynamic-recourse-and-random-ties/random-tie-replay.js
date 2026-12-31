function main(){
let stats={asserts:0,banks:0,permutations:0,greedyVertices:0,changedStatus:0,changedParents:0,changedOutputMass:0,outputMassCertificates:0,pathCertificates:0,parentCertificates:0,lineTailChecks:0,rampControls:0,rampStatuses:0};
const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)},sq=(p,q)=>p.reduce((s,x,i)=>s+(x-q[i])**2,0),fact=n=>{let q=1;for(let i=2;i<=n;i++)q*=i;return q};
function graph(P,T){
 let G=P.map((p,i)=>P.map((q,j)=>j).filter(j=>i!==j&&sq(p,P[j])<=T*T));
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)ass(4*sq(P[i],P[j])>T*T,"not separated");
 return G
}
function event(G,W,rank,active){
 let X=[...active].sort((u,v)=>W[v]-W[u]||rank[u]-rank[v]),on=new Set,par=new Map;
 for(let x of X){let z=null;for(let y of G[x])if(on.has(y)&&(z===null||W[y]>W[z]||W[y]===W[z]&&rank[y]<rank[z]))z=y;if(z===null)on.add(x);else par.set(x,z);stats.greedyVertices++}
 let mass=new Map([...on].map(i=>[i,W[i]]));for(let [i,j] of par)mass.set(j,mass.get(j)+W[i]);return{on,par,mass}
}
function permute(n,callback){let a=Array.from({length:n},(_,i)=>i);function go(k){if(k===n){callback(a);return}for(let j=k;j<n;j++){[a[k],a[j]]=[a[j],a[k]];go(k+1);[a[k],a[j]]=[a[j],a[k]]}}go(0)}
function bank(name,P,T,W,seed,Wnew,remove=false){
 let N=P.length,G=graph(P,T),A=new Set(P.map((_,i)=>i)),B=new Set(A),hist=Array(N+1).fill(0),hh=Array(N+1).fill(0),rp=Array(N+1).fill(0),Rsum=0,ss=0,ps=0,ms=0,nn=0;
 if(remove)B.delete(seed);
 permute(N,order=>{
  let rank=Array(N);order.forEach((x,i)=>rank[x]=i);
  let e=event(G,W,rank,A),f=event(G,Wnew,rank,B),status=[],parents=[],reach=new Set,depth=Array(N).fill(-1);
  // All unchanged labels use identical relative order. Seed order need not agree.
  for(let y of G[seed])depth[y]=1;
  let Q=order.filter(i=>i!==seed).sort((u,v)=>W[v]-W[u]||rank[u]-rank[v]);
  for(let u of Q)if(depth[u]>=1){reach.add(u);for(let v of G[u])if(v!==seed&&(W[u]>W[v]||W[u]===W[v]&&rank[u]<rank[v]))depth[v]=Math.max(depth[v],depth[u]+1)}
  let max=Math.max(0,...depth);
  for(let i of Q){if(e.on.has(i)!==f.on.has(i)){status.push(i);ass(reach.has(i),"changed status unreachable");stats.pathCertificates++}
   if((e.par.get(i)??-1)!==(f.par.get(i)??-1)){parents.push(i)}
  }
  let S=new Set(status),C=new Set(parents);for(let i of parents){ass(S.has(i)||G[i].some(j=>j===seed||S.has(j)),"parent change not local");stats.parentCertificates++}
  for(let i of Q)if(e.on.has(i)&&f.on.has(i)&&e.mass.get(i)!==f.mass.get(i)){ass(G[i].some(j=>j===seed||C.has(j)),"mass change not on seed/parent-change neighbor");ms++;stats.changedOutputMass++;stats.outputMassCertificates++}
  hist[status.length]++;hh[parents.length]++;rp[max]++;ss+=status.length;ps+=parents.length;Rsum+=max;nn++;stats.permutations++;stats.changedStatus+=status.length;stats.changedParents+=parents.length
 });
 ass(nn===fact(N),"missing permutations");
 if(name.startsWith("flat-line"))for(let k=1;k<N;k++){let t=rp.slice(k).reduce((a,b)=>a+b,0);ass(t*fact(k)<=2*nn,"line factorial tail");stats.lineTailChecks++}
 stats.banks++;return{name,n:N,seed,remove,weights:W,newWeights:Wnew,permutations:nn,statusTotal:ss,parentTotal:ps,retainedOutputMassChangedTotal:ms,maxPathTotal:Rsum,statusHist:hist,parentHist:hh,pathLengthHist:rp}
}
let Pline=Array.from({length:9},(_,i)=>[9*i,0]),Pgrid=Array.from({length:9},(_,i)=>[9*(i%3),9*Math.floor(i/3)]),flat=Array(9).fill(1),heavy4=flat.map((x,i)=>i===4?2:x),heavy0=flat.map((x,i)=>i===0?2:x),mi=[3,3,2,2,2,1,3,2,1],mh=mi.map((x,i)=>i===4?4:x);
let banks=[bank("flat-line-middle",Pline,10,flat,4,heavy4),bank("flat-line-end-delete",Pline,10,flat,0,heavy0,true),bank("grid-center",Pgrid,10,flat,4,heavy4),bank("grid-mixed-three-masses",Pgrid,10,mi,4,mh)];
let ramps=[];
for(let B of [2,3,4,8,16,32,64,128,256]){
 let P=Array.from({length:B+1},(_,i)=>[9*(i-1),0]),G=graph(P,10),W=[B-1,...Array.from({length:B},(_,i)=>B-i)],V=W.slice();V[0]=B+1;let A=new Set(P.map((_,i)=>i)),rank=P.map((_,i)=>i),a=event(G,W,rank,A),b=event(G,V,rank,A),c=0;for(let i=1;i<=B;i++){ass(a.on.has(i)!==b.on.has(i),"mass ramp did not flip");c++}
 // A +1 mass change ties the former largest common mass; choose the
 // two possible relative tie orders to check the exact 1/2 event.
 let U=W.slice();U[0]=B;let r1=rank.slice(),r2=rank.slice();r2[0]=1;r2[1]=0;
 let x=event(G,U,r1,A),y=event(G,U,r2,A);for(let i=1;i<=B;i++)ass(x.on.has(i)===b.on.has(i)&&y.on.has(i)===a.on.has(i),"single unit tie consequence");
 stats.rampControls++;stats.rampStatuses+=c;ramps.push({B,totalOldMass:W.reduce((a,b)=>a+b,0),flipped:c,oneUnitExpectedNumerator:B,oneUnitExpectedDenominator:2})
}
return{stats,banks,ramps}
}
console.log(JSON.stringify(main(),null,2));