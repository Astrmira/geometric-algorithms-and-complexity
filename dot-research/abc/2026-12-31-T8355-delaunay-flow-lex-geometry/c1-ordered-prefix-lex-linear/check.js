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

const det2=(a,b)=>a[0]*b[1]-a[1]*b[0],orient=(A,a,b,w)=>det2(dif(A[b],A[a]),dif(A[w],A[a]));
const sgn=x=>x>0n?1:x<0n?-1:0,maskOf=L=>L.reduce((m,i)=>m|(1<<i),0);
let state=7654321;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
function gp2(A){let ok=true;combos(A.length,3,ids=>{if(orient(A,...ids)===0n)ok=false});return ok}
function planeOrient(P,a,b,c,w){return d3([dif(P[b],P[a]),dif(P[c],P[a]),dif(P[w],P[a])])}
function ranks(mask,n){return Array.from({length:n},(_,i)=>i).filter(i=>mask&(1<<i))}
const out={orderedStocks:0,orderedSampleMasks:0,actualPrefixHullEdges:0,maximumConflictLists:0,edgeBirthEventChecks:0,exactBirthProbabilityIdentities:0,exactTailProbabilityIdentities:0,actualMissedPrefixQueries:0,actualTwoEdgeCovers:0,actualQueryHitsCovered:0,lexStocks:0,lexHeightConditionChecks:0,lexSphereConditionChecks:0,lexTetraConflicts:0,lexFacetConflicts:0,lexNeighborlyExamples:0,lexMaxHeightBits:0};
for(let bank=0;bank<3;bank++){
 let n=8+bank,A=null;do{A=Array.from({length:n},()=>Array.from({length:2},()=>BigInt(rng()%151)-75n))}while(!gp2(A));
 let seed=7,full=(1<<n)-1,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let sign of [-1,1]){let support=(1<<a)|(1<<b),outside=0;for(let w=0;w<n;w++)if(sgn(orient(A,a,b,w))===sign)outside|=1<<w;
  E.push({a,b,sign,support,outside,birth:Math.max(2,b),id:E.length})}
 let catalogs=new Map();
 for(let S=0;S<=full;S++)if((S&seed)===seed){
  let ever=new Map(),prefixes=[];
  for(let t=2;t<n;t++){let pref=(1<<(t+1))-1,St=S&pref,L=E.filter(e=>(e.support&St)===e.support&&!(e.outside&St));
   ok(L.length>=3,"actual GP planar hull edges");out.actualPrefixHullEdges+=L.length;
   for(let e of L){let q=(e.outside&pref);ever.set(e.id,(ever.get(e.id)||0)|q)}prefixes.push({t,L});}
  ok(ever.size<=2*bits(S)-3,"actual linear ever-born hull edges");
  for(let e of E){let born=(e.support&S)===e.support&&!(e.outside&S&((1<<(e.birth+1))-1));ok(born===ever.has(e.id),"actual edge birth event");out.edgeBirthEventChecks++;
   if(born){let pre=e.outside&((1<<(e.birth+1))-1),post=ranks(e.outside&~((1<<(e.birth+1))-1),n),tail=0;for(let i of post){if(S&(1<<i))break;tail|=1<<i}
    ok((pre|tail)===ever.get(e.id),"max true edge conflict is pre + initial post run");out.maximumConflictLists++;
    let C=catalogs.get(e.id)||[];C.push({S,tail:bits(tail)});catalogs.set(e.id,C);}
  }
  // Independent actual missed query via support direction. Pick arbitrary normals:
  for(let j=0;j<4;j++){let t=2+(rng()%(n-2)),pref=(1<<(t+1))-1,St=S&pref,dir=[BigInt(rng()%23)-11n,BigInt(rng()%23)-11n];if(!norm(dir))dir=[1n,0n];
   let M=null,nearest=-1;for(let i of ranks(St,n)){let val=dot(A[i],dir);if(M===null||val>M){M=val;nearest=i}}
   let cutoff=M+BigInt(rng()%7),hits=ranks(pref,n).filter(i=>dot(A[i],dir)>cutoff);if(!hits.length)continue;
   let L=prefixes[t-2].L.filter(e=>e.a===nearest||e.b===nearest);ok(L.length===2,"two actual hull edges at maximizing sample site");
   for(let i of hits){ok(L.some(e=>(e.outside&(1<<i))!==0),"actual missed prefix-halfplane hit in two edge covers");out.actualQueryHitsCovered++}
   ok(Math.max(...L.map(e=>hits.filter(i=>ever.get(e.id)&(1<<i)).length))*2>=hits.length,"actual max initial conflict lists cover enough");
   out.actualTwoEdgeCovers++;out.actualMissedPrefixQueries++;
  }
  out.orderedSampleMasks++;
 }
 for(let e of E){let C=catalogs.get(e.id)||[],q=e.outside&((1<<(e.birth+1))-1),noSeed=!(q&seed),h=bits(e.support&~seed),q0=bits(q&~seed),z=bits(e.outside&~((1<<(e.birth+1))-1)),free=n-3;
  for(let k of [4,6,8])for(let t of [1,2]){let K=BigInt(k),p=BigInt(t),exact=0n,tailCounts=Array(z+1).fill(0n);
   for(let {S,tail} of C){let j=bits(S&~seed),w=p**BigInt(j)*(K-p)**BigInt(free-j);exact+=w;tailCounts[tail]+=w}
   let F=noSeed?p**BigInt(h)*(K-p)**BigInt(q0)*K**BigInt(free-h-q0):0n;
   ok(exact===F,"actual ordered hull edge probability");
   out.exactBirthProbabilityIdentities++;
   for(let len=0;len<=z;len++){let g=len<z?p*(K-p)**BigInt(len)*K**BigInt(z-len-1):(K-p)**BigInt(z);
    ok(tailCounts[len]*K**BigInt(z)===F*g,"actual post edge conflict geometric tail probability");out.exactTailProbabilityIdentities++;}
  }
 }
 out.orderedStocks++;
}
for(let bank=0;bank<4;bank++){
 let n=8+bank%2,A=null;
 if(bank<2){let L=Array.from({length:n},(_,i)=>{let t=BigInt(i-Math.floor(n/2));return [t,t*t]});for(let i=n-1;i>0;i--){let j=rng()%(i+1);[L[i],L[j]]=[L[j],L[i]]}A=L;}else{do{A=Array.from({length:n},()=>Array.from({length:2},()=>BigInt(rng()%51)-25n))}while(!gp2(A))}
 ok(gp2(A),"base GP");let sigma=Array.from({length:n},(_,i)=>bank===0?1:(rng()%2?1:-1)),P=[];
 for(let i=0;i<n;i++){
  let H=i?abs(P[i-1][2])*2n+1n:1n,found=false;
  for(let rep=0;rep<1000;rep++){
   let candidate=[...A[i],H*BigInt(sigma[i])],Q=P.concat([candidate]),yes=true;
   combos(i,3,ids=>{let [a,b,c]=ids;if(sgn(planeOrient(Q,a,b,c,i))!==sigma[i]*sgn(orient(A,a,b,c)))yes=false});
   combos(i,4,ids=>{let B=sphere(P,ids);if(!B||B.power(candidate)<=0n)yes=false});
   if(yes){P=Q;found=true;break}H*=2n;
  }
  ok(found,"actual rational lex+positive sphere height exists");out.lexMaxHeightBits=Math.max(out.lexMaxHeightBits,H.toString(2).length);
  combos(i,3,ids=>{ok(sgn(planeOrient(P,...ids,i))===sigma[i]*sgn(orient(A,...ids)),"true first lex lift");out.lexHeightConditionChecks++});
  combos(i,4,ids=>{let B=sphere(P,ids);ok(B.power(P[i])>0n,"true positive paraboloid lex lift");out.lexSphereConditionChecks++})
 }
 let T=tets(P);ok(T,"true double-lift GP");
 for(let B of T){let [a,b,c,d]=B.ids,F=sgn(orient(A,a,b,c))*sigma[d];
  for(let w=0;w<n;w++){let actual=B.power(P[w])<0n,pred=w<c?(-sigma[c]*sgn(orient(A,a,b,w))===F):w>c&&w<d&&sigma[w]===sigma[d];
   ok(actual===pred,"actual lifted tetra conflict prefix-halfplane plus signed interval");out.lexTetraConflicts++}
 }
 combos(n,3,ids=>{let [a,b,c]=ids;for(let sign of [-1,1])for(let w=0;w<n;w++){let actual=sgn(planeOrient(P,a,b,c,w))===sign,
   pred=w<c?(-sigma[c]*sgn(orient(A,a,b,w))===sign):w>c&&sigma[w]*sgn(orient(A,a,b,c))===sign;
  ok(actual===pred,"actual lifted oriented facet conflicts prefix-halfplane plus signed suffix");out.lexFacetConflicts++}});
 let E=edges(T.filter(B=>!B.inc));if(bank<2){ok(E.size===n*(n-1)/2,"actual convex-base K-lifting neighborly Delaunay");out.lexNeighborlyExamples++}
 out.lexStocks++;
}
console.log({complete:true,...out});
