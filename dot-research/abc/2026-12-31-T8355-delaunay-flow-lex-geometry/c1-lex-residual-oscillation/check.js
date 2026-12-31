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

const det2=(a,b)=>a[0]*b[1]-a[1]*b[0],sgn=x=>x>0n?1:x<0n?-1:0;
const pOrient=(P,i,j,k,l)=>d3([dif(P[j],P[i]),dif(P[k],P[i]),dif(P[l],P[i])]),aOrient=(P,i,j,k)=>det2(dif(P[j].slice(0,2),P[i].slice(0,2)),dif(P[k].slice(0,2),P[i].slice(0,2)));
const maskOf=L=>L.reduce((m,i)=>m|(1<<i),0);
function gpProj(P){let good=true;combos(P.length,3,ids=>{if(aOrient(P,...ids)===0n)good=false});return good}
let state=889011;function rng(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state}
function groups(idx,fn){let G=[],last=null;for(let i of idx){let f=fn(i);ok(f===1||f===-1,"exact nonzero residual");if(last!==f){G.push({v:f,ids:[]});last=f}G[G.length-1].ids.push(i)}return G}
const out={arbitraryStocks:0,signedLexStocks:0,projectionChecks:0,planeCertificates:0,sphereCertificates:0,residualRuns:0,actualPlaneConflictSigns:0,actualSphereConflictSigns:0,actualComponentSubsetChecks:0,componentCountBounds:0,lexConstantResidualCases:0,stockSummaries:[]};
for(let bank=0;bank<6;bank++){let n=8+bank%3,P=null,T=null,s=Array.from({length:n},()=>rng()%2?1:-1),r=Array.from({length:n},()=>rng()%2?1:-1),lex=bank>=4;
 if(!lex){do{P=Array.from({length:n},()=>Array.from({length:3},()=>BigInt(rng()%81)-40n));T=gpProj(P)?tets(P):null}while(!T);out.arbitraryStocks++}
 else{
  let A=Array.from({length:n},(_,i)=>{let t=BigInt(i-Math.floor(n/2));return [t,t*t]});for(let i=n-1;i>0;i--){let j=rng()%(i+1);[A[i],A[j]]=[A[j],A[i]]}
  r.fill(1);P=[];for(let i=0;i<n;i++){let H=i?abs(P[i-1][2])*2n+1n:1n,found=false;for(let rep=0;rep<1000;rep++){let pt=[...A[i],H*BigInt(s[i])],Q=P.concat([pt]),yes=true;
   combos(i,3,ids=>{let [a,b,c]=ids;if(sgn(pOrient(Q,a,b,c,i))!==s[i]*sgn(aOrient(Q,a,b,c)))yes=false});
   combos(i,4,ids=>{let B=sphere(P,ids);if(!B||B.power(pt)<=0n)yes=false});
   if(yes){P=Q;found=true;break}H*=2n;
  }ok(found,"true integer lex lift")}
  T=tets(P);ok(T,"GP signed lex stock");out.signedLexStocks++;
 }
 ok(gpProj(P),"real generic projection");out.projectionChecks++;
 let all=Array.from({length:n},(_,i)=>i),table=new Map(T.map(t=>[t.support,t])),L=1,parts=[];
 const S=(w,J)=>sgn(pOrient(P,...J,w))*sgn(aOrient(P,...J)); // vertical residual exact, order of support irrelevant
 const R=(w,K)=>sgn(table.get(maskOf(K)).power(P[w]));
 function countG(G){L=Math.max(L,G.length);out.residualRuns+=G.length;return G}
 combos(n,3,J=>{let[a,b,c]=J,lo=all.filter(w=>w<c&&w!==a&&w!==b),hi=all.filter(w=>w>c),F1=w=>s[w]*S(w,J),F2=w=>s[c]*S(c,[a,b,w]);
  let A=countG(groups(lo,F2)),B=countG(groups(hi,F1)),O=sgn(aOrient(P,a,b,c));
  for(let e of [-1,1]){
   let C=[...A.map(g=>g.ids.filter(w=>-s[c]*g.v*sgn(aOrient(P,a,b,w))===e)),...B.map(g=>g.ids.filter(w=>s[w]*g.v*O===e))].filter(x=>x.length);
   parts.push({kind:2,len:C.length});for(let w of all){let actual=sgn(pOrient(P,a,b,c,w))===e,pred=C.some(V=>V.includes(w));ok(actual===pred,"actual plane residual-run atom union");out.actualPlaneConflictSigns++}
   for(let V of C)for(let w of V){ok(sgn(pOrient(P,a,b,c,w))===e,"actual atom physically contained");out.actualComponentSubsetChecks++}
  }
  out.planeCertificates++;
 });
 for(let B of T){let[a,b,c,d]=B.ids,lo=all.filter(w=>w<c&&w!==a&&w!==b),mid=all.filter(w=>w>c&&w<d),hi=all.filter(w=>w>d),ear=all.filter(w=>w<d&&w!==a&&w!==b&&w!==c),F=sgn(pOrient(P,a,b,c,d)),O=sgn(aOrient(P,a,b,c));
  let F1=w=>s[w]*S(w,[a,b,c]),F2=w=>s[c]*S(c,[a,b,w]),G1=w=>r[w]*R(w,[a,b,c,d]),G2=w=>r[d]*R(d,[a,b,c,w]);
  countG(groups(hi,G1));countG(groups(ear,G2));
  let C=[...groups(lo,w=>G2(w)*F2(w)).map(g=>g.ids.filter(w=>-r[d]*s[c]*g.v*sgn(aOrient(P,a,b,w))===F)),
         ...groups(mid,w=>G2(w)*F1(w)).map(g=>g.ids.filter(w=>r[d]*O*g.v*s[w]===F)),
         ...groups(hi,G1).map(g=>g.ids.filter(w=>g.v*r[w]===-1))].filter(x=>x.length);
  parts.push({kind:5,len:C.length});
  for(let w of all){let actual=B.power(P[w])<0n,pred=C.some(V=>V.includes(w));ok(actual===pred,"actual Euclidean sphere residual-run atom union");out.actualSphereConflictSigns++}
  for(let V of C)for(let w of V){ok(B.power(P[w])<0n,"actual sphere atom physically contained");out.actualComponentSubsetChecks++}
  out.sphereCertificates++;
 }
 let maxPieces=0;for(let p of parts){ok(p.len<=p.kind*L,"true residual oscillation component bound");maxPieces=Math.max(maxPieces,p.len);out.componentCountBounds++}
 if(lex){ok(L===1,"actual genuine lex stock has constant normalized defect sequences");out.lexConstantResidualCases++}
 out.stockSummaries.push({n,maxResidualRuns:L,maxActualNonemptyPieces:maxPieces,lex});
}
console.log({complete:true,...out});