'use strict';
let checks=0;const ck=x=>{if(!x)throw Error('assert '+checks);checks++};
const abs=x=>x<0n?-x:x,sign=x=>x<0n?-1:x>0n?1:0,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),key=(i,j)=>i<j?i+','+j:j+','+i;
function comb(A,k,fn,s=0,V=[]){if(!k){fn(V.slice());return}for(let i=s;i<=A.length-k;i++){V.push(A[i]);comb(A,k-1,fn,i+1,V);V.pop()}}
function lift(P,i,j,k,l){let a=P[i],b=P[j],c=P[k],d=P[l],D=ori(a,b,c);return (D*d[2]-ori(b,c,d)*a[2]-ori(c,a,d)*b[2]-ori(a,b,d)*c[2])*BigInt(sign(D))}
function generic(P){let A=P.map((_,i)=>i),valid=true;comb(A,3,([i,j,k])=>{if(ori(P[i],P[j],P[k])===0n)valid=false});if(!valid)return false;comb(A,4,([i,j,k,l])=>{if(lift(P,i,j,k,l)===0n)valid=false});return valid}
function projHull(P,A){let S=A.slice().sort((i,j)=>P[i][0]!==P[j][0]?sign(P[i][0]-P[j][0]):sign(P[i][1]-P[j][1]));const half=S=>{let H=[];for(let i of S){while(H.length>=2&&ori(P[H[H.length-2]],P[H[H.length-1]],P[i])<=0n)H.pop();H.push(i)}return H};let L=half(S),U=half(S.slice().reverse());return [...L.slice(0,-1),...U.slice(0,-1)]}
let facetTests=0;
function hull(P,A){let V=new Set(),E=new Set(),T=[];comb(A,3,([i,j,k])=>{facetTests++;for(let l of A)if(l!==i&&l!==j&&l!==k&&lift(P,i,j,k,l)<0n)return;
 V.add(i);V.add(j);V.add(k);E.add(key(i,j));E.add(key(i,k));E.add(key(j,k));T.push([i,j,k])});
 let b=projHull(P,A).length;ck(E.size===3*V.size-b-3);return {V,E,T,b};
}
let feasibility=0,elims=0;
function feasible(rows){let pos=[],neg=[],zero=[];for(let r of rows){if(r[1]>0n)pos.push(r);else if(r[1]<0n)neg.push(r);else zero.push([r[0],r[2]])}
 let lo=null,hi=null;
 function bound(A,C){elims++;if(A===0n)return C>0n;if(A>0n){if(hi===null||C*hi[1]<hi[0]*A)hi=[C,A]}else{A=-A;C=-C;if(lo===null||C*lo[1]>lo[0]*A)lo=[C,A]}return lo===null||hi===null||lo[0]*hi[1]<hi[0]*lo[1]}
 for(let [a,c] of zero)if(!bound(a,c))return false;
 for(let [a,b,c] of neg)for(let [d,e,f] of pos)if(!bound(a*e-d*b,c*e-f*b))return false;
 return true;
}
function traces(P,A,m){let S=[],pairs=new Set();comb(A,m,V=>{feasibility++;let rows=[];for(let i of V)for(let j of A)if(!V.includes(j)){let p=P[i],q=P[j];rows.push([q[0]-p[0],q[1]-p[1],q[2]-p[2]])}
 if(feasible(rows)){S.push(V);comb(V,2,([i,j])=>pairs.add(key(i,j)))}});return {S,pairs}}
function equalSet(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
function inTriangle(P,p,T){let D=sign(ori(P[T[0]],P[T[1]],P[T[2]]));return [0,1,2].every(i=>sign(ori(P[T[(i+1)%3]],P[T[(i+2)%3]],P[p]))===D)}

const base=[[0n,0n,-1731007770663n],[5n,25n,322910576979n],[15n,225n,2346071906162n],[24n,576n,4454459568n],[26n,676n,167490928855n],[29n,841n,449801259603n],[33n,1089n,-938387898214n],[42n,1764n,24395194926n],[46n,2116n,1522795933897n]];
const degree=(E,i)=>[...E].filter(e=>e.split(',').map(Number).includes(i)).length;
function same(A,B){return A.size===B.size&&[...A].every(x=>B.has(x))}
const dkey=D=>D.slice().sort((a,b)=>a-b).join(',');
function stock(P,O,r){let M=new Map(),U=new Set();for(let j=0;j<=r;j++)comb(O,j,D=>{let H=hull(P,O.filter(i=>!D.includes(i)));M.set(dkey(D),{D,H});for(let e of H.E)U.add(e)});return {M,U,H:M.get('').H}}
function robust(V,i,t){for(let {D,H} of V.M.values())if(D.length<=t&&!D.includes(i)&&degree(H.E,i)!==2)return false;return true}
function maxBits(P){return Math.max(...P.flat().map(v=>abs(v).toString(2).length))}
let epsTests=0,facetPreserved=0,replacements=0,oldPairsPreserved=0,deletionStocks=0;
function insert(P,O,V,r,t0,preserve,choice){let n=P.length,i=choice===undefined?O.find(i=>robust(V,i,t0)):choice;ck(robust(V,i,t0));ck(i!==undefined);let pos=O.indexOf(i),j=O[(pos+1)%n],u=P[i],v=P[j],d=[v[0]-u[0],v[1]-u[1]],N=[d[1],-d[0]],K=1n;
 comb(O.filter(x=>x!==i),2,([a,b])=>{let D=ori(P[i],P[a],P[b]),num=ori(P[a],P[b],v)*u[2]+ori(P[b],u,v)*P[a][2]+ori(u,P[a],v)*P[b][2]-D*u[2];let c=(abs(num)+abs(D)-1n)/abs(D);if(K<c+2n)K=c+2n});
 let order=O.slice();order.splice(pos+1,0,n);let Q=null,used=0;
 for(let k=2;k<10000;k++){epsTests++;let den=1n<<BigInt(2*k),M=1n<<BigInt(k),q=P.map(a=>a.map(x=>x*den));q.push([u[0]*den+d[0]*M+N[0],u[1]*den+d[1]*M+N[1],u[2]*den+K*M]);let good=true;comb(order,3,([a,b,c])=>{if(ori(q[a],q[b],q[c])<=0n)good=false});if(!good)continue;
   // All old signs with i replaced must stay exactly the same (not merely nonzero).
   comb(O,3,T=>{let z=lift(q,...T,n);if(z===0n)good=false;if(!T.includes(i)&&sign(z)!==sign(lift(P,...T,i)))good=false});if(!good)continue;
   for(let {D,H} of V.M.values()){if(D.includes(i))continue;for(let T of H.T){if(lift(q,...T,n)<=0n){good=false;break}}if(!good)break}
   if(good){Q=q;used=k;break}
 }
 ck(Q!==null&&generic(Q));let W=stock(Q,order,r);deletionStocks+=W.M.size;
 // Check every old deleted stock containing no i and its exact facet preservation.
 for(let {D,H} of V.M.values())if(!D.includes(i)){let newH=W.M.get(dkey(D)).H;ck(newH.T.length===H.T.length+1);ck([...H.E].every(e=>newH.E.has(e)));for(let T of H.T){ck(lift(Q,...T,n)>0n);facetPreserved++}}
 else{let D0=D.filter(x=>x!==i),old=V.M.get(dkey(D0)).H,newH=W.M.get(dkey(D)).H,keyT=T=>T.slice().sort((a,b)=>a-b).join(','),mapped=new Set(old.T.map(T=>keyT(T.map(x=>x===i?n:x))));ck(same(mapped,new Set(newH.T.map(keyT))));replacements++}
 let want=Math.min(r-1,t0+1);ck(robust(W,n,want));let fresh=[];
 if(preserve){ck([...V.U].every(e=>W.U.has(e)));oldPairsPreserved+=V.U.size;let q=order.indexOf(n);for(let j=1;j<=r+1;j++){fresh.push(key(n,order[(q+j)%order.length]),key(n,order[(q-j+order.length)%order.length]))}ck(new Set(fresh).size===2*(r+1)&&fresh.every(e=>W.U.has(e)));ck(W.U.size>=V.U.size+2*(r+1))}
 return {P:Q,O:order,V:W,t:want,step:{n:n+1,ear:i,K:String(K),k:used,robust:want,oldPairs:V.U.size,newPairs:W.U.size,added:fresh,bits:maxBits(Q)}};
}

const startBase=[[1n,1n,-29874n],[4n,16n,20245n],[7n,49n,11344n],[10n,100n,36399n],[13n,169n,6082n],[16n,256n,43993n]];
let P=startBase,O=P.map((_,i)=>i),ears=[1,3,5],V=stock(P,O,1),m=2,stages=[],growth=[],oldWitnesses=0,newOldWitnesses=0,newNewWitnesses=0,spacingChecks=0;
ck(V.U.size===15&&ears.every(i=>robust(V,i,0)));let F=traces(P,O,3);ck(same(F.pairs,V.U));
stages.push({m,k:m+1,n:O.length,pairs:V.U.size,FM:F.pairs.size,ears,facets:V.H.T,bits:maxBits(P),traces:F.S});
const end=(typeof process!=='undefined'&&process.argv.includes('--long'))?6:5;
while(m<end){
  let oldO=O.slice(),oldEars=ears.slice(),oldN=oldO.length,r_old=m-1;
  ck(V.U.size===oldN*(oldN-1)/2&&ears.every(i=>robust(V,i,m-2)));let witnesses=new Map();
  // Directly verify every original pair has a deletion witness avoiding all three ears.
  for(let {D,H} of V.M.values())if(!D.some(i=>ears.includes(i)))for(let e of H.E)if(!witnesses.has(e))witnesses.set(e,D.slice());
  ck(witnesses.size===V.U.size);
  let T=stock(P,O,m),news=[],steps=[],map=new Map();deletionStocks+=T.M.size;
  for(let i of oldEars){
    ck(oldEars.filter(x=>!map.has(x)).every(x=>robust(T,x,m-2)));
    ck(news.every(x=>robust(T,x,m-1)));
    let R=insert(P,O,T,m,m-2,false,i);
    P=R.P;O=R.O;T=R.V;let z=O.length-1;map.set(i,z);news.push(z);steps.push(R.step);
    ck(oldEars.filter(x=>!map.has(x)).every(x=>robust(T,x,m-2))&&news.every(x=>robust(T,x,m-1)));
  }
  // Check the actual three classes of witnesses in the enlarged stock.
  for(let [e,D] of witnesses){ck(T.M.get(dkey(D)).H.E.has(e));oldWitnesses++}
  for(let [i,z] of map){for(let x of oldO){if(x===i){ck(T.H.E.has(key(i,z)));newOldWitnesses++;continue}
    let D=witnesses.get(key(i,x));ck(D&&!D.includes(i)&&!D.includes(x));let H=T.M.get(dkey([...D,i])).H;ck(H.E.has(key(z,x)));newOldWitnesses++;
  }}
  for(let j=0;j<3;j++){let a=news[j],b=news[(j+1)%3],ia=O.indexOf(a),ib=O.indexOf(b),D=[];for(let p=(ia+1)%O.length;p!==ib;p=(p+1)%O.length)D.push(O[p]);
    ck(D.length===m&&D.every(i=>oldO.includes(i)));spacingChecks++;ck(T.M.get(dkey(D)).H.E.has(key(a,b)));newNewWitnesses++;
  }
  ck(T.U.size===O.length*(O.length-1)/2&&news.every(i=>robust(T,i,m-1)));
  m++;V=T;ears=news;
  let F=null;if(O.length<=15){F=traces(P,O,m+1);ck(same(F.pairs,V.U))}
  stages.push({m,k:m+1,n:O.length,pairs:V.U.size,FM:F?F.pairs.size:null,ears:ears.slice(),bits:maxBits(P),steps});
  // Independent two same-order growth steps on a clone of this base, leaving next promotions untouched.
  if(m===3||m===4){let Q=P.map(a=>a.slice()),A=O.slice(),W=V,t=m-2,banks=[];
    for(let j=0;j<2;j++){let X=insert(Q,A,W,m-1,t,true);Q=X.P;A=X.O;W=X.V;ck(W.U.size===2*m*A.length-3*m*(m+1)/2);let F=traces(Q,A,m+1);ck(same(F.pairs,W.U));banks.push({...X.step,FM:F.pairs.size})}growth.push({k:m+1,banks});
  }
}
console.log(JSON.stringify({checks,epsTests,facetPreserved,replacements,oldPairsPreserved,deletionStocks,facetTests,feasibility,elims,oldWitnesses,newOldWitnesses,newNewWitnesses,spacingChecks,stages,growth}));
