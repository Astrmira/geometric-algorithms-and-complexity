// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}

// Exact quadratic arithmetic for balanced multipartite grouped saves.
let I={fixedBanks:0,growingBanks:0,divisibleBanks:0,explicitScoreBanks:0,explicitScoreRows:0,normRows:0,actualPairRows:0,groupMeanRows:0,finiteLowerRows:0,binRows:0,completionRows:0,kernelRows:0,strictKernels:0};
function sq(a){return mul(a,a)}function abs(a){return cmp(a,Z)<0?neg(a):a}
function sum(a){return a.reduce(add,Z)}
function floor(a){let n=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?n-1n:n;}
function ceil(a){return -floor(neg(a));}
function qcmp(a,b){return cmp(a,b)}
function field(Q){
 function fa(a=Z,b=Z){return[a,b]}function plus(a,b){return[add(a[0],b[0]),add(a[1],b[1])]}function fn(a){return[neg(a[0]),neg(a[1])]}
 function minus(a,b){return plus(a,fn(b))}function mulf(a,b){return[add(mul(a[0],b[0]),mul(Q,mul(a[1],b[1]))),add(mul(a[0],b[1]),mul(a[1],b[0]))]}
 function scaleF(a,t){return[mul(a[0],t),mul(a[1],t)]}function sign(a){let u=cmp(a[0],Z),v=cmp(a[1],Z);if(!u)return v;if(!v)return u;if(u===v)return u;let x=cmp(sq(a[0]),mul(Q,sq(a[1])));return x===0?0:x>0?u:v}
 return{fa,plus,minus,mulf,scaleF,sign,fn,eqf:(a,b)=>sign(minus(a,b))===0};
}
function minq(a){return a.reduce((m,x)=>cmp(x,m)<0?x:m,a[0])}
function maxq(a){return a.reduce((m,x)=>cmp(x,m)>0?x:m,a[0])}

I={designBanks:0,designDirections:0,lineRows:0,pairIncidences:0,permutationBlocks:0,scoreEntries:0,diagRows:0,crossRows:0,physicalBanks:0,matchedBroader:0,strictGapBanks:0,unitRows:0,pairRows:0,remainingRows:0,clipRows:0,columnCapRows:0};
function Eu(a,b){if(a<b)[a,b]=[b,a];let S=0n;while(b){let z=a/b;S+=z*b*b*b;[a,b]=[b,a%b];}return S;}
function table(a,m){let R=Array(a).fill(m),C=Array(m).fill(a),W=Array.from({length:a},()=>Array(m).fill(0));while(R.some(x=>x)){let i=R.indexOf(Math.max(...R)),j=C.indexOf(Math.max(...C)),z=Math.min(R[i],C[j]);W[i][j]+=z;R[i]-=z;C[j]-=z;}ck(BigInt(W.flat().reduce((s,x)=>s+x*x,0))===Eu(BigInt(a),BigInt(m)),"actual Euclidean residual template optimum");return W;}
function fac(n){let p=1n;for(let i=2;i<=n;i++)p*=BigInt(i);return p}
function perms(A){if(A.length===0)return[[]];return A.flatMap((v,i)=>perms(A.filter((_,j)=>i!==j)).map(x=>[v,...x]));}
function fieldM(m){let add=(a,b)=>m===4?a^b:(a+b)%m,mul=(a,b)=>{if(m!==4)return a*b%m;let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&4)a^=7;}return x;};return{add,mul};}
function design(m,s,a,q0){let T=m**s,M=q0*T+a*T/m,scale=T/m,{add:fa0,mul:fm0}=fieldM(m),V=Array.from({length:T},(_,i)=>Array.from({length:s},(_,j)=>Math.floor(i/m**j)%m)),enc=v=>v.reduce((n,x,j)=>n+x*m**j,0),dirs=V.slice(1).filter(v=>v.find(x=>x)===1);
 ck(dirs.length===(T-1)/(m-1),"finite field direction count");let hits=Array.from({length:T},()=>Array(T).fill(0)),G=Array.from({length:T},()=>Array(T).fill(0n)),P=table(a,m),gp=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>BigInt(P.reduce((z,row)=>z+row[i]*row[j],0)*scale*scale))),PP=perms(Array.from({length:m},(_,i)=>i));
 for(let d of dirs){let seen=new Set,lines=[];for(let x of V){let id=enc(x);if(seen.has(id))continue;let line=Array.from({length:m},(_,j)=>enc(x.map((z,k)=>fa0(z,fm0(j,d[k])))));ck(new Set(line).size===m,"actual affine line size");for(let j of line){ck(!seen.has(j),"parallel partition disjoint");seen.add(j);}lines.push(line);for(let i of line)for(let j of line)if(i!==j)hits[i][j]++;I.lineRows++}
  ck(seen.size===T&&lines.length===T/m,"affine direction full partition");
  for(let p of PP){I.permutationBlocks++;for(let line of lines){for(let i=0;i<m;i++){ck(P.reduce((z,row)=>z+row[p[i]],0)*scale===a*T/m,"actual residual column sum");for(let j=0;j<m;j++)G[line[i]][line[j]]+=gp[p[i]][p[j]];}for(let row of P){ck(row.reduce((z,x)=>z+x,0)*scale===T,"actual residual row sum");I.scoreEntries+=m;}}}
 }
 let blocks=BigInt(dirs.length*PP.length),ET=Eu(BigInt(M),BigInt(T)),D=sub(q(ET,BigInt(T)),q(M));
 for(let i=0;i<T;i++)for(let j=0;j<T;j++){if(i!==j){ck(hits[i][j]===1,"exact affine pair belongs one direction");I.pairIncidences++;}
  let contrast=q(G[i][j]+(i===j?blocks*BigInt(q0*T*T):0n)-blocks*BigInt(M)),expect=mul(q(blocks),i===j?D:neg(div(D,q(T-1))));ck(eq(contrast,expect),"exact full averaged actual contrast Gram");if(i===j)I.diagRows++;else I.crossRows++;}
 I.designBanks++;I.designDirections+=dirs.length;
}
for(let m of [2,3,4,5])for(let a=1;a<m;a++)design(m,2,a,1+a%2);
function physical(m,a0,z,q0,h){m=BigInt(m);a0=BigInt(a0);q0=BigInt(q0);h=BigInt(h);let T=m**BigInt(z),M=q0*T+a0*T/m,K=M-h,N=K-T,Mu=q(M,T),Fe=add(q(q0),q(Eu(m,a0),m*m*m)),Fcol=add(q(q0),sq(q(a0,m))),target=div(Mu,Fe),C=add(target,q(1,20)),block=fac(Number(m))*(T-1n)/(m-1n),c=block*ceil(div(mul(q(4n*K*T,h*h),C),q(block))),D=sub(mul(Fe,q(T*T)),q(M)),meff=div(D,q(T-1n)),X2=div(q(M*M),mul(q(c*T),meff)),delta=q(1,2n*M-1n),a=mul(q(M-1n),delta),b=mul(q(M),delta),s2=mul(div(delta,q(M)),X2);
 ck(c%block===0n&&N>=2n,"integer affine blocks/free size");ck(cmp(Fe,Fcol)<=0,"Euclidean density versus simple col bound");if(m%a0===0n){ck(eq(Fe,Fcol),"matching broader grouped reciprocal fraction");I.matchedBroader++;}else if(cmp(Fe,Fcol)<0)I.strictGapBanks++;
 let f=field(X2),{fa,plus,minus,mulf,scaleF,sign,eqf}=f,X=fa(Z,O),Zby=fa(sub(sub(q(M,T),O),div(X2,q(M))),q(-2)),ZZ=scaleF(Zby,delta),req=scaleF(mulf(plus(fa(O),X),plus(fa(O),X)),q(N,h+T));
 ck(sign(minus(Zby,req))>=0&&sign(ZZ)>0,"actual proportional remaining simplex feasibility");ck(cmp(a,mul(q(h+T,N),delta))>0,"actual positive remaining simplex radius");I.remainingRows++;
 let oldNorm=mul(mul(q(c*(T-1n)),meff),s2),e=fa(add(b,s2),mul(q(2),delta));ck(eqf(plus(plus(e,fa(oldNorm)),ZZ),fa(O)),"exact physical special unit norm");I.unitRows++;
 ck(eqf(plus(minus(e,fa(mul(mul(q(c),meff),s2))),ZZ),fa(a)),"exact special pair equality");ck(eq(mul(mul(q(c*T),meff),s2),b),"exact pair equality coefficient");I.pairRows++;
 ck(cmp(mul(q(4n*T*T,h*h),X2),O)<=0,"global actual total height bound");ck(cmp(q(c*h*h,4n*K*T),target)>=0,"rounded coefficient above balanced threshold");I.physicalBanks++;
}
for(let m of [2,3,4,5,7,8,9])for(let a=1;a<m;a++)for(let h of [1,3])physical(m,a,m===2?18:10,1+a%3,h);
for(let i=0;i<1000;i++){let U=Array.from({length:1+rnd(14)},()=>q(rnd(1000),200)),R=sum(U),Delta=maxq([Z,sub(R,O)]),loss=sum(U.map(x=>cmp(x,O)>0?sub(sq(x),O):Z));ck(cmp(loss,add(mul(q(2),Delta),sq(Delta)))<=0,"exact row-square clipping error");I.clipRows++;
 let V=Array.from({length:1+rnd(20)},()=>q(rnd(1001),1000)),mu=sum(V),z=floor(mu),f=add(q(z),sq(sub(mu,q(z))));ck(cmp(sum(V.map(sq)),f)<=0,"exact capped-column square envelope");I.columnCapRows++;}
console.log(JSON.stringify({I,assertions},null,2));