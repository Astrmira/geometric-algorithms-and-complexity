"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),norm=a=>dot(a,a),dif=(a,b)=>a.map((x,i)=>x-b[i]);
const d3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
function det(A){if(A.length===1)return A[0][0];if(A.length===3)return d3(A);let s=0n;for(let i=0;i<A.length;i++){let B=A.slice(1).map(r=>r.filter((x,j)=>j!==i));s+=(i%2?-1n:1n)*A[0][i]*det(B)}return s}
function combos(n,k,cb,a=[]){if(!k){cb(a);return}for(let i=a.length?a[a.length-1]+1:0;i<=n-k;i++)combos(n,k-1,cb,[...a,i])}
function sphere(P,ids){let o=P[ids[0]],M=ids.slice(1).map(i=>dif(P[i],o).map(x=>2n*x)),b=ids.slice(1).map(i=>norm(P[i])-norm(o)),D=d3(M);if(D===0n)return null;
 let v=[0,1,2].map(j=>d3(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))));
 if(D<0n){D=-D;v=v.map(x=>-x)}let r=norm(o.map((x,i)=>D*x-v[i]));return {v,D,r,ids,power(p){return norm(p.map((x,i)=>D*x-v[i]))-r}}}
function tets(P){let all=[],gp=true;combos(P.length,4,ids=>{let B=sphere(P,ids);if(!B){gp=false;return}B.inc=0;B.support=ids.reduce((mask,i)=>mask|(1<<i),0);
 for(let i=0;i<P.length;i++){let s=B.power(P[i]);if(ids.includes(i)){ok(s===0n,"true circumsphere");}else if(s===0n)gp=false;else if(s<0n)B.inc|=1<<i}all.push(B)});return gp?all:null}
function bits(x){let j=0;while(x){x&=x-1;j++}return j}
function edges(T){let S=new Set();for(let B of T)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)S.add(B.ids[i]*32+B.ids[j]);return S}

let state=131313;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={stocks:0,blocks:0,physicalBlockTets:0,blockSamples:0,actualScaffoldEdgeContainments:0,blockExpectationIdentities:0,globalOverlapExpectationIdentities:0,emptyBlockEvents:0,actualProbabilityRatioChecks:0,physicalGridBallQueries:0,gridContainmentHits:0,gridLabelLoadChecks:0};
for(let bank=0;bank<3;bank++){
 let n=8+bank,P=null,T=null;do{P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%81)-40n));T=tets(P)}while(!T);
 let blocks=[];
 for(let z=0;z<5;z++){let ids=Array.from({length:n},(_,i)=>i).filter(i=>rng()%5!==0);if(ids.length<4)ids=[...Array(4).keys()];
  ids=ids.filter((v,i)=>i===0||v!==ids[i-1]);let A=ids.map(i=>P[i]),m=A.length,full=(1<<m)-1,base=tets(A),B=null,G=null;
  do{G=A.concat([[1200n,1200n,1200n],[-1200n,-1200n,1200n],[-1200n,1200n,-1200n],[1200n,-1200n,-1200n]].map(v=>v.map(x=>x+BigInt(rng()%17)-8n)));B=tets(G)}while(!B);
  out.blocks++;out.physicalBlockTets+=B.length;
  let scaffold=15<<m,counts=[];
  for(let S=0;S<=full;S++){let sel=S|scaffold,active=B.filter(x=>(x.support&sel)===x.support&&!(x.inc&sel)),BE=edges(active),s=bits(S),E=s<4?new Set():edges(base.filter(x=>(x.support&S)===x.support&&!(x.inc&S)));
   if(s<4){for(let i=0;i<m;i++)if(S&(1<<i))for(let j=i+1;j<m;j++)if(S&(1<<j))E.add(i*32+j)}
   for(let e of BE)if(e%32<m){ok(E.has(e),"actual original edge survives scaffold removal");out.actualScaffoldEdgeContainments++}
   ok(active.length<=E.size+4*s+6,"actual augmented tets bounded by original edges + guards");if(!S)out.emptyBlockEvents++;
   counts.push(active.length);out.blockSamples++;
  }
  let probs={};
  for(let k of [3,4,6])for(let p of [1,2]){let K=BigInt(k),a=BigInt(p),expected=0n,formula=0n;
   for(let S=0;S<=full;S++){let h=BigInt(bits(S));expected+=BigInt(counts[S])*a**h*(K-a)**(BigInt(m)-h)}
   for(let x of B){if(x.inc&scaffold)continue;let h=BigInt(bits(x.support&full)),q=BigInt(bits(x.inc&full)),z=BigInt(m)-h-q;formula+=a**h*(K-a)**q*K**z;
    if(p===2){ok(a**h<=a**4n,"actual support ratio exponent h≤4");out.actualProbabilityRatioChecks++;}}
   ok(expected===formula,"actual block Delaunay expected T direct enumeration vs support/conflict formula");out.blockExpectationIdentities++;
   probs[k+":"+p]=expected;
  }
  blocks.push({ids,m,counts,probs});
 }
 for(let k of [3,4,6])for(let p of [1,2]){let K=BigInt(k),a=BigInt(p),actual=0n,expect=0n;
  for(let S=0;S<(1<<n);S++){let sum=0;for(let Q of blocks){let M=Q.ids.reduce((s,i,j)=>s|((S&(1<<i))?(1<<j):0),0);sum+=Q.counts[M]}
   let h=BigInt(bits(S));actual+=BigInt(sum)*a**h*(K-a)**(BigInt(n)-h);}
  for(let Q of blocks)expect+=Q.probs[k+":"+p]*K**BigInt(n-Q.m);
  ok(actual===expect,"actual overlapping block expectation sum from one shared global sample");out.globalOverlapExpectationIdentities++;
 }
 for(let trial=0;trial<160;trial++){let side=16n*2n**BigInt(rng()%4),r=side/8n-BigInt(rng()%2);if(r*16n<=side)r=side/8n;
  ok(8n*r<=side&&side<16n*r,"true selected dyadic scale");let c=trial%3===0?P[trial%n].map(x=>x+BigInt(rng()%3)-1n):Array.from({length:3},()=>BigInt(rng()%121)-60n),corner=[];
  const floorDiv=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y);
  for(let i=0;i<3;i++){let Q=null;for(let shift of [0n,side/2n]){let l=floorDiv(c[i]-shift,side)*side+shift;if(c[i]-r>l&&c[i]+r<l+side){Q=l;break}}ok(Q!==null,"one true shifted grid cell strictly contains sphere coordinate projection");corner.push(Q)}
  for(let p of P)if(norm(dif(p,c))<=r*r){ok(p.every((x,i)=>corner[i]<x&&x<corner[i]+side),"actual true ball hit entirely within assigned cube");out.gridContainmentHits++}
  out.physicalGridBallQueries++;
 }
 for(let side of [16n,32n,64n,128n])for(let a=0;a<8;a++){let count=0,sh=[0,1,2].map(i=>a&(1<<i)?side/2n:0n),grid=new Map;for(let p of P){let key=p.map((x,i)=>{let u=x-sh[i];return u>=0n?u/side:-((-u+side-1n)/side)}).join(",");grid.set(key,(grid.get(key)||0)+1);count++}
  ok([...grid.values()].reduce((a,b)=>a+b,0)===n&&count===n,"each actual grid partitions labels once");out.gridLabelLoadChecks++}
 out.stocks++;
}
console.log({complete:true,...out});