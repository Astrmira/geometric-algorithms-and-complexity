"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
const sgn=x=>x>0n?1:x<0n?-1:0;
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s}
function ids(m){let a=[];for(let i=0;m;i++,m>>>=1)if(m&1)a.push(i);return a}
function sub(m,k){let out=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===k)out.push(t);return out}
function alpha(E,n){let best=n;let used=0;for(let e of E)if(!(used&e))used|=e&-e;best=pc(used);function rec(es,d){if(d>=best)return;if(!es.length){best=d;return}let seen=0,pack=0;for(let e of es)if(!(seen&e)){seen|=e;pack++}if(d+pack>=best)return;let cnt=new Array(n).fill(0);for(let e of es)for(let b=e;b;b&=b-1)cnt[31-Math.clz32(b&-b)]++;let e=es[0],score=-1;for(let f of es){let k=0;for(let b=f;b;b&=b-1)k+=cnt[31-Math.clz32(b&-b)];if(k>score){e=f;score=k}}let bits=[];for(let b=e;b;b&=b-1)bits.push(b&-b);bits.sort((a,b)=>cnt[31-Math.clz32(b)]-cnt[31-Math.clz32(a)]);for(let b of bits)rec(es.filter(e=>!(e&b)),d+1)}rec(E,0);return n-best}
let seed=398351;function rnd(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
function shuffle(a){for(let j=a.length-1;j>0;j--){let i=rnd(j+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const stats={stocks:0,gpPlanar:0,gpLift3:0,prefixHullSides:0,circleSides:0,triBirthChecks:0,historyEdgeChecks:0,lowerSupportTests:0,lexTrials:0,actual4Facets:0,selectedHistory:0,unmarked:0,alphaChecks:0,maxBanks:0,maxRows:[],nearRows:[],generalRows:[],historicHullCounter:null};
function bank(P,tag,isMax=false,strict=true){let n=P.length,N=(1<<n)-1,B=P.map(([D,X,Y])=>[D*D,D*X,D*Y,X*X+Y*Y]),s2=new Int8Array(1<<n),s3=new Int8Array(1<<n);
for(let t of sub(N,3)){let s=sgn(det(ids(t).map(i=>P[i])));stats.gpPlanar++;if(!s){if(strict)throw Error("collinear "+tag);return false}s2[t]=s}
for(let t of sub(N,4)){let s=sgn(det(ids(t).map(i=>B[i])));stats.gpLift3++;if(!s){if(strict)throw Error("cospherical "+tag);return false}s3[t]=s}
function orient(T,w,W){let s=W[T|w];return pc(T&~((w<<1)-1))%2?-s:s}
function circ(T,w){return orient(T,w,s3)*s2[T]}
let oldL=[],H=[],allEdge=new Set,hullBirth=0,histHullEdges=new Set,Sprev=new Set,deg=[],survivors=[],missing=0,maxH=(n-2)*(n-3)/2,upperLast=[],hfinal=0,marker=[];
for(let i=2;i<=n;i++){let S=(1<<i)-1,w=1<<(i-1),hull=[],L=[],U=[],edges=new Set,oldSet=new Set(oldL);
for(let E of sub(S,2)){let s=0,ok=true;for(let b=S^E;b;b&=b-1){let z=orient(E,b&-b,s2);stats.prefixHullSides++;if(s&&s!==z){ok=false;break}s=z}if(ok){hull.push(E);histHullEdges.add(E)}}
let h=hull.length,hi=hull.some(e=>e&w);if(i>=3&&hi)hullBirth++;hfinal=h;
if(i===2)edges.add(S);else for(let t of sub(S,3)){let goodL=true,goodU=true;for(let b=S^t;b;b&=b-1){let z=circ(t,b&-b);stats.circleSides++;if(z<0)goodL=false;else goodU=false;if(!goodL&&!goodU)break}if(goodL){L.push(t);sub(t,2).forEach(e=>edges.add(e))}if(goodU)U.push(t)}
let newEdges=Array.from(edges).filter(e=>e&w).length,mi=(i-1)-newEdges;deg.push(newEdges);missing+=mi;for(let e of edges){stats.historyEdgeChecks++;ck((e&w)||allEdge.has(e),"old edge reappears");allEdge.add(e)}
if(i>=3){let births=L.filter(t=>!oldSet.has(t));stats.triBirthChecks++;ck(births.length===newEdges-(hi?1:0)&&births.every(t=>t&w),"birth count");let now=new Set(L),sv=oldL.filter(t=>now.has(t)).length;survivors.push(sv);for(let t of oldL)if(!now.has(t)){ck(circ(t,w)<0,"death must inside");H.push(t|w);if(!(t&(w>>1)))marker.push(t|w)}
if(isMax&&i>=4)ck(sv===0,"max all death");
if(i===n-1)upperLast=U;
}oldL=L}
const retire=hullBirth+2-hfinal;ck(H.length===allEdge.size-2*n+3-retire,"density identity");ck(H.length<=maxH,"upper count");
let convex=hfinal===n,delta=maxH-H.length;if(convex){ck(retire===0&&delta===missing&&marker.length<=delta,"convex defect");}
if(isMax){ck(convex&&delta===0,"exact max");stats.maxBanks++}
let L4=null,U4=null,M=1n;
for(let tr=0;tr<24;tr++){M*=10n;stats.lexTrials++;let Q=B.map((a,i)=>[...a,a[0]*M**BigInt(i+1)]),lower=[],upper=[],gp=true;for(let t of sub(N,4)){let I=ids(t),side0=0,ok=true;for(let x=N^t;x;x&=x-1){let w=x&-x,j=31-Math.clz32(w),s=sgn(det([...I.map(k=>Q[k]),Q[j]]))*s3[t];stats.lowerSupportTests++;if(!s){gp=false;ok=false;break}if(side0&&side0!==s){ok=false;break}side0=s}if(ok)(side0>0?lower:upper).push(t)}
let hset=new Set(lower),bad=H.some(t=>!hset.has(t))||upper.some(t=>!(t&(1<<(n-1))))||lower.length>maxH;
if(!gp||bad)continue;
// All (d+1)-minors need nonzero, including non-support; exact check.
if(!sub(N,5).every(t=>det(ids(t).map(i=>Q[i]))!==0n))continue;
L4=lower;U4=upper;break}
ck(L4&&U4,"lex scale");
stats.actual4Facets+=L4.length+U4.length;stats.selectedHistory+=H.length;stats.unmarked+=marker.length;
let ah=alpha(H,n),ap=alpha([...L4,...U4],n);stats.alphaChecks+=2;
if(convex){ck(ah<=Math.ceil(n/2)+1+delta,"history upper stability");ck(ap>=Math.floor(n/2)+1-2*delta,"full lower stability");ck(L4.length-H.length<=delta,"other lowers");}
if(isMax){ck(ah===Math.ceil(n/2)+1&&ap===Math.floor(n/2)+1,"max exact alpha");ck(L4.length===H.length,"all placing history");let U=new Set(U4);ck(upperLast.length===U4.length&&upperLast.every(t=>U.has(t|(1<<(n-1)))),"upper ear formula");}
let row={tag,n,convex,H:H.length,delta,retire,histPairs:allEdge.size,unmarked:marker.length,lower:L4.length,upper:U4.length,alphaHistory:ah,alphaPoly:ap};if(isMax)stats.maxRows.push(row);else if(convex)stats.nearRows.push(row);else stats.generalRows.push(row);
if(tag==="historic-hull-negative"){let fail=H.filter(t=>sub(t,2).every(e=>!histHullEdges.has(e)));ck(fail.length>0,"counter missing");stats.historicHullCounter={labels:ids(fail[0]),row}}
stats.stocks++;return true}
for(let n of [5,6,7,8,9,10,12,14,16,18])for(let j=0;j<2;j++){let ts=shuffle(Array.from({length:n},(_,i)=>BigInt(i-Math.floor(n/2))));for(let b=10n;;b*=10n){let P=ts.map((t,i)=>{let s=b**BigInt(n-i),r=s-1n;return [(1n+t*t)*s,(1n-t*t)*r,2n*t*r]});try{if(bank(P,"max-"+n+"-"+j,true,false))break}catch(e){if(b>10000n)throw e}}}
for(let n of [12,18])for(let j=0;j<3;j++){let ts=shuffle(Array.from({length:n},(_,i)=>BigInt(i-Math.floor(n/2)))),ex=Array.from({length:n},(_,i)=>n-i),k=2+j;[ex[k],ex[k+1]]=[ex[k+1],ex[k]];let b=1000000n,P=ts.map((t,i)=>{let s=b**BigInt(ex[i]),r=s-1n;return[(1n+t*t)*s,(1n-t*t)*r,2n*t*r]});bank(P,"small-defect-"+n+"-"+j)}
for(let n of [8,12,16,18])for(let j=0;j<3;j++){let ts=shuffle(Array.from({length:n},(_,i)=>BigInt(i-Math.floor(n/2)))),P=ts.map(t=>{let b=10000000n,r=b-BigInt(1+rnd(10000));return [(1n+t*t)*b,(1n-t*t)*r,2n*t*r]});if(!bank(P,"near-"+n+"-"+j,false,false))j--}
for(let n of [8,12,16])for(let j=0;j<3;j++){let P=Array.from({length:n},()=>[1n,BigInt(rnd(1001)-500),BigInt(rnd(1001)-500)]);if(!bank(P,"general-"+n+"-"+j,false,false))j--}
let CP=[[605,10],[412,440],[-78,598],[-444,405],[-601,-32],[-407,-441],[20,-603],[445,-405]],ord=[6,4,5,3,0,2,1,7];bank(ord.map(i=>[1n,...CP[i].map(BigInt)]),"historic-hull-negative");
console.log(JSON.stringify(stats,null,2));
