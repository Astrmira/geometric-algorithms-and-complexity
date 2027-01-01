let assertions=0,simplexBanks=0,fullSimplices=0,degenerateSimplices=0,testPoints=0,balancedOdd=0,strictBaryChecks=0,parentBanks=0,parentSubsets=0,convexQuadControls=0,degenerateQuadControls=0,dispersedSupports=0,successfulItems=0,physicalGuards=0,physicalCoreTuples=0,physicalLPSupports=0,actualQueries=0,actualDispersed=0,actualItemHits=0,actualPowers=0,balancedGeneral=0,generalItemCounts=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
const bin=(n,k)=>{if(k<0||k>n)return 0;let x=1;for(let j=1;j<=k;j++)x=x*(n-j+1)/j;return Math.round(x);};
let seed=118793;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
const key=a=>a.join(",");
function simplexRecords(P){
 let d=P[0].length,T=[];for(let ids of choose(P.length,d+1)){let S=ids.map(i=>P[i]);let A=[Array(d+1).fill(one),...Array.from({length:d},(_,j)=>S.map(p=>p[j]))];if(rank(A)<d+1){degenerateSimplices++;continue;}T.push({ids,S,A});}return T;
}
function blocker(P,record=true){
 let d=P[0].length,r=Math.ceil(d/2),T=simplexRecords(P);if(!T.length)return {U:[],T};
 let v=null;
 for(let t=1;t<=100000;t++){let vv=Array.from({length:d},(_,i)=>R(BigInt(t)**BigInt(i)));if(T.every(X=>{let l=solve(X.A,[z,...vv]);return l&&l.every(a=>cmp(a,z)!==0)})){v=vv;break;}}
 ok(!!v,"generic common barycentric vector");let step=one;
 for(let X of T){let l=solve(X.A,[z,...v]),pos=[],neg0=[];l.forEach((a,i)=>(cmp(a,z)>0?pos:neg0).push(i));let A,sgn;
  if(d%2&&pos.length===neg0.length){A=neg0;sgn=1;if(record)balancedOdd++;}
  else if(pos.length<=neg0.length){A=pos;sgn=-1;}else{A=neg0;sgn=1;}
  ok(A.length<=r&&(!(d%2&&A.length===r)||sgn===1),"smaller support and fixed common positive sign for largest odd size");
  let ids=A.map(i=>X.ids[i]),bary0=Array.from({length:d},(_,j)=>div(sum(ids.map(i=>P[i][j])),R(ids.length)));
  for(let i of A){let a=mul(l[i],R(sgn));ok(cmp(a,z)<0,"old barycentric decrement");let t=div(R(1,ids.length),neg(a));if(cmp(t,step)<0)step=t;}
  X.W={ids,sgn,bary0};
 }
 step=div(step,R(4));let U=new Map();
 for(let j=1;j<=r;j++)for(let ids of choose(P.length,j)){
  let b=Array.from({length:d},(_,l)=>div(sum(ids.map(i=>P[i][l])),R(j)));
  let signs=d%2&&j===r?[1]:[1,-1];
  for(let s of signs)U.set(key(ids)+":"+s,plus(b,scale(v,mul(step,R(s)))));
 }
 let ub=d%2?bin(P.length,r):0;for(let j=1;j<=r-(d%2?1:0);j++)ub+=2*bin(P.length,j);ok(U.size===ub,"exact parity-sensitive blocker count");
 let used=new Map();for(let X of T){let k=key(X.W.ids)+":"+X.W.sgn,u=U.get(k),y=bary(X.S,u);
  ok(y&&y.every(a=>cmp(a,z)>0),"actual strict simplex interior from fixed shared subset point");strictBaryChecks++;used.set(k,u);X.u=u;X.uk=k;
 }
 if(record){simplexBanks++;fullSimplices+=T.length;testPoints+=U.size;}
 return {U:[...used.entries()].map(([k,u])=>({k,u})),T,ub,v};
}

function det(A){let M=A.map(a=>a.slice()),n=M.length,q=one;for(let i=0;i<n;i++){let j=i;while(j<n&&!cmp(M[j][i],z))j++;if(j===n)return z;if(j!==i){[M[i],M[j]]=[M[j],M[i]];q=neg(q);}let a=M[i][i];q=mul(q,a);for(let j=i+1;j<n;j++){let b=div(M[j][i],a);M[j]=M[j].map((x,k)=>sub(x,mul(b,M[i][k])));}}return q;}
const pop=x=>{let a=0;while(x){x&=x-1;a++;}return a;};
function mask(ids){return ids.reduce((x,i)=>x|1<<i,0);}
function projBank(P){
 const M=P.length,trip=[...choose(M,3)],I=[...choose(M,4)].filter(ids=>rank(ids.map(i=>[one,...lift(P[i])]))===4);ok(I.length>0,"some independent parent quadruples");let w=null;
 for(let j=1;j<=10000;j++){let u=[R(j,100000),R(j*j,100000),R(1,100000)];let pp=p=>minus(p,scale(u,norm(p)));if(I.every(ids=>rank(ids.map(i=>[one,...pp(P[i])]))===4)){w=u;break;}}
 ok(w,"generic lift projection");let pp=p=>minus(p,scale(w,norm(p))),Z=P.map(pp),bb=blocker(Z,false),v=bb.v,pr2=p=>p.slice(1).map((x,j)=>sub(x,mul(div(v[j+1],v[0]),p[0]))),S=Z.map(pr2);
 trip.forEach(ids=>ok(rank(ids.map(i=>[one,...S[i]]))===3,"strict convex lift and generic projection preserve EVERY parent triple"));
 let carrier=trip.map(ids=>{let mm=mask(ids);for(let i=0;i<M;i++)if(!(mm>>i&1)&&rank([...ids,i].map(j=>[one,...lift(P[j])]))===3)mm|=1<<i;return mm;});
 let lookup=new Map(bb.T.map(x=>[key(x.ids),x])),Q=[];
 for(let ids of choose(M,4)){
  let T=ids.map(i=>S[i]),sg=ids.map((_,i)=>cmp(det(T.filter((_,j)=>i!==j).map(p=>[one,...p])),z)*(i%2?-1:1)),conv=sg.filter(x=>x>0).length===2,X=lookup.get(key(ids)),deg=!X;
  if(conv)convexQuadControls++;if(deg)degenerateQuadControls++;
  let item=null;if(conv&&X){ok(X.W.ids.length===2&&X.W.sgn===1,"balanced true tetra uses the common positive pair blocker");item=X.uk;}
  Q.push({ids,mask:mask(ids),conv,deg,item,X});
 }
 return {P,M,proj:pp,bb,Q,carrier};
}
function stat(B,G){let n=pop(G),C=0,deg=0,cv=0,success=new Set();for(let m of B.carrier)if(pop(m&G)>=3)C=Math.max(C,pop(m&G));for(let q of B.Q)if((q.mask&G)===q.mask){if(q.conv)cv++;if(q.deg)deg++;if(q.item)success.add(q.item);}
 ok(cv*5>=bin(n,4),"every five-set convex quad double count");
 ok(deg*4<=bin(n,3)*(C-3),"exact circle/line triple extension degeneracy budget");
 let dispersed=(C-3)*10<=n-3;
 if(dispersed){ok(success.size*120>=n*(n-1),"distinct successful pair-item inverse");dispersedSupports++;successfulItems+=success.size;}
 parentSubsets++;return {n,C,dispersed,success};
}
let Bs=[],P=Array.from({length:12},(_,i)=>[R(i+1),R((i+1)**2),R((i+1)**3)]);Bs.push(projBank(P));
P=Array.from({length:6},(_,i)=>{let t=R(i+1,7),den=add(one,sq(t));return[div(sub(one,sq(t)),den),div(mul(R(2),t),den),z];});for(let j=0;j<6;j++)P.push([R(j-1),R((j*j)%7-2),R(j+1)]);Bs.push(projBank(P));
P=Array.from({length:6},(_,i)=>[R(i),z,z]);for(let j=0;j<6;j++)P.push([R(j),R(j*j+1),R((j+1)**3)]);Bs.push(projBank(P));
P=[];for(let i=0;i<12;i++){let p=Array.from({length:3},()=>R((rnd()%19)-9));if(P.some(x=>cmp(distance(x,p),z)===0)){i--;continue;}P.push(p);}Bs.push(projBank(P));
for(let B of Bs){parentBanks++;for(let G=0;G<(1<<B.M);G++)if(pop(G)>=5)stat(B,G);}
// Exact actual fine shared pair guards on mixed small bank.
let E=[zero(3),unit(3,0),unit(3,1),scale(unit(3,0),R(2)),unit(3,2),plus(unit(3,0),unit(3,1)),scale(unit(3,1),R(2)),[R(1),R(2),R(3)]],B=projBank(E),D=1n<<62n,idx=0,C=E.map(p=>Array.from({length:2},(_,j)=>({id:idx++,p:p.map(x=>add(x,R((rnd()%23)-11+j*25,D)))}))),Pfine=C.flat(),G=new Map(),U=new Map(B.bb.U.map(x=>[x.k,x.u]));
let items=[...new Set(B.Q.filter(q=>q.item).map(q=>q.item))];
for(let q of B.Q)if(q.item)for(let T of tuples(q.ids.map(i=>C[i]))){let a=bary(T.map(x=>B.proj(x.p)),U.get(q.item));ok(a&&a.every(x=>cmp(x,z)>0),"actual balanced pair core remains in all fine tuple hulls");physicalCoreTuples++;}
for(let k of items){let u=U.get(k),lo=null,hi=null;for(let ids of choose(Pfine.length,4)){let Y=ids.map(i=>Pfine[i]),a=bary(Y.map(x=>B.proj(x.p)),u);physicalLPSupports++;if(!a||a.some(x=>cmp(x,z)<0))continue;let f=sum(a.map((x,i)=>mul(x,norm(Y[i].p)))),J=ids.filter((_,i)=>cmp(a[i],z)>0);
 if(lo===null||cmp(f,lo.f)<0)lo={f,J};if(hi===null||cmp(f,hi.f)>0)hi={f,J};}
 ok(lo&&hi,"actual shared item LP endpoints");G.set(k,new Set([...lo.J,...hi.J]));physicalGuards++;}
for(let j=0;j<36;j++){
 let c=j<18?Array.from({length:3},()=>R((rnd()%27)-13,10)):[R(0),R(0),R(j%2?1000000:-1000000)],vals=Pfine.map(x=>distance(x.p,c)),u=[...new Map(vals.map(x=>[x.join("/"),x])).values()].sort(cmp);
 for(let rr of u)for(let closed of [false,true]){
  if(cmp(rr,z)<=0)continue;let H=Pfine.filter((x,i)=>{actualPowers++;return closed?cmp(vals[i],rr)<=0:cmp(vals[i],rr)<0;});actualQueries++;let pr=mask([...new Set(H.map(x=>Math.floor(x.id/2)))]);if(pop(pr)<5)continue;
  let S=stat(B,pr);if(!S.dispersed)continue;actualDispersed++;let ids=new Set(H.map(x=>x.id));
  for(let k of S.success){ok([...G.get(k)].some(i=>ids.has(i)),"true open/closed ball hits every assigned actual endpoint guard");actualItemHits++;}
  let count=[...G.values()].filter(g=>[...g].some(i=>ids.has(i))).length;ok(count*120>=S.n*(S.n-1),"physical item range satisfies required density");
 }
}
// Independent alternating-minor balanced mechanism in general dimension.
for(let d=4;d<=7;d++){
 let n=d+4,Z=Array.from({length:n},(_,i)=>Array.from({length:d},(_,j)=>R(BigInt(i+1)**BigInt(j+1)))),v=unit(d,d-1),r=Math.ceil(d/2),A=new Set(),total=0;
 for(let ids of choose(n,d+1)){
  let F=ids.map(i=>Z[i]),L=[Array(d+1).fill(one),...Array.from({length:d},(_,j)=>F.map(p=>p[j]))],a=solve(L,[z,...v]);ok(a&&a.every((x,i)=>cmp(x,z)!==0&&(i===0||cmp(x,z)!==cmp(a[i-1],z))),"actual alternating orientation minor derivative signs");
  let P=ids.filter((_,i)=>cmp(a[i],z)>0),N=ids.filter((_,i)=>cmp(a[i],z)<0),C=d%2?N:(P.length<=N.length?P:N),sign=C===P?-1:1;ok(C.length===r,"general balanced support belongs to largest blocker items");A.add(key(C)+":"+sign);total++;balancedGeneral++;
 }
 ok(A.size*bin(n-r,d+1-r)>=total,"general balanced simplex extension counting");generalItemCounts+=A.size;
}
ok(dispersedSupports>0&&actualDispersed>0&&actualItemHits>0&&degenerateQuadControls>0,"nontrivial dispersed, concentrated, physical and degenerate banks");
console.log(JSON.stringify({scope:"300 exact size-sensitive pair-item concentration inverse and physical guard membership",parentBanks,parentSubsets,convexQuadControls,degenerateQuadControls,dispersedSupports,successfulItems,physicalGuards,physicalCoreTuples,physicalLPSupports,actualQueries,actualDispersed,actualItemHits,actualPowers,balancedGeneral,generalItemCounts,assertions}));
