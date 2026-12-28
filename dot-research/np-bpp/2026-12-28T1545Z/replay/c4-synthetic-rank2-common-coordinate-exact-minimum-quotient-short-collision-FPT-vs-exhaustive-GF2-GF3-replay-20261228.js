function run(){
let seed=0x41aa97d3;function rng(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
const results=[];
for(let p of [2,3]){
let checks=0,found=0,noCap=0,nodes=0,cores=0,collisionChecks=0,maxCore=0,subspaces=0;
for(let d of (p===2?[3,4,5,6]:[3,4,5])){
let powers=Array.from({length:d},(_,i)=>p**i),q=p**d;
function dig(x,i){return Math.floor(x/powers[i])%p}
function comb(a,b,c=1){let s=0;for(let i=0;i<d;i++)s+=((dig(a,i)+c*dig(b,i))%p+p)%p*powers[i];return s}
function scale(a,c){return comb(0,a,c)}
function norm(a){if(!a)return 0;for(let i=d-1;i>=0;i--)if(dig(a,i)){for(let c=1;c<p;c++)if(c*dig(a,i)%p===1)return scale(a,c)}throw Error('norm')}
function red(A,x){for(let i=d-1;i>=0;i--)if(A[i]&&dig(x,i))x=comb(x,A[i],-dig(x,i));return x}
function add(A,x){let R=A.slice();x=red(R,x);if(!x)return null;x=norm(x);let i=d-1;while(!dig(x,i))i--;for(let j=i+1;j<d;j++)if(R[j]&&dig(R[j],i))R[j]=comb(R[j],x,-dig(R[j],i));R[i]=x;return R}
function basis(xs){let A=Array(d).fill(0);for(let x of xs){let B=add(A,x);if(B)A=B}return A}
function rank(xs){return basis(xs).filter(Boolean).length}
function span(xs){let A=basis(xs).filter(Boolean),S=[0];for(let x of A){let old=S.slice();for(let a of old)for(let c=1;c<p;c++)S.push(comb(a,x,c))}return S}
function project(E,A){return E.map(P=>[...new Set(P.map(x=>red(A,x)).filter(Boolean))])}
function compat(E){
let planes=new Map, unary=new Set;
for(let P of E){let L=[...new Set(P.map(norm))].filter(Boolean).sort((a,b)=>a-b);
if(L.length===1)unary.add(L[0]);else if(L.length===p+1)planes.set(L.join(','),L);else if(L.length!==0)throw Error('bad plane');}
let counts=new Map;for(let P of planes.values())for(let x of P)counts.set(x,(counts.get(x)||0)+1);
let axes=new Set(unary);for(let P of planes.values()){let F=P.filter(x=>unary.has(x)||counts.get(x)>1);if(F.length>2)return false;for(let x of P)if(F.length<2&&!F.includes(x))F.push(x);F.forEach(x=>axes.add(x))}
return axes.size===rank(axes)}
function core(E){let C=E.slice();for(let i=C.length-1;i>=0;i--){let a=C.slice(0,i).concat(C.slice(i+1));if(!compat(a))C=a}if(compat(C)||C.some((_,i)=>!compat(C.filter((_,j)=>i!==j))))throw Error('minimal');return C}
function candidates(C){let T=[0,...new Set(C.flat())],S=new Set;for(let i=0;i<T.length;i++)for(let j=0;j<i;j++){let x=norm(comb(T[i],T[j],-1));if(x)S.add(x)}return [...S].sort((a,b)=>a-b)}
function search(E,k,A=Array(d).fill(0)){nodes++;if(compat(E))return A;if(!k)return null;let C=core(E);cores++;maxCore=Math.max(maxCore,C.length);if(C.length>16*k)return null;
for(let h of candidates(C)){let B=add(A,h);if(!B)throw Error('no rank gain');let P=project(E,B);let found=search(P,k-1,B);if(found)return found}return null}
let all=[Array(d).fill(0)],rays=[];for(let x=1;x<q;x++)if(norm(x)===x)rays.push(x);for(let x of rays)all.push(basis([x]));
let seen=new Set(all.map(A=>A.join(',')));for(let i=0;i<rays.length;i++)for(let j=0;j<i;j++){let A=basis([rays[i],rays[j]]),key=A.join(',');if(!seen.has(key)){seen.add(key);all.push(A)}}
subspaces+=all.length;
for(let itr=0;itr<90;itr++){let E=[];for(let z=0;z<3+itr%8;z++){let a=1+rng()%(q-1),b=1+rng()%(q-1);E.push(span(z%5===0?[a]:[a,b]).filter(Boolean))}if(itr%3===0)for(let i=0;i<d;i++)E.push(span([powers[i]]).filter(Boolean));
let oracle=null;for(let A of all)if(compat(project(E,A))){oracle=A;break}
let expect=oracle?oracle.filter(Boolean).length:3;
if(expect<3&&!compat(E)){let C=core(E),T=new Set(C.flat()),U=rank(T),t=U+expect-rank([...T,...oracle.filter(Boolean)]);if(C.length>16*t||!t||!candidates(C).some(h=>red(oracle,h)===0))throw Error('collision/core bound');collisionChecks++}
let ans=null,actual=3;for(let k=0;k<=2;k++){ans=search(E,k);if(ans){actual=ans.filter(Boolean).length;break}}if(actual!==expect||ans&&!compat(project(E,ans)))throw Error('FPT vs exhaustive quotient');
checks++;if(ans)found++;else noCap++}
}
results.push({p,checks,found,noCap,nodes,cores,collisionChecks,maxCore,subspaces})
}
return results;
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
