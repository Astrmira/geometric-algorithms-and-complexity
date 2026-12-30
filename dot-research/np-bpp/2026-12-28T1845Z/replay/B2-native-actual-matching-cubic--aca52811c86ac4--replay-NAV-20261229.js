function complete(C,t){
 const keep=t.length;
 function stats(){let d=Array.from({length:3},()=>new Int32Array(C)),p=new Map();for(let e of t)for(let a=0;a<3;a++){d[a][e[a]]++;for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];p.set(k,(p.get(k)||0)+1);}}return{d,p};}
 let st=stats();if(st.d.some(a=>Array.from(a).some(x=>x>3))||[...st.p.values()].some(x=>x!==1))throw Error('partial');
 const slots=st.d.map(a=>Array.from(a).flatMap((x,i)=>Array(3-x).fill(i))),M=slots[0].length;
 if(M<=36||slots.some(a=>a.length!==M))throw Error('slots');
 for(let i=0;i<M;i++)t.push(slots.map(a=>a[i]));
 const pair=(a,b,x,y)=>a<b?a+','+b+':'+x+','+y:b+','+a+':'+y+','+x;
 let swaps=0;
 for(;;){
  st=stats();let clash=null;
  outer:for(let i=keep;i<t.length;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)if(st.p.get(pair(a,b,t[i][a],t[i][b]))>1){clash=[i,b];break outer;}
  if(!clash)break;const [i,b]=clash,e=t[i];let donor=-1;
  outer:for(let j=keep;j<t.length;j++){if(i===j)continue;let f=t[j];for(let a=0;a<3;a++)if(a!==b&&(st.p.has(pair(a,b,e[a],f[b]))||st.p.has(pair(a,b,f[a],e[b]))))continue outer;donor=j;break;}
  if(donor<0)throw Error('no donor');[t[i][b],t[donor][b]]=[t[donor][b],t[i][b]];if(++swaps>10*M)throw Error('cap');
 }
 const N=3*C;st=stats();if(t.length!==N||st.d.some(a=>Array.from(a).some(x=>x!==3))||[...st.p.values()].some(x=>x!==1))throw Error('completion');
 return{C,N,keep,triples:t,swaps};
}
function nativeCheck(raw){
 const {C,N,triples:t}=raw;
 let d=Array.from({length:3},()=>new Int32Array(C)),pairs=new Set(),adj=Array.from({length:2*N},()=>[]);
 t.forEach((e,id)=>{for(let a=0;a<3;a++){
  d[a][e[a]]++;adj[a*C+e[a]].push(N+id);adj[N+id].push(a*C+e[a]);for(let b=a+1;b<3;b++){let k=a+','+b+':'+e[a]+','+e[b];if(pairs.has(k))throw Error('improper');pairs.add(k);}
 }});
 if(t.length!==N||d.some(a=>Array.from(a).some(x=>x!==3)))throw Error('degree');
 let seen=new Set([0]),q=[0];for(let i=0;i<q.length;i++)for(let v of adj[q[i]])if(!seen.has(v)){seen.add(v);q.push(v);}if(q.length!==2*N)throw Error('disconn');
}
function parse(raw){
 const {C,keep,triples}=raw,A=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)A[triples[e][0]].push(e);
 let mR=new Int32Array(C).fill(-1),mL=new Int32Array(C).fill(-1);
 function aug(u,S){for(let e of A[u]){let v=triples[e][1];if(S[v])continue;S[v]=1;let old=mR[v];if(old<0||aug(triples[old][0],S)){mR[v]=e;mL[u]=e;return true;}}return false;}
 for(let u=0;u<C;u++)if(!aug(u,new Uint8Array(C)))throw Error('PM');
 let r=new Int32Array(C);for(let u=0;u<C;u++)r[triples[mL[u]][1]]=u;
 let arcs=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)if(e!==mL[triples[e][0]])arcs[triples[e][0]].push(r[triples[e][1]]);
 let reach=Array.from({length:C},(_,u)=>{let S=new Set([u]),Q=[u];for(let i=0;i<Q.length;i++)for(let v of arcs[Q[i]])if(!S.has(v)){S.add(v);Q.push(v);}return S;});
 let comp=new Int32Array(C).fill(-1),groups=[],fixed=[],counter=0;
 const sign=a=>{let z=1n;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])z=-z;return z;};
 for(let u=0;u<C;u++)if(comp[u]<0){let L=[];for(let v=0;v<C;v++)if(reach[u].has(v)&&reach[v].has(u)){comp[v]=counter;L.push(v);}counter++;
  let es=Array.from({length:keep},(_,e)=>e).filter(e=>L.includes(triples[e][0])&&L.includes(r[triples[e][1]])),R=L.map(u=>triples[mL[u]][1]).sort((a,b)=>a-b),menu=[];
  if(es.length===L.length){fixed.push(...es);continue;}if(es.length!==2*L.length||L.some(u=>es.filter(e=>triples[e][0]===u).length!==2)||R.some(v=>es.filter(e=>triples[e][1]===v).length!==2))throw Error('not degree-two SCC');
  let M0=L.map(u=>mL[u]),rs=new Set(M0),M1=es.filter(e=>!rs.has(e)).sort((a,b)=>triples[a][0]-triples[b][0]);
  if(M1.length!==L.length||new Set(M1.map(e=>triples[e][0])).size!==L.length||new Set(M1.map(e=>triples[e][1])).size!==L.length)throw Error('complement mode');
  menu=M0[0]<M1[0]?[M0,M1]:[M1,M0];groups.push({L,R,es,menu});
 }
 let X=Array.from({length:keep},(_,e)=>BigInt((37*e+11)%97+1));
 groups.forEach(G=>{let ri=new Map(G.R.map((v,i)=>[v,i]));G.W=G.menu.map(M=>sign(M.map(e=>ri.get(triples[e][1])))*M.reduce((a,e)=>a*X[e],1n));});
 return{groups,fixed};
}
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t;}return a;},
rat=(a,b=1n)=>{if(!b)throw Error('div');if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},
add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>rat(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),zero=a=>!a[0],eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],R=a=>rat(BigInt(a));

const dot=(a,b)=>a.reduce((z,x,i)=>add(z,mul(x,b[i])),R(0)),vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),mv=(A,v)=>A.map(r=>dot(r,v)),mm=(A,B)=>A.map(a=>B[0].map((_,j)=>a.reduce((z,x,i)=>add(z,mul(x,B[i][j])),R(0)))),det2=A=>sub(mul(A[0][0],A[1][1]),mul(A[0][1],A[1][0])),inv2=A=>{let d=det2(A);if(zero(d))throw Error('singular');return [[div(A[1][1],d),div(neg(A[0][1]),d)],[div(neg(A[1][0]),d),div(A[0][0],d)]];};
function floorR(a){let[x,y]=a;return x>=0n?x/y:-((-x+y-1n)/y);}function floorSqrt(x){let lo=0n,hi=1n;while(hi*hi<=x)hi*=2n;while(lo+1n<hi){let m=(lo+hi)/2n;if(m*m<=x)lo=m;else hi=m;}return lo;}
function cmp(a,b){let d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0;}

function make(){
 let t=8,V=Array.from({length:t},(_,i)=>i<4?[1,1]:[1,2]),inc=Array.from({length:t},()=>[]),tr=[],E=[];
 for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)for(let k=j+1;k<t;k++){
  let w=V[i][0]*V[j][0]*V[k][0]+V[i][1]*V[j][1]*V[k][1];
  for(let a=0;a<w;a++){let e=E.length;E.push([i,j,k]);[i,j,k].forEach((v,l)=>inc[v].push([e,l]));}
 }
 let C=4*E.length,N=3*C,pos=0;
 for(let i=0;i<t;i++){let a=pos,d=inc[i].length;pos+=d;for(let j=0;j<d;j++){let[e,k]=inc[i][j],c=4*e,p=c+1+k;tr.push([a+j,a+j,k===0?c:p],[a+(j+1)%d,a+j,k===0?p:c]);}}
 for(let e=0;e<E.length;e++)tr.push([pos+e,pos+e,4*e+1]);
 if(pos+E.length!==C||tr.length!==7*E.length)throw Error('count');
 let raw=complete(C,tr);nativeCheck(raw);let sd=0x7431bf2d>>>0;function rand(){sd^=sd<<13;sd^=sd>>>17;sd^=sd<<5;return sd>>>0;}
 function shuffle(a){for(let i=a.length-1;i>0;i--){let j=rand()%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
 let p=Array.from({length:3},()=>shuffle(Array.from({length:C},(_,i)=>i))),order=[...shuffle(Array.from({length:raw.keep},(_,i)=>i)),...shuffle(Array.from({length:N-raw.keep},(_,i)=>raw.keep+i))];raw.triples=order.map(e=>tr[e].map((v,j)=>p[j][v]));nativeCheck(raw);return raw;
}
function solveRat(A,b){let d=A[0].length,k=0,piv=[],M=A.map((r,i)=>[...r,b[i]]);
 for(let col=0;col<d;col++){let i=k;while(i<M.length&&zero(M[i][col]))i++;if(i===M.length)continue;[M[k],M[i]]=[M[i],M[k]];let a=M[k][col];M[k]=M[k].map(v=>div(v,a));for(let j=0;j<M.length;j++)if(j!==k&&!zero(M[j][col])){let a=M[j][col];M[j]=M[j].map((v,b)=>sub(v,mul(a,M[k][b])));}piv.push(col);k++;}
 for(let r of M)if(r.slice(0,d).every(zero)&&!zero(r[d]))return null;let x=Array.from({length:d},()=>R(0));for(let i=0;i<k;i++)x[piv[i]]=M[i][d];return{rank:k,x};
}
const trans=M=>M[0].map((_,i)=>M.map(r=>r[i]));
function run(){
 let raw=make(),{C,N,keep,triples}=raw,{groups,fixed}=parse(raw),n=groups.length;if(n!==8||fixed.length!==236)throw Error('component');
 const score=M=>{let o=new Uint8Array(C);for(let e of M)o[triples[e][2]]^=1;return{Q:o.reduce((a,b)=>a+b,0),p:Array.from(o).join('')};};
 function word(S){return [...fixed,...groups.flatMap((G,i)=>G.menu[S.includes(i)?1:0])];}
 const Q=S=>score(word(S)).Q,Q0=Q([]),H1=Array.from({length:n},(_,i)=>Q([i])-Q0),H2=Array.from({length:n},()=>Array(n).fill(0)),H3=new Map(),key=(...x)=>x.sort((a,b)=>a-b).join(',');
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)H2[i][j]=H2[j][i]=Q([i,j])-Q0-H1[i]-H1[j];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)H3.set(key(i,j,k),Q([i,j,k])-Q0-H1[i]-H1[j]-H1[k]-H2[i][j]-H2[i][k]-H2[j][k]);
 let top=(i,j,k)=>rat(BigInt(H3.get(key(i,j,k))),6n),flat=(A,B,C)=>B.flatMap(j=>C.map(k=>A.map(i=>top(i,j,k))));
 let seed=0x91baa5e1>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
 let partition=null,trials=0;
 for(;trials<100000&&!partition;trials++){let P=Array.from({length:4},()=>[]);for(let i=0;i<n;i++)P[rand()%4].push(i);if(P.some(a=>a.length!==2))continue;let [A,B,C,D]=P,Ms=[flat(A,B,C),flat(B,C,D),flat(C,A,D),flat(D,A,B)];if(Ms.every(M=>solveRat(M,M.map(()=>R(0))).rank===2))partition=P;}
 if(!partition)throw Error('no groups');let[A,B,Ca,Dg]=partition;
 let coords=[];for(let i=0;i<n;i++){
  let [P,Q]=B.includes(i)?[Ca,Dg]:Ca.includes(i)?[B,Dg]:[B,Ca],M=flat(A,P,Q),b=P.flatMap(j=>Q.map(k=>top(i,j,k))),sol=solveRat(M,b);if(!sol||sol.rank!==2)throw Error('coord');coords.push(sol.x);
 }
 A.forEach((v,i)=>{if(!coords[v].every((a,j)=>eq(a,R(i===j?1:0))))throw Error('anchor');});
 let ZB=trans(B.map(i=>coords[i])),ZC=trans(Ca.map(i=>coords[i])),Tens=A.map(i=>mm(mm(inv2(trans(ZB)),B.map(j=>Ca.map(k=>top(i,j,k)))),inv2(ZC)));
 for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)if(!eq(Tens[i][j][k],Tens[j][i][k])||!eq(Tens[i][j][k],Tens[k][j][i]))throw Error('symmetry');
 function ten(u,v,w){let z=R(0);for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)z=add(z,mul(Tens[i][j][k],mul(mul(u[i],v[j]),w[k])));return z;}
 let BA=A.map(i=>B.map(j=>{let u=coords[i],v=coords[j];return div(sub(R(H2[i][j]),mul(R(3),add(ten(u,u,v),ten(u,v,v)))),R(2));})),G=mm(BA,inv2(ZB));if(!eq(G[0][1],G[1][0]))throw Error('B symmetry');
 let ell=A.map((i,k)=>sub(sub(R(H1[i]),G[k][k]),Tens[k][k][k]));
 for(let i=0;i<n;i++){let u=coords[i],s=add(add(dot(ell,u),dot(u,mv(G,u))),ten(u,u,u));if(!eq(s,R(H1[i])))throw Error('single');
  for(let j=i+1;j<n;j++){let v=coords[j],s=add(mul(R(2),dot(u,mv(G,v))),mul(R(3),add(ten(u,u,v),ten(u,v,v))));if(!eq(s,R(H2[i][j])))throw Error('pair');for(let k=j+1;k<n;k++)if(!eq(mul(R(6),ten(u,v,coords[k])),R(H3.get(key(i,j,k)))))throw Error('triple');}}
 let all=[],parity=new Set(),Qmax=-1,poly=z=>add(add(add(R(Q0),dot(ell,z)),dot(z,mv(G,z))),ten(z,z,z));
 for(let mask=0;mask<2**n;mask++){let S=Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1),M=word(S),{Q,p}=score(M);if(M.length!==C||new Set(M.map(e=>triples[e][0])).size!==C||new Set(M.map(e=>triples[e][1])).size!==C)throw Error('actual PM');let z=S.reduce((a,i)=>vadd(a,coords[i]),[R(0),R(0)]);if(!eq(poly(z),R(Q)))throw Error('score');all.push({S,M,Q,z});parity.add(p);Qmax=Math.max(Qmax,Q);}
 // Actual weighted support-energy norm net in recovered affine coordinates.
 let step=rat(1n,16n),rad=rat(5n,4n),Bnd=20,support=null,directions=0;
 for(let i=-Bnd;i<=Bnd;i++)for(let j=-Bnd;j<=Bnd;j++)if(i||j){let d=[mul(R(i),step),mul(R(j),step)];if(cmp(dot(d,d),mul(rad,rad))>0)continue;directions++;let v=coords.reduce((a,z)=>{let x=dot(d,z);return cmp(x,R(0))>0?add(a,x):a;},R(0));if(support===null||cmp(v,support)>0)support=v;}
 let U=mul(div(support,rat(15n,16n)),div(support,rat(15n,16n))),Rb=R(1);while(cmp(mul(Rb,Rb),U)<0)Rb=mul(Rb,R(2));while(cmp(mul(div(Rb,R(2)),div(Rb,R(2))),U)>=0)Rb=div(Rb,R(2));
 let norm1=a=>a.reduce((z,x)=>add(z,x[0]<0n?neg(x):x),R(0)),Lip=add(add(norm1(ell),mul(mul(R(4),Rb),norm1(G.flat()))),mul(mul(R(12),mul(Rb,Rb)),norm1(Tens.flat(2)))),Lambda=div(mul(Lip,Rb),R(C));if(cmp(Lambda,R(1))<0)Lambda=R(1);
 let eps=rat(1n,4n),tau=div(eps,mul(R(8),Lambda)),a=div(mul(tau,Rb),R(4*(C+1))),Ball=div(mul(add(R(1),tau),Rb),a),B0=-floorR(neg(Ball)),L=2n*B0+1n,ci=coords.map(v=>v.map(x=>floorR(add(div(x,a),rat(1n,2n))))),code0=B0*(1n+L),weights=ci.map(v=>v[0]+v[1]*L),codes=new Set(),maxErr=R(0);
 for(let z of all){let v=z.S.reduce((a,i)=>[a[0]+ci[i][0],a[1]+ci[i][1]],[0n,0n]),code=code0+z.S.reduce((a,i)=>a+weights[i],0n);if(code!==(v[0]+B0)+(v[1]+B0)*L||cmp(R(v[0]*v[0]+v[1]*v[1]),mul(Ball,Ball))>0)throw Error('code');let err=sub(poly(v.map(x=>mul(R(x),a))),R(z.Q));if(err[0]<0n)err=neg(err);if(cmp(err,div(mul(eps,R(C)),R(4)))>0)throw Error('rounding');if(cmp(err,maxErr)>0)maxErr=err;codes.add(code);z.code=code;}
 function mod(a,p){return Number((a%BigInt(p)+BigInt(p))%BigInt(p));}function prime(a){if(a<2)return false;for(let i=2;i*i<=a;i++)if(a%i===0)return false;return true;}
 let p=2;while(!prime(p)||new Set([...codes].map(x=>mod(x,p))).size!==codes.size)p++;
 let X=Array.from({length:keep},(_,e)=>BigInt((37*e+11)%97+1)),fixedW=fixed.reduce((a,e)=>a*X[e],1n);

 // Independent literal degree-3 polynomial Q(x)-Phi(Z(x)) in actual retained material indicators.
 // Singleton forced edges are substituted only because the parsed face requires them in every PM.
 let marks=groups.map(G=>G.menu[1][0]),fixedSet=new Set(fixed),emode=new Map();
 groups.forEach((G,i)=>G.menu.forEach((E,b)=>E.forEach(e=>{if(emode.has(e))throw Error('edge mode');emode.set(e,[i,b]);})));
 if(emode.size+fixed.length!==keep)throw Error('complete face');
 const pol=new Map(),canon=a=>[...new Set(a)].sort((x,y)=>x-y).join(','),term=(P,ids,c)=>{let k=canon(ids),q=add(P.get(k)||R(0),c);if(zero(q))P.delete(k);else P.set(k,q);},ids=k=>k===''?[]:k.split(',').map(Number);
 const cs=Array.from({length:C},()=>[]);for(let e=0;e<keep;e++)cs[triples[e][2]].push(e);
 for(let E of cs){let f=E.filter(e=>fixedSet.has(e)).length%2,V=E.filter(e=>!fixedSet.has(e));term(pol,[],R(f));for(let m=1;m<2**V.length;m++){let A=V.filter((_,j)=>(m>>j)&1);term(pol,A,R((f?-1:1)*(-2)**(A.length-1)));}}
 term(pol,[],R(-Q0));
 let Z=Array.from({length:2},(_,j)=>new Map(coords.map((v,i)=>[String(marks[i]),v[j]]).filter(a=>!zero(a[1]))));
 const prod=(A,B)=>{let P=new Map();for(let[k,a]of A)for(let[l,b]of B)term(P,[...ids(k),...ids(l)],mul(a,b));return P;},acc=(A,c)=>{for(let[k,a]of A)term(pol,ids(k),neg(mul(c,a)));};
 for(let i=0;i<2;i++){acc(Z[i],ell[i]);for(let j=0;j<2;j++){acc(prod(Z[i],Z[j]),G[i][j]);for(let k=0;k<2;k++)acc(prod(prod(Z[i],Z[j]),Z[k]),Tens[i][j][k]);}}
 const forcedDet=k=>{let f=Array(n).fill(-1);for(let e of ids(k)){let[i,b]=emode.get(e);if(f[i]>=0&&f[i]!==b)return 0n;f[i]=b;}return groups.reduce((z,G,i)=>z*(f[i]<0?G.W[0]+G.W[1]:G.W[f[i]]),fixedW);};
 let pit=R(0);for(let[k,a]of pol)pit=add(pit,mul(a,R(forcedDet(k))));if(!zero(pit))throw Error('global exact determinant polynomial');
 for(let a of all){let S=new Set(a.M),v=R(0);for(let[k,c]of pol)if(ids(k).every(e=>S.has(e)))v=add(v,c);if(!zero(v))throw Error('literal objective polynomial');}

 function coeff(f){let D=new Map([[mod(code0,p),fixedW]]);for(let i=0;i<n;i++){let E=new Map();for(let[k,v] of D)for(let b=0;b<2;b++)if(f[i]<0||f[i]===b){let z=(k+b*mod(weights[i],p))%p;E.set(z,(E.get(z)||0n)+v*groups[i].W[b]);}D=E;}return D;}
 let dict=coeff(Array(n).fill(-1)),want=new Map();for(let a of all){let k=mod(a.code,p),w=groups.reduce((z,G,i)=>z*G.W[Number(a.S.includes(i))],fixedW);want.set(k,(want.get(k)||0n)+w);}
 for(let k of new Set([...dict.keys(),...want.keys()]))if((dict.get(k)||0n)!==(want.get(k)||0n))throw Error('exact costs');
 let queried=0,best=null;for(let code of codes){let k=mod(code,p);if(!(dict.get(k)||0n))continue;let f=Array(n).fill(-1);for(let i=0;i<n;i++){f[i]=0;if(!(coeff(f).get(k)||0n))f[i]=1;if(!(coeff(f).get(k)||0n))throw Error('extract');}
  let S=Array.from({length:n},(_,i)=>i).filter(i=>f[i]),M=word(S),Q=score(M).Q;if(code0+S.reduce((a,i)=>a+weights[i],0n)!==code)throw Error('cost');queried++;if(!best||Q>best.Q)best={Q,M};}
 if(!best||best.Q!==Qmax||Qmax!==C)throw Error('target');let ct=new Uint8Array(N);for(let e of best.M)for(let j=0;j<3;j++)ct[j*C+triples[e][j]]++;if(ct.some(x=>x!==1))throw Error('physical');
 text({N,C,keep,repair:raw.swaps,fixed:fixed.length,PMs:all.length,parity:parity.size,Q0,nonzeroTop:[...H3.values()].filter(x=>x).length,partitionTrials:trials,anchorGroups:partition,flatteningRank:2,tensor:Tens.map(M=>M.map(r=>r.map(a=>a.join('/')))),B:G.map(r=>r.map(a=>a.join('/'))),ell:ell.map(a=>a.join('/')),supportDirections:directions,R:Rb.join('/'),Lambda:Lambda.join('/'),globalPITTerms:pol.size,globalPITValue:pit.join('/'),roundedBuckets:codes.size,p,queried,maxErr:maxErr.join('/'),bestQ:best.Q,D:0});
}
run();
