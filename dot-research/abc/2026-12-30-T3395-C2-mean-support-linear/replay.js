"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
const out={intervalBanks:[],gridBanks:[],actualAbstractSigns:0,roundingSignChecks:0,observedPairChecks:0,chargedTraceChecks:0,actualPhysicalPowerChecks:0,actualPhysicalSigns:0,positiveRadiusChecks:0,standaloneHullBanks:[],standaloneQueryChecks:0,standaloneWitnessChecks:0,standaloneEdgeChecks:0,binSupportChecks:0,supportEdgeCharges:0,midSupportEdgeCharges:0};
function bin(H,gamma){let x=H.div(gamma.div(2)),a=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)a--;return Number(a)}
function score(p,Q){let [T,y,H]=p;return Q.A.mul(T).add(Q.B.mul(y)).add(Q.C.mul(T.pow(2))).add(Q.D.mul(H)).sub(Q.k)}
function checkBank(P,Qset,gamma,k,physical=false){
 let n=P.length,trace=[],byPair=new Map;
 for(let Q of Qset){let S=[];for(let i=0;i<n;i++){
  let f=score(P[i],Q);A(f.abs().cmp(gamma)>=0&&Q.D.abs().cmp(1)<=0,"actual abstract separated scalar-height score");out.actualAbstractSigns++;if(f.cmp(0)>0)S.push(i);
  let j=bin(P[i][2],gamma),rounded=v(P[i][0],P[i][1],gamma.mul(j).div(2));
  A(score(rounded,Q).cmp(0)===f.cmp(0),"actual height-bin rounding preserves all signs");out.roundingSignChecks++;
 }
 A(S.length===k,"actual k uniform trace");trace.push(S);
 for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){let key=S[j]+","+S[i];byPair.set(key,(byPair.get(key)??0)+1)}
 }
 let lam=[...byPair.values()].reduce((a,b)=>Math.max(a,b),1),maxH=P.reduce((s,p)=>s.add(p[2].abs()),q(0)).div(n).div(gamma);
 // Check the bare bin/pair argument after deleting the extreme-height labels.
 let retained=P.map((p,i)=>p[2].abs().cmp(gamma.mul(k).div(16))<=0?i:-1).filter(x=>x>=0),ret=new Set(retained),bins=new Map;
 for(let i of retained){let j=bin(P[i][2],gamma);if(!bins.has(j))bins.set(j,[]);bins.get(j).push(i)}
 const survivors=trace.filter(S=>S.every(i=>ret.has(i)));let charges=0,total=0;
 const cutoff=gamma.mul(lam),mid=new Set(retained.filter(i=>P[i][2].abs().cmp(cutoff)>0));
 const midSurvivors=survivors.filter(S=>S.filter(i=>!mid.has(i)).length<k/4);
 let midCharged=0,midPairChecks=0;
 for(let S of midSurvivors){let Hmap=new Map;for(let i of S)if(mid.has(i)){let j=bin(P[i][2],gamma);if(!Hmap.has(j))Hmap.set(j,[]);Hmap.get(j).push(i)}let w=q(0),nonsingle=0;for(let L of Hmap.values())if(L.length>=2){nonsingle+=L.length;let s=1<<Math.floor(Math.log2(L.length));w=w.add(q(L.length*(L.length-1),2*s));midPairChecks+=L.length*(L.length-1)/2} A(nonsingle>=k/4&&w.cmp(q(k,16))>=0,"improved medium stock actual charge");midCharged++}
 const groups=new Map;
 for(let S of survivors){
  let g=new Map,ii=0;for(let i of S){let j=bin(P[i][2],gamma);if(!g.has(j))g.set(j,[]);g.get(j).push(i)}
  let charge=q(0);
  for(let [j,L]of g){if(L.length<2)continue;ii+=L.length;let s=1<<Math.floor(Math.log2(L.length)),key=j+":"+s;
   if(!groups.has(key))groups.set(key,new Map);const G=groups.get(key);
   for(let i=0;i<L.length;i++)for(let l=0;l<i;l++){let pair=L[l]+","+L[i];G.set(pair,(G.get(pair)??0)+1);out.observedPairChecks++;charge=charge.add(q(1,s))}
  }
  if(k>=16){A(ii>=k/4,"bounded retained bin number forces non-singleton hits");A(charge.cmp(q(k,16))>=0,"actual trace weighted pair charge");out.chargedTraceChecks++}
  charges+=ii;
 }
 
 function pathGraph(binMap){let E=[];for(let L of binMap.values()){L=[...L].sort((i,j)=>P[i][0].cmp(P[j][0]));for(let i=1;i<L.length;i++)E.push([L[i-1],L[i]])}return E}
 function chargeGraph(S,E,allow){let T=new Set(S.filter(i=>allow.has(i))),perBin=new Map;for(let i of T){let j=bin(P[i][2],gamma);perBin.set(j,(perBin.get(j)??0)+1)}
  let count=E.filter(([i,j])=>T.has(i)&&T.has(j)).length;A(count>=T.size-perBin.size,"actual bin slice support graph edge count");out.binSupportChecks++;
  // For these path graph controls, verify actual connectivity of each hit slice.
  let bf=new Map;for(let i of T)bf.set(i,[]);
  for(let [i,j]of E)if(T.has(i)&&T.has(j)){bf.get(i).push(j);bf.get(j).push(i)}
  let vis=new Set,comp=0;for(let i of T)if(!vis.has(i)){comp++;let Q=[i];vis.add(i);while(Q.length)for(let j of bf.get(Q.pop()))if(!vis.has(j)){vis.add(j);Q.push(j)}}A(comp===perBin.size,"real bin slices connected in fixed support graph");
  return count}
 let E=pathGraph(bins),sumE=0;
 for(let S of trace)chargeGraph(S,E,ret);
 for(let S of survivors){let z=chargeGraph(S,E,ret);if(k>=16)A(z>=k/2,"extreme-removed actual trace has linear fixed-edge charge");sumE+=z}
 A(sumE<=lam*E.length,"all fixed support edges obey actual pair codegree");out.supportEdgeCharges+=sumE;
 let midbins=new Map;for(let i of mid){let j=bin(P[i][2],gamma);if(!midbins.has(j))midbins.set(j,[]);midbins.get(j).push(i)}
 let ME=pathGraph(midbins),sumM=0;
 for(let S of midSurvivors){let z=chargeGraph(S,ME,mid);A(z>=k/4,"medium residual trace has linear fixed-edge charge");sumM+=z}
 A(sumM<=lam*ME.length,"middle fixed graph total actual lambda charge");out.midSupportEdgeCharges+=sumM;
 let distinct=0,maxRatio=q(0);
 for(let [id,G]of groups){let [j,s]=id.split(":").map(Number),m=bins.get(j).length,ratio=q(G.size,m*s);maxRatio=max(maxRatio,ratio);distinct+=G.size;
  for(let c of G.values())A(c<=lam,"exact true pair codegree carried through bin-depth charge");
 }
 if(physical){
  const eps=dyad(20);
  let qchecks=Qset.filter((_,i)=>i===0||i===Qset.length-1||i===Math.floor(Qset.length/2));
  for(let Q of qchecks){
   let Ncap=[eps.pow(6).mul(Q.A),eps.pow(3).mul(Q.B),Q.D],n4=eps.pow(2).mul(Q.C).mul(-2),kcap=n4.add(eps.pow(10).mul(Q.k));
   let den=n4.add(kcap),c=Ncap.map(x=>x.div(den));
   A(den.cmp(0)>0,"bounded real ball side");let radius2=norm(c).add(n4.sub(kcap).div(den));A(radius2.cmp(0)>0);out.positiveRadiusChecks++;
   for(let i=0;i<P.length;i++){
    let [T,y,H]=P[i],u=[eps.pow(4).mul(T),eps.pow(7).mul(y),eps.pow(10).mul(H)],p=scale(u,q(1,2));
    let h=q(1).div(q(1).add(norm(p))),x=scale(u,h).concat([h.mul(2).sub(1)]);
    A(norm(x).eq(1),"actual rank-one sphere point");
    let cap=dot(Ncap,x.slice(0,3)).add(n4.mul(x[3])).sub(kcap),actual=radius2.sub(norm(sub(p,c)));
    A(actual.mul(den).div(q(1).add(norm(p))).eq(cap),"actual true 3D ball cap identity");out.actualPhysicalPowerChecks++;
    A(actual.cmp(0)===score(P[i],Q).cmp(0),"true finite physical trace agrees with abstract bank");out.actualPhysicalSigns++;
   }
  }
 }
 return {labels:n,k,traces:trace.length,actualPairCodegree:lam,meanHeightOverMargin:maxH.str(),extremeLabels:n-retained.length,survivingTraces:survivors.length,occupiedBins:bins.size,nonSingletonHitCharges:charges,distinctChargedPairs:distinct,maxObservedRatioToLinearDepthPairBound:maxRatio.str(),improvedCutoff:cutoff.str(),midLabels:mid.size,midSurvivingTraces:midSurvivors.length,midCharged,midPairChecks,fixedSupportEdges:E.length,fixedSupportCharge:sumE,midFixedSupportEdges:ME.length,midFixedSupportCharge:sumM}
}
for(let k of [32,64,128]){
 let n=4*k+17,P=range(n).map(i=>{let H=i===0?q(k):i===n-1?q(-k):q((i%7)-3,4);return v(i,i%11,H)});
 let Qset=[];
 for(let s=0;s<=n-k;s++){let a=q(2*s+k-1,2),r2=q(k,2).pow(2);Qset.push({A:a.mul(2),B:q((s%3)-1,100),C:q(-1),D:q(s%2?1:-1,64),k:a.pow(2).sub(r2)})}
 out.intervalBanks.push(checkBank(P,Qset,q(1,2),k,k===32));
}
for(let k of [4,6,8]){
 let P=[];for(let x=0;x<k;x++)for(let y=0;y<k;y++)P.push(v(x,y,y*y));
 let Qset=[];for(let i=0;i<k;i++){Qset.push({A:q(2*i),B:q(0),C:q(-1),D:q(0),k:q(i*i).sub(q(1,2))});
 Qset.push({A:q(0),B:q(2*i),C:q(-1,100*k*k),D:q(-1),k:q(i*i).sub(q(1,2))})}
 out.gridBanks.push(checkBank(P,Qset,q(1,4),k,true));
}

out.disjointMediumBanks=[];
for(let k of [256,512]){
 let n=5*k,P=range(n).map(i=>{let H=i===n-1?q(k):i<k?q(6+(i%3),1):i<2*k?q(5+(i%8),2):q(0);return v(i,i%7,H)});
 let Qset=[];
 for(let s=0;s<=n-k;s+=k){let a=q(2*s+k-1,2);Qset.push({A:a.mul(2),B:q(0),C:q(-1),D:q(1,64),k:a.pow(2).sub(q(k,2).pow(2))})}
 out.disjointMediumBanks.push(checkBank(P,Qset,q(1,2),k,false));
}

function cross(a,b){return [a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))]}
function hullEdges(P,nHull){
 let E=new Set(),faces=0;
 for(let i=0;i<nHull;i++)for(let j=i+1;j<nHull;j++)for(let k=j+1;k<nHull;k++){
  const n=cross(sub(P[j],P[i]),sub(P[k],P[i]));if(norm(n).eq(0))continue;
  let sign=0,ok=true;
  for(let l=0;l<P.length;l++)if(![i,j,k].includes(l)){
   let z=dot(n,sub(P[l],P[i])).cmp(0);if(z===0||(sign!==0&&sign!==z)){ok=false;break}sign=z;
  }
  if(ok){faces++;for(let [a,b]of [[i,j],[i,k],[j,k]])E.add(a+","+b)}
 }
 A(E.size<=3*nHull-6,"actual triangular hull edge linear bound");
 return {E:[...E].map(s=>s.split(",").map(Number)),faces};
}
function testSupport(name,P,nHull,E,witnesses){
 let map=new Map;for(let i=0;i<P.length;i++)map.set(i,[]);
 for(let [i,j]of E){map.get(i).push(j);map.get(j).push(i)}
 for(let i=nHull;i<P.length;i++){
  const W=witnesses[i-nHull];let wsum=q(0),X=v(0,0,0);
  for(let [j,a]of W){A(a.cmp(0)>0);wsum=wsum.add(a);X=add(X,scale(P[j],a));A(map.get(i).includes(j),"fixed positive witness graph edge")}
  A(wsum.eq(1)&&X.every((a,j)=>a.eq(P[i][j])),"exact convex-combination witness");
 }
 let queries=0,edges=0,wchecks=0;
 for(let a of [-3,-1,0,2,5])for(let b of [-2,0,3])for(let c of [-4,0,1,6]){
  if(a===0&&b===0&&c===0)continue;const n=v(a,b,c),vals=P.map(p=>dot(p,n)),uniq=[...new Map(vals.map(v=>[v.str(),v])).values()].sort((a,b)=>a.cmp(b));
  let thresholds=[uniq[0].sub(1),uniq.at(-1).add(1)];for(let i=1;i<uniq.length;i++)thresholds.push(uniq[i].add(uniq[i-1]).div(2));
  for(let t of thresholds){let hits=new Set(range(P.length).filter(i=>vals[i].cmp(t)>0));if(!hits.size)continue;
   for(let i of hits)if(i>=nHull){A(witnesses[i-nHull].some(([j])=>hits.has(j)),"every hit nonvertex has actual hit fixed hull witness");wchecks++}
   let vis=new Set([hits.values().next().value]),Q=[...vis];while(Q.length)for(let j of map.get(Q.pop()))if(hits.has(j)&&!vis.has(j)){vis.add(j);Q.push(j)}
   A(vis.size===hits.size,"arbitrary strict affine halfspace trace connected in actual fixed support graph");
   let m=E.filter(([i,j])=>hits.has(i)&&hits.has(j)).length;A(m>=hits.size-1,"actual induced edge charge");edges+=m;queries++;
  }
 }
 out.standaloneQueryChecks+=queries;out.standaloneWitnessChecks+=wchecks;out.standaloneEdgeChecks+=edges;
 out.standaloneHullBanks.push({name,stock:P.length,hullVertices:nHull,fixedEdges:E.length,actualHalfspaces:queries,witnessChecks:wchecks,inducedEdgeChecks:edges});
}
for(let nHull of [4,7,10]){
 let P=range(nHull).map(i=>{let t=i-3;return v(t,t*t,t*t*t)}),W=[];
 for(let k=0;k<4;k++){
  let ids=[k%nHull,(k+1)%nHull,(k+2)%nHull,(k+3)%nHull],coeff=[q(1,10),q(2,10),q(3,10),q(4,10)];let X=v(0,0,0);for(let j=0;j<4;j++)X=add(X,scale(P[ids[j]],coeff[j]));
  W.push(ids.map((i,j)=>[i,coeff[j]]));P.push(X);
 }
 let {E}=hullEdges(P,nHull);for(let i=nHull;i<P.length;i++)for(let [j]of W[i-nHull])E.push([j,i]);
 testSupport("cyclic 3D hull with true interior labels "+nHull,P,nHull,E,W);
}
{
 let P=[v(0,0,0),v(8,0,0),v(0,8,0),v(8,8,0),v(4,4,0),v(0,0,0),v(4,0,0)];
 let W=[[[0,q(1,4)],[1,q(1,4)],[2,q(1,4)],[3,q(1,4)]],[[0,q(1)]],[[0,q(1,2)],[1,q(1,2)]]],E=[[0,1],[1,3],[3,2],[2,0]];
 for(let i=4;i<P.length;i++)for(let [j]of W[i-4])E.push([j,i]);
 testSupport("planar hull, interior, boundary and duplicate labels",P,4,E,W);
}
{
 let P=[v(-2,0,0),v(2,0,0),v(0,0,0),v(-2,0,0),v(1,0,0)],W=[[[0,q(1,2)],[1,q(1,2)]],[[0,q(1)]],[[0,q(1,4)],[1,q(3,4)]]],E=[[0,1]];
 for(let i=2;i<P.length;i++)for(let [j]of W[i-2])E.push([j,i]);testSupport("line hull and repeated endpoints",P,2,E,W);
}
console.log(JSON.stringify(out,null,2))