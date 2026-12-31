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

const pair=(i,j)=>Math.min(i,j)*32+Math.max(i,j),fullpairs=ids=>{let E=new Set;for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)E.add(pair(ids[i],ids[j]));return E};
const idsOf=(n,S)=>Array.from({length:n},(_,i)=>i).filter(i=>S&(1<<i));
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a||1n}
function Q(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
const plus=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),minus=(x,y)=>Q(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),times=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],C2=m=>BigInt(m*(m-1)/2);
let state=416666;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
const out={stocks:0,actualSubsets:0,markedFiveSubsets:0,actualMissingPairUnionChecks:0,actualUniformInsertionTransitions:0,actualUniformRemovedEdges:0,uniformFlowEqualities:0,uniformHellyUpperChecks:0,uniformEnergyTelescopes:0,bernoulliPivotalChecks:0,bernoulliDerivativeIdentities:0,bernoulliWidth3BoundChecks:0,bernoulliDeathSamples:0};
for(let bank=0;bank<3;bank++){
 let n=8+bank,P=null,T=null;do{P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%123)-61n));T=tets(P)}while(!T);
 let full=(1<<n)-1,E=[],def=[],marks=[],bySize=Array.from({length:n+1},()=>[]);
 for(let S=0;S<=full;S++){let ids=idsOf(n,S),m=ids.length,all=fullpairs(ids),graph=m<4?all:edges(T.filter(x=>(x.support&S)===x.support&&!(x.inc&S)));
  E[S]=graph;def[S]=new Set([...all].filter(e=>!graph.has(e)));bySize[m].push(S);
  if(m===5){ok(def[S].size<=1,"true five-subset has at most one missing Delaunay pair");if(def[S].size){marks.push({S,e:[...def[S]][0]});out.markedFiveSubsets++;}}
  out.actualSubsets++;
 }
 for(let S=0;S<=full;S++){let U=new Set(marks.filter(x=>(x.S&S)===x.S).map(x=>x.e));ok(U.size===def[S].size&&[...U].every(e=>def[S].has(e)),"actual graph absence exactly marked 5-subset union");out.actualMissingPairUnionChecks++}
 let F=[],D=[],I=[],sum=Q(0n);
 for(let m=2;m<=n;m++){let ss=bySize[m],den=BigInt(ss.length),f=ss.reduce((s,S)=>s+BigInt(def[S].size),0n),d=ss.reduce((s,S)=>s+BigInt(E[S].size),0n);
  F[m]=Q(f,den*C2(m));D[m]=Q(d,den);if(m===n)continue;
  let lost=0n,count=0n;for(let S of ss)for(let x=0;x<n;x++)if(!(S&(1<<x))){let rem=[...E[S]].filter(e=>!E[S|(1<<x)].has(e));lost+=BigInt(rem.length);count++;out.actualUniformInsertionTransitions++;out.actualUniformRemovedEdges+=rem.length}
  I[m]=Q(lost,count);
 }
 for(let m=2;m<n;m++){
  let rhs=times(Q(C2(m)),minus(F[m+1],F[m])),rhs2=minus(D[m],times(Q(BigInt(m-1),BigInt(m+1)),D[m+1]));
  ok(cmp(I[m],rhs)===0n&&cmp(I[m],rhs2)===0n&&cmp(F[m+1],F[m])>=0n,"actual uniform edge death flow identities");out.uniformFlowEqualities++;
  if(m>=4){ok(cmp(I[m],times(Q(3n*BigInt(m),2n),F[m+1]))<=0n,"actual Helly width-3 rate upper");out.uniformHellyUpperChecks++}
  sum=plus(sum,times(I[m],Q(1n,C2(m))));
 }
 ok(cmp(sum,F[n])===0n,"exact normalized death energy telescopes");out.uniformEnergyTelescopes++;
 for(let den of [3n,5n,7n]){
  let num=1n,denF=den**BigInt(n-2),pairCount=C2(n),A=0n,der=0n;
  for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){let e=pair(u,v),ends=(1<<u)|(1<<v),free=full^ends;
   for(let S=free;;S=(S-1)&free){let h=BigInt(bits(S)),z=BigInt(n-2)-h;if(def[S|ends].has(e))A+=num**h*(den-num)**z;if(!S)break}
   for(let x=0;x<n;x++)if(!(ends&(1<<x))){let F2=free^(1<<x);
    for(let S=F2;;S=(S-1)&F2){let before=def[S|ends].has(e),after=def[S|ends|(1<<x)].has(e);ok(!before||after,"actual blocker monotone");if(!before&&after){let h=BigInt(bits(S)),z=BigInt(n-3)-h;der+=num**h*(den-num)**z;}out.bernoulliPivotalChecks++;if(!S)break}
   }
  }
  let f=Q(A,pairCount*denF),fp=Q(der,pairCount*den**BigInt(n-3));
  ok(cmp(times(Q(num,den),fp),times(Q(3n),f))<=0n,"actual width3 Russo derivative bound");out.bernoulliWidth3BoundChecks++;
  let deaths=0n;for(let S=0;S<=full;S++){let h=BigInt(bits(S)),z=BigInt(n)-h,w=num**h*(den-num)**z;for(let x=0;x<n;x++)if(!(S&(1<<x))){let lose=[...E[S]].filter(e=>!E[S|(1<<x)].has(e)).length;deaths+=w*BigInt(lose);out.bernoulliDeathSamples++}}
  let actual=Q(deaths,BigInt(n)*den**BigInt(n)),rhs=times(Q(BigInt(n-1)*num*num*(den-num),2n*den**3n),fp);
  ok(cmp(actual,rhs)===0n,"actual Bernoulli death derivative equation");out.bernoulliDerivativeIdentities++;
 }
 out.stocks++;
}
console.log({complete:true,...out});