'use strict';const assert=require('assert/strict'),crypto=require('crypto');
let seed=91747213;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function key(a,b){return Math.min(a,b)+','+Math.max(a,b);}
function fromFaces(F,n){let P=Array.from({length:n},()=>new Map);for(let f of F)for(let i=0;i<3;i++){let u=f[i],v=f[(i+1)%3],w=f[(i+2)%3];assert(!P[v].has(u));P[v].set(u,w);}return P.map(M=>{let a=M.keys().next().value,Q=[],x=a;do{Q.push(x);x=M.get(x);assert(x!==undefined);assert(Q.length<=M.size);}while(x!==a);assert.equal(Q.length,M.size);return Q.reverse();});}
function del(R,a,b){R[a].splice(R[a].indexOf(b),1);R[b].splice(R[b].indexOf(a),1);}
function verify(R){let S=new Set,comp=0,isol=0;for(let u=0;u<R.length;u++){assert.equal(new Set(R[u]).size,R[u].length);if(S.has(u))continue;comp++;if(!R[u].length)isol++;let Q=[u];S.add(u);for(let i=0;i<Q.length;i++)for(let v of R[Q[i]]){assert(R[v].includes(Q[i]));if(!S.has(v)){S.add(v);Q.push(v);}}}let seen=new Set,F=isol,E=0;for(let u=0;u<R.length;u++)for(let v of R[u]){E++;let a=u,b=v;if(seen.has(a+','+b))continue;F++;do{let k=a+','+b;assert(!seen.has(k));seen.add(k);let i=R[b].indexOf(a);assert(i>=0);[a,b]=[b,R[b][(i+R[b].length-1)%R[b].length]];}while(a!==u||b!==v);}return R.length-E/2+F===2*comp;}
function clone(R,u){let L=R[u].slice(),v=R.length;assert(L.length<=2);R.push(L);if(L.length===1){let a=L[0];R[a].splice(R[a].indexOf(u),0,v);}if(L.length===2){let[a,b]=L;R[a].splice(R[a].indexOf(u),0,v);R[b].splice(R[b].indexOf(u)+1,0,v);}assert(verify(R));return v;}
let T={banks:0,prunedOld:0,oldRoots:0,relations:0,classes:0,repeatedClasses:0,highOnlyClasses:0,highClassMax:0,doubleChecks:0,doubleBridge:0,singleChecks:0,singleExclusive:0,emptyChecks:0,emptyExclusive:0,caps:0,rotationBanks:0,rotationPermutations:0,negativeRotationBanks:0,positiveRotationBanks:0,positiveNets:0};
function check(R,t,tag){assert(verify(R));let n=R.length,old=Array.from({length:n-2*t},(_,i)=>i+2*t),A=Array.from({length:2*t},()=>[]);for(let a=0;a<2*t;a++){assert(R[a].includes(a^1));for(let b of R[a])if(b<2*t&&b!==(a^1))A[a^1].push(b);}
let W=new Map,V=new Map;for(let u of old){let L=R[u].filter(a=>a<2*t).sort((a,b)=>a-b),S=new Set(L),Q=L.slice();for(let i=0;i<Q.length;i++)for(let b of A[Q[i]])if(!S.has(b)){S.add(b);Q.push(b);}if(Q.some(a=>S.has(a^1))){for(let b of R[u].slice())del(R,u,b);L=[];S=new Set;T.prunedOld++;}W.set(u,L);V.set(u,S);}
let bad=(a,b)=>W.get(a).some(h=>V.get(b).has(h^1));for(let a of old)for(let b of R[a].slice())if(b>=2*t&&a<b&&bad(a,b)){assert(bad(b,a));del(R,a,b);}
assert(verify(R));let H=new Map(old.map(a=>[a,old.filter(b=>a!==b&&(R[a].includes(b)||bad(a,b)))])),C=new Map;for(let a of old){let k=H.get(a).join(',');if(!C.has(k))C.set(k,[]);C.get(k).push(a);T.relations+=old.length;}
for(let S of C.values()){T.classes++;if(S.length>1)T.repeatedClasses++;let P=new Set(S.flatMap(a=>W.get(a)));assert([...P].every(a=>!P.has(a^1)));if(S.some(a=>R[a].length<=2))continue;T.highOnlyClasses++;T.highClassMax=Math.max(T.highClassMax,S.length);
let G=new Map([...P].map(a=>[a,new Set])),L=new Map;for(let a of S){let z=W.get(a),k=z.join(',');if(!L.has(k))L.set(k,[]);L.get(k).push(a);if(z.length===2){G.get(z[0]).add(z[1]);G.get(z[1]).add(z[0]);}}
for(let U of L.values()){assert(U.length<=2);if(U.length!==2)continue;let [a,b]=U,z=W.get(a);assert.deepEqual(R[a].slice().sort((a,b)=>a-b),R[b].slice().sort((a,b)=>a-b));if(z.length===2){T.doubleChecks++;let [p,q]=z,Q=[p],seen=new Set(Q);for(let i=0;i<Q.length;i++)for(let v of G.get(Q[i]))if(key(v,Q[i])!==key(p,q)&&!seen.has(v)){Q.push(v);seen.add(v);}assert(!seen.has(q));T.doubleBridge++;}
else if(z.length===1){T.singleChecks++;assert(S.every(v=>U.includes(v)||!W.get(v).includes(z[0])));T.singleExclusive++;}
else if(z.length===0){T.emptyChecks++;assert.equal(S.length,2);T.emptyExclusive++;}}
if(t>=4){assert(S.length<=6*t-9);T.caps++;}else if(t===3)assert(S.length<=10);else if(t===2)assert(S.length<=5);else if(t===1)assert(S.length<=3);else assert(S.length<=2);
}
T.banks++;T.oldRoots+=old.length;if(tag)T.positiveNets++;
}
function randomBank(t,n){let F=[[0,1,2],[0,2,1]],N=3; // start with hidden roots 0,1,2; then 3 completes pair
function ins(v){let j=rnd(F.length),[a,b,c]=F[j];F.splice(j,1,[a,b,v],[b,c,v],[c,a,v]);return j;}
ins(3);N=4;for(let x=4;x<2*t;x+=2){let i=ins(x),j=i+rnd(3),[a,b,c]=F[j];assert([a,b,c].includes(x));F.splice(j,1,[a,b,x+1],[b,c,x+1],[c,a,x+1]);N+=2;}for(let x=2*t;x<2*t+n;x++){ins(x);N++;}
let R=fromFaces(F,N),K=[];for(let a=0;a<N;a++)for(let b of R[a])if(a<b&&!(a<2*t&&b===(a^1)))K.push([a,b]);let mode=rnd(5),choose=[1,2,4,6,8][mode];
for(let[a,b]of K){let keep=rnd(10)<choose;if(a<2*t&&b<2*t&&(a&1)&&(b&1))keep=false;if(!keep)del(R,a,b);}assert(verify(R));check(R,t,false);}
for(let i=0;i<12000;i++)randomBank(2+rnd(9),3+rnd(31));
function perms(A){if(A.length<=1)return[A.slice()];let out=[];for(let i=0;i<A.length;i++)for(let P of perms(A.slice(0,i).concat(A.slice(i+1))))out.push([A[i],...P]);return out;}
function rotations(n,E,want){let R=Array.from({length:n},()=>[]);for(let[a,b]of E){R[a].push(b);R[b].push(a);}let choices=R.map(L=>L.length>2?perms(L.slice(1)).map(P=>[L[0],...P]):[L.slice()]),one=null,c=0;function rec(i){if(i===n){c++;if(verify(R)&&!one)one=R.map(x=>x.slice());return;}for(let L of choices[i]){R[i]=L;rec(i+1);}}rec(0);assert.equal(!!one,want);T.rotationBanks++;T.rotationPermutations+=c;if(want)T.positiveRotationBanks++;else T.negativeRotationBanks++;return one;}
// K2,3 theta, plus alternate p-q route and its forbidden link to w.
let theta=[[0,2],[0,3],[1,2],[1,3],[4,2],[4,3]];
rotations(5,theta,true);
rotations(8,[...theta,[0,5],[5,6],[6,7],[7,1]],true);
rotations(8,[...theta,[0,5],[5,6],[6,7],[7,1],[4,5]],false);
// Third common neighbor on theta: K3,3; subdivide three arms with actual hidden routes.
rotations(6,[...theta,[0,5],[1,5],[4,5]],false);
rotations(9,[...theta,[0,6],[6,5],[1,7],[7,5],[4,8],[8,5]],false);
// TRUE directed-contact-free signed banks containing high-only classes and residual direct neighbors.
// Repeated doubleton p0,p2 plus direct w6: old u4,v5. Add opposite-sign mates as leaves.
let E=[[0,1],[2,3],[4,0],[4,2],[5,0],[5,2],[4,6],[5,6]];
check(rotations(7,E,true),2,true);
// Repeated singleton p0 and two necessary direct neighbors old w4,w5; matching p0-q1.
let E2=[[0,1],[2,0],[3,0],[2,4],[2,5],[3,4],[3,5]];
check(rotations(6,E2,true),1,true);
// Repeated empty word with 3 shared old direct neighbors.
let E3=[[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]];
check(rotations(5,E3,true),0,true);
// True theta with extra twin confined to non-p face.
check(rotations(9,[[0,1],[2,3],[4,0],[5,0],[4,6],[5,6],[4,7],[5,7],[8,6],[8,7],[8,2]],true),2,true);
let sha=crypto.createHash('sha256').update(JSON.stringify(T)).digest('hex');console.log(JSON.stringify({...T,sha}));